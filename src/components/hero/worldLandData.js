// Simplified real-world landmass outlines ([longitude, latitude] in degrees)
// Used locally to rasterize an offline equirectangular Earth texture with zero external requests.

export const LAND_POLYGONS = [
  // North America (incl. Alaska, Hudson Bay, Florida, Yucatan, Central America)
  [
    [-168, 66], [-162, 70], [-152, 71], [-140, 70], [-128, 70], [-115, 69],
    [-100, 68], [-94, 65], [-93, 59], [-86, 56], [-79, 51], [-78, 56],
    [-77, 62], [-66, 60], [-60, 55], [-55, 52], [-60, 47], [-66, 45],
    [-70, 43], [-71, 41], [-74, 40.5], [-76, 37], [-75.5, 35], [-79, 33],
    [-81, 30], [-80.1, 25.5], [-81.5, 25.2], [-82.5, 28], [-84, 30],
    [-89, 29.5], [-94, 29.5], [-97, 26], [-96.5, 21.5], [-94, 18.5],
    [-90.5, 19.5], [-90, 21.5], [-87, 21.5], [-88, 17], [-84, 15.5],
    [-83, 12], [-82.5, 9.2], [-79, 9.2], [-77.5, 8], [-78.5, 7],
    [-81, 8.2], [-84, 9.5], [-87, 13], [-92, 14.5], [-96, 15.8],
    [-104, 19], [-107, 23], [-110, 27], [-113, 31], [-114, 28],
    [-110, 23.2], [-112, 24.5], [-115, 29], [-117.2, 32.5], [-120.5, 34.5],
    [-122.5, 37.8], [-124.2, 41], [-124, 46], [-123, 49], [-128, 52],
    [-132, 56], [-138, 59], [-146, 61], [-152, 59], [-158, 56.5],
    [-163, 55], [-161, 58], [-166, 60.5], [-164, 63], [-168, 66],
  ],
  // Baffin Island & Canadian Arctic Archipelago
  [[-86, 73], [-74, 72], [-63, 66], [-65, 62], [-73, 64], [-80, 69], [-86, 73]],
  [[-122, 74], [-108, 75], [-95, 74], [-102, 70], [-115, 70], [-122, 74]],
  // Greenland
  [
    [-51, 60], [-44, 60], [-38, 65], [-26, 68], [-21, 74], [-18, 79],
    [-25, 82], [-38, 83], [-52, 82], [-66, 79], [-72, 76], [-60, 74],
    [-54, 70], [-52, 65], [-51, 60],
  ],
  // Cuba
  [[-84.8, 22], [-81, 23.1], [-77.5, 21.8], [-74.3, 20.2], [-76, 19.9], [-80, 21.7], [-84.8, 22]],
  // Hispaniola
  [[-74.2, 18.5], [-71.5, 19.8], [-68.4, 18.6], [-71, 17.8], [-74.2, 18.5]],
  // South America
  [
    [-77.5, 8], [-75, 10.8], [-71, 12], [-67, 10.5], [-61, 10],
    [-56, 6], [-51, 2], [-49, -1], [-43, -2.5], [-38, -3.5],
    [-35, -6], [-34.8, -8.5], [-38.5, -13], [-39.5, -18], [-41, -22],
    [-44, -23.2], [-48.5, -26], [-51, -30], [-53.5, -34], [-58, -36],
    [-60, -39], [-65, -42], [-66, -47], [-68.5, -52], [-67, -55.2],
    [-71, -55], [-74, -50], [-74, -44], [-72, -37], [-71.5, -30],
    [-70.5, -20], [-74, -16], [-79, -10], [-81.2, -4.5], [-80, 0],
    [-78, 3], [-77.5, 8],
  ],
  // Iceland
  [[-24, 65], [-21, 66.2], [-15, 66.2], [-13.8, 64.5], [-19, 63.5], [-24, 65]],
  // Great Britain
  [[-5.5, 50.2], [-2, 50.6], [1.4, 51.3], [1.7, 52.8], [-0.5, 54.6], [-2, 57.6], [-5, 58.6], [-5.8, 55.8], [-3.2, 53.3], [-5, 51.5], [-5.5, 50.2]],
  // Ireland
  [[-10, 51.7], [-6.2, 52.2], [-5.6, 54.5], [-8, 55.3], [-10, 53.8], [-10, 51.7]],
  // Eurasia (Continental Europe, Scandinavia, Middle East, India, SE Asia, China, Siberia)
  [
    [-9.4, 37], [-9.2, 41], [-9, 43.2], [-2, 43.5], [-4.5, 48],
    [2, 51], [6, 53.3], [9, 54.5], [8.5, 57], [10.5, 57.5],
    [12, 55.5], [10.8, 59], [5.5, 59], [5, 62], [10, 65],
    [15, 68.5], [22, 70.5], [29, 71], [31, 69], [28, 66],
    [21, 65.5], [18, 62], [18.5, 59.5], [14, 56], [15, 54.5],
    [20, 55], [24, 57], [28, 60], [31, 60], [33, 66],
    [40, 67], [46, 68], [58, 69], [68, 72], [80, 72],
    [95, 75], [108, 77], [122, 73], [136, 72], [150, 71],
    [166, 69], [178, 66], [170, 60], [162, 58], [158, 51.5],
    [156, 57], [144, 59.5], [138, 54], [141, 49], [136, 44],
    [131, 42.5], [129, 36.5], [126.5, 34.5], [125, 39], [121, 40],
    [118, 38], [122, 37], [120, 34], [122, 31], [120, 26],
    [114, 22], [108, 21.5], [106, 18], [109, 13], [105, 9],
    [101, 13], [100.5, 7], [103.8, 1.3], [101.2, 3], [98.5, 9],
    [97, 16], [92.5, 21.5], [88, 22], [85, 19.5], [80.2, 13],
    [77.5, 8], [75, 12], [72.6, 19], [69.5, 22.5], [66.5, 25],
    [60, 25.5], [56, 27], [50, 29.5], [48, 29], [51, 26],
    [56.2, 26.2], [59.8, 22.5], [53, 16.5], [44, 12.6], [42.5, 16],
    [39, 21.5], [35, 28], [32.6, 30], [34.5, 31.5], [36, 35.5],
    [35.5, 36.8], [28, 36.5], [26.2, 39.5], [29, 41], [27.5, 42.5],
    [30, 46], [35, 45.5], [39, 47], [41, 41.5], [36, 42],
    [31, 41.2], [26, 40.5], [24, 38], [22, 37], [20, 40],
    [16, 43.5], [13.5, 45.5], [14, 42], [18, 40.2], [16, 38],
    [12.5, 41.5], [9, 44.3], [5, 43.5], [3, 42], [0, 39],
    [-2, 36.7], [-5.5, 36], [-9.4, 37],
  ],
  // Sicily & Sardinia/Corsica
  [[12.5, 38], [15.5, 38.2], [15, 36.8], [12.5, 37.6], [12.5, 38]],
  [[8.4, 41], [9.6, 41.2], [9.5, 39], [8.4, 39.2], [8.4, 41]],
  // Sri Lanka
  [[79.7, 9.6], [81.8, 7.6], [80.6, 5.9], [79.8, 7], [79.7, 9.6]],
  // Africa
  [
    [-5.8, 35.8], [0, 35.8], [7, 37], [11, 37], [11, 33.5],
    [15, 32], [20, 32.5], [25, 31.8], [32.3, 31.2], [33.8, 28],
    [36.5, 22], [39, 17], [43, 12], [51, 11.8], [49, 7],
    [42, -1], [40.5, -10], [40.5, -16], [35, -20], [35.5, -24],
    [32, -28], [28, -33], [22, -34.2], [18.4, -34.3], [17.5, -31],
    [15, -26], [12, -17], [13.2, -10], [11, -3], [9.2, 3.5],
    [4, 4.5], [0, 5.5], [-4, 5], [-8, 4.5], [-13, 9],
    [-17.4, 14.7], [-16.2, 19], [-16, 22], [-12, 27], [-9.5, 31],
    [-5.8, 35.8],
  ],
  // Madagascar
  [[49.2, -12], [50.4, -15], [47.5, -24.8], [44.2, -25.2], [44.5, -20], [46.5, -15.5], [49.2, -12]],
  // Japan (Honshu / Hokkaido)
  [[130.5, 31.2], [132.5, 33.5], [136.5, 34.5], [140.8, 35.7], [141.8, 39], [140.5, 41.2], [139, 39], [136.5, 36.8], [131.5, 34.2], [130.5, 31.2]],
  [[140.5, 42], [143.5, 42.2], [145.5, 44], [142, 45.2], [140.5, 42]],
  // Taiwan
  [[120.2, 22], [121.8, 22.8], [121.6, 25.1], [120.2, 23.6], [120.2, 22]],
  // Philippines (Luzon + Mindanao)
  [[120.2, 14], [122.5, 13.5], [122.8, 17.5], [121, 18.6], [119.8, 16.5], [120.2, 14]],
  [[122.8, 7], [126.2, 6.2], [126, 9.2], [123.6, 8.8], [122.8, 7]],
  // Sumatra
  [[95.4, 5.5], [99, 2.5], [103.5, -1], [105.8, -5.8], [103.2, -5], [98.5, 0], [95.4, 5.5]],
  // Java
  [[106, -6.2], [110.5, -6.6], [114.5, -8.3], [111.5, -8.5], [106.5, -7.4], [106, -6.2]],
  // Borneo
  [[109, 1.5], [114.5, 5], [118.5, 6], [118.8, 1.5], [116, -3.5], [111, -3.2], [109, 1.5]],
  // Sulawesi
  [[119, -5.2], [121.5, -4], [123.5, -1.5], [124.8, 1.3], [120.5, 0.7], [119, -2.5], [119, -5.2]],
  // New Guinea
  [[132, -2], [137, -1.8], [142, -3.5], [148, -6.5], [150.5, -10], [145, -8.2], [138, -8.2], [132.5, -4.2], [132, -2]],
  // Australia
  [
    [114, -22], [119, -20.5], [124, -17], [129, -14.2], [132, -11.5],
    [136.5, -12.5], [137.5, -15.5], [141, -16], [142.5, -10.8], [145.5, -15.5],
    [149.5, -21], [153.5, -28], [151.3, -34], [149.8, -37.5], [144.8, -38.5],
    [139, -36], [135, -34.5], [129, -31.8], [121.5, -34], [115, -34.2],
    [114.5, -28.5], [114, -22],
  ],
  // Tasmania
  [[144.8, -40.8], [148.2, -41], [147.3, -43.4], [145.4, -42.8], [144.8, -40.8]],
  // New Zealand (North & South Islands)
  [[172.8, -34.5], [175, -37.5], [178.2, -38], [175.5, -41.2], [174, -39.5], [172.8, -34.5]],
  [[172.5, -41], [174, -42.5], [170.8, -46], [167, -45.5], [169.5, -43], [172.5, -41]],
  // Antarctica (subtle polar cap along southern rim)
  [
    [-180, -90], [-180, -73], [-150, -75], [-120, -73], [-90, -72],
    [-62, -64], [-55, -67], [-30, -73], [0, -70], [35, -69],
    [70, -68], [105, -66.5], [140, -67], [165, -71], [180, -74], [180, -90],
  ],
];

// One-pass Chaikin smoothing keeps continents organic while preserving recognizable capes
function smoothRing(ring) {
  if (ring.length < 5) return ring;
  const out = [];
  for (let i = 0; i < ring.length - 1; i++) {
    const a = ring[i];
    const b = ring[i + 1];
    // Never interpolate across the antimeridian jump
    if (Math.abs(a[0] - b[0]) > 180) {
      out.push(a);
      continue;
    }
    out.push([a[0] * 0.78 + b[0] * 0.22, a[1] * 0.78 + b[1] * 0.22]);
    out.push([a[0] * 0.22 + b[0] * 0.78, a[1] * 0.22 + b[1] * 0.78]);
  }
  out.push(out[0]);
  return out;
}

function tracePolygon(ctx, ring, w, h) {
  ctx.beginPath();
  for (let i = 0; i < ring.length; i++) {
    const [lon, lat] = ring[i];
    const x = ((lon + 180) / 360) * w;
    const y = ((90 - lat) / 180) * h;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

// Deterministic pseudo-random helper so digital city-light stipples stay consistent across renders
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates an equirectangular RGBA texture canvas for the 3D Earth shader.
 * - R: land mask / elevation nuance (0 = deep ocean, 0.2..1.0 = land + subtle interior relief)
 * - G: continental shelf & coastline highlight intensity
 * - B: subtle digital node / city-light speckles on land interiors
 * - A: 255
 */
export function buildEarthDataTexture(width = 1024, height = 512) {
  // 1. Rasterize land silhouette mask on an offscreen canvas
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = width;
  maskCanvas.height = height;
  const mctx = maskCanvas.getContext('2d');
  if (!mctx) return null;

  mctx.fillStyle = '#000000';
  mctx.fillRect(0, 0, width, height);

  const smoothed = LAND_POLYGONS.map((ring, idx) =>
    idx === LAND_POLYGONS.length - 1 ? ring : smoothRing(ring)
  );

  // Subtle continental shelf blur in green channel
  const shelfCanvas = document.createElement('canvas');
  shelfCanvas.width = width;
  shelfCanvas.height = height;
  const sctx = shelfCanvas.getContext('2d');
  if (sctx) {
    sctx.fillStyle = '#000000';
    sctx.fillRect(0, 0, width, height);
    sctx.filter = `blur(${Math.max(3, Math.round(width / 170))}px)`;
    sctx.fillStyle = '#FFFFFF';
    for (const ring of smoothed) {
      tracePolygon(sctx, ring, width, height);
      sctx.fill();
    }
    sctx.filter = 'none';
  }

  // Crisp land mask
  mctx.fillStyle = '#FFFFFF';
  for (const ring of smoothed) {
    tracePolygon(mctx, ring, width, height);
    mctx.fill();
  }

  // Crisp coastline edge ring
  const edgeCanvas = document.createElement('canvas');
  edgeCanvas.width = width;
  edgeCanvas.height = height;
  const ectx = edgeCanvas.getContext('2d');
  if (ectx) {
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, width, height);
    ectx.strokeStyle = '#FFFFFF';
    ectx.lineWidth = Math.max(1.2, width / 640);
    ectx.lineJoin = 'round';
    for (const ring of smoothed) {
      tracePolygon(ectx, ring, width, height);
      ectx.stroke();
    }
  }

  const landData = mctx.getImageData(0, 0, width, height).data;
  const shelfData = sctx ? sctx.getImageData(0, 0, width, height).data : landData;
  const edgeData = ectx ? ectx.getImageData(0, 0, width, height).data : landData;

  // Pack channels into a single RGBA texture canvas
  const outCanvas = document.createElement('canvas');
  outCanvas.width = width;
  outCanvas.height = height;
  const octx = outCanvas.getContext('2d');
  if (!octx) return null;
  const out = octx.createImageData(width, height);
  const dst = out.data;

  const rand = mulberry32(20261227);
  // Subtle micro-grid dot spacing scaled to texture resolution
  const dotStep = Math.max(4, Math.round(width / 170));

  for (let y = 0; y < height; y++) {
    const latNorm = 1 - Math.abs((y / height) * 2 - 1); // 0 at poles, 1 at equator
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const isLand = landData[idx];
      const shelf = shelfData[idx];
      const edge = edgeData[idx];

      // Multi-frequency trigonometric micro-relief (purely deterministic, zero allocation)
      const n1 = Math.sin(x * 0.045 + y * 0.031) * Math.cos(y * 0.052 - x * 0.019);
      const n2 = Math.sin(x * 0.13 - y * 0.09) * 0.5;
      const relief = 0.5 + (n1 * 0.3 + n2 * 0.2);

      // R: Land presence & subtle tonal variation
      dst[idx] = isLand > 100 ? Math.min(255, Math.round(145 + relief * 95)) : Math.round(shelf * 0.18);
      // G: Shelf glow (soft ocean falloff) + sharper coastline rim
      dst[idx + 1] = Math.min(255, Math.round(edge * 0.85 + shelf * 0.32));

      // B: Digital micro-nodes / subtle land matrix stipples
      let sparkle = 0;
      if (isLand > 140 && latNorm > 0.22) {
        if (x % dotStep === 0 && y % dotStep === 0) {
          const r = rand();
          if (r > 0.62) sparkle = Math.round(85 + r * 140);
        }
      }
      dst[idx + 2] = sparkle;
      dst[idx + 3] = 255;
    }
  }

  octx.putImageData(out, 0, 0);
  return { canvas: outCanvas, landData, width, height };
}
