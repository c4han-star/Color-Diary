// In-browser background removal. Photos never leave the device.
// Model: U²-Netp (Apache-2.0). Runtime: onnxruntime-web (MIT). Both load on first use.
(function () {
  const ORT = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/';
  const MODEL = 'https://cdn.jsdelivr.net/npm/@rmbg/model-u2netp@0.0.1/u2netp.onnx';

  function workerMain(ORT, MODEL) {
    const N = 320;
    let session = null;
    const getSession = () => {
      if (!session) {
        session = (async () => {
          if (!self.ort) importScripts(ORT + 'ort.wasm.min.js');
          ort.env.wasm.wasmPaths = ORT;
          ort.env.wasm.numThreads = 1;
          const res = await fetch(MODEL);
          if (!res.ok) throw new Error('model ' + res.status);
          return ort.InferenceSession.create(new Uint8Array(await res.arrayBuffer()), { executionProviders: ['wasm'] });
        })();
        session.catch(() => { session = null; }); // allow a retry after a network failure
      }
      return session;
    };

    // Mean over a (2r+1)² window, separable running sum
    function box(src, w, h, r) {
      const tmp = new Float32Array(w * h), out = new Float32Array(w * h);
      for (let y = 0; y < h; y++) {
        let sum = 0, n = 0;
        for (let x = 0; x < Math.min(r, w); x++) { sum += src[y * w + x]; n++; }
        for (let x = 0; x < w; x++) {
          if (x + r < w) { sum += src[y * w + x + r]; n++; }
          if (x - r - 1 >= 0) { sum -= src[y * w + x - r - 1]; n--; }
          tmp[y * w + x] = sum / n;
        }
      }
      for (let x = 0; x < w; x++) {
        let sum = 0, n = 0;
        for (let y = 0; y < Math.min(r, h); y++) { sum += tmp[y * w + x]; n++; }
        for (let y = 0; y < h; y++) {
          if (y + r < h) { sum += tmp[(y + r) * w + x]; n++; }
          if (y - r - 1 >= 0) { sum -= tmp[(y - r - 1) * w + x]; n--; }
          out[y * w + x] = sum / n;
        }
      }
      return out;
    }

    function sampler(src, sw, sh, dw, dh) {
      return (x, y) => {
        const fx = Math.max(0, Math.min(sw - 1, (x + 0.5) * sw / dw - 0.5));
        const fy = Math.max(0, Math.min(sh - 1, (y + 0.5) * sh / dh - 0.5));
        const x0 = fx | 0, y0 = fy | 0, x1 = Math.min(sw - 1, x0 + 1), y1 = Math.min(sh - 1, y0 + 1);
        const tx = fx - x0, ty = fy - y0;
        return (src[y0 * sw + x0] * (1 - tx) + src[y0 * sw + x1] * tx) * (1 - ty)
             + (src[y1 * sw + x0] * (1 - tx) + src[y1 * sw + x1] * tx) * ty;
      };
    }

    self.onmessage = async ({ data: { id, small, full, w, h } }) => {
      try {
        const s = await getSession();
        const px = new Uint8ClampedArray(small), n = N * N;
        let peak = 1;
        for (let i = 0; i < px.length; i += 4) peak = Math.max(peak, px[i], px[i + 1], px[i + 2]);
        const input = new Float32Array(3 * n), mean = [0.485, 0.456, 0.406], std = [0.229, 0.224, 0.225];
        for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) input[c * n + i] = (px[i * 4 + c] / peak - mean[c]) / std[c];
        const out = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', input, [1, 3, N, N]) });
        const raw = out[s.outputNames[0]].data;
        let lo = Infinity, hi = -Infinity;
        for (const v of raw) { if (v < lo) lo = v; if (v > hi) hi = v; }
        if (hi < 0.3) { self.postMessage({ id, empty: true }); return; }

        // Drop stray specks: keep only regions at least 6% the size of the largest
        const cutoff = lo + (hi - lo) * 0.25, seen = new Int32Array(n), areas = [0];
        for (let i = 0; i < n; i++) {
          if (seen[i] || raw[i] < cutoff) continue;
          const id = areas.length, stack = [i]; let area = 0; seen[i] = id;
          while (stack.length) {
            const q = stack.pop(), x = q % N; area++;
            for (const v of [x > 0 ? q - 1 : -1, x < N - 1 ? q + 1 : -1, q - N, q + N]) if (v >= 0 && v < n && !seen[v] && raw[v] >= cutoff) { seen[v] = id; stack.push(v); }
          }
          areas.push(area);
        }
        const biggest = Math.max(...areas);
        for (let i = 0; i < n; i++) if (areas[seen[i]] < biggest * 0.06) raw[i] = lo;

        // Guided filter: snap the coarse 320px mask to the photo's own edges
        const I = new Float32Array(n), P = new Float32Array(n), II = new Float32Array(n), IP = new Float32Array(n);
        for (let i = 0; i < n; i++) {
          I[i] = (0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2]) / 255;
          P[i] = (raw[i] - lo) / (hi - lo);
          II[i] = I[i] * I[i]; IP[i] = I[i] * P[i];
        }
        const R = 3, mI = box(I, N, N, R), mP = box(P, N, N, R), mII = box(II, N, N, R), mIP = box(IP, N, N, R);
        const a = new Float32Array(n), b = new Float32Array(n);
        for (let i = 0; i < n; i++) {
          a[i] = (mIP[i] - mI[i] * mP[i]) / (mII[i] - mI[i] * mI[i] + 0.0015);
          b[i] = mP[i] - a[i] * mI[i];
        }
        const A = sampler(box(a, N, N, R), N, N, w, h), B = sampler(box(b, N, N, R), N, N, w, h);
        const f = new Uint8ClampedArray(full), alpha = new Uint8ClampedArray(w * h);
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          const i = y * w + x;
          const g = (0.299 * f[i * 4] + 0.587 * f[i * 4 + 1] + 0.114 * f[i * 4 + 2]) / 255;
          const t = Math.max(0, Math.min(1, (A(x, y) * g + B(x, y) - 0.35) / 0.4));
          alpha[i] = t * t * (3 - 2 * t) * 255;
        }
        self.postMessage({ id, alpha: alpha.buffer }, [alpha.buffer]);
      } catch (e) {
        self.postMessage({ id, error: String(e && e.message || e) });
      }
    };
  }

  let worker = null, seq = 0;
  const jobs = new Map();
  const failAll = (msg) => { jobs.forEach(j => j.reject(new Error(msg))); jobs.clear(); worker = null; };

  function getWorker() {
    if (worker) return worker;
    const code = `(${workerMain})(${JSON.stringify(ORT)},${JSON.stringify(MODEL)})`;
    worker = new Worker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
    worker.onmessage = ({ data }) => {
      const job = jobs.get(data.id); if (!job) return;
      jobs.delete(data.id);
      if (data.error) job.reject(new Error(data.error));
      else job.resolve(data.empty ? null : new Uint8ClampedArray(data.alpha));
    };
    worker.onerror = (e) => failAll(e.message || 'worker failed');
    return worker;
  }

  // canvas → { canvas, dx, dy } cropped to the subject, or null when none was found.
  // dx/dy: subject centre relative to the photo centre, in source pixels.
  window.cutOut = async function (src) {
    const w = src.width, h = src.height;
    const sm = document.createElement('canvas'); sm.width = sm.height = 320;
    const sctx = sm.getContext('2d'); sctx.imageSmoothingQuality = 'high';
    sctx.drawImage(src, 0, 0, 320, 320);
    const small = sctx.getImageData(0, 0, 320, 320).data.buffer;
    const photo = src.getContext('2d').getImageData(0, 0, w, h);
    const full = photo.data.slice().buffer;
    const alpha = await new Promise((resolve, reject) => {
      const id = ++seq; jobs.set(id, { resolve, reject });
      setTimeout(() => { // a stalled download would otherwise spin forever
        if (!jobs.has(id)) return;
        const w = worker; failAll('timed out'); w && w.terminate();
      }, 90000);
      getWorker().postMessage({ id, small, full, w, h }, [small, full]);
    });
    if (!alpha) return null;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, v = Math.min(alpha[i], photo.data[i * 4 + 3]);
      photo.data[i * 4 + 3] = v;
      if (v > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    if (x1 - x0 < 8 || y1 - y0 < 8) return null;
    const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
    const c = document.createElement('canvas'); c.width = cw; c.height = ch;
    c.getContext('2d').putImageData(photo, -x0, -y0, x0, y0, cw, ch);
    return { canvas: c, dx: x0 + cw / 2 - w / 2, dy: y0 + ch / 2 - h / 2 };
  };
})();
