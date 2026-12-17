import * as THREE from 'three';

const materialCache = new Map<string, THREE.MeshStandardMaterial>();

function createCanvasTexture(
  size: number,
  draw: (ctx: CanvasRenderingContext2D, s: number) => void,
  repeat = 1
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function addNoise(ctx: CanvasRenderingContext2D, s: number, alpha = 0.05, step = 4) {
  for (let y = 0; y < s; y += step) {
    for (let x = 0; x < s; x += step) {
      const v = Math.floor(Math.random() * 255);
      ctx.fillStyle = `rgba(${v},${v},${v},${alpha})`;
      ctx.fillRect(x, y, step, step);
    }
  }
}

export function getMapMaterial(
  matKey: string,
  transparent = false,
  opacity = 1
): THREE.MeshStandardMaterial {
  const cacheKey = `${matKey}_${transparent}_${opacity}`;
  const cached = materialCache.get(cacheKey);
  if (cached) return cached;

  let mat: THREE.MeshStandardMaterial;

  switch (matKey) {
    case 'marble': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#e7e5e0';
        ctx.fillRect(0, 0, s, s);
        ctx.strokeStyle = '#cbc6bc';
        ctx.lineWidth = 3;
        for (let i = 0; i <= s; i += 64) {
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i, s);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, i);
          ctx.lineTo(s, i);
          ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(160,155,145,0.22)';
        ctx.lineWidth = 2;
        for (let k = 0; k < 10; k++) {
          ctx.beginPath();
          ctx.moveTo(Math.random() * s, Math.random() * s);
          ctx.bezierCurveTo(Math.random() * s, Math.random() * s, Math.random() * s, Math.random() * s, Math.random() * s, Math.random() * s);
          ctx.stroke();
        }
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.08 });
      break;
    }
    case 'mall_wall': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#f3efe6';
        ctx.fillRect(0, 0, s, s);
        ctx.fillStyle = '#d6c5a3';
        ctx.fillRect(0, s - 28, s, 28);
        ctx.fillStyle = '#e4d8c0';
        ctx.fillRect(0, 0, s, 14);
        addNoise(ctx, s, 0.03);
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.65 });
      break;
    }
    case 'storefront': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#2d3a4b';
        ctx.fillRect(0, 0, s, s);
        ctx.fillStyle = '#c89b52';
        ctx.fillRect(0, 0, s, 32);
        ctx.fillStyle = '#475970';
        ctx.fillRect(16, 48, s - 32, s - 64);
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.25 });
      break;
    }
    case 'escalator': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#4b5563';
        ctx.fillRect(0, 0, s, s);
        for (let y = 0; y < s; y += 16) {
          ctx.fillStyle = y % 32 === 0 ? '#6b7280' : '#374151';
          ctx.fillRect(0, y, s, 12);
          ctx.fillStyle = '#eab308';
          ctx.fillRect(0, y, 10, 12);
          ctx.fillRect(s - 10, y, 10, 12);
        }
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, metalness: 0.55 });
      break;
    }
    case 'hospital_floor': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#dce9ec';
        ctx.fillRect(0, 0, s, s);
        ctx.fillStyle = '#cbe0e5';
        ctx.fillRect(0, 0, s / 2, s / 2);
        ctx.fillRect(s / 2, s / 2, s / 2, s / 2);
        addNoise(ctx, s, 0.025);
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4, metalness: 0.05 });
      break;
    }
    case 'hospital_wall': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#f1f5f9';
        ctx.fillRect(0, 0, s, s);
        ctx.fillStyle = '#7dd3c8';
        ctx.fillRect(0, s * 0.58, s, 16);
        ctx.fillStyle = '#d5ece9';
        ctx.fillRect(0, s * 0.64, s, s * 0.36);
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 });
      break;
    }
    case 'medical_red': {
      mat = new THREE.MeshStandardMaterial({ color: 0xc93b3b, roughness: 0.45, metalness: 0.15 });
      break;
    }
    case 'grass': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#4e7a3b';
        ctx.fillRect(0, 0, s, s);
        for (let i = 0; i < 900; i++) {
          ctx.fillStyle = Math.random() > 0.5 ? '#5f8f45' : '#3d642e';
          ctx.fillRect(Math.random() * s, Math.random() * s, 4, 8);
        }
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92 });
      break;
    }
    case 'dirt': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#8b6f47';
        ctx.fillRect(0, 0, s, s);
        for (let i = 0; i < 600; i++) {
          ctx.fillStyle = Math.random() > 0.5 ? '#7a5f3b' : '#9c8057';
          ctx.fillRect(Math.random() * s, Math.random() * s, 6, 6);
        }
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 });
      break;
    }
    case 'water': {
      mat = new THREE.MeshStandardMaterial({
        color: 0x2b7a9b,
        roughness: 0.2,
        metalness: 0.35,
        transparent: true,
        opacity: 0.78,
      });
      break;
    }
    case 'rock': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#6f6c65';
        ctx.fillRect(0, 0, s, s);
        for (let i = 0; i < 400; i++) {
          ctx.fillStyle = Math.random() > 0.5 ? '#595650' : '#85827a';
          ctx.fillRect(Math.random() * s, Math.random() * s, 14, 10);
        }
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 });
      break;
    }
    case 'wood': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#926339';
        ctx.fillRect(0, 0, s, s);
        ctx.strokeStyle = '#6b4523';
        ctx.lineWidth = 3;
        for (let y = 0; y < s; y += 32) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(s, y);
          ctx.stroke();
        }
        addNoise(ctx, s, 0.06);
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82 });
      break;
    }
    case 'crate': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#a47542';
        ctx.fillRect(0, 0, s, s);
        ctx.strokeStyle = '#664321';
        ctx.lineWidth = 14;
        ctx.strokeRect(7, 7, s - 14, s - 14);
        ctx.beginPath();
        ctx.moveTo(14, 14);
        ctx.lineTo(s - 14, s - 14);
        ctx.moveTo(s - 14, 14);
        ctx.lineTo(14, s - 14);
        ctx.stroke();
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 });
      break;
    }
    case 'office_carpet': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#334155';
        ctx.fillRect(0, 0, s, s);
        ctx.strokeStyle = '#3f5069';
        ctx.lineWidth = 2;
        for (let i = 0; i < s; i += 32) {
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i, s);
          ctx.stroke();
        }
        addNoise(ctx, s, 0.04);
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88 });
      break;
    }
    case 'office_wall': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(0, 0, s, s);
        ctx.fillStyle = '#0ea5e9';
        ctx.fillRect(0, 22, s, 10);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(0, s - 18, s, 18);
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 });
      break;
    }
    case 'server_rack': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, s, s);
        for (let y = 12; y < s - 12; y += 22) {
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(14, y, s - 28, 14);
          ctx.fillStyle = Math.random() > 0.3 ? '#22c55e' : '#38bdf8';
          ctx.fillRect(24, y + 4, 8, 6);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(38, y + 4, 8, 6);
        }
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4, metalness: 0.55 });
      break;
    }
    case 'glass': {
      mat = new THREE.MeshStandardMaterial({
        color: 0x93c5fd,
        roughness: 0.1,
        metalness: 0.2,
        transparent: true,
        opacity: opacity < 1 ? opacity : 0.34,
      });
      break;
    }
    case 'asphalt': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#2d3138';
        ctx.fillRect(0, 0, s, s);
        addNoise(ctx, s, 0.08, 3);
        ctx.fillStyle = '#eab308';
        ctx.fillRect(s / 2 - 5, 16, 10, 64);
        ctx.fillRect(s / 2 - 5, 144, 10, 64);
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 });
      break;
    }
    case 'sidewalk': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#9ca3af';
        ctx.fillRect(0, 0, s, s);
        ctx.strokeStyle = '#6b7280';
        ctx.lineWidth = 3;
        ctx.strokeRect(0, 0, s, s);
        addNoise(ctx, s, 0.05);
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
      break;
    }
    case 'brick': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#8c4a38';
        ctx.fillRect(0, 0, s, s);
        ctx.strokeStyle = '#c4b8ab';
        ctx.lineWidth = 3;
        for (let y = 0; y < s; y += 32) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(s, y);
          ctx.stroke();
          const offset = (y / 32) % 2 === 0 ? 0 : 32;
          for (let x = offset; x < s; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + 32);
            ctx.stroke();
          }
        }
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
      break;
    }
    case 'concrete': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#73787e';
        ctx.fillRect(0, 0, s, s);
        addNoise(ctx, s, 0.07, 4);
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88 });
      break;
    }
    case 'dark_concrete': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#474c52';
        ctx.fillRect(0, 0, s, s);
        addNoise(ctx, s, 0.08, 4);
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 });
      break;
    }
    case 'metal': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#52606d';
        ctx.fillRect(0, 0, s, s);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, s - 8, s - 8);
        addNoise(ctx, s, 0.05);
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.6 });
      break;
    }
    case 'container_blue': {
      mat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.55, metalness: 0.45 });
      break;
    }
    case 'container_red': {
      mat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.55, metalness: 0.45 });
      break;
    }
    case 'container_yellow': {
      mat = new THREE.MeshStandardMaterial({ color: 0xca8a04, roughness: 0.55, metalness: 0.35 });
      break;
    }
    case 'bus_blue': {
      mat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.4, metalness: 0.35 });
      break;
    }
    case 'hazard': {
      const tex = createCanvasTexture(256, (ctx, s) => {
        ctx.fillStyle = '#eab308';
        ctx.fillRect(0, 0, s, s);
        ctx.fillStyle = '#18181b';
        for (let i = -s; i < s * 2; i += 48) {
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i + 24, 0);
          ctx.lineTo(i - s + 24, s);
          ctx.lineTo(i - s, s);
          ctx.closePath();
          ctx.fill();
        }
      });
      mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.65 });
      break;
    }
    case 'foliage': {
      mat = new THREE.MeshStandardMaterial({ color: 0x2d5a27, roughness: 0.9 });
      break;
    }
    case 'roof': {
      mat = new THREE.MeshStandardMaterial({ color: 0x3b4252, roughness: 0.75 });
      break;
    }
    default: {
      mat = new THREE.MeshStandardMaterial({ color: 0x808080, roughness: 0.7 });
      break;
    }
  }

  if (transparent) {
    mat = mat.clone();
    mat.transparent = true;
    mat.opacity = opacity;
  }

  materialCache.set(cacheKey, mat);
  return mat;
}
