/**
 * Pure TypeScript ISO/IEC 18004 QR Code SVG generator (Versions 1–6, ECC-L, Byte mode)
 * for scannable share modals without external requests.
 */

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(ecLen: number): Uint8Array {
  let poly: number[] = [1];
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return Uint8Array.from(poly);
}

function rsRemainder(data: Uint8Array, ecLen: number): Uint8Array {
  const gen = rsGeneratorPoly(ecLen);
  const res = new Uint8Array(data.length + ecLen);
  res.set(data);
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

interface VersionSpec {
  version: number;
  size: number;
  dataBytes: number;
  ecPerBlock: number;
  blocks: number;
  align: number[];
}

// Versions 1-6 ECC-L specs (supports up to 134 UTF-8 bytes)
const VERSIONS: VersionSpec[] = [
  { version: 1, size: 21, dataBytes: 19, ecPerBlock: 7, blocks: 1, align: [] },
  { version: 2, size: 25, dataBytes: 34, ecPerBlock: 10, blocks: 1, align: [6, 18] },
  { version: 3, size: 29, dataBytes: 55, ecPerBlock: 15, blocks: 1, align: [6, 22] },
  { version: 4, size: 33, dataBytes: 80, ecPerBlock: 20, blocks: 1, align: [6, 26] },
  { version: 5, size: 37, dataBytes: 108, ecPerBlock: 26, blocks: 1, align: [6, 30] },
  { version: 6, size: 41, dataBytes: 136, ecPerBlock: 18, blocks: 2, align: [6, 34] },
];

// Precomputed 15-bit BCH format strings for ECC-L (01) masks 0..7
const FORMAT_L = [
  0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976,
];

function encodeBytes(payload: Uint8Array): { spec: VersionSpec; codewords: Uint8Array } {
  const spec = VERSIONS.find((v) => payload.length + 2 <= v.dataBytes) ?? VERSIONS[VERSIONS.length - 1];
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >>> i) & 1);
    }
  };

  pushBits(0b0100, 4); // Byte mode
  pushBits(Math.min(payload.length, spec.dataBytes - 2), 8);
  const maxPayload = Math.min(payload.length, spec.dataBytes - 2);
  for (let i = 0; i < maxPayload; i++) {
    pushBits(payload[i], 8);
  }
  const totalBits = spec.dataBytes * 8;
  pushBits(0, Math.min(4, totalBits - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  const data = new Uint8Array(spec.dataBytes);
  for (let i = 0; i < bits.length / 8; i++) {
    let b = 0;
    for (let k = 0; k < 8; k++) b = (b << 1) | bits[i * 8 + k];
    data[i] = b;
  }
  const pads = [0xec, 0x11];
  let pIdx = 0;
  for (let i = bits.length / 8; i < spec.dataBytes; i++) {
    data[i] = pads[pIdx++ % 2];
  }

  const blockSize = spec.dataBytes / spec.blocks;
  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  for (let b = 0; b < spec.blocks; b++) {
    const slice = data.slice(b * blockSize, (b + 1) * blockSize);
    dataBlocks.push(slice);
    ecBlocks.push(rsRemainder(slice, spec.ecPerBlock));
  }

  const out = new Uint8Array(spec.dataBytes + spec.blocks * spec.ecPerBlock);
  let pos = 0;
  for (let i = 0; i < blockSize; i++) {
    for (let b = 0; b < spec.blocks; b++) out[pos++] = dataBlocks[b][i];
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (let b = 0; b < spec.blocks; b++) out[pos++] = ecBlocks[b][i];
  }
  return { spec, codewords: out };
}

function buildMatrix(text: string): { size: number; modules: Uint8Array } {
  const bytes = new TextEncoder().encode(text);
  const { spec, codewords } = encodeBytes(bytes);
  const n = spec.size;
  const mod = new Uint8Array(n * n);
  const fn = new Uint8Array(n * n);

  const setFn = (x: number, y: number, val: boolean) => {
    mod[y * n + x] = val ? 1 : 0;
    fn[y * n + x] = 1;
  };

  const drawFinder = (ox: number, oy: number) => {
    for (let dy = -1; dy <= 7; dy++) {
      for (let dx = -1; dx <= 7; dx++) {
        const x = ox + dx;
        const y = oy + dy;
        if (x < 0 || x >= n || y < 0 || y >= n) continue;
        const on =
          dx >= 0 &&
          dx <= 6 &&
          dy >= 0 &&
          dy <= 6 &&
          (dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4));
        setFn(x, y, on);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(n - 7, 0);
  drawFinder(0, n - 7);

  for (let i = 8; i < n - 8; i++) {
    setFn(i, 6, i % 2 === 0);
    setFn(6, i, i % 2 === 0);
  }

  for (const cy of spec.align) {
    for (const cx of spec.align) {
      if (fn[cy * n + cx]) continue;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const on = Math.abs(dx) === 2 || Math.abs(dy) === 2 || (dx === 0 && dy === 0);
          setFn(cx + dx, cy + dy, on);
        }
      }
    }
  }

  setFn(8, n - 8, true); // Dark module

  // Reserve format info cells
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      fn[8 * n + i] = 1;
      fn[i * n + 8] = 1;
    }
  }
  for (let i = 0; i < 8; i++) {
    fn[8 * n + (n - 1 - i)] = 1;
    if (i < 7) fn[(n - 1 - i) * n + 8] = 1;
  }

  // Place data bits in zig-zag
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  let dir = -1;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right--;
    for (let vert = 0; vert < n; vert++) {
      const y = dir === -1 ? n - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        if (!fn[y * n + x]) {
          let dark = false;
          if (bitIdx < totalBits) {
            dark = ((codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) === 1;
            bitIdx++;
          }
          mod[y * n + x] = dark ? 1 : 0;
        }
      }
    }
    dir = -dir;
  }

  // Evaluate mask patterns 0..7 and pick lowest penalty
  const maskPred = (m: number, x: number, y: number): boolean => {
    switch (m) {
      case 0: return (x + y) % 2 === 0;
      case 1: return y % 2 === 0;
      case 2: return x % 3 === 0;
      case 3: return (x + y) % 3 === 0;
      case 4: return (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0;
      case 5: return ((x * y) % 2) + ((x * y) % 3) === 0;
      case 6: return ((((x * y) % 2) + ((x * y) % 3)) % 2) === 0;
      default: return ((((x + y) % 2) + ((x * y) % 3)) % 2) === 0;
    }
  };

  let bestMask = 0;
  let bestScore = Infinity;
  let bestMod = mod;

  for (let m = 0; m < 8; m++) {
    const candidate = mod.slice();
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (!fn[y * n + x] && maskPred(m, x, y)) {
          candidate[y * n + x] ^= 1;
        }
      }
    }
    const fmt = FORMAT_L[m];
    const writeFmt = (i: number, bit: number) => {
      if (i < 6) candidate[8 * n + i] = bit;
      else if (i < 8) candidate[8 * n + i + 1] = bit;
      else candidate[8 * n + (n - 15 + i)] = bit;

      if (i < 7) candidate[(n - 1 - i) * n + 8] = bit;
      else if (i === 7) candidate[8 * n + 8] = bit;
      else if (i === 8) candidate[7 * n + 8] = bit;
      else candidate[(14 - i) * n + 8] = bit;
    };
    for (let i = 0; i < 15; i++) {
      writeFmt(i, (fmt >>> (14 - i)) & 1);
    }

    let score = 0;
    for (let y = 0; y < n; y++) {
      let run = 1;
      for (let x = 1; x < n; x++) {
        if (candidate[y * n + x] === candidate[y * n + x - 1]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score++;
        } else {
          run = 1;
        }
      }
    }
    for (let x = 0; x < n; x++) {
      let run = 1;
      for (let y = 1; y < n; y++) {
        if (candidate[y * n + x] === candidate[(y - 1) * n + x]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score++;
        } else {
          run = 1;
        }
      }
    }

    if (score < bestScore) {
      bestScore = score;
      bestMask = m;
      bestMod = candidate;
    }
  }

  void bestMask;
  return { size: n, modules: bestMod };
}

export function generateQrDataUrl(text: string): string {
  const { size, modules } = buildMatrix(text);
  const quiet = 3;
  const full = size + quiet * 2;
  let path = '';
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (modules[y * size + x]) {
        path += `M${x + quiet},${y + quiet}h1v1h-1z`;
      }
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${full} ${full}" shape-rendering="crispEdges"><rect width="${full}" height="${full}" fill="#ffffff"/><path d="${path}" fill="#1d1b2e"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
