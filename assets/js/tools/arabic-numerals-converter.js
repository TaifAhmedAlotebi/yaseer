import { $ } from '../lib/ui.js';

const AR = '٠١٢٣٤٥٦٧٨٩', FA = '۰۱۲۳۴۵۶۷۸۹';
const toWestern = (s) => s.replace(/[٠-٩]/g, (d) => AR.indexOf(d)).replace(/[۰-۹]/g, (d) => FA.indexOf(d)).replace(/٫/g, '.').replace(/٬/g, ',');
const toEastern = (s) => s.replace(/\d/g, (d) => AR[d]);

const inp = $('#nc-in'), out = $('#nc-out');
function run(dir) {
  out.value = dir === 'east' ? toEastern(toWestern(inp.value)) : toWestern(inp.value);
}
$('#nc-west').addEventListener('click', () => run('west'));
$('#nc-east').addEventListener('click', () => run('east'));
inp.addEventListener('input', () => run(/[0-9]/.test(inp.value) && !/[٠-٩۰-۹]/.test(inp.value) ? 'east' : 'west'));
