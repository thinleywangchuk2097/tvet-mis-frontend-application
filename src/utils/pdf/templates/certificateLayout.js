// src/utils/pdf/templates/certificateLayout.js
// Shared layout for the registration and programme accreditation certificates
// (A4 portrait over the BQPCA background: header, emblem, seal and Director's signature
// are part of the background image). Positions are in mm.
import { CAMBRIA } from "../fonts/cambriaFonts";

export const AUTHORITY =
  "the Bhutan Qualifications and Professionals Certification Authority (BQPCA)";

export const BROWN = [180, 90, 20];
export const NAVY = [16, 42, 90];
export const INK = [40, 40, 40];
export const GREY = [95, 95, 95];

export const PT_TO_MM = 0.3528;
const TEXT_WIDTH = 150; // kept inside the decorative border

export const setFont = (doc, style, size, color) => {
  doc.setFont(CAMBRIA, style);
  doc.setFontSize(size);
  doc.setTextColor(...color);
};

export const hasText = (v) =>
  v !== null && v !== undefined && String(v).trim() !== "";

/** "25 November 2027"; null for an empty value. */
export const formatDate = (value) => {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

/** Centered, wrapped text in the current font; returns the y below the last line. */
export const centeredText = (doc, text, y, lineHeight) => {
  const centerX = doc.internal.pageSize.getWidth() / 2;
  const lines = doc.splitTextToSize(String(text), TEXT_WIDTH);
  lines.forEach((line, i) =>
    doc.text(line, centerX, y + i * lineHeight, { align: "center" }),
  );
  return y + lines.length * lineHeight;
};

/** Certificate title just below the header, with a short rule under it. */
export const drawTitle = (doc, title) => {
  const centerX = doc.internal.pageSize.getWidth() / 2;
  setFont(doc, "bold", 22, BROWN);
  doc.text(title, centerX, 74, { align: "center" });
  doc.setDrawColor(...BROWN);
  doc.setLineWidth(0.4);
  doc.line(centerX - 32, 79, centerX + 32, 79);
};

/**
 * Label / value rows: labels right-aligned, values left-aligned about the page centre.
 * A long value wraps under itself (kept inside the border); returns the y below the block.
 */
export const detailsBlock = (doc, rows, y, { size = 11.5, gap = 7.5 } = {}) => {
  const centerX = doc.internal.pageSize.getWidth() / 2;
  const valueX = centerX + 2;
  const valueWidth = 180 - valueX; // up to the inner border
  const wrapGap = size * PT_TO_MM * 1.25;
  let rowY = y;
  rows.forEach(([label, value]) => {
    setFont(doc, "bold", size, GREY);
    doc.text(`${label}:`, centerX - 2, rowY, { align: "right" });
    setFont(doc, "normal", size, INK);
    const lines = doc.splitTextToSize(String(value), valueWidth);
    lines.forEach((line, i) => doc.text(line, valueX, rowY + i * wrapGap));
    rowY += gap + (lines.length - 1) * wrapGap;
  });
  return rowY;
};
