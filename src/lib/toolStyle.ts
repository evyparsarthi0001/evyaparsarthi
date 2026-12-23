/* one soft colour per group, shared with the tool pages */
export const toolStyle = {
  "Image tools": { dot: "bg-blue-400", on: "bg-blue-100 text-blue-900", head: "bg-blue-50", icon: "text-blue-700", link: "text-blue-800" },
  "PDF tools": { dot: "bg-violet-400", on: "bg-violet-100 text-violet-900", head: "bg-violet-50", icon: "text-violet-700", link: "text-violet-800" },
  "Label tools": { dot: "bg-emerald-400", on: "bg-emerald-100 text-emerald-900", head: "bg-emerald-50", icon: "text-emerald-700", link: "text-emerald-800" },
  "Calculators": { dot: "bg-orange-400", on: "bg-orange-100 text-orange-900", head: "bg-orange-50", icon: "text-orange-700", link: "text-orange-800" },
} as const;
