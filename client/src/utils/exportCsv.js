export const exportToCSV = (transactions) => {
  if (!transactions || !transactions.length) {
    return;
  }

  // 1. Define CSV Column Headers
  const headers = ['Title', 'Type', 'Category', 'Amount ($)', 'Date'];

  // 2. Map data rows
  const rows = transactions.map((t) => [
    `"${t.title.replace(/"/g, '""')}"`, // Escape any quotes in titles
    t.type.toUpperCase(),
    `"${t.category}"`,
    t.amount.toFixed(2),
    new Date(t.date).toISOString().split('T')[0],
  ]);

  // 3. Combine headers and rows
  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join(
    '\n'
  );

  // 4. Create Blob and trigger download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.setAttribute('href', url);
  link.setAttribute(
    'download',
    `finance_tracker_${new Date().toISOString().split('T')[0]}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};