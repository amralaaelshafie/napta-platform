/* NAPTA website prototype — router, components, flows. Prototype only: no data leaves the page. */
{
const I = {
  user:'<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M4 20c1.5-3.5 4.4-5 8-5s6.5 1.5 8 5"/>',
  shield:'<path d="M12 3 5 6v5c0 4.4 2.9 8.3 7 9.5 4.1-1.2 7-5.1 7-9.5V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  board:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 11l3-3 2 2 4-4"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  chev:'<path d="m9 6 6 6-6 6"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  file:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z"/><path d="M14 3v6h6M8 14h8M8 17h5"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  alert:'<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17h.01"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  upload:'<path d="M12 16V4M7 9l5-5 5 5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  leaf:'<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19 14 10"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
  heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>'
};
const ic = (n, s = 20, cls = '') => `<svg class="${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ph = s => String(s).replace(/\s*\[\[(.+?)\]\]/g, '').replace(/[:：]\s*([.。]|$)/g, '$1');
const fill = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
let L = 'ar';
try { L = localStorage.getItem('napta-lang') || 'ar'; } catch (e) {}
let T = C[L];
const $ = s => document.querySelector(s);
const app = $('#app');
const ROUTES = ['home','programs','quran','arabic','foundations','about','how','teachers','pricing','faq','contact','login','register','trial','teach'];
const FOCUSED = ['login','register','trial','teach'];
const TZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return 'UTC'; } })();
const loc = () => L === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';
const sim = { taken: false, fail: false, notElig: false };

/* ---------- shared pieces ---------- */
const LOGO = {"ar": {"p": "<svg class=\"lk\" role=\"img\" aria-label=\"NAPTA \u0646\u0628\u062a\u0629\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 446 230\"><path d=\"M73.75999999999999 59.72 56.839999999999996 60.92 56.96 65.84C38.96 71.96000000000001 22.52 83.96000000000001 22.52 100.76C22.52 113.36 30.32 119.96000000000001 43.4 119.96000000000001C48.8 119.96000000000001 54.32 118.28 60.08 113.48C64.03999999999999 123.8 73.52 128.0 85.75999999999999 128.0V106.52C79.28 106.52 75.19999999999999 105.2 74.96000000000001 97.04ZM36.44 97.64C36.44 91.88 50.599999999999994 85.4 57.44 82.52000000000001L57.92 98.96000000000001C54.44 100.88 49.879999999999995 102.32 45.56 102.32C40.28 102.32 36.44 101.36 36.44 97.64Z\" fill=\"#245C45\"/><path d=\"M40.28 24.440000000000012 L51.08 35.24000000000001 L40.28 46.040000000000006 L29.480000000000004 35.24000000000001 Z\" fill=\"#245C45\"/><path d=\"M60.44 24.440000000000012 L71.24 35.24000000000001 L60.44 46.040000000000006 L49.64 35.24000000000001 Z\" fill=\"#245C45\"/><path d=\"M114.2 83.72 99.8 84.92 98.6 94.28C97.4 103.4 95.0 106.52 86.0 106.52V106.64L80.24 107.84V126.8L86.0 127.88V128.0H86.36C95.84 127.88 101.48 123.56 104.6 116.0C108.08 123.68 114.92 128.0 126.8 128.0V106.52C117.92 106.52 114.2 103.52 114.2 94.28Z\" fill=\"#245C45\"/><path d=\"M95.84 55.760000000000005 L106.64 66.56 L95.84 77.36 L85.04 66.56 Z\" fill=\"#245C45\"/><path d=\"M116.0 55.760000000000005 L126.8 66.56 L116.0 77.36 L105.2 66.56 Z\" fill=\"#245C45\"/><path d=\"M154.76 83.72 140.36 84.92 139.16 94.28C137.96 103.4 135.56 106.52 126.56 106.52V106.64L120.8 107.84V126.8L126.56 127.88V128.0H126.92C136.4 127.88 142.04 123.56 145.16 116.0C148.64 123.68 155.48 128.0 167.36 128.0V106.52C158.48 106.52 154.76 103.52 154.76 94.28Z\" fill=\"#245C45\"/><path d=\"M144.98 132.56 L155.78 143.36 L144.98 154.16000000000003 L134.17999999999998 143.36 Z\" fill=\"#245C45\"/><path d=\"M196.28 99.56C196.28 92.0 194.0 79.64 190.88 74.48L175.52 78.32C178.16 85.64 180.56 92.24000000000001 180.56 96.92C180.56 102.92 177.20000000000002 106.52 167.12 106.52V106.64L161.36 107.84V126.8L167.12 127.88V128.0H167.48000000000002C188.72 127.88 196.28 115.52 196.28 99.56Z\" fill=\"#245C45\"/><path transform=\"translate(183.74 55.64) rotate(16)\" d=\"M0 -16.2 Q13.2 0 0 16.2 Q-13.2 0 0 -16.2 Z M0 15.713999999999999 L-0.75 4.75 A1.98 1.98 0 1 1 0.75 4.75 Z\" fill=\"#245C45\" fill-rule=\"evenodd\"/><path d=\"M78.096 196.0V172.098H81.326L82.72 176.722V196.0ZM94.62 196.0 80.442 177.64 81.326 172.098 95.50399999999999 190.458ZM94.62 196.0 93.294 191.512V172.098H97.952V196.0ZM104.786 196.0 114.408 172.098H118.18199999999999L127.77 196.0H122.84L115.428 176.382H117.128L109.61399999999999 196.0ZM109.886 191.546V187.67H122.738V191.546ZM137.73200000000003 187.126V183.352H143.274Q144.36200000000002 183.352 145.24600000000004 182.91Q146.13000000000002 182.468 146.64000000000001 181.635Q147.15 180.802 147.15 179.612Q147.15 178.456 146.64000000000001 177.606Q146.13000000000002 176.756 145.24600000000004 176.31400000000002Q144.36200000000002 175.872 143.274 175.872H137.73200000000003V172.098H143.75000000000003Q146.02800000000002 172.098 147.84700000000004 173.01600000000002Q149.66600000000003 173.934 150.72000000000003 175.61700000000002Q151.774 177.3 151.774 179.612Q151.774 181.924 150.72000000000003 183.607Q149.66600000000003 185.29 147.84700000000004 186.208Q146.02800000000002 187.126 143.75000000000003 187.126ZM134.33200000000002 196.0V172.098H138.95600000000002V196.0ZM164.422 196.0V172.608H169.07999999999998V196.0ZM156.80599999999998 176.212V172.098H176.696V176.212ZM178.77 196.0 188.392 172.098H192.166L201.75400000000002 196.0H196.824L189.412 176.382H191.112L183.598 196.0ZM183.87 191.546V187.67H196.722V191.546Z\" fill=\"#245C45\"/><rect x=\"226.4\" y=\"58\" width=\"2\" height=\"140\" rx=\"1\" fill=\"#245C45\" opacity=\"0.35\"/><g transform=\"translate(236.4,14) scale(0.8)\"><path d=\"M118.77 214.485C164.27999999999997 214.485 187.855 187.425 187.855 144.785C187.855 126.53999999999999 183.755 109.525 178.42499999999998 90.665L150.95499999999998 97.84C156.285 118.34 160.385 134.125 160.385 149.09C160.385 167.745 145.42 177.585 120.615 177.79C97.245 177.995 84.125 166.31 84.125 147.04C84.125 138.43 86.78999999999999 128.18 91.91499999999999 116.905L62.19 108.70500000000001C55.22 124.49000000000001 52.35 138.84 52.35 151.345C52.35 187.835 75.72 214.485 118.77 214.485Z\" fill=\"#245C45\"/><path transform=\"translate(121.08 62.11) rotate(16)\" d=\"M0 -46.0 Q38 0 0 46.0 Q-38 0 0 -46.0 Z M0 44.62 L-2.17 13.55 A5.70 5.70 0 1 1 2.17 13.55 Z\" fill=\"#245C45\" fill-rule=\"evenodd\"/></g></svg>", "r": "<svg class=\"lk\" role=\"img\" aria-label=\"NAPTA \u0646\u0628\u062a\u0629\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 446 230\"><path d=\"M73.75999999999999 59.72 56.839999999999996 60.92 56.96 65.84C38.96 71.96000000000001 22.52 83.96000000000001 22.52 100.76C22.52 113.36 30.32 119.96000000000001 43.4 119.96000000000001C48.8 119.96000000000001 54.32 118.28 60.08 113.48C64.03999999999999 123.8 73.52 128.0 85.75999999999999 128.0V106.52C79.28 106.52 75.19999999999999 105.2 74.96000000000001 97.04ZM36.44 97.64C36.44 91.88 50.599999999999994 85.4 57.44 82.52000000000001L57.92 98.96000000000001C54.44 100.88 49.879999999999995 102.32 45.56 102.32C40.28 102.32 36.44 101.36 36.44 97.64Z\" fill=\"#F6F1E6\"/><path d=\"M40.28 24.440000000000012 L51.08 35.24000000000001 L40.28 46.040000000000006 L29.480000000000004 35.24000000000001 Z\" fill=\"#F6F1E6\"/><path d=\"M60.44 24.440000000000012 L71.24 35.24000000000001 L60.44 46.040000000000006 L49.64 35.24000000000001 Z\" fill=\"#F6F1E6\"/><path d=\"M114.2 83.72 99.8 84.92 98.6 94.28C97.4 103.4 95.0 106.52 86.0 106.52V106.64L80.24 107.84V126.8L86.0 127.88V128.0H86.36C95.84 127.88 101.48 123.56 104.6 116.0C108.08 123.68 114.92 128.0 126.8 128.0V106.52C117.92 106.52 114.2 103.52 114.2 94.28Z\" fill=\"#F6F1E6\"/><path d=\"M95.84 55.760000000000005 L106.64 66.56 L95.84 77.36 L85.04 66.56 Z\" fill=\"#F6F1E6\"/><path d=\"M116.0 55.760000000000005 L126.8 66.56 L116.0 77.36 L105.2 66.56 Z\" fill=\"#F6F1E6\"/><path d=\"M154.76 83.72 140.36 84.92 139.16 94.28C137.96 103.4 135.56 106.52 126.56 106.52V106.64L120.8 107.84V126.8L126.56 127.88V128.0H126.92C136.4 127.88 142.04 123.56 145.16 116.0C148.64 123.68 155.48 128.0 167.36 128.0V106.52C158.48 106.52 154.76 103.52 154.76 94.28Z\" fill=\"#F6F1E6\"/><path d=\"M144.98 132.56 L155.78 143.36 L144.98 154.16000000000003 L134.17999999999998 143.36 Z\" fill=\"#F6F1E6\"/><path d=\"M196.28 99.56C196.28 92.0 194.0 79.64 190.88 74.48L175.52 78.32C178.16 85.64 180.56 92.24000000000001 180.56 96.92C180.56 102.92 177.20000000000002 106.52 167.12 106.52V106.64L161.36 107.84V126.8L167.12 127.88V128.0H167.48000000000002C188.72 127.88 196.28 115.52 196.28 99.56Z\" fill=\"#F6F1E6\"/><path transform=\"translate(183.74 55.64) rotate(16)\" d=\"M0 -16.2 Q13.2 0 0 16.2 Q-13.2 0 0 -16.2 Z M0 15.713999999999999 L-0.75 4.75 A1.98 1.98 0 1 1 0.75 4.75 Z\" fill=\"#E9B96E\" fill-rule=\"evenodd\"/><path d=\"M78.096 196.0V172.098H81.326L82.72 176.722V196.0ZM94.62 196.0 80.442 177.64 81.326 172.098 95.50399999999999 190.458ZM94.62 196.0 93.294 191.512V172.098H97.952V196.0ZM104.786 196.0 114.408 172.098H118.18199999999999L127.77 196.0H122.84L115.428 176.382H117.128L109.61399999999999 196.0ZM109.886 191.546V187.67H122.738V191.546ZM137.73200000000003 187.126V183.352H143.274Q144.36200000000002 183.352 145.24600000000004 182.91Q146.13000000000002 182.468 146.64000000000001 181.635Q147.15 180.802 147.15 179.612Q147.15 178.456 146.64000000000001 177.606Q146.13000000000002 176.756 145.24600000000004 176.31400000000002Q144.36200000000002 175.872 143.274 175.872H137.73200000000003V172.098H143.75000000000003Q146.02800000000002 172.098 147.84700000000004 173.01600000000002Q149.66600000000003 173.934 150.72000000000003 175.61700000000002Q151.774 177.3 151.774 179.612Q151.774 181.924 150.72000000000003 183.607Q149.66600000000003 185.29 147.84700000000004 186.208Q146.02800000000002 187.126 143.75000000000003 187.126ZM134.33200000000002 196.0V172.098H138.95600000000002V196.0ZM164.422 196.0V172.608H169.07999999999998V196.0ZM156.80599999999998 176.212V172.098H176.696V176.212ZM178.77 196.0 188.392 172.098H192.166L201.75400000000002 196.0H196.824L189.412 176.382H191.112L183.598 196.0ZM183.87 191.546V187.67H196.722V191.546Z\" fill=\"#F6F1E6\"/><rect x=\"226.4\" y=\"58\" width=\"2\" height=\"140\" rx=\"1\" fill=\"#F6F1E6\" opacity=\"0.35\"/><g transform=\"translate(236.4,14) scale(0.8)\"><path d=\"M118.77 214.485C164.27999999999997 214.485 187.855 187.425 187.855 144.785C187.855 126.53999999999999 183.755 109.525 178.42499999999998 90.665L150.95499999999998 97.84C156.285 118.34 160.385 134.125 160.385 149.09C160.385 167.745 145.42 177.585 120.615 177.79C97.245 177.995 84.125 166.31 84.125 147.04C84.125 138.43 86.78999999999999 128.18 91.91499999999999 116.905L62.19 108.70500000000001C55.22 124.49000000000001 52.35 138.84 52.35 151.345C52.35 187.835 75.72 214.485 118.77 214.485Z\" fill=\"#F6F1E6\"/><path transform=\"translate(121.08 62.11) rotate(16)\" d=\"M0 -46.0 Q38 0 0 46.0 Q-38 0 0 -46.0 Z M0 44.62 L-2.17 13.55 A5.70 5.70 0 1 1 2.17 13.55 Z\" fill=\"#E9B96E\" fill-rule=\"evenodd\"/></g></svg>"}, "en": {"p": "<svg class=\"lk\" role=\"img\" aria-label=\"NAPTA \u0646\u0628\u062a\u0629\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 535 230\"><g transform=\"translate(20,14) scale(0.8)\"><path d=\"M118.77 214.485C164.27999999999997 214.485 187.855 187.425 187.855 144.785C187.855 126.53999999999999 183.755 109.525 178.42499999999998 90.665L150.95499999999998 97.84C156.285 118.34 160.385 134.125 160.385 149.09C160.385 167.745 145.42 177.585 120.615 177.79C97.245 177.995 84.125 166.31 84.125 147.04C84.125 138.43 86.78999999999999 128.18 91.91499999999999 116.905L62.19 108.70500000000001C55.22 124.49000000000001 52.35 138.84 52.35 151.345C52.35 187.835 75.72 214.485 118.77 214.485Z\" fill=\"#245C45\"/><path transform=\"translate(121.08 62.11) rotate(16)\" d=\"M0 -46.0 Q38 0 0 46.0 Q-38 0 0 -46.0 Z M0 44.62 L-2.17 13.55 A5.70 5.70 0 1 1 2.17 13.55 Z\" fill=\"#245C45\" fill-rule=\"evenodd\"/></g><rect x=\"222\" y=\"58\" width=\"2\" height=\"140\" rx=\"1\" fill=\"#245C45\" opacity=\"0.35\"/><path d=\"M251.61599999999999 120.0V65.166H259.026L262.224 75.774V120.0ZM289.524 120.0 256.998 77.88 259.026 65.166 291.552 107.286ZM289.524 120.0 286.48199999999997 109.70400000000001V65.166H297.168V120.0ZM307.386 120.0 329.46000000000004 65.166H338.11800000000005L360.11400000000003 120.0H348.80400000000003L331.8 74.994H335.70000000000005L318.46200000000005 120.0ZM319.086 109.782V100.89H348.57000000000005V109.782ZM377.508 99.642V90.98400000000001H390.222Q392.71799999999996 90.98400000000001 394.746 89.97Q396.774 88.956 397.94399999999996 87.045Q399.114 85.134 399.114 82.404Q399.114 79.75200000000001 397.94399999999996 77.802Q396.774 75.852 394.746 74.838Q392.71799999999996 73.824 390.222 73.824H377.508V65.166H391.31399999999996Q396.53999999999996 65.166 400.71299999999997 67.27199999999999Q404.88599999999997 69.378 407.304 73.239Q409.722 77.1 409.722 82.404Q409.722 87.708 407.304 91.569Q404.88599999999997 95.43 400.71299999999997 97.536Q396.53999999999996 99.642 391.31399999999996 99.642ZM369.70799999999997 120.0V65.166H380.316V120.0ZM433.278 120.0V66.336H443.96400000000006V120.0ZM415.80600000000004 74.604V65.166H461.43600000000004V74.604ZM460.734 120.0 482.808 65.166H491.466L513.462 120.0H502.152L485.14799999999997 74.994H489.048L471.81 120.0ZM472.43399999999997 109.782V100.89H501.918V109.782Z\" fill=\"#245C45\"/><path d=\"M446.19199999999995 162.446 436.88599999999997 163.106 436.95199999999994 165.812C427.05199999999996 169.178 418.01 175.778 418.01 185.018C418.01 191.948 422.29999999999995 195.578 429.49399999999997 195.578C432.46399999999994 195.578 435.49999999999994 194.654 438.66799999999995 192.014C440.84599999999995 197.69 446.05999999999995 200.0 452.792 200.0V188.186C449.22799999999995 188.186 446.984 187.46 446.852 182.972ZM425.66599999999994 183.302C425.66599999999994 180.13400000000001 433.45399999999995 176.57 437.21599999999995 174.986L437.47999999999996 184.028C435.566 185.084 433.058 185.876 430.68199999999996 185.876C427.77799999999996 185.876 425.66599999999994 185.348 425.66599999999994 183.302Z\" fill=\"#245C45\"/><path d=\"M427.77799999999996 143.042 L433.71799999999996 148.982 L427.77799999999996 154.922 L421.83799999999997 148.982 Z\" fill=\"#245C45\"/><path d=\"M438.86599999999993 143.042 L444.8059999999999 148.982 L438.86599999999993 154.922 L432.92599999999993 148.982 Z\" fill=\"#245C45\"/><path d=\"M468.43399999999997 175.646 460.51399999999995 176.30599999999998 459.854 181.454C459.19399999999996 186.47 457.87399999999997 188.186 452.924 188.186V188.252L449.756 188.912V199.34L452.924 199.934V200.0H453.12199999999996C458.33599999999996 199.934 461.438 197.558 463.154 193.4C465.068 197.624 468.83 200.0 475.364 200.0V188.186C470.47999999999996 188.186 468.43399999999997 186.536 468.43399999999997 181.454Z\" fill=\"#245C45\"/><path d=\"M458.336 160.268 L464.276 166.208 L458.336 172.148 L452.396 166.208 Z\" fill=\"#245C45\"/><path d=\"M469.424 160.268 L475.364 166.208 L469.424 172.148 L463.484 166.208 Z\" fill=\"#245C45\"/><path d=\"M490.74199999999996 175.646 482.82199999999995 176.30599999999998 482.162 181.454C481.50199999999995 186.47 480.18199999999996 188.186 475.23199999999997 188.186V188.252L472.06399999999996 188.912V199.34L475.23199999999997 199.934V200.0H475.42999999999995C480.64399999999995 199.934 483.746 197.558 485.462 193.4C487.376 197.624 491.138 200.0 497.67199999999997 200.0V188.186C492.78799999999995 188.186 490.74199999999996 186.536 490.74199999999996 181.454Z\" fill=\"#245C45\"/><path d=\"M485.36299999999994 202.508 L491.30299999999994 208.448 L485.36299999999994 214.388 L479.42299999999994 208.448 Z\" fill=\"#245C45\"/><path d=\"M513.578 184.358C513.578 180.2 512.324 173.402 510.60799999999995 170.564L502.15999999999997 172.676C503.61199999999997 176.702 504.93199999999996 180.332 504.93199999999996 182.906C504.93199999999996 186.206 503.08399999999995 188.186 497.53999999999996 188.186V188.252L494.37199999999996 188.912V199.34L497.53999999999996 199.934V200.0H497.73799999999994C509.41999999999996 199.934 513.578 193.136 513.578 184.358Z\" fill=\"#245C45\"/><path transform=\"translate(506.68 160.20) rotate(16)\" d=\"M0 -8.91 Q7.260000000000001 0 0 8.91 Q-7.260000000000001 0 0 -8.91 Z M0 8.6427 L-0.41 2.61 A1.09 1.09 0 1 1 0.41 2.61 Z\" fill=\"#245C45\" fill-rule=\"evenodd\"/></svg>", "r": "<svg class=\"lk\" role=\"img\" aria-label=\"NAPTA \u0646\u0628\u062a\u0629\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 535 230\"><g transform=\"translate(20,14) scale(0.8)\"><path d=\"M118.77 214.485C164.27999999999997 214.485 187.855 187.425 187.855 144.785C187.855 126.53999999999999 183.755 109.525 178.42499999999998 90.665L150.95499999999998 97.84C156.285 118.34 160.385 134.125 160.385 149.09C160.385 167.745 145.42 177.585 120.615 177.79C97.245 177.995 84.125 166.31 84.125 147.04C84.125 138.43 86.78999999999999 128.18 91.91499999999999 116.905L62.19 108.70500000000001C55.22 124.49000000000001 52.35 138.84 52.35 151.345C52.35 187.835 75.72 214.485 118.77 214.485Z\" fill=\"#F6F1E6\"/><path transform=\"translate(121.08 62.11) rotate(16)\" d=\"M0 -46.0 Q38 0 0 46.0 Q-38 0 0 -46.0 Z M0 44.62 L-2.17 13.55 A5.70 5.70 0 1 1 2.17 13.55 Z\" fill=\"#E9B96E\" fill-rule=\"evenodd\"/></g><rect x=\"222\" y=\"58\" width=\"2\" height=\"140\" rx=\"1\" fill=\"#F6F1E6\" opacity=\"0.35\"/><path d=\"M251.61599999999999 120.0V65.166H259.026L262.224 75.774V120.0ZM289.524 120.0 256.998 77.88 259.026 65.166 291.552 107.286ZM289.524 120.0 286.48199999999997 109.70400000000001V65.166H297.168V120.0ZM307.386 120.0 329.46000000000004 65.166H338.11800000000005L360.11400000000003 120.0H348.80400000000003L331.8 74.994H335.70000000000005L318.46200000000005 120.0ZM319.086 109.782V100.89H348.57000000000005V109.782ZM377.508 99.642V90.98400000000001H390.222Q392.71799999999996 90.98400000000001 394.746 89.97Q396.774 88.956 397.94399999999996 87.045Q399.114 85.134 399.114 82.404Q399.114 79.75200000000001 397.94399999999996 77.802Q396.774 75.852 394.746 74.838Q392.71799999999996 73.824 390.222 73.824H377.508V65.166H391.31399999999996Q396.53999999999996 65.166 400.71299999999997 67.27199999999999Q404.88599999999997 69.378 407.304 73.239Q409.722 77.1 409.722 82.404Q409.722 87.708 407.304 91.569Q404.88599999999997 95.43 400.71299999999997 97.536Q396.53999999999996 99.642 391.31399999999996 99.642ZM369.70799999999997 120.0V65.166H380.316V120.0ZM433.278 120.0V66.336H443.96400000000006V120.0ZM415.80600000000004 74.604V65.166H461.43600000000004V74.604ZM460.734 120.0 482.808 65.166H491.466L513.462 120.0H502.152L485.14799999999997 74.994H489.048L471.81 120.0ZM472.43399999999997 109.782V100.89H501.918V109.782Z\" fill=\"#F6F1E6\"/><path d=\"M446.19199999999995 162.446 436.88599999999997 163.106 436.95199999999994 165.812C427.05199999999996 169.178 418.01 175.778 418.01 185.018C418.01 191.948 422.29999999999995 195.578 429.49399999999997 195.578C432.46399999999994 195.578 435.49999999999994 194.654 438.66799999999995 192.014C440.84599999999995 197.69 446.05999999999995 200.0 452.792 200.0V188.186C449.22799999999995 188.186 446.984 187.46 446.852 182.972ZM425.66599999999994 183.302C425.66599999999994 180.13400000000001 433.45399999999995 176.57 437.21599999999995 174.986L437.47999999999996 184.028C435.566 185.084 433.058 185.876 430.68199999999996 185.876C427.77799999999996 185.876 425.66599999999994 185.348 425.66599999999994 183.302Z\" fill=\"#F6F1E6\"/><path d=\"M427.77799999999996 143.042 L433.71799999999996 148.982 L427.77799999999996 154.922 L421.83799999999997 148.982 Z\" fill=\"#F6F1E6\"/><path d=\"M438.86599999999993 143.042 L444.8059999999999 148.982 L438.86599999999993 154.922 L432.92599999999993 148.982 Z\" fill=\"#F6F1E6\"/><path d=\"M468.43399999999997 175.646 460.51399999999995 176.30599999999998 459.854 181.454C459.19399999999996 186.47 457.87399999999997 188.186 452.924 188.186V188.252L449.756 188.912V199.34L452.924 199.934V200.0H453.12199999999996C458.33599999999996 199.934 461.438 197.558 463.154 193.4C465.068 197.624 468.83 200.0 475.364 200.0V188.186C470.47999999999996 188.186 468.43399999999997 186.536 468.43399999999997 181.454Z\" fill=\"#F6F1E6\"/><path d=\"M458.336 160.268 L464.276 166.208 L458.336 172.148 L452.396 166.208 Z\" fill=\"#F6F1E6\"/><path d=\"M469.424 160.268 L475.364 166.208 L469.424 172.148 L463.484 166.208 Z\" fill=\"#F6F1E6\"/><path d=\"M490.74199999999996 175.646 482.82199999999995 176.30599999999998 482.162 181.454C481.50199999999995 186.47 480.18199999999996 188.186 475.23199999999997 188.186V188.252L472.06399999999996 188.912V199.34L475.23199999999997 199.934V200.0H475.42999999999995C480.64399999999995 199.934 483.746 197.558 485.462 193.4C487.376 197.624 491.138 200.0 497.67199999999997 200.0V188.186C492.78799999999995 188.186 490.74199999999996 186.536 490.74199999999996 181.454Z\" fill=\"#F6F1E6\"/><path d=\"M485.36299999999994 202.508 L491.30299999999994 208.448 L485.36299999999994 214.388 L479.42299999999994 208.448 Z\" fill=\"#F6F1E6\"/><path d=\"M513.578 184.358C513.578 180.2 512.324 173.402 510.60799999999995 170.564L502.15999999999997 172.676C503.61199999999997 176.702 504.93199999999996 180.332 504.93199999999996 182.906C504.93199999999996 186.206 503.08399999999995 188.186 497.53999999999996 188.186V188.252L494.37199999999996 188.912V199.34L497.53999999999996 199.934V200.0H497.73799999999994C509.41999999999996 199.934 513.578 193.136 513.578 184.358Z\" fill=\"#F6F1E6\"/><path transform=\"translate(506.68 160.20) rotate(16)\" d=\"M0 -8.91 Q7.260000000000001 0 0 8.91 Q-7.260000000000001 0 0 -8.91 Z M0 8.6427 L-0.41 2.61 A1.09 1.09 0 1 1 0.41 2.61 Z\" fill=\"#E9B96E\" fill-rule=\"evenodd\"/></svg>"}};
const logo = (rev) => `<a class="logo" href="#home" aria-label="NAPTA home">${LOGO[L][rev?'r':'p']}</a>`;
const langSw = () => `<div class="lang" role="group" aria-label="Language"><button data-lang="en" aria-pressed="${L==='en'}">EN</button><button data-lang="ar" aria-pressed="${L==='ar'}">ع</button></div>`;
const navItems = ['programs','how','teachers','pricing','about','faq'];
function header(r) {
  if (FOCUSED.includes(r)) return `<header class="hdr scrolled"><div class="wrap">${logo()}<div class="hdr-end">${langSw()}<a class="btn text sm" href="#home">${ic('x',18)} ${T.nav.close}</a></div></div></header>`;
  const cur = ['quran','arabic','foundations'].includes(r) ? 'programs' : r;
  return `<header class="hdr" id="hdr"><div class="wrap">${logo()}
   <nav class="nav" aria-label="Main">${navItems.map(k => `<a href="#${k}" ${cur===k?'aria-current="page"':''}>${T.nav[k]}</a>`).join('')}</nav>
   <div class="hdr-end">${langSw()}<a class="btn text sm login" href="app.html#/login">${T.nav.login}</a><a class="btn sm" href="app.html#/signup">${T.nav.trial}</a>
   <button class="burger" data-act="drawer" aria-label="${T.nav.menu}" aria-expanded="false">${ic('menu',22)}</button></div></div></header>
   <div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="${T.nav.menu}"><div class="panel">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">${logo()}<button class="burger" style="display:grid" data-act="drawer-close" aria-label="${T.nav.close}">${ic('x',22)}</button></div>
    <a class="l" href="#home" ${cur==='home'?'aria-current="page"':''}>${T.nav.home}</a>
    ${[...navItems,'contact'].map(k => `<a class="l" href="#${k}" ${cur===k?'aria-current="page"':''}>${T.nav[k]}</a>`).join('')}
    <div style="margin-top:auto;display:grid;gap:10px;padding-top:20px">${langSw()}<a class="btn ghost block" href="app.html#/login">${T.nav.login}</a><a class="btn block" href="app.html#/signup">${T.nav.trial}</a></div>
   </div></div>`;
}
function footer() {
  const f = T.footer;
  return `<footer class="ftr"><div class="wrap"><div class="cols">
   <div>${logo(1)}<p class="small" style="margin-top:16px;max-width:34ch">${f.about}</p>
    <p class="small" style="margin-top:14px;display:grid;gap:6px"><span>${ic('mail',16)} ${f.email}: <a href="mailto:${EMAIL}" style="display:inline;padding:0;color:inherit" dir="ltr">${EMAIL}</a></span><span>${ic('phone',16)} ${f.phone}: ${phones()}</span><span>${ic('phone',16)} ${f.whatsapp}: ${PHONES.map(n=>`<a class="num" href="https://wa.me/2${n}" target="_blank" rel="noopener" style="display:inline;padding:0;color:inherit">${fmtPh(n)}</a>`).join(' · ')}</span></p></div>
   <div><h4>${f.explore}</h4>${['programs','quran','arabic','foundations','pricing'].map(k=>`<a href="#${k}">${T.ttl[k]}</a>`).join('')}</div>
   <div><h4>${f.company}</h4>${['about','how','teachers','teach'].map(k=>`<a href="#${k}">${T.ttl[k]}</a>`).join('')}</div>
   <div><h4>${f.help}</h4>${['faq','contact','login'].map(k=>`<a href="#${k}">${T.ttl[k]}</a>`).join('')}<a href="app.html#/privacy">${f.privacy}</a><a href="app.html#/terms">${f.terms}</a></div>
  </div><div class="base"><span>${f.rights}</span><span>${f.proto}</span></div></div></footer>`;
}
const fmtPh = n => '+20 ' + n.slice(1,4) + ' ' + n.slice(4,7) + ' ' + n.slice(7);
const phones = () => PHONES.map(n => `<a class="num" href="tel:+2${n}" style="display:inline;padding:0;color:inherit">${fmtPh(n)}</a>`).join(' · ');
const secHead = (k, t, l, center) => `<div class="sec-head ${center?'center':''}">${k?`<span class="kicker">${k}</span>`:''}<h2 class="h2">${t}</h2>${l?`<p class="lead">${ph(l)}</p>`:''}</div>`;
const crumbs = (...items) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">${T.common.home}</a>${items.map(([h,t]) => `${ic('chev',14,'flip')}${h?`<a href="#${h}">${t}</a>`:`<span aria-current="page">${t}</span>`}`).join('')}</nav>`;
const checkList = arr => `<ul class="list">${arr.map(x => `<li>${ic('check',18)}<span>${ph(x)}</span></li>`).join('')}</ul>`;
const photoImg = (src, alt, tall, w, h) => `<figure class="photo-img ${tall?'tall':''}" style="margin:0"><img src="img/${src}.webp" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy"></figure>`;
const photo = (cap, tall) => { const [a, ...b] = cap.split('·'); return `<div class="photo-slot ${tall?'tall':''}" role="img" aria-label="${esc(cap)}"><div class="cap"><b>${a.trim()}</b>${b.join('·').trim()}</div></div>`; };

/* ---------- home sections ---------- */
function hero() {
  const h = T.hero;
  return `<section class="hero"><div class="wrap">
   <div class="fade"><span class="kicker">${h.kicker}</span>
    <h1 class="d1">${h.h1a}<br><em class="${L==='ar'?'swash':''}">${h.h1b}</em></h1>
    <p class="lead" style="margin-top:20px">${h.lead}</p>
    <div class="btn-row" style="margin-top:30px"><a class="btn" href="app.html#/signup">${T.nav.trial} ${ic('arrow',18,'flip')}</a><a class="btn ghost" href="#programs">${T.common.explore}</a></div>
    <div class="trust">${h.trust.map((t,i)=>`<span>${ic(['user','globe','clock'][i],18)}${t}</span>`).join('')}</div></div>
   <div class="stage" aria-label="Preview of a NAPTA lesson">
    <img class="photo" src="img/hero.webp" alt="${esc(h.photoAlt)}" width="1024" height="1024" fetchpriority="high">
    <div class="fl lesson"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><div><div class="t">${h.lessonT}</div><div class="s">${ph(h.lessonS.replace('[name]','[['+(L==='ar'?'الاسم':'name')+']]').replace('[الاسم]','[[الاسم]]'))}</div></div><span class="live">${h.live}</span></div>
     <div class="board"><div><div class="ar-big">أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ</div><div class="mini-tools" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div><div class="vid" aria-hidden="true"></div></div></div>
    <div class="fl mem"><div style="display:flex;justify-content:space-between;gap:8px"><div class="t">${h.memT}</div><div class="s">${h.memV}</div></div><div class="s" style="margin:2px 0 10px">${h.memS}</div><div class="bar"><span style="width:38%"></span></div></div>
    </div>
   </div></div></section>`;
}
function programCards() {
  return `<div class="g3">${T.programs.map(p => `<a class="card prog" href="#${p.id}"><div class="top"><div class="glyph" aria-hidden="true">${p.glyph}</div><h3 class="h3" style="margin:14px 0 8px">${p.title}</h3><p class="muted small">${p.short}</p>${checkList(p.points)}</div><div class="bottom" style="padding-top:22px"><span class="link">${T.common.learn} ${ic('arrow',18,'flip')}</span></div></a>`).join('')}</div>`;
}
const TEACHERS = [
  { ar: 'أ. أسماء', en: 'Ms. Asmaa', qa: 'جامعة الأزهر، كلية التجارة (شعبة اللغة الإنجليزية)', qe: 'Al-Azhar University, Faculty of Commerce (English section)', i: 'أ' },
  { ar: 'أ. عمرو علاء', en: 'Mr. Amr Alaa', qa: 'جامعة الأزهر، بكالوريوس الإعلام (إذاعة وتليفزيون)', qe: 'Al-Azhar University, B.A. Mass Media (Radio & TV)', i: 'ع' }
];
function teacherCards() {
  return `<div class="g3">${TEACHERS.map(x=>`<div class="card tcard"><div class="ph-img" aria-hidden="true" style="display:grid;place-items:center;font:700 64px/1 var(--ar,inherit);color:var(--forest,#245C45);background:var(--botanical,#DCE9D8)">${x.i}</div><div class="body"><h3 class="h3">${L==='ar'?x.ar:x.en}</h3><p class="xs muted">${L==='ar'?x.qa:x.qe}</p><div class="tags"><span class="tag">AR · EN</span></div></div></div>`).join('')}</div>`;
}
const faqList = (items) => `<div class="faq">${items.map(f => `<details><summary>${f.q}<span class="pm">${ic('plus',16)}</span></summary><div>${ph(f.a)}</div></details>`).join('')}</div>`;
const ctaBand = () => `<section class="sec"><div class="wrap"><div class="cta-band"><div><h2 class="h2">${T.ctaBand.title}</h2><p class="lead" style="color:#CFE0CC;margin-top:12px">${T.ctaBand.lead}</p></div><div class="btn-row"><a class="btn gold" href="app.html#/signup">${T.nav.trial}</a><a class="btn ghost" style="color:var(--cream);border-color:#7EAA83" href="#programs">${T.ctaBand.alt}</a></div></div></div></section>`;

function home() {
  const w = T.why, h = T.howSec, t = T.teach, b = T.benefits, j = T.journey, q = T.testi;
  return hero() +
  `<section class="sec white" id="programs-sec"><div class="wrap">${secHead(T.programsSec.kicker, T.programsSec.title, T.programsSec.lead)}${programCards()}</div></section>
   <section class="sec"><div class="wrap">${secHead(w.kicker, w.title)}<div class="g3">${w.items.map(x=>`<div class="card" style="background:transparent;border:0;padding:0 0 8px"><div class="ico">${ic(x.ic,22)}</div><h3 class="h3" style="margin-top:8px">${x.t}</h3><p class="muted small">${ph(x.d)}</p></div>`).join('')}</div></div></section>
   <section class="sec white"><div class="wrap">${secHead(h.kicker, h.title)}<div class="steps">${h.steps.map((s,i)=>`<div class="step"><div class="n">${(i+1).toLocaleString(loc())}</div><h3 class="h3">${s.t}</h3><p class="muted small">${s.d}</p></div>`).join('')}</div><div class="btn-row" style="margin-top:36px"><a class="btn" href="app.html#/signup">${T.nav.trial}</a><a class="btn text" href="#how">${T.common.learn} ${ic('arrow',18,'flip')}</a></div></div></section>
   <section class="sec"><div class="wrap"><div class="g2" style="align-items:start;margin-bottom:40px"><div>${secHead(t.kicker, t.title, t.lead)}</div><div style="padding-top:8px">${checkList(t.criteria)}<a class="btn ghost" style="margin-top:22px" href="#teachers">${T.nav.teachers}</a></div></div>${teacherCards()}</div></section>
   <section class="sec white"><div class="wrap g2"><div>${photoImg('teacher', b.photoAlt, true, 928, 1152)}</div><div>${secHead(b.kicker, b.title)}<div style="display:grid;gap:22px">${b.items.map((x,i)=>`<div style="display:flex;gap:16px"><div class="ico">${ic(['book','globe','heart','sun'][i],22)}</div><div><h3 class="h3">${x.t}</h3><p class="muted small" style="margin:4px 0 0">${x.d}</p></div></div>`).join('')}</div></div></div></section>
   <section class="sec green"><div class="wrap">${secHead(j.kicker, j.title, j.lead)}<div class="journey">${j.stages.map((s,i)=>`<div class="stage-j">${ic('leaf',22+ i*6)}<h3 class="h3">${s.t}</h3><p class="small muted" style="margin:0">${s.d}</p></div>`).join('')}</div></div></section>
   <section class="sec white"><div class="wrap g2" style="align-items:start"><div>${secHead(T.faqSec.kicker, T.faqSec.title)}<p class="muted">${T.common.orContact}</p><a class="btn ghost" href="#contact" style="margin-top:8px">${T.common.talk}</a></div><div>${faqList(T.faq.slice(0,6))}<a class="link" href="#faq" style="margin-top:18px">${T.faqSec.more} ${ic('arrow',18,'flip')}</a></div></div></section>` + ctaBand();
}

/* ---------- inner pages ---------- */
const pageHero = (title, lead, cr, extra = '') => `<section class="phero"><div class="wrap">${cr}<h1 class="d1" style="font-size:clamp(34px,4.4vw,54px)">${title}</h1><p class="lead" style="margin-top:16px">${ph(lead)}</p>${extra}</div></section>`;
function programsPage() {
  const p = T.pages.programs, names = T.programs.map(x=>x.title);
  return pageHero(p.title, p.lead, crumbs([null, T.ttl.programs])) +
  `<section class="sec white" style="padding-top:48px"><div class="wrap">${programCards()}</div></section>
   <section class="sec"><div class="wrap"><h2 class="h2" style="margin-bottom:24px">${p.compare}</h2><div class="scroll"><table class="cmp" style="width:100%;border-collapse:collapse;background:var(--paper);border-radius:20px;overflow:hidden;min-width:640px"><thead><tr><th></th>${names.map(n=>`<th style="text-align:start;padding:18px;background:var(--botanical)">${n}</th>`).join('')}</tr></thead><tbody>${p.rows.map(r=>`<tr>${r.map((c,i)=>`<td style="padding:16px 18px;border-top:1px solid var(--line);${i?'':'font-weight:600;color:var(--muted)'}">${ph(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div></section>` + ctaBand();
}
const PIMG = { quran: ["quran", "A child's hands resting on a Mushaf on a wooden rehal stand", "يدا طفل على مصحف فوق حامل خشبي"], arabic: ["arabic", "A child practising Arabic handwriting in a notebook", "طفل يتدرّب على الكتابة في كرّاسته"] };
function programDetail(id) {
  const p = T.programs.find(x=>x.id===id), d = T.pages[id], s = T.pages.sec;
  return `<section class="phero"><div class="wrap g2"><div>${crumbs(['programs',T.ttl.programs],[null,p.title])}<h1 class="d1" style="font-size:clamp(34px,4.4vw,54px)">${p.title}</h1><p class="lead" style="margin-top:16px">${d.lead}</p><div class="btn-row" style="margin-top:26px"><a class="btn" href="app.html#/signup">${T.common.book}</a></div></div>
   ${PIMG[id] ? `<figure class="prog-visual" style="margin:0"><img src="img/${PIMG[id][0]}.webp" alt="${esc(PIMG[id][L==='ar'?2:1])}" width="1152" height="928"><span class="pg" aria-hidden="true">${p.glyph}</span></figure>` : `<div class="prog-visual glyph-only"><span aria-hidden="true">${p.glyph}</span></div>`}</div></section>
   <section class="sec white"><div class="wrap"><p class="xs"><span class="ph">${s.curriculum}</span></p><div class="g2" style="align-items:start;margin-top:18px"><div><h2 class="h3" style="font-size:26px;margin-bottom:14px">${s.forWho}</h2>${checkList(d.forWho)}</div><div><h2 class="h3" style="font-size:26px;margin-bottom:14px">${s.learn}</h2>${checkList(d.learn)}</div></div></div></section>
   <section class="sec"><div class="wrap g3">
    <div class="card"><div class="ico">${ic('video',22)}</div><h3 class="h3">${s.format}</h3><p class="muted small">${s.format1}</p></div>
    <div class="card"><div class="ico">${ic('clock',22)}</div><h3 class="h3">${L==='ar'?'المدة والتكرار':'Duration & frequency'}</h3><p class="muted small">${s.format2}</p></div>
    <div class="card"><div class="ico">${ic('chart',22)}</div><h3 class="h3">${s.tracking}</h3><p class="muted small">${d.tracking}</p></div></div></section>` + ctaBand();
}
function aboutPage() {
  const a = T.pages.about;
  return pageHero(a.title, a.lead, crumbs([null, T.ttl.about])) +
  `<section class="sec white"><div class="wrap g2"><div>${photoImg('lesson', L==='ar'?'طفل يرفع يده أثناء حصة مباشرة أونلاين مع معلمته':'A boy raises his hand during a live online lesson with his teacher', false, 1152, 928)}</div><div><span class="kicker">${a.storyT}</span><p class="lead" style="color:var(--ink)">${a.story}</p><p class="xs"><span class="ph">${a.storyNote}</span></p><h2 class="h3" style="margin-top:28px">${a.missionT}</h2><p class="muted">${a.mission}</p></div></div></section>
   <section class="sec"><div class="wrap">${secHead('', a.valuesT)}<div class="g4">${a.values.map(([t,d],i)=>`<div class="card"><div class="ico">${ic(['heart','shield','info','leaf'][i],22)}</div><h3 class="h3">${t}</h3><p class="muted small">${d}</p></div>`).join('')}</div></div></section>
   <section class="sec soft"><div class="wrap">${secHead('', a.serveT)}<div class="g4">${a.serve.map(s=>`<div style="background:var(--paper);border-radius:18px;padding:20px;font-weight:600">${s}</div>`).join('')}</div></div></section>` + ctaBand();
}
function howPage() {
  const h = T.pages.how;
  return pageHero(h.title, h.lead, crumbs([null, T.ttl.how])) +
  `<section class="sec white"><div class="wrap"><div class="steps">${T.howSec.steps.map((s,i)=>`<div class="step"><div class="n">${(i+1).toLocaleString(loc())}</div><h3 class="h3">${s.t}</h3><p class="muted small">${s.d}</p></div>`).join('')}</div></div></section>
   <section class="sec"><div class="wrap">${secHead('', h.classT)}<div class="g4">${h.classItems.map(([i,t,d])=>`<div class="card"><div class="ico">${ic(i,22)}</div><h3 class="h3">${t}</h3><p class="muted small">${d}</p></div>`).join('')}</div></div></section>
   <section class="sec white"><div class="wrap g2" style="align-items:start"><div><h2 class="h2" style="margin-bottom:18px">${h.needT}</h2>${checkList(h.need)}</div><div><h2 class="h2" style="margin-bottom:18px">${h.parentT}</h2>${checkList(h.parent)}</div></div></section>` + ctaBand();
}
function teachersPage() {
  const t = T.pages.teachers;
  return pageHero(t.title, t.lead, crumbs([null, T.ttl.teachers])) +
  `<section class="sec white" style="padding-top:48px"><div class="wrap"><div style="margin-bottom:32px">${checkList(T.teach.criteria)}</div>${teacherCards(6)}</div></section>
   <section class="sec"><div class="wrap"><div class="cta-band" style="background:var(--botanical);color:var(--ink)"><div><h2 class="h2">${t.joinT}</h2><p class="lead" style="margin-top:10px">${t.joinD}</p></div><a class="btn" href="#teach">${t.joinB} ${ic('arrow',18,'flip')}</a></div></div></section>`;
}
function pricingPage() {
  const p = T.pages.pricing, PK = [[L==='ar'?'أساسية':'Starter',8,800,false],[L==='ar'?'منتظمة':'Regular',12,1100,true],[L==='ar'?'مكثفة':'Intensive',16,1400,false]], nf = x => Number(x).toLocaleString(loc()), cur = L==='ar'?'ج.م':'EGP';
  return pageHero(p.title, p.lead, crumbs([null, T.ttl.pricing])) +
  `<section class="sec white" style="padding-top:56px"><div class="wrap g3">${PK.map(([nm,les,pr,f])=>`<div class="card price ${f?'feat':''}">${f?`<span class="badge">${p.pop}</span>`:''}<h3 class="h3">${nm}</h3><div class="amt"><span>${nf(pr)} ${cur}</span><span class="small muted" style="font-weight:400">${p.perMonth}</span></div>
     <div style="display:grid;gap:10px;margin:8px 0 6px;font-size:15.5px"><span>${ic('book',18)} ${nf(les)} ${p.lessons}</span><span>${ic('clock',18)} ${nf(30)} ${p.minutes}</span><span>${ic('calendar',18)} ${p.period}</span></div>
     <hr style="border:0;border-top:1px solid var(--line);width:100%">${checkList(p.incl)}<a class="btn ${f?'':'ghost'} block" style="margin-top:auto" href="app.html#/signup">${p.choose}</a></div>`).join('')}</div>
   <p class="small muted wrap" style="margin-top:20px">${p.renew}</p></section>
   <section class="sec"><div class="wrap"><h2 class="h2">${p.payT}</h2><p class="muted">${p.payD}</p><div class="g2" style="margin-top:22px;align-items:start"><div><h3 class="h3" style="margin-bottom:12px">${p.payEg}</h3><div class="pay"><span>InstaPay</span><span>Vodafone Cash</span></div></div><div><h3 class="h3" style="margin-bottom:12px">${p.payIntl}</h3><div class="pay"><span>${p.card} · Kashier</span></div></div></div></div></section>`;
}
let faqCat = 'all';
function faqPage() {
  const f = T.pages.faq, items = T.faq.filter(x => faqCat==='all' || x.c===faqCat);
  return pageHero(f.title, f.lead, crumbs([null, T.ttl.faq])) +
  `<section class="sec white" style="padding-top:48px"><div class="wrap"><div class="faq-cats" role="group">${Object.entries(T.faqCats).map(([k,v])=>`<button class="chipbtn" data-faq="${k}" aria-pressed="${faqCat===k}">${v}</button>`).join('')}</div>${faqList(items)}</div></section>` + ctaBand();
}
let contactSent = false;
function contactPage() {
  const c = T.pages.contact;
  const form = contactSent ? `<div class="fade" style="text-align:center;padding:40px 0"><div class="success-ic" style="margin-inline:auto">${ic('check',40)}</div><h2 class="h2">${c.sent}</h2><p class="muted" style="margin-inline:auto">${ph(c.sentD)}</p><button class="btn ghost" data-act="contact-again" style="margin-top:16px">${c.again}</button></div>` :
  `<form id="contactF" novalidate><div class="row2">${field('cname', c.name)}${field('cemail', c.email, 'email')}</div>${field('cphone', c.phone, 'tel', T.common.optional)}
    <div class="field"><label for="ctopic">${c.topic}</label><select class="input" id="ctopic">${c.topics.map(t=>`<option>${t}</option>`).join('')}</select></div>
    <div class="field"><label for="cmsg">${c.msg}</label><textarea class="input" id="cmsg"></textarea></div><button class="btn" type="submit">${c.send}</button></form>`;
  return pageHero(c.title, c.lead, crumbs([null, T.ttl.contact])) +
  `<section class="sec white" style="padding-top:48px"><div class="wrap g2" style="align-items:start"><div class="card" style="background:var(--paper);border:1px solid var(--line)">${form}</div>
   <div style="display:grid;gap:16px"><div class="card" style="flex-direction:row;align-items:center"><div class="ico">${ic('phone',22)}</div><div><b>${T.footer.phone}</b><div style="display:grid;gap:2px">${PHONES.map(n=>`<a class="num" style="font-weight:600;text-decoration:none" href="tel:+2${n}">${fmtPh(n)}</a>`).join('')}</div></div></div>${[['mail',T.footer.email,`<a href="mailto:${EMAIL}" style="display:inline;padding:0;color:inherit" dir="ltr">${EMAIL}</a>`],['phone',T.footer.whatsapp,`${PHONES.map(n=>`<a class="num" href="https://wa.me/2${n}" target="_blank" rel="noopener" style="display:inline;padding:0;color:inherit">${fmtPh(n)}</a>`).join(' · ')}`]].map(([i,t,v])=>`<div class="card" style="flex-direction:row;align-items:center"><div class="ico">${ic(i,22)}</div><div><b>${t}</b><div style="font-weight:600">${v}</div></div></div>`).join('')}<div class="note">${ic('info',20)}<span>${T.common.orContact} <a href="#faq">${T.ttl.faq}</a></span></div></div></div></section>`;
}

/* ---------- form helpers ---------- */
function field(id, label, type = 'text', hint = '', val = '', attrs = '') {
  return `<div class="field"><label for="${id}">${label}${hint && hint===T.common.optional?` <span class="muted" style="font-weight:400">(${hint})</span>`:''}</label><input class="input" id="${id}" type="${type}" value="${esc(val)}" ${attrs} aria-describedby="${id}-h ${id}-e">${hint && hint!==T.common.optional?`<span class="hint" id="${id}-h">${ph(hint)}</span>`:''}<span class="err" id="${id}-e" hidden></span></div>`;
}
function setErr(id, msg) {
  const el = document.getElementById(id), e = document.getElementById(id+'-e');
  if (el) el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (e) { e.hidden = !msg; e.innerHTML = msg ? ic('alert',16)+msg : ''; }
  return !msg;
}
const v = id => (document.getElementById(id)?.value || '').trim();
const isEmail = s => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
const radios = (name, opts, cur, cls = 'opt-grid') => `<div class="${cls}" role="radiogroup">${opts.map((o,i)=>{const [t,d]=Array.isArray(o)?o:[o];return `<label class="opt"><input type="radio" name="${name}" value="${i}" ${String(cur)===String(i)?'checked':''}><span class="ot">${t}</span>${d?`<span class="od">${d}</span>`:''}</label>`;}).join('')}</div>`;
const chips = (name, opts, cur = []) => `<div class="chips">${opts.map((o,i)=>`<label><input type="checkbox" name="${name}" value="${i}" ${cur.includes(String(i))?'checked':''}><span>${o}</span></label>`).join('')}</div>`;
const getR = n => document.querySelector(`input[name="${n}"]:checked`)?.value;
const getC = n => [...document.querySelectorAll(`input[name="${n}"]:checked`)].map(x=>x.value);
const groupErr = (id, msg) => `<span class="err" id="${id}" ${msg?'':'hidden'}>${msg?ic('alert',16)+msg:''}</span>`;
function authShell(inner, sideExtra = '') {
  const a = T.auth;
  return `<div class="auth"><div class="main"><div class="form-col fade">${inner}</div></div>
   <aside class="side"><div><span class="kicker">NAPTA · نبتة</span><h2 class="h2 ${L==='ar'?'swash':''}" style="font-size:clamp(32px,3.4vw,46px)">${a.sideT}</h2><p class="lead" style="margin-top:12px">${a.sideL}</p></div>
   ${sideExtra || `<ul class="list" style="font-size:16px">${a.sideList.map(x=>`<li>${ic('check',18)}<span>${ph(x)}</span></li>`).join('')}</ul>`}
   <div class="xs" style="color:#9FBFA6">${T.footer.proto}</div></aside></div>`;
}

/* ---------- login ---------- */
let loginTab = 0, loginErr = false;
function loginPage() {
  const a = T.auth;
  const body = loginTab === 0 ?
   `${loginErr?`<div class="note err-n" style="margin-bottom:18px" role="alert">${ic('alert',20)}<span>${a.loginErr}</span></div>`:''}${field('lemail', a.email, 'text', '', '', 'autocomplete="username"')}${field('lpass', a.password, 'password', '', '', 'autocomplete="current-password"')}<div style="display:flex;justify-content:flex-end;margin:-6px 0 18px"><a class="small" href="app.html#/login" data-act="noop">${a.forgot}</a></div>` :
   `<div class="note" style="margin-bottom:18px">${ic('info',20)}<span>${ph(a.studentNote)}</span></div>${field('lcode', a.childCode, 'text', a.childCodeH)}<div class="field"><span class="lbl">${a.pin}</span><div class="otp" id="pin">${[0,1,2,3].map(i=>`<input inputmode="numeric" maxlength="1" aria-label="PIN ${i+1}">`).join('')}</div>${groupErr('pin-e')}</div>`;
  return authShell(`<h1 class="h2">${a.loginT}</h1><p class="muted" style="margin:8px 0 26px">${a.loginL}</p>
   <div class="tabs2" role="tablist">${[a.parentTeacher,a.student].map((t,i)=>`<button role="tab" aria-selected="${loginTab===i}" data-ltab="${i}">${t}</button>`).join('')}</div>
   <form id="loginF" novalidate>${body}<button class="btn block" type="submit">${a.login}</button></form>
   <p class="small muted" style="margin-top:24px;text-align:center;max-width:none">${a.noAcc} <a href="app.html#/signup">${a.create}</a></p>`);
}

/* ---------- parent registration ---------- */
const R = { step: -1, d: { country: '', tz: TZ, uiLang: L }, otpErr: false, resend: 0, checking: false, elig: null };
const childName = () => R.d.cname || (L==='ar' ? 'يوسف' : 'Yusuf');
const COUNTRIES = { en: ['United Kingdom','United States','Canada','Germany','France','Netherlands','Australia','Saudi Arabia','UAE','Egypt','Malaysia','Other'], ar: ['المملكة المتحدة','الولايات المتحدة','كندا','ألمانيا','فرنسا','هولندا','أستراليا','السعودية','الإمارات','مصر','ماليزيا','أخرى'] };
function regPage() {
  const g = T.reg, a = T.auth;
  if (R.step === -1) return authShell(`<h1 class="h2">${a.chooseT}</h1><p class="muted" style="margin:8px 0 26px">${a.chooseL}</p>
    <div style="display:grid;gap:12px"><button class="opt" style="text-align:start" data-act="reg-parent"><span class="ot">${ic('heart',20)} ${a.parent}</span><span class="od">${a.parentD}</span></button>
    <a class="opt" style="text-decoration:none;color:inherit" href="#teach"><span class="ot">${ic('book',20)} ${a.teacher}</span><span class="od">${a.teacherD}</span></a></div>
    <div class="note" style="margin-top:18px">${ic('info',20)}<span>${a.studentInfo}</span></div>
    <p class="small muted" style="margin-top:24px;text-align:center;max-width:none">${L==='ar'?'لديك حساب؟':'Already have an account?'} <a href="app.html#/login">${a.login}</a></p>`);
  if (R.checking || R.elig !== null) return authShell(eligView());
  const n = R.step, tot = g.steps.length, c = esc(childName());
  const meta = `<div class="step-meta"><span>${fill(g.of,{n:(n+1).toLocaleString(loc()),t:tot.toLocaleString(loc())})}</span><span>${g.steps[n]}</span></div><div class="stepper" aria-hidden="true">${g.steps.map((_,i)=>`<i class="${i<n?'done':i===n?'cur':''}"></i>`).join('')}</div>`;
  let body = '';
  if (n === 0) body = `<h1 class="h2">${g.s1T}</h1><p class="muted" style="margin:8px 0 24px">${g.s1L}</p>
    ${field('rname', g.name, 'text', '', R.d.rname||'', 'autocomplete="name"')}<div class="row2">${field('remail', g.email, 'email', '', R.d.remail||'', 'autocomplete="email"')}${field('rphone', g.phone, 'tel', g.phoneH, R.d.rphone||'', 'autocomplete="tel"')}</div>
    ${field('rpass', g.pass, 'password', g.passH, '', 'autocomplete="new-password"')}
    <div class="row2"><div class="field"><label for="rcountry">${g.country}</label><select class="input" id="rcountry"><option value="">—</option>${COUNTRIES[L].map((x,i)=>`<option value="${i}" ${String(R.d.country)===String(i)?'selected':''}>${x}</option>`).join('')}</select><span class="err" id="rcountry-e" hidden></span></div>
    <div class="field"><label for="rui">${g.uiLang}</label><select class="input" id="rui"><option value="ar" ${R.d.uiLang==='ar'?'selected':''}>العربية</option><option value="en" ${R.d.uiLang==='en'?'selected':''}>English</option></select></div></div>
    ${field('rtz', g.tz, 'text', g.tzH, R.d.tz)}
    <label style="display:flex;gap:10px;align-items:flex-start;font-size:15px;cursor:pointer;min-height:44px"><input type="checkbox" id="rterms" style="width:20px;height:20px;margin-top:3px;accent-color:var(--forest)" ${R.d.terms?'checked':''}> <span>${g.terms}</span></label>${groupErr('rterms-e')}`;
  if (n === 1) body = `<h1 class="h2">${g.s2T}</h1><p class="muted" style="margin:8px 0 24px">${g.s2L} <b class="num">${esc(R.d.remail||'name@email.com')}</b></p>
    ${R.otpErr?`<div class="note err-n" role="alert" style="margin-bottom:16px">${ic('alert',20)}<span>${g.wrong}</span></div>`:''}
    <div class="otp" id="otp">${Array.from({length:6},(_,i)=>`<input inputmode="numeric" maxlength="1" aria-label="Digit ${i+1}" ${R.otpErr?'aria-invalid="true"':''}>`).join('')}</div>
    <p class="small" style="margin-top:16px"><button class="btn text sm" data-act="resend" ${R.resend>0?'disabled':''} id="resendB">${R.resend>0?fill(g.resendIn,{s:R.resend.toLocaleString(loc())}):g.resend}</button></p><p class="xs muted">${g.demoCode}</p>`;
  if (n === 2) body = `<h1 class="h2">${g.s3T}</h1><p class="muted" style="margin:8px 0 24px">${g.s3L}</p>
    ${field('cname', g.cName, 'text', '', R.d.cname||'')}<div class="field"><span class="lbl">${g.age}</span>${radios('age', g.ages, R.d.age, 'chips-r')}<span class="hint">${ph(g.ageNote)}</span>${groupErr('age-e')}</div>
    <div class="field"><span class="lbl">${g.gender}</span>${radios('gender', g.genders, R.d.gender)}<span class="hint">${ph(g.genderH)}</span></div>
    <div class="field"><span class="lbl">${g.cLang}</span>${radios('clang', g.langs, R.d.clang)}</div>`;
  if (n === 3) body = `<h1 class="h2">${fill(g.s4T,{c})}</h1><p class="muted" style="margin:8px 0 24px">${g.s4L}</p>
    <div class="field">${radios('prog', T.programs.map(p=>[p.title,p.short]), R.d.prog, 'opt-grid one')}${groupErr('prog-e')}</div>
    <div class="field"><span class="lbl">${g.goals}</span>${chips('goals', g.goalList, R.d.goals||[])}</div>`;
  if (n === 4) body = `<h1 class="h2">${fill(g.s5T,{c})}</h1><p class="muted" style="margin:8px 0 24px">${g.s5L}</p>
    <div class="field"><span class="lbl">${g.arLvl}</span>${radios('arl', [...g.arLvls,[g.notSure,'']], R.d.arl)}${groupErr('arl-e')}</div>
    <div class="field"><span class="lbl">${g.qLvl}</span>${radios('ql', [...g.qLvls,[g.notSure,'']], R.d.ql)}${groupErr('ql-e')}</div>`;
  if (n === 5) body = `<h1 class="h2">${fill(g.s6T,{c})}</h1><p class="muted" style="margin:8px 0 24px">${g.s6L}</p>
    <div class="field"><span class="lbl">${g.days}</span>${chips('days', g.dayList, R.d.days||[])}${groupErr('days-e')}</div>
    <div class="field"><span class="lbl">${g.times}</span>${chips('times', g.timeList, R.d.times||[])}</div>
    <div class="tz-line">${ic('globe',16)} ${esc(R.d.tz||TZ)}</div>`;
  return authShell(`${meta}<form id="regF" novalidate>${body}<div class="form-nav"><button type="button" class="btn ghost" data-act="reg-back">${ic('arrow',18,'flip')} ${T.common.back}</button><button class="btn" type="submit">${n===tot-1?g.finish:T.common.next}</button></div></form>`,
   R.d.cname && n>=3 ? `<div class="child-pill" style="color:var(--ink)"><span class="avatar">${esc(childName()).slice(0,1)}</span><div><b>${esc(childName())}</b><div class="xs muted">${R.d.age!=null?g.ages[R.d.age]:''}${R.d.prog!=null?' · '+T.programs[R.d.prog].title:''}</div></div></div>` : '');
}
function eligView() {
  const g = T.reg, c = esc(childName());
  if (R.checking) return `<div style="text-align:center;padding:60px 0" aria-live="polite"><div class="btn" style="background:none;border:0;color:var(--forest)"><span class="spin" style="width:40px;height:40px;border-width:3px"></span></div><p class="lead" style="margin:16px auto 0">${g.checking}</p></div>`;
  if (R.elig) return `<div class="fade"><div class="success-ic">${ic('leaf',40)}</div><h1 class="h2">${fill(g.eligT,{c})}</h1><p class="muted" style="margin:10px 0 26px">${g.eligL}</p><div class="btn-row"><a class="btn" href="app.html#/signup">${g.bookNow}</a><button class="btn ghost" data-act="toast-portal">${g.later}</button></div></div>`;
  return `<div class="fade"><div class="success-ic" style="background:var(--gold-soft);color:var(--gold-deep)">${ic('info',40)}</div><h1 class="h2">${fill(g.notEligT,{c})}</h1><p class="muted" style="margin:10px 0 26px">${ph(g.notEligL)}</p><div class="btn-row"><a class="btn" href="#pricing">${g.seePk}</a><button class="btn ghost" data-act="toast-portal">${g.later}</button></div></div>`;
}

/* ---------- trial booking ---------- */
const TR = { step: 0, prog: null, day: null, slot: null, loading: false, err: null, busy: false };
function days() {
  const out = [], now = new Date();
  for (let i = 1; i <= 10; i++) { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i); out.push(d); }
  return out;
}
const seed = (d, h) => ((d.getDate() * 31 + d.getMonth() * 7 + h * 13) % 10);
function slotsFor(d) {
  if (d.getDay() === 5 && seed(d, 1) < 6) return []; // sample empty day
  return [9,10,11,14,15,16,17,18,19,20].filter(h => seed(d, h) > 3).map(h => new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, h % 2 ? 30 : 0));
}
const fmtDay = (d, o) => new Intl.DateTimeFormat(loc(), o).format(d);
const fmtTime = d => new Intl.DateTimeFormat(loc(), { hour: 'numeric', minute: '2-digit' }).format(d);
function trialPage() {
  const t = T.trial, c = esc(childName()), steps = L==='ar'?['التعريف','الموعد','المراجعة']:['Intro','Time','Review'];
  const meta = TR.step < 3 ? `<div class="step-meta"><span>${fill(T.reg.of,{n:(TR.step+1).toLocaleString(loc()),t:(3).toLocaleString(loc())})}</span><span>${steps[TR.step]}</span></div><div class="stepper" aria-hidden="true">${steps.map((_,i)=>`<i class="${i<TR.step?'done':i===TR.step?'cur':''}"></i>`).join('')}</div>` : '';
  let body = '';
  if (TR.step === 0) body = `<h1 class="h2">${t.introT}</h1><p class="muted" style="margin:8px 0 24px">${fill(t.introL,{c})}</p>
    <div class="card" style="background:var(--paper);border:1px solid var(--line)"><h2 class="h3">${t.what}</h2>${checkList(t.whatList.map(x=>fill(x,{c})))}<div class="tz-line" style="margin:10px 0 0">${ic('clock',16)} ${t.dur}: ${ph(t.durV)}</div></div>
    <div class="form-nav"><a class="btn ghost" href="#home">${T.common.back}</a><button class="btn" data-act="tr-next">${t.start} ${ic('arrow',18,'flip')}</button></div>`;
  if (TR.step === 1) {
    const ds = days(); const sel = TR.day != null ? ds[TR.day] : null; const sl = sel ? slotsFor(sel) : [];
    if (TR.prog == null && R.d.prog != null) TR.prog = R.d.prog;
    body = `<h1 class="h2">${t.pickT}</h1>
    ${TR.err==='taken'?`<div class="note err-n" role="alert" style="margin:16px 0">${ic('alert',20)}<span><b>${t.takenT}</b><br>${t.takenL}</span></div>`:''}
    <div class="field" style="margin-top:20px"><span class="lbl">${t.progT}</span>${radios('tprog', T.programs.map(p=>p.title), TR.prog, 'chips-r')}${groupErr('tprog-e')}</div>
    <div class="tz-line">${ic('globe',16)} ${fill(t.tzNote,{tz:'<b class="num">'+esc(R.d.tz||TZ)+'</b>'})}</div>
    <div class="days" role="group" aria-label="${t.date}">${ds.map((d,i)=>{const none=!slotsFor(d).length;return `<button class="day" data-day="${i}" aria-pressed="${TR.day===i}" ${none?'disabled':''}><small>${fmtDay(d,{weekday:'short'})}</small><b>${fmtDay(d,{day:'numeric'})}</b><small>${fmtDay(d,{month:'short'})}</small></button>`;}).join('')}</div>
    <div style="margin-top:18px" aria-live="polite">${TR.day==null?'':TR.loading?`<div class="slots">${Array.from({length:6},()=>'<div class="skel"></div>').join('')}</div><p class="xs muted">${t.loading}</p>`: sl.length?`<div class="slots">${sl.map((s,i)=>`<button class="slot" style="${L==='ar'?'direction:rtl':''}" data-slot="${i}" aria-pressed="${TR.slot===i}">${fmtTime(s)}</button>`).join('')}</div>`:`<div class="note">${ic('info',20)}<span>${t.noSlots}</span></div>`}</div>
    <p class="xs muted" style="margin-top:10px">${t.sampleNote}</p>${groupErr('tslot-e')}
    <div class="form-nav"><button class="btn ghost" data-act="tr-back">${ic('arrow',18,'flip')} ${T.common.back}</button><button class="btn" data-act="tr-review">${T.common.next}</button></div>`;
  }
  if (TR.step === 2) {
    const d = days()[TR.day], s = slotsFor(d)[TR.slot];
    body = `<h1 class="h2">${t.reviewT}</h1>
    ${TR.err==='fail'?`<div class="note err-n" role="alert" style="margin:16px 0">${ic('alert',20)}<span><b>${t.failT}</b><br>${t.failL}</span></div>`:''}
    <div class="summary" style="margin-top:20px">${[[t.child,c],[t.program,T.programs[TR.prog].title],[t.date,fmtDay(d,{weekday:'long',day:'numeric',month:'long'})],[t.time,fmtTime(s)+' · '+esc(R.d.tz||TZ)],[t.duration,ph(t.durV)],[t.teacher,t.teacherV]].map(([k,v])=>`<div class="r"><span>${k}</span><span>${v}</span></div>`).join('')}</div>
    <p class="small muted" style="margin-top:14px">${ph(t.reviewNote)}</p>
    <div class="form-nav"><button class="btn ghost" data-act="tr-edit">${t.edit}</button><button class="btn" data-act="tr-confirm" ${TR.busy?'aria-disabled="true"':''}>${TR.busy?'<span class="spin"></span>':''}${TR.err==='fail'?t.retry:t.confirm}</button></div>`;
  }
  if (TR.step === 3) {
    const d = days()[TR.day], s = slotsFor(d)[TR.slot];
    body = `<div class="fade"><div class="success-ic">${ic('check',40)}</div><h1 class="h2">${t.okT}</h1><p class="muted" style="margin:8px 0 22px">${t.okL}</p>
    <div class="summary">${[[t.child,c],[t.program,T.programs[TR.prog].title],[t.date,fmtDay(d,{weekday:'long',day:'numeric',month:'long'})],[t.time,fmtTime(s)]].map(([k,v])=>`<div class="r"><span>${k}</span><span>${v}</span></div>`).join('')}</div>
    <div class="btn-row" style="margin-top:22px"><button class="btn" data-act="toast-cal">${ic('calendar',18)} ${t.addCal}</button><button class="btn ghost" data-act="toast-portal">${t.portal}</button></div>
    <h2 class="h3" style="margin-top:32px">${t.prepT}</h2>${checkList(t.prep)}<button class="btn text" data-act="toast-check" style="margin-top:8px">${ic('video',18)} ${t.check}</button></div>`;
  }
  return authShell(meta + body, `<div class="child-pill" style="color:var(--ink)"><span class="avatar">${c.slice(0,1)}</span><div><b>${c}</b><div class="xs muted">${R.d.cname?'':(L==='ar'?'بيانات افتراضية':'Sample child')}${TR.prog!=null?' · '+T.programs[TR.prog].title:''}</div></div></div>`);
}

/* ---------- teacher application ---------- */
const TA = { step: 0, d: {} };
function teachPage() {
  const t = T.tapp, g = T.reg, n = TA.step;
  if (n === 5) return authShell(`<div class="fade"><div class="success-ic">${ic('check',40)}</div><h1 class="h2">${t.doneT}</h1><p class="muted" style="margin:8px 0 22px">${ph(t.doneL)}</p><div class="summary"><div class="r"><span>${t.status}</span><span><span class="tag" style="background:var(--gold-soft);color:var(--gold-deep)">${t.statusV}</span></span></div></div><a class="btn ghost" href="#home" style="margin-top:22px">${T.common.home}</a></div>`);
  const meta = `<div class="step-meta"><span>${fill(g.of,{n:(n+1).toLocaleString(loc()),t:(5).toLocaleString(loc())})}</span><span>${t.steps[n]}</span></div><div class="stepper" aria-hidden="true">${t.steps.map((_,i)=>`<i class="${i<n?'done':i===n?'cur':''}"></i>`).join('')}</div>`;
  let body = '';
  if (n === 0) body = `<h1 class="h2">${t.t1}</h1><p class="muted" style="margin:8px 0 24px">${t.l1}</p>${field('tname', g.name, 'text', '', TA.d.tname||'')}<div class="row2">${field('temail', g.email, 'email', '', TA.d.temail||'')}${field('tphone', g.phone, 'tel', '', TA.d.tphone||'')}</div>${field('tpass', g.pass, 'password', g.passH)}`;
  if (n === 1) body = `<h1 class="h2">${t.t2}</h1><div style="height:20px"></div><div class="field"><label for="tcountry">${t.country}</label><select class="input" id="tcountry">${COUNTRIES[L].map((x,i)=>`<option value="${i}">${x}</option>`).join('')}</select></div><div class="field"><span class="lbl">${t.langs}</span>${chips('tlangs', L==='ar'?['العربية','الإنجليزية','الأوردية','الفرنسية','أخرى']:['Arabic','English','Urdu','French','Other'], TA.d.tlangs||['0'])}</div><div class="field"><label for="tbio">${t.bio}</label><textarea class="input" id="tbio">${esc(TA.d.tbio||'')}</textarea><span class="hint">${ph(t.bioH)}</span></div>`;
  if (n === 2) body = `<h1 class="h2">${t.t3}</h1><div style="height:20px"></div><div class="field"><span class="lbl">${t.subjects}</span>${chips('tsub', T.programs.map(p=>p.title), TA.d.tsub||[])}${groupErr('tsub-e')}</div><div class="field"><span class="lbl">${t.exp}</span>${radios('texp', t.expList, TA.d.texp, 'chips-r')}</div><div class="field"><span class="lbl">${t.quals}</span><span class="hint">${ph(t.qualsH)}</span><label class="opt" style="border-style:dashed;justify-items:center;text-align:center;padding:26px"><input type="file" multiple accept=".pdf,image/*" id="tfiles"><span class="ico">${ic('upload',22)}</span><span class="ot">${t.upload}</span><span class="od">${ph(t.uploadH)}</span><span class="od" id="tfiles-l"></span></label></div>`;
  if (n === 3) body = `<h1 class="h2">${t.t4}</h1><p class="muted" style="margin:8px 0 20px">${t.t4L}</p><div class="tz-line">${ic('globe',16)} ${esc(TZ)}</div><div class="scroll"><table style="border-collapse:separate;border-spacing:6px;min-width:420px"><thead><tr><th></th>${g.timeList.map(x=>`<th class="xs muted" style="font-weight:600">${x}</th>`).join('')}</tr></thead><tbody>${g.dayList.map((d,i)=>`<tr><th class="small" style="text-align:start;font-weight:600;padding-inline-end:8px">${d}</th>${g.timeList.map((_,j)=>`<td><label class="chips" style="display:block"><input type="checkbox" name="av" value="${i}-${j}" ${(TA.d.av||[]).includes(i+'-'+j)?'checked':''}><span style="width:100%;justify-content:center;border-radius:10px">${ic('check',16)}</span></label></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (n === 4) body = `<h1 class="h2">${t.t5}</h1><p class="muted" style="margin:8px 0 20px">${ph(t.t5L)}</p><div class="summary">${[[g.name,esc(TA.d.tname||'—')],[g.email,esc(TA.d.temail||'—')],[t.subjects,(TA.d.tsub||[]).map(i=>T.programs[i].title).join('، ')||'—'],[L==='ar'?'فترات الإتاحة':'Availability slots',((TA.d.av||[]).length).toLocaleString(loc())]].map(([k,v])=>`<div class="r"><span>${k}</span><span>${v}</span></div>`).join('')}</div>`;
  return authShell(`${meta}<form id="taF" novalidate>${body}<div class="form-nav">${n?`<button type="button" class="btn ghost" data-act="ta-back">${ic('arrow',18,'flip')} ${T.common.back}</button>`:`<a class="btn ghost" href="app.html#/signup">${T.common.back}</a>`}<button class="btn" type="submit">${n===4?t.submit:T.common.next}</button></div></form>`,
   `<ul class="list" style="font-size:16px">${(L==='ar'?['علّم من بيتك','مواعيد تحددها أنت','طلاب من حول العالم']:['Teach from home','Set your own availability','Students around the world']).map(x=>`<li>${ic('check',18)}<span>${x}</span></li>`).join('')}</ul>`);
}

/* ---------- prototype bar ---------- */
function protoBar(r) {
  if (!['trial','register'].includes(r)) return '';
  const t = T.trial;
  return `<div class="proto" role="region" aria-label="Prototype controls"><b>${L==='ar'?'نموذج':'Prototype'}</b>
   <button data-sim="taken" aria-pressed="${sim.taken}">${sim.taken?'✓ ':''}${t.simTaken}</button><button data-sim="fail" aria-pressed="${sim.fail}">${sim.fail?'✓ ':''}${t.simFail}</button><button data-sim="notElig" aria-pressed="${sim.notElig}">${sim.notElig?'✓ ':''}${t.simNot}</button></div>`;
}
function toast(msg) { const el = document.createElement('div'); el.className = 'toast fade'; el.setAttribute('role','status'); el.textContent = msg; document.body.appendChild(el); setTimeout(() => el.remove(), 2800); }

/* ---------- router ---------- */
let route = 'home';
function render(keepScroll) {
  T = C[L];
  document.documentElement.lang = L; document.documentElement.dir = T.dir;
  const r = route;
  const pages = { home, programs: programsPage, quran: () => programDetail('quran'), arabic: () => programDetail('arabic'), foundations: () => programDetail('foundations'), about: aboutPage, how: howPage, teachers: teachersPage, pricing: pricingPage, faq: faqPage, contact: contactPage, login: loginPage, register: regPage, trial: trialPage, teach: teachPage };
  app.innerHTML = header(r) + `<main id="main">${pages[r]()}</main>` + (FOCUSED.includes(r) ? '' : footer()) + protoBar(r);
  document.title = `${T.ttl[r]} · NAPTA | نبتة`;
  if (!keepScroll) window.scrollTo(0, 0);
  bind();
}
function go() {
  const h = (location.hash || '#home').slice(1);
  route = ROUTES.includes(h) ? h : 'home';
  if (route === 'trial') { TR.step = 0; TR.err = null; TR.day = null; TR.slot = null; }
  if (route === 'register' && R.elig !== null) { R.elig = null; R.step = -1; }
  if (route === 'teach' && TA.step === 5) TA.step = 0;
  if (route === 'contact') contactSent = false;
  render();
  const h1 = document.querySelector('main h1'); if (h1) { h1.setAttribute('tabindex','-1'); h1.focus({ preventScroll: true }); }
}
let timer;
function bind() {
  const hdr = $('#hdr');
  if (hdr) { const f = () => hdr.classList.toggle('scrolled', scrollY > 8); f(); window.onscroll = f; } else window.onscroll = null;
  const otp = $('#otp') || $('#pin');
  if (otp) { const ins = [...otp.querySelectorAll('input')]; ins.forEach((inp, i) => {
    inp.addEventListener('input', () => { inp.value = inp.value.replace(/\D/g,'').slice(-1); if (inp.value && ins[i+1]) ins[i+1].focus(); });
    inp.addEventListener('keydown', e => { if (e.key === 'Backspace' && !inp.value && ins[i-1]) ins[i-1].focus(); });
    inp.addEventListener('paste', e => { const d = (e.clipboardData.getData('text')||'').replace(/\D/g,''); if (d) { e.preventDefault(); ins.forEach((x,k)=>x.value=d[k]||''); ins[Math.min(d.length,ins.length)-1]?.focus(); } });
  }); if (route==='register') ins[0].focus(); }
  const tf = $('#tfiles'); if (tf) tf.addEventListener('change', () => { $('#tfiles-l').textContent = [...tf.files].map(f=>f.name).join(', '); });
}

/* forms */
document.addEventListener('submit', e => {
  e.preventDefault();
  const id = e.target.id, g = T.reg;
  if (id === 'contactF') {
    const c = T.pages.contact; let ok = setErr('cname', v('cname') ? '' : c.errName); ok = setErr('cemail', isEmail(v('cemail')) ? '' : c.errEmail) && ok; ok = setErr('cmsg', v('cmsg').length > 2 ? '' : c.errMsg) && ok;
    if (ok) { const msg = `${v('cname')} — ${v('cemail')}${v('cphone')?' — '+v('cphone'):''}\n\n${v('cmsg')}`; window.open('https://wa.me/2'+PHONES[0]+'?text='+encodeURIComponent(msg), '_blank', 'noopener'); contactSent = true; render(true); } else document.querySelector('[aria-invalid=true]')?.focus();
  }
  if (id === 'loginF') {
    if (loginTab === 0) { let ok = setErr('lemail', v('lemail') ? '' : g.errReq); ok = setErr('lpass', v('lpass') ? '' : g.errReq) && ok;
      if (ok) { if (v('lpass').length < 8) { loginErr = true; render(true); } else { loginErr = false; toast(L==='ar'?'نموذج: الدخول يفتح البوابة (المرحلة ٤)':'Prototype: login opens the portal (Phase 4)'); } } }
    else { let ok = setErr('lcode', v('lcode') ? '' : g.errReq); const pin = [...document.querySelectorAll('#pin input')].map(x=>x.value).join(''); const pe = $('#pin-e'); pe.hidden = pin.length === 4; pe.innerHTML = pin.length===4?'':ic('alert',16)+g.errReq;
      if (ok && pin.length === 4) toast(L==='ar'?'نموذج: دخول الطالب يفتح لوحة الطالب (المرحلة ٤)':'Prototype: student login opens the student dashboard (Phase 4)'); }
  }
  if (id === 'regF') regNext();
  if (id === 'taF') taNext();
});
function regNext() {
  const g = T.reg, d = R.d, n = R.step;
  if (n === 0) {
    let ok = setErr('rname', v('rname') ? '' : g.errReq);
    ok = setErr('remail', isEmail(v('remail')) ? '' : g.errEmail) && ok;
    ok = setErr('rphone', v('rphone') ? '' : g.errReq) && ok;
    ok = setErr('rpass', v('rpass').length >= 8 ? '' : g.errPass) && ok;
    ok = setErr('rcountry', v('rcountry') !== '' ? '' : g.errReq) && ok;
    const terms = $('#rterms').checked; const te = $('#rterms-e'); te.hidden = terms; te.innerHTML = terms ? '' : ic('alert',16)+g.errTerms; ok = ok && terms;
    Object.assign(d, { rname: v('rname'), remail: v('remail'), rphone: v('rphone'), country: v('rcountry'), uiLang: v('rui'), tz: v('rtz') || TZ, terms });
    if (!ok) return document.querySelector('[aria-invalid=true]')?.focus();
    R.step = 1; startResend(); return render();
  }
  if (n === 1) {
    const code = [...document.querySelectorAll('#otp input')].map(x=>x.value).join('');
    if (code.length < 6 || code === '000000') { R.otpErr = true; return render(true); }
    R.otpErr = false; R.step = 2; return render();
  }
  if (n === 2) {
    d.cname = v('cname'); d.age = getR('age'); d.gender = getR('gender'); d.clang = getR('clang');
    let ok = setErr('cname', d.cname ? '' : g.errReq); const ae = $('#age-e'); ae.hidden = d.age != null; ae.innerHTML = d.age != null ? '' : ic('alert',16)+g.errPick;
    if (!ok || d.age == null) return; R.step = 3; return render();
  }
  if (n === 3) { d.prog = getR('prog'); d.goals = getC('goals'); const pe = $('#prog-e'); pe.hidden = d.prog != null; pe.innerHTML = d.prog != null ? '' : ic('alert',16)+g.errPick; if (d.prog == null) return; R.step = 4; return render(); }
  if (n === 4) { d.arl = getR('arl'); d.ql = getR('ql'); let ok = true; [['arl','arl-e'],['ql','ql-e']].forEach(([k,e]) => { const el = $('#'+e); el.hidden = d[k] != null; el.innerHTML = d[k] != null ? '' : ic('alert',16)+g.errPick; ok = ok && d[k] != null; }); if (!ok) return; R.step = 5; return render(); }
  if (n === 5) {
    d.days = getC('days'); d.times = getC('times'); const de = $('#days-e'); de.hidden = d.days.length > 0; de.innerHTML = d.days.length ? '' : ic('alert',16)+g.errDays; if (!d.days.length) return;
    R.checking = true; render(); setTimeout(() => { R.checking = false; R.elig = !sim.notElig; render(true); }, 1300);
  }
}
function startResend() { R.resend = 30; clearInterval(timer); timer = setInterval(() => { R.resend--; const b = $('#resendB'); if (b) { b.disabled = R.resend > 0; b.textContent = R.resend > 0 ? fill(T.reg.resendIn,{s:R.resend.toLocaleString(loc())}) : T.reg.resend; } if (R.resend <= 0) clearInterval(timer); }, 1000); }
function taNext() {
  const g = T.reg, d = TA.d, n = TA.step;
  if (n === 0) { let ok = setErr('tname', v('tname') ? '' : g.errReq); ok = setErr('temail', isEmail(v('temail')) ? '' : g.errEmail) && ok; ok = setErr('tphone', v('tphone') ? '' : g.errReq) && ok; ok = setErr('tpass', v('tpass').length >= 8 ? '' : g.errPass) && ok; Object.assign(d, { tname: v('tname'), temail: v('temail'), tphone: v('tphone') }); if (!ok) return; }
  if (n === 1) { d.tlangs = getC('tlangs'); d.tbio = v('tbio'); }
  if (n === 2) { d.tsub = getC('tsub'); d.texp = getR('texp'); const e = $('#tsub-e'); e.hidden = d.tsub.length > 0; e.innerHTML = d.tsub.length ? '' : ic('alert',16)+g.errPick; if (!d.tsub.length) return; }
  if (n === 3) d.av = getC('av');
  TA.step = n + 1; render();
}

/* clicks */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-lang],[data-act],[data-faq],[data-ltab],[data-day],[data-slot],[data-sim]');
  if (!t) return;
  if (t.dataset.lang) { if (t.dataset.lang !== L) { L = t.dataset.lang; try { localStorage.setItem('napta-lang', L); } catch (x) {} R.d.uiLang = L; render(true); } return; }
  if (t.dataset.faq) { faqCat = t.dataset.faq; return render(true); }
  if (t.dataset.ltab) { loginTab = +t.dataset.ltab; loginErr = false; return render(true); }
  if (t.dataset.sim) { sim[t.dataset.sim] = !sim[t.dataset.sim]; return render(true); }
  if (t.dataset.day) { TR.prog = getR('tprog') ?? TR.prog; TR.day = +t.dataset.day; TR.slot = null; TR.loading = true; TR.err = null; render(true); setTimeout(() => { TR.loading = false; render(true); }, 650); return; }
  if (t.dataset.slot) { TR.prog = getR('tprog') ?? TR.prog; TR.slot = +t.dataset.slot; return render(true); }
  const a = t.dataset.act;
  if (a === 'noop') { e.preventDefault(); toast(L==='ar'?'صفحة قانونية بانتظار محتوى العميل':'Legal page awaiting client content'); }
  if (a === 'drawer') { $('#drawer').classList.add('open'); t.setAttribute('aria-expanded','true'); $('#drawer a')?.focus(); }
  if (a === 'drawer-close') { $('#drawer').classList.remove('open'); }
  if (a === 'contact-again') { contactSent = false; render(true); }
  if (a === 'reg-parent') { R.step = 0; render(); }
  if (a === 'reg-back') { R.step = R.step <= 0 ? -1 : R.step - 1; R.otpErr = false; render(); }
  if (a === 'resend') { startResend(); toast(L==='ar'?'تم إرسال رمز جديد':'A new code has been sent'); }
  if (a === 'ta-back') { TA.step--; render(); }
  if (a === 'tr-next') { TR.step = 1; render(); }
  if (a === 'tr-back') { TR.step = 0; render(); }
  if (a === 'tr-edit') { TR.step = 1; TR.err = null; render(); }
  if (a === 'tr-review') {
    TR.prog = getR('tprog') ?? TR.prog; const g = T.reg;
    const pe = $('#tprog-e'), se = $('#tslot-e');
    pe.hidden = TR.prog != null; pe.innerHTML = TR.prog != null ? '' : ic('alert',16)+g.errPick;
    se.hidden = TR.slot != null; se.innerHTML = TR.slot != null ? '' : ic('alert',16)+(L==='ar'?'اختر اليوم والوقت.':'Choose a day and time.');
    if (TR.prog != null && TR.slot != null) { TR.step = 2; TR.err = null; render(); }
  }
  if (a === 'tr-confirm') {
    if (TR.busy) return; TR.busy = true; render(true);
    setTimeout(() => { TR.busy = false;
      if (sim.taken) { sim.taken = false; TR.err = 'taken'; TR.step = 1; TR.slot = null; }
      else if (sim.fail) { sim.fail = false; TR.err = 'fail'; }
      else { TR.err = null; TR.step = 3; }
      render(TR.step === 2);
    }, 1100);
  }
  if (a === 'toast-portal') toast(L==='ar'?'نموذج: بوابة ولي الأمر في المرحلة ٤':'Prototype: parent portal comes in Phase 4');
  if (a === 'toast-cal') toast(L==='ar'?'نموذج: ملف تقويم (.ics) عند التنفيذ':'Prototype: calendar file (.ics) in the build');
  if (a === 'toast-check') toast(L==='ar'?'نموذج: فحص الجهاز ضمن الفصل الافتراضي (المرحلة ٦)':'Prototype: device check is part of the classroom (Phase 6)');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#drawer')?.classList.remove('open'); });
document.addEventListener('click', e => { if (e.target.id === 'drawer' || e.target.closest('#drawer a')) $('#drawer')?.classList.remove('open'); });
addEventListener('hashchange', go);
go();
}
