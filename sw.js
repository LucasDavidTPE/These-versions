// Offline cache of the app itself (never of the data, which lives in IndexedDB).
// Written at build time (vite.config.ts), which fills in the version and the list of files.
// - Install: every file of this version is downloaded (pages opened later work offline too),
//   except the PDF reader (big, used on the PC only): cached the first time it is used.
// - Activate: the caches of older versions are deleted.
// - Pages: network first (a new version shows up at once when online), cache if offline.
// - Built files (names with a hash): cache first. Other sites (GitHub API): not touched.
// - Python (pyodide/<version>/…, ≈ 45 Mo): never at installation; kept at first use in its own
//   cache « carnet-pyodide-<version> », which outlives the updates of the app (no new download).
// - The OCR engine and its languages (`ocr/<version>/`, 4 to 7 MB): never downloaded at
//   installation, only when « Reconnaître le texte » is first used; then kept in a cache of their
//   own that new versions of the app keep (only an engine of another version is let go).
const CACHE = "carnet-0.103.0-4481063ce2";
const PRECACHE = [
  "./",
  "./index.html",
  "./assets/AnnotationCard-DKgIHtkA.js",
  "./assets/CampaignPage-DeLA1gYO.js",
  "./assets/CampaignsPage-B3EpGEfC.js",
  "./assets/CitedPlaces-25WSHYi9.js",
  "./assets/ConfrontPage-B5SDz8IA.js",
  "./assets/Copies-mpXKytlM.js",
  "./assets/DashboardPage-e3HHjX-Y.js",
  "./assets/EveningPage-DC1ZPBEd.js",
  "./assets/FocusPage-airwElF7.js",
  "./assets/FoldersPage-DOe8lpqH.js",
  "./assets/ImportPdfPage-DssvLsgT.js",
  "./assets/KaTeX_AMS-Regular-BQhdFMY1.woff2",
  "./assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2",
  "./assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2",
  "./assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2",
  "./assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2",
  "./assets/KaTeX_Main-Bold-Cx986IdX.woff2",
  "./assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2",
  "./assets/KaTeX_Main-Italic-NWA7e6Wa.woff2",
  "./assets/KaTeX_Main-Regular-B22Nviop.woff2",
  "./assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2",
  "./assets/KaTeX_Math-Italic-t53AETM-.woff2",
  "./assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2",
  "./assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2",
  "./assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2",
  "./assets/KaTeX_Script-Regular-D3wIWfF6.woff2",
  "./assets/KaTeX_Size1-Regular-mCD8mA8B.woff2",
  "./assets/KaTeX_Size2-Regular-Dy4dx90m.woff2",
  "./assets/KaTeX_Size3-Regular-gV2CO0n9.woff2",
  "./assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2",
  "./assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2",
  "./assets/KeepComparison-CSe1w14Y.js",
  "./assets/LeadsPage-C2GWzG2o.js",
  "./assets/LexiconPage-BRz87zXa.js",
  "./assets/ManuscriptPage-BJ01f05C.js",
  "./assets/ManuscriptsPage-CzEb3fjW.js",
  "./assets/MonthPage-BjzAUX_h.js",
  "./assets/NotesPage-BpBXOfvj.js",
  "./assets/ParagraphEditor-C_cbMcax.js",
  "./assets/PdfArchive-BiWl1HA-.js",
  "./assets/PdfPageView-CBBwthxQ.js",
  "./assets/PlanPage-6ynmvoIi.js",
  "./assets/PlanPicker-BgFeOkY9.js",
  "./assets/PrintSheets-C7aoSot8.js",
  "./assets/ProblemsPage-XahhtzV7.js",
  "./assets/Pupitre-B49iPvmA.js",
  "./assets/PythonHelp-DvpmjTu7.js",
  "./assets/PythonHelpPage-v4OiGAH9.js",
  "./assets/PythonPage-CYB-CyMC.js",
  "./assets/QuestionsPage-CDWEWaH2.js",
  "./assets/ReaderPage-BhcXPUbJ.js",
  "./assets/ReferencePage-B8t_V4Hq.js",
  "./assets/RemarksMode-Ccb8_rO-.js",
  "./assets/RemarksPage-CE9euTR7.js",
  "./assets/ReportPage-Cm-7B6JT.js",
  "./assets/RequestsPage-D26-bZo2.js",
  "./assets/ReviewPage-DCwhkvV7.js",
  "./assets/SettingsPage-WoTqN8TO.js",
  "./assets/StateOfArtPage-CRYYAhhe.js",
  "./assets/TimelinePage-CreCTnMK.js",
  "./assets/WatchPage-7PZXrpcE.js",
  "./assets/WordLink-CjSk9KzK.js",
  "./assets/YearPage-DIpHjytD.js",
  "./assets/ZoteroPage-BDQ8ThRF.js",
  "./assets/activity-CcrkLrQA.js",
  "./assets/aiReading-sxh0mlXw.js",
  "./assets/campaignData-DNIlQQhh.js",
  "./assets/carnet-DGftjjvP.js",
  "./assets/copies-CnL3g-57.js",
  "./assets/copy-6SG2AEHX.js",
  "./assets/copy-tex-7i8Dp9J8.js",
  "./assets/crossref-Xt-lPxYI.js",
  "./assets/demo-YMAXDGhP.js",
  "./assets/exports-CvP6hv31.js",
  "./assets/extrairePdf-8MxmiBQb.js",
  "./assets/index-3tOrlnQU.js",
  "./assets/index-CdbfSVTr.css",
  "./assets/katex-DAboHUdD.css",
  "./assets/katex-tZ1cVlMg.js",
  "./assets/katex.min-DfFwVLc4.js",
  "./assets/lexiconExport-C07yzq6e.js",
  "./assets/lexiconUsage-DWK_D3Tr.js",
  "./assets/lirePdf-fTYbELQZ.js",
  "./assets/model-C0Z2eyr_.js",
  "./assets/pdfArchive-Dycn1bDS.js",
  "./assets/pyCustomBlocks-WY2TCM0h.js",
  "./assets/pyFolder-CMuVK1xK.js",
  "./assets/pyRecipe-C8F6-nVG.js",
  "./assets/pythonDocs-CUqoPwiT.js",
  "./assets/researchExport-C25k9b50.js",
  "./assets/savedViews-DuSfGUut.js",
  "./assets/svg-CKXE_eE2.js",
  "./assets/tsrst-BZG1wuW_.js",
  "./assets/useFocus-Dl7mU0_D.js",
  "./assets/workbook-CR8RqNgP.js",
  "./assets/worker-BxRw9opT.js",
  "./assets/xlsx-BDWqFkBZ.js",
  "./demo/Bernard2017.pdf",
  "./demo/Fournier1988.pdf",
  "./demo/Martin2019.pdf",
  "./demo/These_demonstration.docx",
  "./demo/These_demonstration.pdf",
  "./fonts/fraunces-latin-ext-wght-normal.woff2",
  "./fonts/fraunces-latin-wght-normal.woff2",
  "./fonts/manrope-latin-ext-wght-normal.woff2",
  "./fonts/manrope-latin-wght-normal.woff2",
  "./icone-180.png",
  "./icone-192.png",
  "./icone-512.png",
  "./icone-maskable-512.png",
  "./icone.svg",
  "./manifest.webmanifest"
];
const OCR_CACHE = "moteur-ocr";
const OCR_DIR = "ocr/7.0.0/";

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(async (c) => {
      // One by one: a file that fails does not cancel the others.
      await Promise.all(PRECACHE.map((u) => c.add(u).catch(() => undefined)));
    }),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("carnet-") && !k.startsWith("carnet-pyodide-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(async () => {
        if (!(await caches.has(OCR_CACHE))) return;
        const c = await caches.open(OCR_CACHE);
        await Promise.all((await c.keys()).filter((r) => !new URL(r.url).pathname.includes(`/${OCR_DIR}`)).map((r) => c.delete(r)));
      })
      .then(() => self.clients.claim()),
  );
});

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout")), ms);
    promise.then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      (err) => {
        clearTimeout(t);
        reject(err);
      },
    );
  });
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const py = /\/pyodide\/([^/]+)\//.exec(url.pathname);
  if (py) {
    const name = `carnet-pyodide-${py[1]}`;
    e.respondWith(
      caches.open(name).then(async (c) => {
        // The manifest may change with the build (network first); the rest is named after its version.
        if (url.pathname.endsWith("/carnet-pyodide.json")) {
          try {
            const res = await withTimeout(fetch(req), 4000);
            if (res.ok) c.put(req, res.clone()).catch(() => undefined);
            return res;
          } catch {
            return (await c.match(req, { ignoreSearch: true })) || Response.error();
          }
        }
        const hit = await c.match(req, { ignoreSearch: true, ignoreVary: true });
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) c.put(req, res.clone()).catch(() => undefined);
        return res;
      }),
    );
    return;
  }

  if (req.mode === "navigate") {
    e.respondWith(
      withTimeout(fetch(req), 4000)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html", { ignoreVary: true }).then((hit) => hit || Response.error())),
    );
    return;
  }

  if (url.pathname.includes("/ocr/")) {
    e.respondWith(
      caches.open(OCR_CACHE).then(async (c) => {
        const hit = await c.match(req, { ignoreSearch: true, ignoreVary: true });
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) await c.put(req, res.clone()).catch(() => undefined);
        return res;
      }),
    );
    return;
  }

  e.respondWith(
    // ignoreVary: a module script is requested with an Origin header the precache request had not.
    caches.match(req, { ignoreSearch: true, ignoreVary: true }).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
