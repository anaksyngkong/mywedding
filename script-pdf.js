document.getElementById("downloadPdfBtn").addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("Laporan Keuangan Wedding Planner", 105, 15, { align: "center" });

  doc.setFontSize(12);
  let y = 25;

  // Summary
  const summary = [
    `Total Budget: ${reportTotal.innerText}`,
    `Terpakai: ${reportUsed.innerText}`,
    `Sisa: ${reportRemaining.innerText}`,
    `Progres: ${reportPercent.innerText}`
  ];
  summary.forEach(line => {
    doc.text(line, 20, y);
    y += 8;
  });
  y += 4;

  // Table Header
  const col = { kategori: 20, item: 70, status: 140, biaya: 180 };
  doc.setFont(undefined, "bold");
  doc.text("Kategori", col.kategori, y);
  doc.text("Item", col.item, y);
  doc.text("Status", col.status, y);
  doc.text("Biaya (Rp)", col.biaya, y, { align: "right" });
  doc.setFont(undefined, "normal");
  y += 6;

  doc.setLineWidth(0.5);
  doc.line(20, y, 190, y);
  y += 4;

  // Table Content dengan wrap
  const lineHeight = 6;
  const pageHeight = 280;

  for (let k in state.items) {
    const d = state.items[k];
    const [cat, item] = k.split("||");

    const kategoriLines = doc.splitTextToSize(cat, 45);
    const itemLines = doc.splitTextToSize(item, 65);

    const maxLines = Math.max(kategoriLines.length, itemLines.length);
    if (y + maxLines * lineHeight > pageHeight) {
      doc.addPage();
      y = 20;
    }

    // tulis kategori
    kategoriLines.forEach((line, i) => {
      doc.text(line, col.kategori, y + i * lineHeight);
    });

    // tulis item
    itemLines.forEach((line, i) => {
      doc.text(line, col.item, y + i * lineHeight);
    });

    // tulis status & biaya di baris pertama
    doc.text(d.done ? "Selesai" : "Belum", col.status, y);
    doc.text(d.cost.toLocaleString(), col.biaya, y, { align: "right" });

    y += maxLines * lineHeight + 2;
  }

  doc.save("laporan-keuangan.pdf");
});
