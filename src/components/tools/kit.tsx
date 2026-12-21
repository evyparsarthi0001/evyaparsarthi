"use client";

import { useRef, useState } from "react";
import { Download, FileUp, X } from "lucide-react";

export const fmtBytes = (n: number) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(2)} MB`);

export const baseName = (name: string) => name.replace(/\.[^.]+$/, "");

export function toBlobUrl(bytes: Uint8Array, type = "application/pdf") {
  return URL.createObjectURL(new Blob([bytes as unknown as BlobPart], { type }));
}

export function DropZone({
  accept, multiple, onFiles, label, hint,
}: { accept: string; multiple?: boolean; onFiles: (f: File[]) => void; label: string; hint?: string }) {
  const ref = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); const f = Array.from(e.dataTransfer.files); if (f.length) onFiles(multiple ? f : f.slice(0, 1)); }}
      className={`rounded-2xl border-2 border-dashed p-8 text-center transition ${over ? "border-brand bg-brand-soft" : "border-line bg-paper"}`}
    >
      <FileUp className="mx-auto h-9 w-9 text-brand" />
      <p className="mt-3 font-extrabold text-navy">{label}</p>
      <p className="mt-1 text-sm text-muted">{hint ?? "Drag and drop here, or choose files. Nothing is uploaded: files stay on your device."}</p>
      <button type="button" onClick={() => ref.current?.click()} className="btn btn-accent mt-5 text-sm">Choose {multiple ? "files" : "file"}</button>
      <input
        ref={ref}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        aria-label={label}
        onChange={(e) => { const f = Array.from(e.target.files ?? []); if (f.length) onFiles(f); e.target.value = ""; }}
      />
    </div>
  );
}

export type Result = { name: string; url: string; note?: string };

export function Downloads({ items, onClear }: { items: Result[]; onClear?: () => void }) {
  if (!items.length) return null;
  return (
    <div className="mt-6 rounded-2xl border border-line bg-white p-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-extrabold text-navy">Your files are ready</p>
        {onClear && <button onClick={onClear} className="flex items-center gap-1 text-sm font-semibold text-muted hover:text-ink"><X className="h-4 w-4" /> Clear</button>}
      </div>
      <ul className="divide-y divide-line">
        {items.map((r) => (
          <li key={r.url} className="flex items-center justify-between gap-3 py-3">
            <span className="min-w-0">
              <span className="block truncate font-semibold text-ink">{r.name}</span>
              {r.note && <span className="block text-xs text-muted">{r.note}</span>}
            </span>
            <a href={r.url} download={r.name} className="btn btn-brand shrink-0 px-4 py-2.5 text-sm"><Download className="h-4 w-4" /> Download</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ErrorNote({ msg }: { msg: string }) {
  if (!msg) return null;
  return <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{msg}</p>;
}

export const inputCls = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[15px] outline-none focus:border-brand focus:ring-4 focus:ring-brand/15";
