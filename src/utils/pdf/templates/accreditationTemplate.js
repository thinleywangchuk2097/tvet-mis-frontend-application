// src/utils/pdf/templates/accreditationTemplate.js
// Programme accreditation certificate — same design as the registration certificate.
import {
  AUTHORITY,
  GREY,
  INK,
  NAVY,
  PT_TO_MM,
  centeredText,
  detailsBlock,
  drawTitle,
  formatDate,
  hasText,
  setFont,
} from "./certificateLayout";

export const renderAccreditation = (doc, record) => {
  const centerX = doc.internal.pageSize.getWidth() / 2;

  drawTitle(doc, "CERTIFICATE OF ACCREDITATION");

  // ---- "This is to certify that the programme" + programme ----
  setFont(doc, "normal", 13, GREY);
  doc.text("This is to certify that the programme", centerX, 99, {
    align: "center",
  });

  setFont(doc, "bold", 19, NAVY);
  let y = centeredText(
    doc,
    record.programme_title || "N/A",
    112,
    19 * PT_TO_MM * 1.25,
  );

  // ---- offered by + institute ----
  setFont(doc, "normal", 12.5, GREY);
  y = centeredText(doc, "offered by", y + 4, 6);
  setFont(doc, "bold", 15, NAVY);
  y = centeredText(
    doc,
    record.institute_name || "N/A",
    y + 2,
    15 * PT_TO_MM * 1.3,
  );

  // ---- Statement ----
  setFont(doc, "normal", 12.5, INK);
  y = centeredText(
    doc,
    `has been duly accredited by ${AUTHORITY} under the Bhutan Qualifications Framework, in accordance with the applicable regulations and quality standards.`,
    y + 6,
    6.6,
  );

  // ---- Details (kept above the seal) ----
  const rows = [];
  if (hasText(record.sector_name)) rows.push(["Sector", record.sector_name]);
  if (hasText(record.occupation_name))
    rows.push(["Occupation", record.occupation_name]);
  if (hasText(record.certification_level)) {
    rows.push(["Certification Level", record.certification_level]);
  }
  if (hasText(record.curriculum_title)) {
    rows.push(["Curriculum", record.curriculum_title]);
  }
  const accreditedOn = formatDate(record.registration_date);
  if (accreditedOn) rows.push(["Accredited On", accreditedOn]);
  const validUntil = formatDate(record.validity_date);
  if (validUntil) rows.push(["Valid Until", validUntil]);
  detailsBlock(doc, rows, y + 8, { size: 11, gap: 6.6 });
};
