import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportCompanyReportPdf = ({ company = {}, questions = [], experiences = [] }) => {
  const doc = new jsPDF();
  const title = `${(company.name || "Company") } Placement Question Report`;

  doc.setFontSize(16);
  doc.text(title, 14, 18);
  doc.setFontSize(10);
  doc.text(`Generated on ${new Date().toLocaleDateString()}`, 14, 26);

  const addTable = (opts) => {
    if (typeof autoTable === "function") {
      autoTable(doc, opts);
    } else if (typeof doc.autoTable === "function") {
      doc.autoTable(opts);
    } else {
      // If autotable is not available, skip gracefully
      // eslint-disable-next-line no-console
      console.warn("jspdf-autotable not available; skipping table", opts.head);
    }
  };

  addTable({
    startY: 34,
    head: [["Question", "Category", "Repeated Count", "Rounds"]],
    body: (questions || []).map((question) => [
      question?.text || "-",
      question?.category || "-",
      question?.count ?? "-",
      (question?.askedInRounds && question.askedInRounds.length) ? question.askedInRounds.join(", ") : "-"
    ]),
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [20, 83, 45] }
  });

  const fallbackY = 34 + 10;
  const lastY = (doc.lastAutoTable && doc.lastAutoTable.finalY) ? doc.lastAutoTable.finalY + 10 : fallbackY;

  addTable({
    startY: lastY,
    head: [["Student", "Branch", "Year", "Role", "Result", "Difficulty"]],
    body: (experiences || []).map((experience) => [
      experience?.student?.name || "-",
      experience?.student?.branch || "-",
      experience?.student?.graduationYear || "-",
      experience?.role || "-",
      experience?.result || "-",
      experience?.difficulty || "-"
    ]),
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [20, 83, 45] }
  });

  try {
    const filename = `${(company.name || 'company').replace(/\s+/g, "-").toLowerCase()}-placement-report.pdf`;
    doc.save(filename);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("Failed to save PDF", err);
    // Fallback: attempt to open in new window if possible
    try {
      const data = doc.output("blob");
      const url = URL.createObjectURL(data);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${(company.name || 'company').replace(/\s+/g, "-").toLowerCase()}-placement-report.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error("PDF download fallback failed", e);
      // As a last resort notify the user
      try { window.alert("PDF download failed. Check console for details."); } catch (_) {}
    }
  }
};
