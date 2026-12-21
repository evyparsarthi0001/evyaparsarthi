"use client";

import { useState } from "react";
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { DropZone, Downloads, ErrorNote, baseName, fmtBytes, inputCls, type Result } from "./kit";

type Size = "original" | "longest" | "square";
type Fmt = "same" | "jpeg" | "png" | "webp";

const mime: Record<Exclude<Fmt, "same">, string> = { jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };
const ext: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

function toBlob(c: HTMLCanvasElement, type: string, q: number) {
  return new Promise<Blob | null>((res) => c.toBlob(res, type, q));
}

export function ImageTool() {
  const [size, setSize] = useState<Size>("square");
  const [px, setPx] = useState("1000");
  const [fmt, setFmt] = useState<Fmt>("jpeg");
  const [quality, setQuality] = useState(85);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [out, setOut] = useState<Result[]>([]);

  async function run(files: File[]) {
    setErr(""); setBusy(true); setOut([]);
    const results: Result[] = [];
    try {
      const n = Math.min(Math.max(parseInt(px) || 0, 50), 8000);
      for (const f of files) {
        if (!f.type.startsWith("image/")) { setErr(`${f.name} isn't an image file.`); continue; }
        const bmp = await createImageBitmap(f);
        let cw = bmp.width, ch = bmp.height, dw = bmp.width, dh = bmp.height, dx = 0, dy = 0;
        if (size === "longest") {
          const s = n / Math.max(bmp.width, bmp.height);
          cw = dw = Math.round(bmp.width * s); ch = dh = Math.round(bmp.height * s);
        } else if (size === "square") {
          const s = n / Math.max(bmp.width, bmp.height);
          dw = Math.round(bmp.width * s); dh = Math.round(bmp.height * s);
          cw = ch = n; dx = Math.round((n - dw) / 2); dy = Math.round((n - dh) / 2);
        }
        const canvas = document.createElement("canvas");
        canvas.width = cw; canvas.height = ch;
        const ctx = canvas.getContext("2d")!;
        const type = fmt === "same" ? (["image/jpeg", "image/png", "image/webp"].includes(f.type) ? f.type : "image/jpeg") : mime[fmt];
        if (size === "square" || type === "image/jpeg") { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, cw, ch); }
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(bmp, dx, dy, dw, dh);
        const blob = await toBlob(canvas, type, quality / 100);
        bmp.close();
        if (!blob) { setErr(`Couldn't process ${f.name}.`); continue; }
        results.push({
          name: `${baseName(f.name)}-${cw}x${ch}.${ext[type]}`,
          url: URL.createObjectURL(blob),
          note: `${fmtBytes(f.size)} → ${fmtBytes(blob.size)} · ${cw}×${ch}px`,
        });
      }
      setOut(results);
    } catch {
      setErr("Something went wrong reading that image. Try a different file.");
    } finally { setBusy(false); }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="card space-y-5 p-6">
        <div>
          <label htmlFor="it-size" className="mb-1.5 block text-sm font-semibold text-navy">Size</label>
          <select id="it-size" value={size} onChange={(e) => setSize(e.target.value as Size)} className={inputCls}>
            <option value="square">White square canvas (image fitted inside)</option>
            <option value="longest">Resize, keep shape (longest side)</option>
            <option value="original">Keep original size</option>
          </select>
        </div>
        {size !== "original" && (
          <div>
            <label htmlFor="it-px" className="mb-1.5 block text-sm font-semibold text-navy">{size === "square" ? "Canvas size (pixels)" : "Longest side (pixels)"}</label>
            <input id="it-px" inputMode="numeric" value={px} onChange={(e) => setPx(e.target.value.replace(/\D/g, ""))} className={inputCls} />
          </div>
        )}
        <div>
          <label htmlFor="it-fmt" className="mb-1.5 block text-sm font-semibold text-navy">Format</label>
          <select id="it-fmt" value={fmt} onChange={(e) => setFmt(e.target.value as Fmt)} className={inputCls}>
            <option value="jpeg">JPG</option>
            <option value="png">PNG</option>
            <option value="webp">WEBP</option>
            <option value="same">Keep the same format</option>
          </select>
        </div>
        <div>
          <label htmlFor="it-q" className="mb-1.5 flex justify-between text-sm font-semibold text-navy"><span>Quality</span><span>{quality}%</span></label>
          <input id="it-q" type="range" min={40} max={100} value={quality} onChange={(e) => setQuality(+e.target.value)} className="w-full accent-brand" />
          <p className="mt-1 text-xs text-muted">Lower quality means a smaller file. PNG ignores this setting.</p>
        </div>
      </div>
      <div>
        <DropZone accept="image/*" multiple onFiles={run} label={busy ? "Processing…" : "Drop product images here"} />
        <ErrorNote msg={err} />
        <Downloads items={out} onClear={() => setOut([])} />
      </div>
    </div>
  );
}

type Check = { level: "pass" | "warn" | "fail"; text: string };

export function ImageChecker() {
  const [checks, setChecks] = useState<Check[]>([]);
  const [preview, setPreview] = useState("");
  const [info, setInfo] = useState("");
  const [err, setErr] = useState("");

  async function run(files: File[]) {
    const f = files[0];
    setErr(""); setChecks([]);
    if (!f.type.startsWith("image/")) { setErr("That isn't an image file."); return; }
    try {
      const bmp = await createImageBitmap(f);
      const w = bmp.width, h = bmp.height, longest = Math.max(w, h);
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const ctx = c.getContext("2d", { willReadFrequently: true })!;
      ctx.drawImage(bmp, 0, 0);
      const blk = Math.max(2, Math.round(Math.min(w, h) * 0.02));
      const spots: [number, number][] = [[0, 0], [w - blk, 0], [0, h - blk], [w - blk, h - blk]];
      const whiteCorners = spots.filter(([x, y]) => {
        const d = ctx.getImageData(x, y, blk, blk).data;
        const n = d.length / 4;
        let r = 0, g = 0, b = 0, a = 0;
        for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; a += d[i + 3]; }
        return r / n >= 245 && g / n >= 245 && b / n >= 245 && a / n >= 250;
      }).length;
      bmp.close();

      const ratio = w / h;
      const list: Check[] = [];
      list.push(longest >= 1000 ? { level: "pass", text: `Size is ${w}×${h}px. The longest side is at least 1000px, which supports zoom.` } : { level: "fail", text: `Size is ${w}×${h}px. The longest side is under 1000px, so zoom may be disabled and the image may look blurry.` });
      list.push(ratio > 0.95 && ratio < 1.05 ? { level: "pass", text: "The image is (almost) square." } : { level: "warn", text: `The image isn't square (shape ${ratio.toFixed(2)}:1). Many marketplaces prefer square or portrait images.` });
      list.push(whiteCorners === 4 ? { level: "pass", text: "All four corners look white, so the background is probably clean." } : { level: "warn", text: `Only ${whiteCorners} of 4 corners look pure white. Main images usually need a white background.` });
      list.push(f.size <= 5 * 1024 * 1024 ? { level: "pass", text: `File size is ${fmtBytes(f.size)}.` } : { level: "warn", text: `File size is ${fmtBytes(f.size)}. Large files can be rejected or load slowly.` });
      list.push(["image/jpeg", "image/png"].includes(f.type) ? { level: "pass", text: `Format is ${f.type.replace("image/", "").toUpperCase()}, which marketplaces accept.` } : { level: "warn", text: `Format is ${f.type || "unknown"}. JPG or PNG is the safest choice.` });
      setChecks(list);
      setInfo(`${f.name} · ${w}×${h}px · ${fmtBytes(f.size)}`);
      setPreview(URL.createObjectURL(f));
    } catch { setErr("Couldn't read that image. Try another file."); }
  }

  const icon = { pass: <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />, warn: <AlertTriangle className="h-5 w-5 shrink-0 text-accent-dark" />, fail: <XCircle className="h-5 w-5 shrink-0 text-red-600" /> };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <DropZone accept="image/*" onFiles={run} label="Drop one product image here" />
        <ErrorNote msg={err} />
      </div>
      <div>
        {checks.length === 0 ? (
          <div className="grid h-full min-h-48 place-items-center rounded-2xl bg-paper p-8 text-center text-muted">Results will appear here.</div>
        ) : (
          <div className="card p-6">
            <div className="flex gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="Your image preview" className="h-24 w-24 rounded-xl border border-line object-contain" />
              <p className="self-center text-sm font-semibold text-navy">{info}</p>
            </div>
            <ul className="mt-5 space-y-3">
              {checks.map((c) => <li key={c.text} className="flex gap-3 text-[15px] text-ink">{icon[c.level]}{c.text}</li>)}
            </ul>
            <p className="mt-5 text-xs text-muted">This is a quick check, not an official approval. Confirm the latest guidelines for your marketplace and category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
