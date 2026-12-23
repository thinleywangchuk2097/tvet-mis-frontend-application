// src/utils/pdf/templates/registrationTemplate.js
// Registration certificate (A4 portrait) drawn over registration-bg.png: the header, emblem
// watermark, seal and Director's signature are part of the background image.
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

// Wording per registration type (service id)
const WORDING = {
  7: {
    role: "a Technical and Vocational Education and Training (TVET) Institute",
    scope:
      "and is authorised to offer TVET programmes in accordance with the applicable regulations and quality standards.",
  },
  36: {
    role: "an SES Centre",
    scope:
      "in accordance with the applicable regulations and quality standards.",
  },
  16: {
    title: "CERTIFICATE OF ACCREDITATION",
    accredited: true,
    role: "an Assessment Centre",
    scope:
      "and is authorised to conduct competency-based assessments in accordance with the applicable regulations and quality standards.",
  },
  32: {
    person: true,
    role: "an Assessor",
    scope:
      "and is authorised to conduct competency-based assessments in accordance with the applicable regulations and standards.",
  },
  5: {
    person: true,
    role: "an Accreditor",
    scope:
      "and is authorised to carry out accreditation in accordance with the applicable regulations and standards.",
  },
  3: {
    person: true,
    role: "a Quality Management System (QMS) Auditor",
    scope:
      "and is authorised to carry out quality audits in accordance with the applicable regulations and standards.",
  },
};

/** The main statement, e.g. "has been duly registered as an Assessor with ..., and is authorised to ..." */
const statement = (wording) => {
  if (!wording) {
    return `has been duly registered with ${AUTHORITY} in accordance with the applicable regulations and standards.`;
  }
  const verb = wording.accredited ? "accredited" : "registered";
  const preposition = wording.accredited ? "by" : "with";
  return `has been duly ${verb} as ${wording.role} ${preposition} ${AUTHORITY}, ${wording.scope}`;
};

export const renderRegistration = (doc, record) => {
  const centerX = doc.internal.pageSize.getWidth() / 2;
  const wording = WORDING[Number(record.service_id)];
  const isPerson = wording
    ? Boolean(wording.person)
    : hasText(record.full_name);
  const name =
    (isPerson ? record.full_name : record.institute_name) ||
    record.full_name ||
    record.institute_name ||
    "N/A";

  drawTitle(doc, wording?.title || "CERTIFICATE OF REGISTRATION");

  // ---- "This is to certify that" + name ----
  setFont(doc, "normal", 13, GREY);
  doc.text("This is to certify that", centerX, 101, { align: "center" });

  setFont(doc, "bold", 20, NAVY);
  let y = centeredText(doc, name, 115, 20 * PT_TO_MM * 1.25);

  // identity (people) or location (institutes / centres)
  setFont(doc, "normal", 12, GREY);
  if (isPerson) {
    if (hasText(record.cidNo)) {
      y = centeredText(doc, `CID / Reference No: ${record.cidNo}`, y + 1, 6);
    }
  } else {
    const place = [record.exact_location, record.location]
      .filter(hasText)
      .join(", ");
    if (place) y = centeredText(doc, place, y + 1, 6);
  }

  // ---- Statement ----
  setFont(doc, "normal", 12.5, INK);
  y = centeredText(doc, statement(wording), y + 9, 6.6);

  // ---- Details ----
  const rows = [["Registration No", record.registration_no || "N/A"]];
  const validUntil = formatDate(record.validity_date);
  if (validUntil) rows.push(["Valid Until", validUntil]);
  detailsBlock(doc, rows, y + 10);
};
