// Chụp màn hình trang bằng Edge đã cài trên máy, điều khiển qua Chrome DevTools Protocol
// (WebSocket có sẵn trong Node 22). Không thêm phụ thuộc, không tải trình duyệt.
// Mỗi ảnh báo thêm nếu trang tràn ngang hoặc có lỗi trong console (lỗi script, tải tài nguyên hỏng).
// Có cảnh báo nào thì thoát với mã 1, để dùng được trong vòng tự kiểm.
// Cần bản preview đang chạy: npm run preview (cổng 8000).
//   node screenshot.mjs                       chụp bộ mặc định (320 đến 1440 px)
//   node screenshot.mjs <tên> <đường-dẫn> [rộng]
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const EDGE = process.env.QR_BROWSER ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const OUT = fileURLToPath(new URL('./screenshots/', import.meta.url));
const BASE = process.env.QR_BASE ?? 'http://localhost:8000';
const PORT = 9333;

const DEFAULT = [
  ['summary-390', '/q/QR-80?mock=1'],
  ['sources-390', '/q/QR-80/nguon?mock=1'],
  ['timeline-390', '/q/QR-80/nhat-ky?mock=1'],
  ['k4-timeline-390', '/q/QR-80/nhat-ky?mock=k4'],
  ['evidence-timeline-390', '/q/QR-80/nhat-ky?mock=k4', 390, 'expand'],
  ['untraceable-summary-390', '/q/QR-T1?mock=untraceable'],
  ['untraceable-sources-390', '/q/QR-T1/nguon?mock=untraceable'],
  ['lac-summary-390', '/q/QR-LAC-200?mock=1'],
  ['error-invalid-390', '/q/qr%20sai?mock=1'],
  ['error-notfound-390', '/q/QR-999?mock=1'],
  ['error-busy-390', '/q/QR-80?mock=busy'],
  ['error-offline-390', '/q/QR-80?mock=offline'],
  ['home-390', '/'],
  ['home-invalid-390', '/?ma=qr%2080%21'],
  ['about-390', '/gioi-thieu'],
  ['codes-390', '/ma-qr'],
  ['notfound-390', '/khong-co'],
  ['loading-390', '/q/QR-80?mock=slow', 390, 'loading'],
  ['home-768', '/', 768],
  ['summary-768', '/q/QR-80?mock=1', 768],
  ['sources-768', '/q/QR-80/nguon?mock=1', 768],
  ['timeline-768', '/q/QR-80/nhat-ky?mock=1', 768],
  ['summary-320', '/q/QR-80?mock=1', 320],
  ['summary-1024', '/q/QR-80?mock=1', 1024],
  ['summary-1280', '/q/QR-80?mock=1', 1280],
  ['summary-1440', '/q/QR-80?mock=1', 1440],
  ['timeline-320', '/q/QR-80/nhat-ky?mock=1', 320],
  ['sources-1024', '/q/QR-80/nguon?mock=1', 1024],
  ['sources-1280', '/q/QR-80/nguon?mock=1', 1280],
  ['timeline-1280', '/q/QR-80/nhat-ky?mock=k4', 1280],
  ['evidence-summary-1280', '/q/QR-80?mock=1', 1280, 'expand'],
  ['photo-390', '/q/QR-80/nhat-ky?mock=1', 390, 'photo'],
  ['photo-1280', '/q/QR-80/nhat-ky?mock=1', 1280, 'photo'],
  ['untraceable-summary-1280', '/q/QR-T1?mock=untraceable', 1280],
  ['error-notfound-1280', '/q/QR-999?mock=1', 1280],
  ['home-1280', '/', 1280],
  ['about-1280', '/gioi-thieu', 1280],
  ['codes-768', '/ma-qr', 768],
  ['codes-1280', '/ma-qr', 1280],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Một phiên CDP tối giản: gửi lệnh, chờ kết quả, chờ sự kiện. */
function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  const waiters = [];
  const listeners = [];
  ws.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    } else if (msg.method) {
      for (const w of [...waiters]) if (w.method === msg.method) { waiters.splice(waiters.indexOf(w), 1); w.resolve(msg.params); }
      for (const l of listeners) if (l.method === msg.method) l.cb(msg.params);
    }
  };
  return {
    open: new Promise((r, j) => { ws.onopen = r; ws.onerror = j; }),
    send: (method, params = {}) => new Promise((resolve, reject) => {
      pending.set(++id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    }),
    once: (method) => new Promise((resolve) => waiters.push({ method, resolve })),
    on: (method, cb) => listeners.push({ method, cb }),
    close: () => ws.close(),
  };
}

async function main() {
  const [, , name, path, width, mode] = process.argv;
  const shots = name ? [[name, path, Number(width ?? 390), mode]] : DEFAULT;
  await mkdir(OUT, { recursive: true });

  // Hồ sơ trình duyệt riêng, tạm thời: không đụng Edge người dùng đang mở.
  const profile = await mkdtemp(join(tmpdir(), 'qr-shot-'));
  const proc = spawn(EDGE, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: 'ignore' });

  try {
    let target;
    for (let i = 0; i < 50 && !target; i++) {
      await sleep(200);
      try {
        const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
        target = list.find((t) => t.type === 'page');
      } catch { /* chưa sẵn sàng */ }
    }
    if (!target) throw new Error('Không kết nối được Edge qua cổng debug');

    const s = cdp(target.webSocketDebuggerUrl);
    await s.open;
    await s.send('Page.enable');
    await s.send('Runtime.enable');
    await s.send('Log.enable');

    // Lỗi console của trang đang chụp: gom lại rồi in kèm tên ảnh.
    let errors = [];
    s.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails.exception?.description ?? p.exceptionDetails.text));
    s.on('Runtime.consoleAPICalled', (p) => {
      if (p.type === 'error') errors.push(p.args.map((a) => a.value ?? a.description ?? '').join(' '));
    });
    s.on('Log.entryAdded', (p) => {
      if (p.entry.level === 'error') errors.push(`${p.entry.text}${p.entry.url ? ` (${p.entry.url})` : ''}`);
    });
    let problems = 0;

    for (const [n, p, w = 390, mode] of shots) {
      const mobile = w < 768;
      const height = mobile ? 844 : 900;
      await s.send('Emulation.setDeviceMetricsOverride', { width: w, height, deviceScaleFactor: mobile ? 2 : 1, mobile });
      await s.send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
      errors = [];
      const loaded = s.once('Page.loadEventFired');
      await s.send('Page.navigate', { url: BASE + p });
      await loaded;
      if (mode === 'loading') {
        await sleep(150); // ?mock=slow chờ 1,5 s: chụp lúc còn đang tải
      } else {
        await s.send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => 1)', awaitPromise: true });
        if (mode === 'expand' || mode === 'photo') {
          // Mở mọi nút "Xem bằng chứng" để chụp phần mở ra. Dữ liệu lô tải sau khi trang dựng xong,
          // nên đợi nút xuất hiện (tối đa 3 s) rồi mới bấm.
          await s.send('Runtime.evaluate', {
            expression: `new Promise((done) => {
              const start = Date.now();
              const tick = () => {
                const shut = document.querySelectorAll('.q-ev-toggle[aria-expanded="false"]');
                if (shut.length || Date.now() - start > 3000) { shut.forEach((b) => b.click()); done(shut.length); }
                else setTimeout(tick, 50);
              };
              tick();
            })`,
            awaitPromise: true,
          });
        }
        if (mode === 'photo') {
          // Bấm ảnh nhỏ đầu tiên để mở hộp thoại ảnh lớn
          await s.send('Runtime.evaluate', { expression: "document.querySelector('.q-ev-thumb')?.click()" });
        }
        await sleep(300);
      }
      const { result } = await s.send('Runtime.evaluate', {
        expression: 'JSON.stringify([document.documentElement.scrollWidth, document.documentElement.scrollHeight, innerWidth])',
        returnByValue: true,
      });
      const [sw, sh, iw] = JSON.parse(result.value);
      // Ảnh đang tải và hộp thoại ảnh chỉ chụp đúng khung màn hình (hộp thoại nằm giữa khung, không theo trang)
      const fullHeight = mode === 'loading' || mode === 'photo' ? height : Math.max(height, sh);
      await s.send('Emulation.setDeviceMetricsOverride', { width: w, height: fullHeight, deviceScaleFactor: mobile ? 2 : 1, mobile });
      await sleep(100);
      if (mode !== 'loading') {
        // Đợi các ảnh đang hiện tải xong (tối đa 3 s); ảnh trong phần đang đóng không tính
        await s.send('Runtime.evaluate', {
          expression: `new Promise((done) => {
            const start = Date.now();
            const tick = () => {
              const shown = [...document.images].filter((i) => i.getClientRects().length > 0);
              if (shown.every((i) => i.complete) || Date.now() - start > 3000) done(shown.length);
              else setTimeout(tick, 50);
            };
            tick();
          })`,
          awaitPromise: true,
        });
      }
      const shot = await s.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: mode !== 'photo' });
      await writeFile(`${OUT}${n}.png`, Buffer.from(shot.data, 'base64'));
      const notes = [];
      if (sw > iw) notes.push(`tràn ngang ${sw - iw}px`);
      if (errors.length) notes.push(`lỗi console: ${[...new Set(errors)].join(' | ').slice(0, 300)}`);
      if (notes.length) problems += 1;
      console.log(`${n}.png${notes.map((t) => `  !! ${t}`).join('')}`);
    }
    s.close();
    if (problems) process.exitCode = 1;
  } finally {
    proc.kill();
    await sleep(300);
    await rm(profile, { recursive: true, force: true }).catch(() => {});
  }
}

await main();
