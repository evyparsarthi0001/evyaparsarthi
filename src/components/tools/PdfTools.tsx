"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, FileText, Trash2 } from "lucide-react";
import { DropZone, Downloads, ErrorNote, baseName, fmtBytes, inputCls, toBlobUrl, type Result } from "./kit";

async function loadPdf(file: File) {
  const { PDFDocument } = await import("pdf-lib");
  const bytes = new Uint8Array(await file.arrayBuffer());
  return PDFDocument.load(bytes, { ignoreEncryption: false });
}

const pdfError = (e: unknown) =>
  /encrypt/i.test(String(e)) ? "That PDF is password-protected. Remove the password first." : "Couldn't read that PDF. It may be damaged or protected.";

export function PdfMerge() {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [out, setOut] = useState<Result[]>([]);

  const add = (f: File[]) => { setOut([]); setFiles((x) => [...x, ...f.filter((y) => y.type === "application/pdf" || y.name.toLowerCase().endsWith(".pdf"))]); };
  const move = (i: number, d: number) => setFiles((x) => { const a = [...x]; const j = i + d; if (j < 0 || j >= a.length) return a; [a[i], a[j]] = [a[j], a[i]]; return a; });

  async function merge() {
    setErr(""); setBusy(true); setOut([]);
    try {
      const { PDFDocument } = await import("pdf-lib");
      const merged = await PDFDocument.create();
      for (const f of files) {
        const src = await loadPdf(f);
        const pages = await merged.copyPages(src, src.getPageIndices());
        pages.forEach((p) => merged.addPage(p));
      }
      const bytes = await merged.save();
      setOut([{ name: "merged.pdf", url: toBlobUrl(bytes), note: `${merged.getPageCount()} pages · ${fmtBytes(bytes.length)}` }]);
    } catch (e) { setErr(pdfError(e)); } finally { setBusy(false); }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <DropZone accept="application/pdf,.pdf" multiple onFiles={add} label="Drop the PDFs to merge" />
        <ErrorNote msg={err} />
        <Downloads items={out} onClear={() => setOut([])} />
      </div>
      <div className="card p-6">
        <p className="font-extrabold text-navy">Files to merge ({files.length})</p>
        {files.length === 0 ? <p className="mt-3 text-sm text-muted">Add at least two PDFs. They'll be joined in this order.</p> : (
          <ul className="mt-3 divide-y divide-line">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`} className="flex items-center gap-3 py-2.5">
                <FileText className="h-5 w-5 shrink-0 text-brand" />
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-ink">{f.name}</span><span className="text-xs text-muted">{fmtBytes(f.size)}</span></span>
                <button aria-label="Move up" onClick={() => move(i, -1)} className="rounded p-1.5 hover:bg-paper"><ArrowUp className="h-4 w-4" /></button>
                <button aria-label="Move down" onClick={() => move(i, 1)} className="rounded p-1.5 hover:bg-paper"><ArrowDown className="h-4 w-4" /></button>
                <button aria-label="Remove file" onClick={() => setFiles((x) => x.filter((_, k) => k !== i))} className="rounded p-1.5 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
              </li>
            ))}
          </ul>
        )}
        <button onClick={merge} disabled={files.length < 2 || busy} className="btn btn-accent mt-5 w-full disabled:cursor-not-allowed disabled:opacity-50">{busy ? "Merging…" : "Merge PDFs"}</button>
      </div>
    </div>
  );
}

function parseRanges(s: string, max: number): number[] | null {
  const set: number[] = [];
  for (const part of s.split(",").map((x) => x.trim()).filter(Boolean)) {
    const m = part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!m) return null;
    const a = +m[1], b = m[2] ? +m[2] : a;
    if (a < 1 || b < a || b > max) return null;
    for (let i = a; i <= b; i++) if (!set.includes(i)) set.push(i);
  }
  return set.length ? set : null;
}

export function PdfSplit() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState(0);
  const [range, setRange] = useState("1");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [out, setOut] = useState<Result[]>([]);

  async function pick(f: File[]) {
    setErr(""); setOut([]);
    try {
      const doc = await loadPdf(f[0]);
      setFile(f[0]); setPages(doc.getPageCount()); setRange(`1-${doc.getPageCount()}`);
    } catch (e) { setFile(null); setPages(0); setErr(pdfError(e)); }
  }

  async function extract(each: boolean) {
    if (!file) return;
    setErr(""); setBusy(true); setOut([]);
    try {
      const { PDFDocument } = await import("pdf-lib");
      const src = await loadPdf(file);
      const want = each ? Array.from({ length: pages }, (_, i) => i + 1) : parseRanges(range, pages);
      if (!want) { setErr(`Enter pages between 1 and ${pages}, like 1-3,5.`); return; }
      if (each) {
        const res: Result[] = [];
        for (const n of want) {
          const d = await PDFDocument.create();
          const [p] = await d.copyPages(src, [n - 1]); d.addPage(p);
          res.push({ name: `${baseName(file.name)}-page-${n}.pdf`, url: toBlobUrl(await d.save()) });
        }
        setOut(res);
      } else {
        const d = await PDFDocument.create();
        const cp = await d.copyPages(src, want.map((n) => n - 1)); cp.forEach((p) => d.addPage(p));
        const bytes = await d.save();
        setOut([{ name: `${baseName(file.name)}-pages.pdf`, url: toBlobUrl(bytes), note: `${want.length} pages · ${fmtBytes(bytes.length)}` }]);
      }
    } catch (e) { setErr(pdfError(e)); } finally { setBusy(false); }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <DropZone accept="application/pdf,.pdf" onFiles={pick} label="Drop a PDF here" />
        <ErrorNote msg={err} />
      </div>
      <div className="card p-6">
        {!file ? <p className="text-sm text-muted">Add a PDF to see its pages and choose what to extract.</p> : (
          <>
            <p className="font-extrabold text-navy">{file.name}</p>
            <p className="text-sm text-muted">{pages} pages · {fmtBytes(file.size)}</p>
            <label htmlFor="range" className="mt-5 mb-1.5 block text-sm font-semibold text-navy">Pages to extract</label>
            <input id="range" value={range} onChange={(e) => setRange(e.target.value)} placeholder="1-3,5" className={inputCls} />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button onClick={() => extract(false)} disabled={busy} className="btn btn-accent disabled:opacity-50">Extract these pages</button>
              <button onClick={() => extract(true)} disabled={busy} className="btn btn-outline disabled:opacity-50">Split into single pages</button>
            </div>
          </>
        )}
        <Downloads items={out} onClear={() => setOut([])} />
      </div>
    </div>
  );
}

const presets = [
  { name: "Keep top half", t: 0, b: 50, l: 0, r: 0 },
  { name: "Keep top 60%", t: 0, b: 40, l: 0, r: 0 },
  { name: "Keep top 40%", t: 0, b: 60, l: 0, r: 0 },
  { name: "Full page (no crop)", t: 0, b: 0, l: 0, r: 0 },
];

export function LabelCrop() {
  const [file, setFile] = useState<File | null>(null);
  const [crop, setCrop] = useState({ t: 0, b: 50, l: 0, r: 0 });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [preview, setPreview] = useState("");
  const [out, setOut] = useState<Result[]>([]);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  async function pick(f: File[]) {
    setErr(""); setOut([]); setPreview("");
    try { await loadPdf(f[0]); setFile(f[0]); } catch (e) { setFile(null); setErr(pdfError(e)); }
  }

  async function build(): Promise<Uint8Array | null> {
    if (!file) return null;
    const { PDFDocument } = await import("pdf-lib");
    const src = await loadPdf(file);
    const dst = await PDFDocument.create();
    const W = 288, H = 432; // 4 x 6 inch in points
    for (const p of src.getPages()) {
      const { width: w, height: h } = p.getSize();
      const left = (w * crop.l) / 100, right = w - (w * crop.r) / 100;
      const top = h - (h * crop.t) / 100, bottom = (h * crop.b) / 100;
      if (right - left < 20 || top - bottom < 20) throw new Error("crop");
      const emb = await dst.embedPage(p, { left, right, top, bottom });
      const s = Math.min((W - 12) / emb.width, (H - 12) / emb.height);
      const page = dst.addPage([W, H]);
      page.drawPage(emb, { x: (W - emb.width * s) / 2, y: (H - emb.height * s) / 2, xScale: s, yScale: s });
    }
    return dst.save();
  }

  async function run(download: boolean) {
    setErr(""); setBusy(true);
    try {
      const bytes = await build();
      if (!bytes) return;
      const url = toBlobUrl(bytes);
      if (download) setOut([{ name: `${baseName(file!.name)}-4x6.pdf`, url, note: `${fmtBytes(bytes.length)} · 4×6 inch pages` }]);
      else setPreview(url);
    } catch (e) {
      setErr(String(e).includes("crop") ? "That crop leaves almost nothing. Reduce the crop values." : pdfError(e));
    } finally { setBusy(false); }
  }

  const slider = (k: "t" | "b" | "l" | "r", label: string) => (
    <div>
      <label htmlFor={`c-${k}`} className="mb-1 flex justify-between text-sm font-semibold text-navy"><span>{label}</span><span>{crop[k]}%</span></label>
      <input id={`c-${k}`} type="range" min={0} max={80} value={crop[k]} onChange={(e) => setCrop((c) => ({ ...c, [k]: +e.target.value }))} className="w-full accent-brand" />
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <DropZone accept="application/pdf,.pdf" onFiles={pick} label="Drop the label PDF here" />
        <ErrorNote msg={err} />
        {file && (
          <div className="card mt-5 space-y-4 p-6">
            <p className="text-sm font-semibold text-navy">{file.name}</p>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => <button key={p.name} onClick={() => setCrop({ t: p.t, b: p.b, l: p.l, r: p.r })} className="rounded-full border border-line px-3.5 py-1.5 text-sm font-semibold hover:border-brand hover:text-brand">{p.name}</button>)}
            </div>
            {slider("t", "Crop from top")}
            {slider("b", "Crop from bottom")}
            {slider("l", "Crop from left")}
            {slider("r", "Crop from right")}
            <div className="grid gap-3 sm:grid-cols-2">
              <button onClick={() => run(false)} disabled={busy} className="btn btn-outline disabled:opacity-50">Preview</button>
              <button onClick={() => run(true)} disabled={busy} className="btn btn-accent disabled:opacity-50">Create 4×6 PDF</button>
            </div>
          </div>
        )}
        <Downloads items={out} onClear={() => setOut([])} />
      </div>
      <div className="card flex min-h-[420px] items-center justify-center overflow-hidden p-2">
        {preview ? <iframe src={preview} title="Cropped label preview" className="h-[560px] w-full rounded-xl" /> : <p className="max-w-xs text-center text-sm text-muted">Choose a PDF, pick a crop, then press Preview to see the first page at 4×6 inches.</p>}
      </div>
    </div>
  );
}
