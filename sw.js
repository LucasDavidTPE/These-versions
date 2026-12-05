// Offline cache of the app itself (never of the data, which lives in IndexedDB).
// Written at build time (vite.config.ts), which fills in the version and the list of files.
// - Install: every file of this version is downloaded (pages opened later work offline too),
//   except the PDF reader (big, used on the PC only): cached the first time it is used.
// - Activate: the caches of older versions are deleted.
// - Pages: network first (a new version shows up at once when online), cache if offline.
// - Built files (names with a hash): cache first. Other sites (GitHub API): not touched.
const CACHE = "carnet-0.59.0-a3a579aaa8";
const PRECACHE = [
  "./",
  "./index.html",
  "./assets/AnnotationCard-Dp8X8eug.js",
  "./assets/CampaignPage-hYzFmotT.js",
  "./assets/CampaignsPage-BMNRaWiD.js",
  "./assets/DashboardPage-CzoSWaF_.js",
  "./assets/ImportPdfPage-yecPgXmQ.js",
  "./assets/LeadsPage-Bg6O4T6-.js",
  "./assets/ManuscriptPage-BKPRxRvj.js",
  "./assets/ManuscriptsPage-COeJn4ST.js",
  "./assets/NotesPage-CofbQD-y.js",
  "./assets/ParagraphEditor-DIVEWTBl.js",
  "./assets/PlanPage-Tou94xjv.js",
  "./assets/PrintSheets-C6yJ9SfI.js",
  "./assets/ProblemsPage-CJ6Wc69V.js",
  "./assets/ReaderPage-ktLKL6St.js",
  "./assets/ReferencePage-B7cNhGgE.js",
  "./assets/ReportPage-DvyUCp2T.js",
  "./assets/RequestsPage-zpU-pXVt.js",
  "./assets/ReviewPage-8_h5PtJ-.js",
  "./assets/SettingsPage-lRw-B-mV.js",
  "./assets/StateOfArtPage-BTkLabHu.js",
  "./assets/TimelinePage-CM6MEqyo.js",
  "./assets/ZoteroPage-BfUYCRmG.js",
  "./assets/aiReading-BZLdRQFv.js",
  "./assets/browser-ycrr_Kxd.js",
  "./assets/clipboard-aNzea-wr.js",
  "./assets/demo-C3rfs-Eq.js",
  "./assets/docx-BTCGvqqy.js",
  "./assets/exports-CvP6hv31.js",
  "./assets/extrairePdf-B55AnH7Z.js",
  "./assets/index-CjrdTTmR.css",
  "./assets/index-bpMVuJfv.js",
  "./assets/lirePdf-fTYbELQZ.js",
  "./assets/model-C0Z2eyr_.js",
  "./assets/plan-DqRfajwW.js",
  "./assets/retours-CHDsDOEM.js",
  "./assets/savedViews-DFPbtXzk.js",
  "./assets/svg-E5AOhexc.js",
  "./assets/workbook-CmZXCeVs.js",
  "./demo",
  "./icone-180.png",
  "./icone-192.png",
  "./icone-512.png",
  "./icone-maskable-512.png",
  "./icone.svg",
  "./manifest.webmanifest"
];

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
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("carnet-") && k !== CACHE).map((k) => caches.delete(k))))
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
