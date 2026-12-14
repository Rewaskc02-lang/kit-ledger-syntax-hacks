import { summarize, csvCell } from './math.js';

const plan = document.querySelector('#plan');
const groups = document.querySelector('#groups');
const items = document.querySelector('#items');
const template = document.querySelector('#row');
const output = document.querySelector('#capacity');
const details = document.querySelector('#details');
const borrow = document.querySelector('#borrow');
const exportButton = document.querySelector('#csv');
const storageKey = 'kit-ledger-plan-v1';

const example = {
  groups: 8,
  items: [
    { name: 'Breadboard', stock: 12, perKit: 1 },
    { name: 'Multimeter', stock: 5, perKit: 1 },
    { name: 'Jumper wires', stock: 38, perKit: 6 },
  ],
};

function addRow(values) {
  const row = template.content.firstElementChild.cloneNode(true);
  for (const input of row.querySelectorAll('input')) {
    input.value = values[input.dataset.key];
  }
  items.append(row);
  labelRows();
  return row;
}

function labelRows() {
  Array.from(items.rows).forEach((row, index) => {
    const labels = ['Item name', 'In stock', 'Per kit'];
    Array.from(row.querySelectorAll('input')).forEach((input, field) => {
      input.setAttribute('aria-label', labels[field] + ', row ' + (index + 1));
    });
    row.querySelector('button').setAttribute('aria-label', 'Remove row ' + (index + 1));
  });
}

function readPlan() {
  return {
    groups: Number(groups.value),
    items: Array.from(items.rows, row => {
      const [name, stock, perKit] = row.querySelectorAll('input');
      return { name: name.value.trim(), stock: Number(stock.value), perKit: Number(perKit.value) };
    }),
  };
}

function update() {
  const data = readPlan();
  borrow.replaceChildren();
  exportButton.disabled = !items.rows.length || !plan.checkValidity() || data.items.some(item => !item.name);
  if (!items.rows.length || !exportButton.disabled) {
    try { localStorage.setItem(storageKey, JSON.stringify(data)); } catch {}
  }
  if (exportButton.disabled) {
    output.textContent = 'Add item details';
    details.textContent = 'Enter a group count, item names and valid quantities.';
    for (const cell of items.querySelectorAll('[data-short]')) cell.textContent = '—';
    return;
  }
  const result = summarize(data.groups, data.items);
  output.textContent = result.capacity + ' complete kits';
  details.textContent = result.capacity >= data.groups
    ? 'Enough stock for all ' + data.groups + ' groups.'
    : 'Capacity is limited by ' + result.limiting.join(', ') + '.';
  result.rows.forEach((row, index) => {
    items.rows[index].querySelector('[data-short]').textContent = row.shortage;
    if (row.shortage) {
      const line = document.createElement('li');
      line.textContent = row.shortage + ' more · ' + row.name;
      borrow.append(line);
    }
  });
}

function load(data) {
  groups.value = data.groups;
  items.replaceChildren();
  data.items.forEach(addRow);
  update();
}

plan.addEventListener('submit', event => event.preventDefault());
plan.addEventListener('input', update);
items.addEventListener('click', event => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  const row = button.closest('tr');
  const next = row.nextElementSibling || row.previousElementSibling;
  row.remove();
  labelRows();
  update();
  (next?.querySelector('button') || document.querySelector('#add')).focus();
});
document.querySelector('#add').addEventListener('click', () => {
  addRow({ name: '', stock: 0, perKit: 1 }).querySelector('input').focus();
  update();
});
document.querySelector('#example').addEventListener('click', () => {
  if (items.rows.length && !window.confirm('Replace the current plan with the example?')) return;
  load(example);
});
exportButton.addEventListener('click', () => {
  const data = readPlan();
  const { rows } = summarize(data.groups, data.items);
  const lines = [['Item', 'In stock', 'Per kit', 'Groups', 'Shortfall']];
  data.items.forEach((item, index) => lines.push([item.name, item.stock, item.perKit, data.groups, rows[index].shortage]));
  const csv = lines.map(line => line.map(csvCell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'kit-ledger.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

let saved;
try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch {}
load(saved && Array.isArray(saved.items) ? saved : example);
