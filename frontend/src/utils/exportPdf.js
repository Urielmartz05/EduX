import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const NAVY = [23, 23, 40];
const ACCENT = [37, 99, 235];
const ACCENT_LIGHT = [96, 165, 250];
const SLATE_DARK = [30, 41, 59];
const SLATE_MUTED = [100, 116, 139];
const BORDER = [226, 232, 240];
const SURFACE = [248, 250, 252];

function drawHeader(doc, documentTitle, subtitle) {
  const pageWidth = doc.internal.pageSize.getWidth();

  // Navy header banner
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageWidth, 34, "F");

  // Accent left stripe
  doc.setFillColor(...ACCENT);
  doc.rect(0, 0, 5, 34, "F");

  // Brand logo: SchoolX
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text("School", 16, 16);
  const schoolWidth = doc.getTextWidth("School");
  doc.setTextColor(...ACCENT_LIGHT);
  doc.text("X", 16 + schoolWidth, 16);

  // Subtitle under logo
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text("EduX Academic Management Platform", 16, 23);

  // Document title on the right
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(255, 255, 255);
  doc.text(documentTitle, pageWidth - 16, 15, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(subtitle, pageWidth - 16, 22.5, { align: "right" });
}

function drawFooter(doc) {
  const pageCount = doc.internal.getNumberOfPages();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const generatedAt = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  for (let i = 1; i <= pageCount; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.3);
    doc.line(14, pageHeight - 16, pageWidth - 14, pageHeight - 16);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...SLATE_MUTED);
    doc.text(
      `SchoolX · Generated on ${generatedAt}`,
      14,
      pageHeight - 10
    );
    doc.text(
      `Page ${i} of ${pageCount}`,
      pageWidth - 14,
      pageHeight - 10,
      { align: "right" }
    );
  }
}

function drawKpiRow(doc, startY, cards) {
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 14;
  const gap = 4;
  const cardWidth =
    (pageWidth - margin * 2 - gap * (cards.length - 1)) / cards.length;
  const cardHeight = 20;

  cards.forEach((card, idx) => {
    const x = margin + idx * (cardWidth + gap);

    doc.setFillColor(...SURFACE);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, startY, cardWidth, cardHeight, 2.5, 2.5, "FD");

    // Top color accent bar
    doc.setFillColor(...(card.accent || ACCENT));
    doc.rect(x, startY, cardWidth, 1.8, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(...SLATE_MUTED);
    doc.text(card.label.toUpperCase(), x + 4, startY + 7.5);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(...NAVY);
    doc.text(String(card.value), x + 4, startY + 15.5);
  });

  return startY + cardHeight + 8;
}

/**
 * Generates and downloads an official SchoolX Grade Report Card PDF.
 */
export function exportGradeReportPdf({
  studentName = "Student",
  email = "",
  major = "Academic Program",
  semester = "",
  period = "",
  rows = [],
}) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const issuedDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  drawHeader(doc, "GRADE REPORT CARD", `Issued ${issuedDate}`);

  // Student info box
  const infoY = 42;
  doc.setFillColor(...SURFACE);
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.3);
  doc.roundedRect(14, infoY, pageWidth - 28, 22, 2.5, 2.5, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...SLATE_MUTED);
  doc.text("STUDENT", 18, infoY + 6.5);
  doc.text("PROGRAM / SEMESTER", pageWidth / 2 + 4, infoY + 6.5);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...NAVY);
  doc.text(studentName, 18, infoY + 13);

  const programText = [
    major,
    semester ? `Semester ${semester}` : "",
    period ? `Period ${period}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(programText || "Enrolled Student", pageWidth / 2 + 4, infoY + 13);

  if (email) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...SLATE_MUTED);
    doc.text(email, 18, infoY + 18.5);
  }

  // Compute summary stats
  const numericFinals = rows
    .filter(
      (r) =>
        r.finalGrade !== null &&
        r.finalGrade !== undefined &&
        r.finalGrade !== "" &&
        r.finalGrade !== "-"
    )
    .map((r) => Number(r.finalGrade))
    .filter((v) => !Number.isNaN(v));
  const average = numericFinals.length
    ? (
        numericFinals.reduce((sum, v) => sum + v, 0) / numericFinals.length
      ).toFixed(1)
    : "—";
  const passingCount = rows.filter(
    (r) =>
      r.finalGrade !== null &&
      r.finalGrade !== undefined &&
      r.finalGrade !== "-" &&
      Number(r.finalGrade) >= 70
  ).length;
  const overallStatus =
    average === "—"
      ? "In Progress"
      : Number(average) >= 70
      ? "Passing"
      : "At Risk";

  const tableStartY = drawKpiRow(doc, infoY + 28, [
    { label: "Subjects", value: rows.length, accent: NAVY },
    { label: "Overall Average", value: average, accent: ACCENT },
    { label: "Passed", value: `${passingCount}/${rows.length}`, accent: [22, 163, 74] },
    {
      label: "Standing",
      value: overallStatus,
      accent: overallStatus === "At Risk" ? [220, 38, 38] : [22, 163, 74],
    },
  ]);

  const formatGrade = (val) => {
    if (val === null || val === undefined || val === "" || val === "-") {
      return "—";
    }
    const num = Number(val);
    return Number.isNaN(num) ? "—" : num.toFixed(1);
  };

  const tableBody = rows.map((row) => {
    const finalNum =
      row.finalGrade !== null &&
      row.finalGrade !== undefined &&
      row.finalGrade !== "" &&
      row.finalGrade !== "-"
        ? Number(row.finalGrade)
        : null;
    const status =
      finalNum === null || Number.isNaN(finalNum)
        ? "In Progress"
        : finalNum >= 70
        ? "Passing"
        : "At Risk";

    return [
      row.subjectName || "Subject",
      formatGrade(row.partial1),
      formatGrade(row.partial2),
      formatGrade(row.partial3),
      formatGrade(row.finalGrade),
      status,
    ];
  });

  autoTable(doc, {
    startY: tableStartY,
    head: [["Subject", "Partial 1", "Partial 2", "Partial 3", "Final", "Status"]],
    body: tableBody,
    theme: "grid",
    margin: { left: 14, right: 14 },
    headStyles: {
      fillColor: NAVY,
      textColor: [255, 255, 255],
      fontStyle: "bold",
      fontSize: 8.5,
      cellPadding: 3.5,
    },
    bodyStyles: {
      fontSize: 8.8,
      textColor: SLATE_DARK,
      cellPadding: 3.5,
      lineColor: BORDER,
      lineWidth: 0.25,
    },
    alternateRowStyles: {
      fillColor: SURFACE,
    },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: "auto" },
      1: { halign: "center", cellWidth: 22 },
      2: { halign: "center", cellWidth: 22 },
      3: { halign: "center", cellWidth: 22 },
      4: { halign: "center", fontStyle: "bold", cellWidth: 22 },
      5: { halign: "center", fontStyle: "bold", cellWidth: 28 },
    },
    didParseCell: (data) => {
      if (data.section === "body" && data.column.index === 5) {
        const text = data.cell.raw;
        if (text === "Passing") {
          data.cell.styles.textColor = [22, 101, 52];
          data.cell.styles.fillColor = [220, 252, 231];
        } else if (text === "At Risk") {
          data.cell.styles.textColor = [153, 27, 27];
          data.cell.styles.fillColor = [254, 226, 226];
        } else {
          data.cell.styles.textColor = [30, 64, 175];
          data.cell.styles.fillColor = [219, 234, 254];
        }
      }
    },
  });

  // Institutional signature line
  const finalY = (doc.lastAutoTable?.finalY || tableStartY + 40) + 18;
  const pageHeight = doc.internal.pageSize.getHeight();
  if (finalY + 24 < pageHeight - 16) {
    doc.setDrawColor(...SLATE_MUTED);
    doc.setLineWidth(0.3);
    doc.line(14, finalY + 12, 80, finalY + 12);
    doc.line(pageWidth - 80, finalY + 12, pageWidth - 14, finalY + 12);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...SLATE_MUTED);
    doc.text("Academic Coordination", 47, finalY + 17, { align: "center" });
    doc.text("SchoolX Registrar", pageWidth - 47, finalY + 17, {
      align: "center",
    });
  }

  drawFooter(doc);

  const safeName = studentName.replace(/[^a-zA-Z0-9_-]+/g, "_");
  doc.save(`${safeName}_grade_report.pdf`);
}

/**
 * Generates and downloads a SchoolX Class Attendance Report PDF.
 */
export function exportAttendanceReportPdf({
  subjectName = "Subject",
  date = "",
  summary = { present: 0, late: 0, absent: 0, unmarked: 0, sessionRate: null },
  rows = [],
}) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  drawHeader(
    doc,
    "ATTENDANCE REPORT",
    `${subjectName} · Session ${date || "All"}`
  );

  const rateText =
    summary.sessionRate !== null && summary.sessionRate !== undefined
      ? `${summary.sessionRate}%`
      : "—";

  const tableStartY = drawKpiRow(doc, 42, [
    { label: "Present", value: summary.present, accent: [22, 163, 74] },
    { label: "Late", value: summary.late, accent: [217, 119, 6] },
    { label: "Absent", value: summary.absent, accent: [220, 38, 38] },
    { label: "Session Rate", value: rateText, accent: ACCENT },
  ]);

  const tableBody = rows.map((row) => [
    row.name,
    row.email || "—",
    row.status
      ? row.status.charAt(0).toUpperCase() + row.status.slice(1)
      : "Unmarked",
    `${row.attended} / ${row.total}`,
    row.total > 0 ? `${row.rate}%` : "—",
  ]);

  autoTable(doc, {
    startY: tableStartY,
    head: [["Student", "Email", `Status (${date})`, "Sessions", "Overall Rate"]],
    body: tableBody,
    theme: "grid",
    margin: { left: 14, right: 14 },
    headStyles: {
      fillColor: NAVY,
      textColor: [255, 255, 255],
      fontStyle: "bold",
      fontSize: 8.5,
      cellPadding: 3.5,
    },
    bodyStyles: {
      fontSize: 8.6,
      textColor: SLATE_DARK,
      cellPadding: 3.5,
      lineColor: BORDER,
      lineWidth: 0.25,
    },
    alternateRowStyles: {
      fillColor: SURFACE,
    },
    columnStyles: {
      0: { fontStyle: "bold" },
      1: { textColor: SLATE_MUTED },
      2: { halign: "center", fontStyle: "bold", cellWidth: 32 },
      3: { halign: "center", cellWidth: 24 },
      4: { halign: "center", fontStyle: "bold", cellWidth: 26 },
    },
    didParseCell: (data) => {
      if (data.section === "body" && data.column.index === 2) {
        const val = String(data.cell.raw).toLowerCase();
        if (val === "present") {
          data.cell.styles.textColor = [22, 101, 52];
          data.cell.styles.fillColor = [220, 252, 231];
        } else if (val === "late") {
          data.cell.styles.textColor = [146, 64, 14];
          data.cell.styles.fillColor = [254, 243, 199];
        } else if (val === "absent") {
          data.cell.styles.textColor = [153, 27, 27];
          data.cell.styles.fillColor = [254, 226, 226];
        } else {
          data.cell.styles.textColor = SLATE_MUTED;
          data.cell.styles.fillColor = [241, 245, 249];
        }
      }
    },
  });

  drawFooter(doc);

  const safeSubject = subjectName.replace(/[^a-zA-Z0-9_-]+/g, "_");
  doc.save(`${safeSubject}_attendance_${date || "report"}.pdf`);
}
