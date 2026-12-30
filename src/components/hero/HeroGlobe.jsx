import { useEffect, useRef, useState } from 'react';
import { LAND_POLYGONS, buildEarthDataTexture } from './worldLandData.js';
import {
  INITIAL_VIEW,
  NETWORK_ARCS,
  NETWORK_MARKERS,
  isVisibleForTier,
} from './networkConfig.js';
import {
  buildArcPoints3D,
  isOccludedBySphere,
  latLonToVec3,
  projectOrtho,
  rotateToCamera,
} from './globeMath.js';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

const VERT_SHADER = `
  attribute vec2 aPos;
  void main() {
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

// Single-pass orthographic 3D Earth shader with continents, terminator, ocean specular & atmospheric rim
const FRAG_SHADER = `
  precision mediump float;
  uniform vec2 uResolution;
  uniform vec2 uCenter;
  uniform float uRadius;
  uniform float uSinP;
  uniform float uCosP;
  uniform float uSinY;
  uniform float uCosY;
  uniform sampler2D uEarthTex;

  const float PI = 3.14159265359;

  void main() {
    // Convert WebGL fragment coords (bottom-left origin) to camera-space plane (+Y up)
    vec2 frag = gl_FragCoord.xy;
    vec2 p = (frag - uCenter) / uRadius;
    float r2 = dot(p, p);
    float r = sqrt(r2);

    // Directional light from upper-left-front
    vec3 lightDir = normalize(vec3(-0.58, 0.42, 0.69));
    // Soft limb anti-aliasing (~1.5px)
    float aa = max(0.008, 1.5 / uRadius);

    if (r > 1.24) {
      gl_FragColor = vec4(0.0);
      return;
    }

    // Unified outer halo color/alpha so sphere edge transition is completely seamless
    vec3 edgeNormal = normalize(vec3(p.x, p.y, 0.15));
    float sunWrap = smoothstep(-0.35, 0.85, dot(edgeNormal, lightDir));
    vec3 baseAtmo = vec3(0.18, 0.165, 0.14);
    vec3 goldAtmo = vec3(0.839, 0.718, 0.478); // #D6B77A Champagne Gold
    vec3 haloColor = mix(baseAtmo, goldAtmo, 0.30 * sunWrap + 0.08);
    float haloFalloff = smoothstep(1.24, 1.0, r);
    float haloAlpha = pow(haloFalloff, 2.8) * (0.24 + 0.16 * sunWrap);

    if (r > 1.0 + aa) {
      gl_FragColor = vec4(haloColor * haloAlpha, haloAlpha);
      return;
    }

    float z = sqrt(max(0.0, 1.0 - r2));
    vec3 normal = vec3(p.x, p.y, z);

    // Inverse camera rotation matching rotateToCamera() in globeMath.js
    float y1 = normal.y * uCosP + normal.z * uSinP;
    float z1 = -normal.y * uSinP + normal.z * uCosP;
    float x1 = normal.x;

    float wx = x1 * uCosY - z1 * uSinY;
    float wy = y1;
    float wz = x1 * uSinY + z1 * uCosY;

    float lat = asin(clamp(wy, -1.0, 1.0));
    float lon = atan(wx, wz);

    // Equirectangular texture UV (UNPACK_FLIP_Y_WEBGL = false => v=0 is North Pole)
    float u = (lon + PI) / (2.0 * PI);
    float v = 0.5 - lat / PI;

    vec3 texData = texture2D(uEarthTex, vec2(u, v)).rgb;
    float landRaw = texData.r;
    float landMask = smoothstep(0.32, 0.54, landRaw);
    float relief = clamp((landRaw - 0.54) / 0.42, 0.0, 1.0);
    float coastShelf = texData.g;
    float cityDot = texData.b;

    // Subtle spherical lat/lon graticule every 30 degrees
    float latLine = abs(fract((lat * 6.0 / PI) + 0.5) - 0.5);
    float lonLine = abs(fract((lon * 6.0 / PI) + 0.5) - 0.5);
    float polarFade = smoothstep(0.08, 0.35, cos(lat));
    float grid = max(
      smoothstep(0.020, 0.005, latLine),
      smoothstep(0.020, 0.005, lonLine) * polarFade
    );

    // Realistic lighting (Lambertian diffuse + subtle ambient bounce)
    float ndl = dot(normal, lightDir);
    float diffuse = smoothstep(-0.28, 0.95, ndl);
    float shadow = 0.24 + 0.76 * diffuse;

    // Deep obsidian-slate ocean tones harmonized with #0B0B0D
    vec3 oceanDeep = vec3(0.036, 0.040, 0.052);
    vec3 oceanLit = vec3(0.078, 0.088, 0.110);
    vec3 oceanColor = mix(oceanDeep, oceanLit, diffuse);
    // Subtle continental shelf tint
    oceanColor += vec3(0.038, 0.040, 0.046) * coastShelf * (1.0 - landMask) * (0.45 + 0.55 * diffuse);

    // Subtle warm ocean specular highlight
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 34.0) * (1.0 - landMask);
    oceanColor += vec3(0.38, 0.34, 0.27) * spec * 0.34;

    // Refined matte graphite-bronze landmass tones
    vec3 landDark = vec3(0.105, 0.108, 0.116);
    vec3 landMid = vec3(0.185, 0.182, 0.178);
    vec3 landHigh = vec3(0.265, 0.254, 0.238);
    vec3 landColor = mix(landDark, mix(landMid, landHigh, relief), 0.35 + 0.65 * diffuse);

    // Delicate coastline rim blending warm slate with Champagne Gold
    vec3 coastTint = mix(vec3(0.50, 0.46, 0.40), vec3(0.839, 0.718, 0.478), 0.42 * diffuse + 0.14);
    float coastEdge = smoothstep(0.34, 0.78, coastShelf) * (0.28 + 0.42 * diffuse);

    vec3 surface = mix(oceanColor, landColor, landMask);
    surface += coastTint * coastEdge * 0.38;

    // Subtle graticule lines etched lightly into the sphere
    vec3 gridColor = mix(vec3(0.36, 0.33, 0.28), vec3(0.839, 0.718, 0.478), 0.34);
    surface += gridColor * grid * (0.045 + 0.05 * diffuse) * (1.0 - landMask * 0.35);

    // Subtle digital connectivity nodes on land interiors
    float nightBoost = mix(0.65, 1.0, diffuse);
    vec3 nodeTint = mix(vec3(0.839, 0.718, 0.478), vec3(0.969, 0.957, 0.929), 0.28);
    surface += nodeTint * cityDot * landMask * 0.46 * nightBoost;

    // Soft polar mist grounded in warm slate palette
    float polarMix = smoothstep(0.76, 0.98, abs(wy));
    surface = mix(surface, vec3(0.32, 0.31, 0.29) * shadow, polarMix * 0.30 * landMask);

    // Subtle inner Fresnel atmospheric rim
    float fresnel = pow(1.0 - z, 3.0);
    float rimSun = smoothstep(-0.35, 0.9, ndl);
    vec3 innerAtmo = mix(vec3(0.24, 0.22, 0.19), vec3(0.839, 0.718, 0.478), 0.38 * rimSun + 0.08);
    surface += innerAtmo * fresnel * (0.38 + 0.26 * rimSun);

    // Anti-aliased sphere edge blend over unified outer halo
    float edgeMask = smoothstep(1.0 + aa, 1.0 - aa, r);
    vec3 finalColor = mix(haloColor * haloAlpha, surface, edgeMask);
    float finalAlpha = mix(haloAlpha, 1.0, edgeMask);

    gl_FragColor = vec4(finalColor, finalAlpha);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createEarthProgram(gl) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

// Graceful Canvas 2D sphere fallback if WebGL is unavailable
function drawFallbackEarth(ctx, width, height, cx, cy, radius, viewLatRad, viewLonRad) {
  ctx.clearRect(0, 0, width, height);

  // Subtle outer atmospheric glow
  const outerGlow = ctx.createRadialGradient(cx, cy, radius * 0.88, cx, cy, radius * 1.24);
  outerGlow.addColorStop(0, 'rgba(214, 183, 122, 0.16)');
  outerGlow.addColorStop(0.45, 'rgba(120, 108, 88, 0.09)');
  outerGlow.addColorStop(1, 'rgba(11, 11, 13, 0)');
  ctx.fillStyle = outerGlow;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();

  // Deep obsidian-slate ocean sphere body
  const ocean = ctx.createRadialGradient(
    cx - radius * 0.34,
    cy - radius * 0.3,
    radius * 0.08,
    cx,
    cy,
    radius * 1.05
  );
  ocean.addColorStop(0, '#1D1E22');
  ocean.addColorStop(0.55, '#111216');
  ocean.addColorStop(1, '#08080A');
  ctx.fillStyle = ocean;
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  // Subtle latitude/longitude grid lines
  ctx.strokeStyle = 'rgba(214, 183, 122, 0.09)';
  ctx.lineWidth = 0.7;
  for (let lat = -60; lat <= 60; lat += 30) {
    ctx.beginPath();
    let drawing = false;
    for (let lon = -180; lon <= 180; lon += 6) {
      const c = rotateToCamera(latLonToVec3(lat, lon), viewLatRad, viewLonRad);
      if (c.z >= 0) {
        const pt = projectOrtho(c, radius, cx, cy);
        if (!drawing) {
          ctx.moveTo(pt.x, pt.y);
          drawing = true;
        } else {
          ctx.lineTo(pt.x, pt.y);
        }
      } else {
        drawing = false;
      }
    }
    ctx.stroke();
  }
  for (let lon = -180; lon < 180; lon += 30) {
    ctx.beginPath();
    let drawing = false;
    for (let lat = -84; lat <= 84; lat += 6) {
      const c = rotateToCamera(latLonToVec3(lat, lon), viewLatRad, viewLonRad);
      if (c.z >= 0) {
        const pt = projectOrtho(c, radius, cx, cy);
        if (!drawing) {
          ctx.moveTo(pt.x, pt.y);
          drawing = true;
        } else {
          ctx.lineTo(pt.x, pt.y);
        }
      } else {
        drawing = false;
      }
    }
    ctx.stroke();
  }

  // Front-facing continent coastlines
  ctx.strokeStyle = 'rgba(214, 183, 122, 0.52)';
  ctx.lineWidth = 1.1;
  for (const ring of LAND_POLYGONS) {
    ctx.beginPath();
    let drawing = false;
    for (let i = 0; i < ring.length; i++) {
      const c = rotateToCamera(latLonToVec3(ring[i][1], ring[i][0]), viewLatRad, viewLonRad);
      if (c.z >= 0) {
        const pt = projectOrtho(c, radius, cx, cy);
        if (!drawing) {
          ctx.moveTo(pt.x, pt.y);
          drawing = true;
        } else {
          ctx.lineTo(pt.x, pt.y);
        }
      } else {
        drawing = false;
      }
    }
    ctx.stroke();
  }

  // Subtle inner Fresnel highlight
  const rim = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius);
  rim.addColorStop(0, 'rgba(214, 183, 122, 0)');
  rim.addColorStop(0.85, 'rgba(166, 152, 128, 0.12)');
  rim.addColorStop(1, 'rgba(214, 183, 122, 0.32)');
  ctx.fillStyle = rim;
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  ctx.restore();
}

function CategoryIcon({ name }) {
  const props = {
    className: 'w-3.5 h-3.5 text-[#F7F4ED] shrink-0',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    viewBox: '0 0 24 24',
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'restaurant':
      return (
        <svg {...props}>
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
      );
    case 'fitness':
      return (
        <svg {...props}>
          <path d="M6.5 6.5v11" />
          <path d="M17.5 6.5v11" />
          <path d="M3 9.5v5" />
          <path d="M21 9.5v5" />
          <path d="M6.5 12h11" />
        </svg>
      );
    case 'healthcare':
      return (
        <svg {...props}>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M12 8v5" />
          <path d="M9.5 10.5h5" />
        </svg>
      );
    case 'retail':
      return (
        <svg {...props}>
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      );
    case 'startup':
      return (
        <svg {...props}>
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
      );
    case 'business':
      return (
        <svg {...props}>
          <rect width="16" height="20" x="4" y="2" rx="2" />
          <path d="M9 22v-4h6v4" />
          <path d="M8 6h.01" />
          <path d="M16 6h.01" />
          <path d="M12 6h.01" />
          <path d="M12 10h.01" />
          <path d="M12 14h.01" />
          <path d="M16 10h.01" />
          <path d="M16 14h.01" />
          <path d="M8 10h.01" />
          <path d="M8 14h.01" />
        </svg>
      );
    case 'local':
    default:
      return (
        <svg {...props}>
          <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
          <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
          <path d="M2 7h20" />
        </svg>
      );
  }
}

function formatCoord(latDeg, lonDeg) {
  const latDir = latDeg >= 0 ? 'N' : 'S';
  const lonNorm = ((((lonDeg + 180) % 360) + 360) % 360) - 180;
  const lonDir = lonNorm >= 0 ? 'E' : 'W';
  const latStr = String(Math.abs(Math.round(latDeg))).padStart(2, '0');
  const lonStr = String(Math.abs(Math.round(lonNorm))).padStart(3, '0');
  return `${latStr}°${latDir} // ${lonStr}°${lonDir}`;
}

function getTierFromWidth(w) {
  if (w >= 1024) return 'desktop';
  if (w >= 640) return 'tablet';
  return 'mobile';
}

function HeroGlobe({ stageRef, compact = false }) {
  const canvasRef = useRef(null);
  const svgRef = useRef(null);
  const orbitRef = useRef(null);
  const coordRef = useRef(null);

  const markerNodeRefs = useRef([]);
  const markerCardRefs = useRef([]);
  const leaderLineRefs = useRef([]);
  const arcPathRefs = useRef([]);
  const pulseTrailRefs = useRef([]);
  const pulseHeadRefs = useRef([]);
  const pulseHaloRefs = useRef([]);

  const [tier, setTier] = useState(() =>
    typeof window !== 'undefined' ? getTierFromWidth(window.innerWidth) : 'desktop'
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMotionChange);

    const onResizeTier = () => setTier(getTierFromWidth(window.innerWidth));
    window.addEventListener('resize', onResizeTier);

    return () => {
      mq.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', onResizeTier);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const isMobile = tier === 'mobile';
    const dprCap = isMobile ? 1.5 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap);

    // Precompute marker 3D vectors & great-circle arc point arrays once
    const markerVecs = NETWORK_MARKERS.map((m) => latLonToVec3(m.lat, m.lon));
    const markerById = new Map(NETWORK_MARKERS.map((m, i) => [m.id, markerVecs[i]]));
    const arcSegments = isMobile ? 28 : 40;
    const arcCurves = NETWORK_ARCS.map((arc) =>
      buildArcPoints3D(markerById.get(arc.from), markerById.get(arc.to), arc.altitude, arcSegments)
    );

    // Delicate orbital ring points around the Earth
    const orbitPts = Array.from({ length: 72 }, (_, i) => {
      const a = (i / 72) * Math.PI * 2;
      return {
        x: Math.cos(a) * 1.17,
        y: Math.sin(a) * 0.14,
        z: Math.sin(a) * 1.17,
      };
    });

    // Attempt WebGL first on the single existing canvas; gracefully fall back to 2D Canvas
    let gl = null;
    let program = null;
    let quadBuffer = null;
    let earthTexture = null;
    let uniforms = null;
    let ctx2d = null;
    let isWebGL = false;
    let contextLost = false;

    const textureWidth = isMobile ? 512 : 1024;
    const textureHeight = isMobile ? 256 : 512;

    try {
      gl = canvas.getContext('webgl', {
        alpha: true,
        antialias: true,
        premultipliedAlpha: true,
        powerPreference: isMobile ? 'low-power' : 'default',
      });
    } catch {
      gl = null;
    }

    if (gl) {
      program = createEarthProgram(gl);
      const texPack = buildEarthDataTexture(textureWidth, textureHeight);
      if (program && texPack) {
        isWebGL = true;
        gl.useProgram(program);

        quadBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
          gl.STATIC_DRAW
        );
        const aPos = gl.getAttribLocation(program, 'aPos');
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        earthTexture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, earthTexture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texPack.canvas);

        uniforms = {
          resolution: gl.getUniformLocation(program, 'uResolution'),
          center: gl.getUniformLocation(program, 'uCenter'),
          radius: gl.getUniformLocation(program, 'uRadius'),
          sinP: gl.getUniformLocation(program, 'uSinP'),
          cosP: gl.getUniformLocation(program, 'uCosP'),
          sinY: gl.getUniformLocation(program, 'uSinY'),
          cosY: gl.getUniformLocation(program, 'uCosY'),
          tex: gl.getUniformLocation(program, 'uEarthTex'),
        };
        gl.uniform1i(uniforms.tex, 0);
        gl.clearColor(0, 0, 0, 0);
      }
    }

    if (!isWebGL) {
      ctx2d = canvas.getContext('2d');
    }

    const handleContextLost = (e) => {
      e.preventDefault();
      contextLost = true;
    };
    const handleContextRestored = () => {
      contextLost = false;
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    let width = 0;
    let height = 0;
    let disposed = false;
    let hasInitialized = false;

    function resize() {
      const rect = stage.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      if (isWebGL && gl) {
        gl.viewport(0, 0, canvas.width, canvas.height);
      } else if (ctx2d) {
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      if (svgRef.current) {
        svgRef.current.setAttribute('viewBox', `0 0 ${width} ${height}`);
      }
      // Redraw synchronously once after resize when no animation loop runs (reduced motion)
      if (hasInitialized && reducedMotion && !disposed) {
        drawFrame(performance.now());
      }
    }

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);

    // Rotation & smooth pointer parallax / subtle drag state
    let autoLon = INITIAL_VIEW.lonDeg * DEG2RAD;
    const baseLat = INITIAL_VIEW.latDeg * DEG2RAD;
    let targetMouseLon = 0;
    let targetMouseLat = 0;
    let smoothMouseLon = 0;
    let smoothMouseLat = 0;
    let dragOffsetLon = 0;
    let dragOffsetLat = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartLon = 0;
    let dragStartLat = 0;

    const handleMouseMove = (e) => {
      if (reducedMotion) return;
      const rect = stage.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragOffsetLon = dragStartLon - dx * 0.006;
        dragOffsetLat = Math.max(-0.55, Math.min(0.55, dragStartLat + dy * 0.0045));
        return;
      }
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetMouseLon = nx * 0.24;
      targetMouseLat = -ny * 0.16;
    };

    const handleMouseLeave = () => {
      targetMouseLon = 0;
      targetMouseLat = 0;
      isDragging = false;
    };

    const handlePointerDown = (e) => {
      if (reducedMotion || e.pointerType === 'touch') return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragStartLon = dragOffsetLon;
      dragStartLat = dragOffsetLat;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    stage.addEventListener('mousemove', handleMouseMove);
    stage.addEventListener('mouseleave', handleMouseLeave);
    stage.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    let rafId = 0;
    let startTime = performance.now();
    let lastTime = startTime;
    let lastCoordUpdate = 0;

    function buildVisiblePath(pts3D, viewLatRad, viewLonRad, radius, cx, cy) {
      let d = '';
      let penDown = false;
      for (let i = 0; i < pts3D.length; i++) {
        const cam = rotateToCamera(pts3D[i], viewLatRad, viewLonRad);
        if (isOccludedBySphere(cam)) {
          penDown = false;
          continue;
        }
        const pt = projectOrtho(cam, radius, cx, cy);
        if (!penDown) {
          d += `M${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
          penDown = true;
        } else {
          d += `L${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
        }
      }
      return d;
    }

    function sampleArcAt(pts3D, t, viewLatRad, viewLonRad, radius, cx, cy) {
      const f = Math.max(0, Math.min(1, t)) * (pts3D.length - 1);
      const i0 = Math.floor(f);
      const i1 = Math.min(pts3D.length - 1, i0 + 1);
      const frac = f - i0;
      const a = pts3D[i0];
      const b = pts3D[i1];
      const interp = {
        x: a.x + (b.x - a.x) * frac,
        y: a.y + (b.y - a.y) * frac,
        z: a.z + (b.z - a.z) * frac,
      };
      const cam = rotateToCamera(interp, viewLatRad, viewLonRad);
      if (isOccludedBySphere(cam)) return null;
      return { ...projectOrtho(cam, radius, cx, cy), camZ: cam.z };
    }

    function drawFrame(now) {
      if (disposed || width <= 1 || height <= 1) return;

      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      if (!reducedMotion && !isDragging) {
        // Calm, steady rotation (~1 full turn every ~58 seconds)
        autoLon += dt * 0.108;
      }

      if (!reducedMotion) {
        smoothMouseLon += (targetMouseLon - smoothMouseLon) * 0.06;
        smoothMouseLat += (targetMouseLat - smoothMouseLat) * 0.06;
      }

      const viewLonRad = autoLon + dragOffsetLon + smoothMouseLon;
      const viewLatRad = Math.max(
        -0.55,
        Math.min(0.68, baseLat + dragOffsetLat + smoothMouseLat)
      );

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * (compact ? 0.41 : isMobile ? 0.355 : 0.34);

      // 1. Render realistic 3D Earth on the single canvas
      if (isWebGL && gl && !contextLost) {
        const yaw = -viewLonRad;
        const pitch = viewLatRad;
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
        // WebGL origin is bottom-left; cy mirrors SVG's top-left origin
        gl.uniform2f(uniforms.center, cx * dpr, (height - cy) * dpr);
        gl.uniform1f(uniforms.radius, radius * dpr);
        gl.uniform1f(uniforms.sinP, Math.sin(pitch));
        gl.uniform1f(uniforms.cosP, Math.cos(pitch));
        gl.uniform1f(uniforms.sinY, Math.sin(yaw));
        gl.uniform1f(uniforms.cosY, Math.cos(yaw));
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      } else if (ctx2d) {
        drawFallbackEarth(ctx2d, width, height, cx, cy, radius, viewLatRad, viewLonRad);
      }

      // 2. Update subtle tilted orbital ring
      if (orbitRef.current) {
        const orbitD = buildVisiblePath(orbitPts, viewLatRad + 0.12, viewLonRad * 0.35, radius, cx, cy);
        orbitRef.current.setAttribute('d', orbitD);
      }

      // 3. Update curved great-circle network arcs & traveling electric-lime light pulses
      NETWORK_ARCS.forEach((arc, idx) => {
        const pathEl = arcPathRefs.current[idx];
        const trailEl = pulseTrailRefs.current[idx];
        const headEl = pulseHeadRefs.current[idx];
        const haloEl = pulseHaloRefs.current[idx];
        if (!pathEl) return;

        const visible = isVisibleForTier(arc.tier, tier);
        if (!visible) {
          pathEl.setAttribute('d', '');
          if (trailEl) trailEl.setAttribute('d', '');
          if (headEl) headEl.setAttribute('opacity', '0');
          if (haloEl) haloEl.setAttribute('opacity', '0');
          return;
        }

        const curve = arcCurves[idx];
        const d = buildVisiblePath(curve, viewLatRad, viewLonRad, radius, cx, cy);
        pathEl.setAttribute('d', d);

        if (trailEl && headEl && haloEl) {
          const headT = reducedMotion ? 0.5 : (elapsed * arc.speed + idx * 0.27) % 1;
          const headPt = sampleArcAt(curve, headT, viewLatRad, viewLonRad, radius, cx, cy);
          if (!headPt) {
            trailEl.setAttribute('d', '');
            headEl.setAttribute('opacity', '0');
            haloEl.setAttribute('opacity', '0');
          } else {
            // Subtle glowing pulse tail behind the head
            let trailD = '';
            const steps = reducedMotion ? 0 : 7;
            if (steps > 0) {
              let started = false;
              for (let s = steps; s >= 0; s--) {
                const st = headT - (s / steps) * 0.18;
                if (st < 0) continue;
                const sp = sampleArcAt(curve, st, viewLatRad, viewLonRad, radius, cx, cy);
                if (!sp) {
                  started = false;
                  continue;
                }
                if (!started) {
                  trailD += `M${sp.x.toFixed(1)},${sp.y.toFixed(1)}`;
                  started = true;
                } else {
                  trailD += `L${sp.x.toFixed(1)},${sp.y.toFixed(1)}`;
                }
              }
            }
            const edgeFade = Math.max(0.25, Math.min(1, 0.55 + headPt.camZ * 0.65));
            trailEl.setAttribute('d', trailD);
            trailEl.setAttribute('opacity', reducedMotion ? '0' : (edgeFade * 0.92).toFixed(2));
            headEl.setAttribute('cx', headPt.x.toFixed(1));
            headEl.setAttribute('cy', headPt.y.toFixed(1));
            headEl.setAttribute('opacity', (reducedMotion ? 0.65 : edgeFade).toFixed(2));
            haloEl.setAttribute('cx', headPt.x.toFixed(1));
            haloEl.setAttribute('cy', headPt.y.toFixed(1));
            haloEl.setAttribute('opacity', (edgeFade * 0.55).toFixed(2));
          }
        }
      });

      // 4. Project marker nodes and compute clean, non-overlapping floating card positions
      const activeCards = [];
      NETWORK_MARKERS.forEach((m, idx) => {
        const nodeEl = markerNodeRefs.current[idx];
        const cardEl = markerCardRefs.current[idx];
        const lineEl = leaderLineRefs.current[idx];
        if (!nodeEl || !cardEl || !lineEl) return;

        if (!isVisibleForTier(m.tier, tier)) {
          nodeEl.style.opacity = '0';
          cardEl.style.opacity = '0';
          lineEl.setAttribute('opacity', '0');
          return;
        }

        const cam = rotateToCamera(markerVecs[idx], viewLatRad, viewLonRad);
        const pt = projectOrtho(cam, radius, cx, cy);

        // Smooth fade as markers rotate past the horizon limb
        const nodeVis = Math.max(0, Math.min(1, (cam.z - 0.02) / 0.16));
        const cardVis = compact ? 0 : Math.max(0, Math.min(1, (cam.z - 0.18) / 0.24));

        nodeEl.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        nodeEl.style.opacity = nodeVis.toFixed(2);

        if (cardVis <= 0.02) {
          cardEl.style.opacity = '0';
          lineEl.setAttribute('opacity', '0');
          return;
        }

        const bob = reducedMotion ? 0 : Math.sin(elapsed * 1.45 + m.phase) * 3.5;
        const cardW = isMobile ? 104 : tier === 'tablet' ? 148 : 168;
        const cardH = isMobile ? 26 : 30;
        const outDirX = pt.x >= cx ? 1 : -1;
        const outDirY = pt.y >= cy ? 1 : -1;

        const baseOffsetX = isMobile ? outDirX * 14 : m.cardOffset.x + outDirX * 22;
        const baseOffsetY = isMobile ? outDirY * 22 : m.cardOffset.y + outDirY * 8;

        let cardX = pt.x + baseOffsetX;
        let cardY = pt.y + baseOffsetY + bob;

        // Keep floating cards neatly inside #heroStage away from HUD edge labels
        const padX = isMobile ? 10 : 14;
        const minY = isMobile ? 36 : 42;
        const maxY = height - (isMobile ? 38 : 44);
        cardX = Math.max(padX + cardW * 0.5, Math.min(width - padX - cardW * 0.5, cardX));
        cardY = Math.max(minY + cardH * 0.5, Math.min(maxY - cardH * 0.5, cardY));

        activeCards.push({ idx, pt, cardX, cardY, cardW, cardH, cardVis, cardEl, lineEl });
      });

      // Simple one-pass pairwise separation so floating cards never collide during rotation
      for (let i = 0; i < activeCards.length; i++) {
        for (let j = i + 1; j < activeCards.length; j++) {
          const a = activeCards[i];
          const b = activeCards[j];
          const overlapX = (a.cardW + b.cardW) * 0.5 + 8 - Math.abs(a.cardX - b.cardX);
          const overlapY = (a.cardH + b.cardH) * 0.5 + 8 - Math.abs(a.cardY - b.cardY);
          if (overlapX > 0 && overlapY > 0) {
            const push = overlapY * 0.52;
            const sign = a.cardY <= b.cardY ? -1 : 1;
            const minY = isMobile ? 36 : 42;
            const maxY = height - (isMobile ? 38 : 44);
            a.cardY = Math.max(minY + a.cardH * 0.5, Math.min(maxY - a.cardH * 0.5, a.cardY + sign * push));
            b.cardY = Math.max(minY + b.cardH * 0.5, Math.min(maxY - b.cardH * 0.5, b.cardY - sign * push));
          }
        }
      }

      activeCards.forEach((c) => {
        const scale = 0.92 + c.cardVis * 0.08;
        c.cardEl.style.transform = `translate3d(${c.cardX.toFixed(1)}px, ${c.cardY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        c.cardEl.style.opacity = c.cardVis.toFixed(2);

        c.lineEl.setAttribute('x1', c.pt.x.toFixed(1));
        c.lineEl.setAttribute('y1', c.pt.y.toFixed(1));
        c.lineEl.setAttribute('x2', c.cardX.toFixed(1));
        c.lineEl.setAttribute('y2', c.cardY.toFixed(1));
        c.lineEl.setAttribute('opacity', (c.cardVis * 0.62).toFixed(2));
      });

      // 5. Update coordinate HUD readout (throttled ~6Hz to avoid layout churn)
      if (coordRef.current && !compact && now - lastCoordUpdate > 160) {
        coordRef.current.textContent = formatCoord(viewLatRad * RAD2DEG, viewLonRad * RAD2DEG);
        lastCoordUpdate = now;
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    // Draw first frame immediately (serves as the complete static view under reduced motion)
    drawFrame(performance.now());
    hasInitialized = true;

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      stage.removeEventListener('mousemove', handleMouseMove);
      stage.removeEventListener('mouseleave', handleMouseLeave);
      stage.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      if (isWebGL && gl) {
        if (earthTexture) gl.deleteTexture(earthTexture);
        if (quadBuffer) gl.deleteBuffer(quadBuffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, [stageRef, tier, reducedMotion, compact]);

  return (
    <div className="relative w-full h-full">
      {/* Live coordinate HUD readout */}
      {!compact && (
        <div
          ref={coordRef}
          className="pointer-events-none absolute bottom-4 left-6 z-30 font-mono text-[10px] tracking-[0.14em] text-[#A6A19A]/80"
        >
          {formatCoord(INITIAL_VIEW.latDeg, INITIAL_VIEW.lonDeg)}
        </div>
      )}

      {/* Single 3D Earth Canvas (WebGL with automatic 2D Canvas fallback) */}
      <canvas
        id="network3DCanvas"
        ref={canvasRef}
        aria-label="Interactive 3D Network Earth showing global connectivity across business categories"
        className={`w-full h-full block ${reducedMotion ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'}`}
      />

      {/* Synchronized SVG Layer: Orbital ring, great-circle network arcs, light pulses & leader lines */}
      <svg
        ref={svgRef}
        className="pointer-events-none absolute inset-0 w-full h-full z-10 overflow-hidden"
        aria-hidden="true"
      >
        <defs>
          <filter id="goldPulseGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle tilted dashed orbital arc */}
        <path
          ref={orbitRef}
          fill="none"
          stroke="rgba(214, 183, 122, 0.22)"
          strokeWidth="0.9"
          strokeDasharray="3 6"
        />

        {/* Curved Champagne Gold network connection arcs */}
        {NETWORK_ARCS.map((arc, idx) => (
          <path
            key={`${arc.from}-${arc.to}`}
            ref={(el) => {
              arcPathRefs.current[idx] = el;
            }}
            fill="none"
            stroke="rgba(214, 183, 122, 0.42)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        ))}

        {/* Traveling light pulse tails + bright warm-white cores */}
        {NETWORK_ARCS.map((arc, idx) => (
          <g key={`pulse-${arc.from}-${arc.to}`}>
            <path
              ref={(el) => {
                pulseTrailRefs.current[idx] = el;
              }}
              fill="none"
              stroke="#E8D5A8"
              strokeWidth="1.7"
              strokeLinecap="round"
              opacity="0"
            />
            <circle
              ref={(el) => {
                pulseHaloRefs.current[idx] = el;
              }}
              r="5.5"
              fill="rgba(214, 183, 122, 0.30)"
              opacity="0"
            />
            <circle
              ref={(el) => {
                pulseHeadRefs.current[idx] = el;
              }}
              r="2.0"
              fill="#F7F4ED"
              filter="url(#goldPulseGlow)"
              opacity="0"
            />
          </g>
        ))}

        {/* Thin connector lines tethering markers to floating category cards */}
        {NETWORK_MARKERS.map((m, idx) => (
          <line
            key={`leader-${m.id}`}
            ref={(el) => {
              leaderLineRefs.current[idx] = el;
            }}
            stroke="rgba(214, 183, 122, 0.40)"
            strokeWidth="0.85"
            strokeDasharray="2 2.5"
            opacity="0"
          />
        ))}
      </svg>

      {/* Surface Glowing Marker Nodes */}
      <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
        {NETWORK_MARKERS.map((m, idx) => (
          <div
            key={`node-${m.id}`}
            ref={(el) => {
              markerNodeRefs.current[idx] = el;
            }}
            style={{ opacity: 0, willChange: 'transform, opacity' }}
            className="absolute top-0 left-0"
          >
            <span
              className={`globe-node-pulse absolute top-1/2 left-1/2 ${compact ? 'w-2.5 h-2.5' : 'w-4 h-4'} rounded-full border border-[#D6B77A]/80`}
              style={{ animationDelay: `${(idx * 0.42).toFixed(2)}s` }}
            />
            <span className={`relative block ${compact ? 'w-1.5 h-1.5' : 'w-2.5 h-2.5'} rounded-full bg-[#D6B77A] shadow-[0_0_10px_rgba(214,183,122,0.75)] ring-1 ring-[#F7F4ED]/65`} />
            <span className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${compact ? 'w-0.5 h-0.5' : 'w-1 h-1'} rounded-full bg-[#F7F4ED]`} />
          </div>
        ))}
      </div>

      {/* Floating Generic Business-Category Icon Cards (Illustrative Only) */}
      <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
        {NETWORK_MARKERS.map((m, idx) => (
          <div
            key={`card-${m.id}`}
            ref={(el) => {
              markerCardRefs.current[idx] = el;
            }}
            style={{ opacity: 0, willChange: 'transform, opacity' }}
            className="absolute top-0 left-0 inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg bg-[#0B0B0D]/88 backdrop-blur-md border border-[rgba(214,183,122,0.28)] shadow-[0_12px_30px_-12px_rgba(0,0,0,0.92)] whitespace-nowrap"
          >
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-[#D6B77A]/12 border border-[rgba(214,183,122,0.28)] shrink-0">
              <CategoryIcon name={m.icon} />
            </span>
            <span className="font-mono text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.04em] text-[#F7F4ED]">
              {tier === 'mobile' ? m.shortLabel : m.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HeroGlobe;
