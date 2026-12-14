export function summarize(groups, items) {
  const rows = items.map(({ name, stock, perKit }) => ({
    name,
    capacity: Math.floor(stock / perKit),
    shortage: Math.max(0, groups * perKit - stock),
  }));
  const capacity = rows.length ? Math.min(...rows.map(row => row.capacity)) : 0;
  return {
    rows,
    capacity,
    limiting: rows.filter(row => row.capacity === capacity).map(row => row.name),
  };
}

export function csvCell(value) {
  const text = String(value);
  const protectedText = /^\s*[=+@-]/.test(text) || /^[\t\r\n]/.test(text) ? "'" + text : text;
  return '"' + protectedText.replaceAll('"', '""') + '"';
}
