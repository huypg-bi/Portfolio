import * as THREE from 'three';

/** Bộ sinh số giả ngẫu nhiên có seed để texture và hạt ổn định giữa các lần render. */
export function seeded(seed = 1) {
  let s = seed % 2147483647 || 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** CanvasTexture sắc cạnh: NearestFilter, không mipmap. */
export function makePixelTexture(width, height, draw, { repeat } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const px = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
  draw(px, seeded(width * 31 + height));

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(...repeat);
  }
  return texture;
}

const pick = (rand, list) => list[Math.floor(rand() * list.length)];

/** Vân gỗ pixel: các tấm ván ngang với vệt vân và mắt gỗ. */
export function woodTexture({ width = 64, height = 32, planks = 4, colors, repeat } = {}) {
  const palette = colors ?? ['#b0713f', '#bd7e49', '#a46637', '#b57543'];
  return makePixelTexture(
    width,
    height,
    (px, rand) => {
      const ph = height / planks;
      for (let i = 0; i < planks; i++) {
        const y = i * ph;
        px(0, y, width, ph, palette[i % palette.length]);
        for (let n = 0; n < width / 4; n++) {
          px(
            Math.floor(rand() * width),
            y + 1 + Math.floor(rand() * (ph - 2)),
            2 + Math.floor(rand() * 7),
            1,
            pick(rand, ['rgba(60,25,8,0.35)', 'rgba(255,214,160,0.22)']),
          );
        }
        px(Math.floor(rand() * (width - 4)), y + Math.floor(ph / 2), 3, 2, 'rgba(50,20,5,0.55)');
        px(0, y + ph - 1, width, 1, 'rgba(40,16,4,0.6)');
        px(Math.floor(rand() * width), y, 1, ph, 'rgba(40,16,4,0.45)');
      }
    },
    { repeat },
  );
}

/** Tường gạch pixel. */
export function wallTexture() {
  return makePixelTexture(
    32,
    32,
    (px, rand) => {
      px(0, 0, 32, 32, '#4a5880');
      for (let row = 0; row < 4; row++) {
        const shift = row % 2 ? 8 : 0;
        for (let col = -1; col < 3; col++) {
          px(col * 16 + shift, row * 8, 15, 7, pick(rand, ['#5a6a96', '#5f709d', '#55648e']));
        }
      }
    },
    { repeat: [5, 3] },
  );
}

/** Mặt phím: viền sáng phía trên-trái, viền tối phía dưới-phải. */
export function keycapTexture() {
  return makePixelTexture(8, 8, (px) => {
    px(0, 0, 8, 8, '#d7dde8');
    px(0, 0, 8, 1, '#ffffff');
    px(0, 0, 1, 8, '#f4f6fb');
    px(0, 7, 8, 1, '#8c95a8');
    px(7, 0, 1, 8, '#9aa3b5');
    px(2, 2, 4, 4, '#eef1f7');
    px(3, 3, 2, 2, '#aeb6c6');
  });
}

/** Màn hình code pixel (tablet trên bàn). */
export function codeTexture() {
  return makePixelTexture(48, 64, (px, rand) => {
    px(0, 0, 48, 64, '#0b1224');
    px(0, 0, 48, 5, '#1e293b');
    ['#f87171', '#fbbf24', '#4ade80'].forEach((c, i) => px(2 + i * 3, 2, 2, 2, c));
    const inks = ['#22d3ee', '#c084fc', '#4ade80', '#fbbf24', '#cbd5e1'];
    let indent = 0;
    for (let y = 9; y < 61; y += 4) {
      indent = Math.max(0, Math.min(3, indent + Math.floor(rand() * 3) - 1));
      px(1, y, 2, 2, '#334155');
      let x = 6 + indent * 4;
      while (x < 42 && rand() > 0.18) {
        const w = 2 + Math.floor(rand() * 8);
        px(x, y, Math.min(w, 45 - x), 2, pick(rand, inks));
        x += w + 2;
      }
    }
  });
}

/** Bầu trời ngoài cửa sổ: ban ngày hoặc ban đêm. */
export function skyTexture(night) {
  return makePixelTexture(48, 40, (px, rand) => {
    const bands = night ? ['#050a1f', '#0a1233', '#131b4a', '#211f5c'] : ['#5ab4ee', '#74c3f3', '#97d5f8', '#c2e8fb'];
    bands.forEach((c, i) => px(0, i * 10, 48, 10, c));
    if (night) {
      for (let i = 0; i < 40; i++) {
        px(Math.floor(rand() * 48), Math.floor(rand() * 28), 1, 1, pick(rand, ['#ffffff', '#a5f3fc', '#fde68a']));
      }
      px(33, 6, 6, 8, '#fef3c7');
      px(32, 7, 8, 6, '#fef3c7');
    } else {
      px(34, 6, 6, 8, '#fde047');
      px(33, 7, 8, 6, '#fde047');
      [
        [5, 10],
        [20, 19],
      ].forEach(([x, y]) => {
        px(x + 2, y, 8, 2, '#ffffff');
        px(x, y + 2, 13, 3, '#ffffff');
      });
    }
    // Đường chân trời thành phố.
    for (let x = 0; x < 48; x += 6) {
      const h = 6 + Math.floor(rand() * 12);
      px(x, 40 - h, 5, h, night ? '#0b1020' : '#4b6584');
      for (let wy = 40 - h + 2; wy < 39; wy += 3) {
        for (let wx = x + 1; wx < x + 4; wx += 2) {
          if (rand() > 0.5) px(wx, wy, 1, 1, night ? pick(rand, ['#fbbf24', '#22d3ee', '#f472b6']) : '#b8d4ea');
        }
      }
    }
  });
}

/** Poster pixel "</>". */
export function posterTexture() {
  return makePixelTexture(32, 40, (px) => {
    px(0, 0, 32, 40, '#111833');
    px(2, 2, 28, 36, '#1b2450');
    const glyph = (rows, ox, c) =>
      rows.forEach((r, y) => [...r].forEach((ch, x) => ch === 'X' && px(ox + x * 2, 9 + y * 2, 2, 2, c)));
    glyph(['..X', '.X.', 'X..', '.X.', '..X'], 4, '#22d3ee');
    glyph(['..X', '..X', '.X.', 'X..', 'X..'], 13, '#f472b6');
    glyph(['X..', '.X.', '..X', '.X.', 'X..'], 22, '#22d3ee');
    px(6, 25, 20, 2, '#fbbf24');
    px(9, 30, 14, 2, '#4ade80');
  });
}

/** Lót chuột lưới pixel. */
export function mousepadTexture() {
  return makePixelTexture(24, 24, (px) => {
    px(0, 0, 24, 24, '#1e1b4b');
    for (let i = 0; i < 24; i += 4) {
      px(i, 0, 1, 24, '#3730a3');
      px(0, i, 24, 1, '#3730a3');
    }
    px(0, 0, 24, 1, '#22d3ee');
    px(0, 23, 24, 1, '#a855f7');
  });
}
