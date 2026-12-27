// Pure 3D sphere projection & great-circle math shared by WebGL Earth, SVG arcs, and DOM markers.

const DEG2RAD = Math.PI / 180;

/** Converts latitude/longitude in degrees to a unit sphere point in right-handed world space. */
export function latLonToVec3(latDeg, lonDeg) {
  const lat = latDeg * DEG2RAD;
  const lon = lonDeg * DEG2RAD;
  const cosLat = Math.cos(lat);
  return {
    x: cosLat * Math.sin(lon),
    y: Math.sin(lat),
    z: cosLat * Math.cos(lon),
  };
}

/**
 * Rotates a unit world vector into camera space so (viewLatRad, viewLonRad) faces +Z.
 * Matches the inverse rotation in the WebGL fragment shader pixel-for-pixel.
 */
export function rotateToCamera(v, viewLatRad, viewLonRad) {
  const yaw = -viewLonRad;
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const x1 = v.x * cosY + v.z * sinY;
  const z1 = -v.x * sinY + v.z * cosY;
  const y1 = v.y;

  const pitch = viewLatRad;
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);
  const y2 = y1 * cosP - z1 * sinP;
  const z2 = y1 * sinP + z1 * cosP;

  return { x: x1, y: y2, z: z2 };
}

/** Orthographically projects a camera-space vector onto 2D stage coordinates. */
export function projectOrtho(cam, radius, cx, cy) {
  return {
    x: cx + cam.x * radius,
    y: cy - cam.y * radius,
    z: cam.z,
  };
}

/** Precomputes elevated 3D great-circle curve points between two [lat, lon] markers. */
export function buildArcPoints3D(aVec, bVec, altitude = 0.22, segments = 40) {
  const dot = Math.max(-1, Math.min(1, aVec.x * bVec.x + aVec.y * bVec.y + aVec.z * bVec.z));
  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega);

  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    let x;
    let y;
    let z;
    if (sinOmega < 1e-4) {
      x = aVec.x + (bVec.x - aVec.x) * t;
      y = aVec.y + (bVec.y - aVec.y) * t;
      z = aVec.z + (bVec.z - aVec.z) * t;
    } else {
      const k1 = Math.sin((1 - t) * omega) / sinOmega;
      const k2 = Math.sin(t * omega) / sinOmega;
      x = aVec.x * k1 + bVec.x * k2;
      y = aVec.y * k1 + bVec.y * k2;
      z = aVec.z * k1 + bVec.z * k2;
    }
    const len = Math.hypot(x, y, z) || 1;
    // Smooth sine arch lifting gracefully above the sphere surface
    const r = 1 + Math.sin(t * Math.PI) * altitude;
    pts.push({
      x: (x / len) * r,
      y: (y / len) * r,
      z: (z / len) * r,
      t,
    });
  }
  return pts;
}

/** Returns true if a camera-space elevated point is occluded behind the unit sphere. */
export function isOccludedBySphere(cam) {
  if (cam.z >= 0) return false;
  return cam.x * cam.x + cam.y * cam.y < 0.992;
}
