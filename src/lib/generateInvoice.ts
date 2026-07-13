// jsPDF and jspdf-autotable are ~500 KB combined.
// Using async dynamic import so they are only downloaded AFTER a successful payment,
// never touching the initial page bundle.

interface OrderData {
  id: string;
  customer: string;
  address?: string;
  phone?: string;
  date: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  total: string;
}

export const generateInvoicePDF = async (order: OrderData): Promise<ArrayBuffer> => {
  // Dynamic imports — webpack splits these into a separate chunk
  const [{ jsPDF }, { default: autoTable }] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable'),
  ]);

  const doc = new jsPDF();

  // Header
  doc.setFontSize(22);
  doc.text('GLINT', 20, 20);

  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text('LUXURY MADE AFFORDABLE', 20, 26);

  doc.setTextColor(0);
  doc.setFontSize(18);
  doc.text('INVOICE', 140, 20);

  doc.setFontSize(10);
  doc.text(`Invoice #: ${order.id}`, 140, 30);
  doc.text(`Date: ${order.date}`, 140, 35);

  // Billing Info
  doc.setFontSize(12);
  doc.text('SHIP TO:', 20, 50);
  doc.setFontSize(10);
  doc.text(order.customer, 20, 56);
  if (order.address) {
    const splitAddress = doc.splitTextToSize(order.address, 70);
    doc.text(splitAddress, 20, 61);
  }
  if (order.phone) {
    doc.text(`Phone: ${order.phone}`, 20, 75);
  }

  // Items Table
  const tableRows = order.items.map(item => [
    item.name,
    item.quantity.toString(),
    `Rs. ${item.price.toLocaleString()}`,
    `Rs. ${(item.quantity * item.price).toLocaleString()}`,
  ]);

  autoTable(doc, {
    startY: 70,
    head: [['Description', 'Qty', 'Unit Price', 'Total']],
    body: tableRows,
    theme: 'grid',
    headStyles: { fillColor: [0, 0, 0], textColor: [255, 255, 255] },
    margin: { left: 20, right: 20 },
  });

  // Total
  type DocWithTable = typeof doc & { lastAutoTable: { finalY: number } };
  const docWithTable = doc as DocWithTable;
  const finalY = docWithTable.lastAutoTable?.finalY || 150;
  doc.setFontSize(12);
  doc.text(`Total Amount: ${order.total}`, 140, finalY + 20);

  // Footer
  doc.setFontSize(10);
  doc.setTextColor(150);
  doc.text('Thank you for shopping with GLINT.', 20, finalY + 40);
  doc.text('For any queries, contact support@glint.com', 20, finalY + 45);

  return doc.output('arraybuffer');
};
