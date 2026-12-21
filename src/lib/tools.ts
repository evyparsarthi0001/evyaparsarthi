export type ToolInfo = {
  slug: string;
  title: string;
  short: string;
  group: "Image tools" | "PDF tools" | "Label tools";
  intro: string;
  tips: string[];
};

export const tools: ToolInfo[] = [
  {
    slug: "image-tool",
    title: "Image resizer, compressor and converter",
    short: "Resize, shrink and convert product photos in bulk.",
    group: "Image tools",
    intro: "Resize product photos, put them on a white square canvas, reduce file size and switch between JPG, PNG and WEBP. Everything happens in your browser.",
    tips: ["Check each marketplace's current image rules before you upload.", "Use the white square canvas for main product images.", "Lower the quality slider to cut file size, and check the result still looks sharp."],
  },
  {
    slug: "marketplace-image-checker",
    title: "Marketplace image checker",
    short: "Check size, shape and background of product images.",
    group: "Image tools",
    intro: "Drop in a product image to check its size, shape, file weight and whether the corners look white. It's a quick check against common marketplace guidelines.",
    tips: ["Most marketplaces want large, sharp images. Around 1000 pixels on the longest side is a common minimum for zoom.", "Main images usually need a clean white background.", "Rules differ by marketplace and category, so confirm the latest guidelines."],
  },
  {
    slug: "pdf-merge",
    title: "Merge PDF",
    short: "Combine several PDFs into one file.",
    group: "PDF tools",
    intro: "Join invoices, labels or documents into a single PDF. Reorder the files before you merge.",
    tips: ["Drag files in the order you want, then use the arrows to reorder.", "Password-protected PDFs can't be merged."],
  },
  {
    slug: "pdf-split",
    title: "Split or extract PDF pages",
    short: "Pull out pages or split a PDF into single pages.",
    group: "PDF tools",
    intro: "Extract the pages you need (for example 1-3, 5) or split every page into its own PDF.",
    tips: ["Use commas for separate pages and dashes for ranges, like 1-3,7,9-10.", "Splitting a large file into single pages creates one download per page."],
  },
  {
    slug: "label-crop",
    title: "Shipping label cropper",
    short: "Crop marketplace shipping labels to a 4×6 inch print.",
    group: "Label tools",
    intro: "Crop the shipping label out of the marketplace PDF and fit it to a 4×6 inch page for thermal printers. Adjust the crop and check the preview.",
    tips: ["Label layouts differ by marketplace and courier. Start with a preset, then adjust the crop until the whole label is visible.", "The same crop is applied to every page in the PDF.", "Always print one test label before running a big batch."],
  },
];

export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);
