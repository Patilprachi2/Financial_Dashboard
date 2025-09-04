"use client";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function PdfButton({ targetId="dashboard-root" }:{ targetId?:string }) {
  const handleDownload = async () => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const canvas = await html2canvas(el, { scale: 2, backgroundColor: "#ffffff" });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const imgHeight = canvas.height * (imgWidth / canvas.width);
    const y = (pageHeight - imgHeight) / 2;
    pdf.addImage(imgData, "PNG", 0, Math.max(0, y), imgWidth, imgHeight);
    pdf.save("financial-dashboard.pdf");
  };
  return (
    <button className="btn btn-primary" onClick={handleDownload}>
      Download PDF
    </button>
  );
}
