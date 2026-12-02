"use strict";
const {t, flowStatus, flowDialogButtons, confirmFlow} = window.workflowLanguage;
const $ = id => document.getElementById(id);
const nameValid = value => typeof value === "string" && value.trim().length > 0 && value.length <= 80;

function validDocument(doc) {
    if (!doc || doc.version !== 1) return false;
    if (!Array.isArray(doc.nodes) || !Array.isArray(doc.edges)) return false;
    const groups = doc.groups ?? [];
    if (!Array.isArray(groups)) return false;
    const groupIds = new Set();
    for (const g of groups) {
      if (!g || typeof g.id !== "string" || !g.id || groupIds.has(g.id) || !nameValid(g.name) || typeof g.collapsed !== "boolean") return false;
      groupIds.add(g.id);
    }
    const ids = new Set(), ports = new Map();
    return doc.nodes.every(n => {
      if (!n || typeof n.id !== "string" || ids.has(n.id) || groupIds.has(n.id) || !nameValid(n.name) || typeof n.note !== "string" || n.note.length > 4000 ||
          ![n.x,n.y].every(v => Number.isFinite(v) && Math.abs(v) <= Number.MAX_SAFE_INTEGER) ||
          (n.group !== undefined && !groupIds.has(n.group))) return false;
      if (n.ports !== undefined) {
        if(n.kind==="large")return false;
        if (!Array.isArray(n.ports) || !n.ports.length) return false;
        const names=new Set();
        for(const p of n.ports) {
          if(!p || typeof p.id !== "string" || !p.id || names.has(p.id) || !nameValid(p.label) || p.label.length>50)return false;
          names.add(p.id);
        }
        ports.set(n.id,names);
      }
      if(n.kind==="large" && n.note!=="")return false;
      ids.add(n.id);
      return true;
    }) && doc.edges.every(e => e && ids.has(e.from) && ids.has(e.to) && typeof e.label === "string" && e.label.length <= 50 &&
      [e.fromSide,e.toSide].every(side=>side===undefined || ["left","right","top","bottom"].includes(side)) &&
      (e.toPort===undefined || (e.toSide==="right" && ports.get(e.to)?.has(e.toPort))) &&
      (e.port===undefined ? !ports.has(e.from) || e.fromSide!==undefined : ports.get(e.from)?.has(e.port)));
  }

function fieldDialog(title, fields, removeLabel = '') {
  return new Promise(resolve => {
    const dia = $('form');
    flowDialogButtons(dia, true);
    $('formTitle').textContent = title;
    $('formFields').replaceChildren();
    const inputs = fields.map(([title, value, limit, optional]) => {
      const label = document.createElement('label');
      label.textContent = title;
      const input = document.createElement(limit > 100 ? 'textarea' : 'input');
      input.value = value;
      input.required = !optional;
      input.maxLength = limit;
      label.append(input);
      $('formFields').append(label);
      return input;
    });
    $('remove').hidden = !removeLabel;
    $('remove').textContent = removeLabel;
    $('remove').onclick = () => dia.close('remove');
    dia.returnValue = 'cancel';
    dia.addEventListener('close', () => {
      resolve(dia.returnValue === 'ok' ? inputs.map(i => i.value.trim()) : dia.returnValue === 'remove' ? 'remove' : null);
    }, {once:true});
    dia.showModal();
    inputs[0]?.select();
  });
}

const storageKey = 'd-workflow-canvas.v1:' + location.pathname;
let board = {version: 1, nodes: [], edges: [], groups: []};
let lastSaved = null;
let toastTimer;

function notify(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.style.display = 'block';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.style.display = 'none', 3200);
}

function changed() {
  try {
    if (localStorage.getItem(storageKey) !== lastSaved) {
      flowStatus('另一分頁已更新。請先匯出目前草稿，再重新整理。');
      return;
    }
    const next = JSON.stringify(board);
    localStorage.setItem(storageKey, next);
    lastSaved = next;
    flowStatus('已儲存於此瀏覽器');
  } catch {
    flowStatus('瀏覽器無法儲存。請匯出 JSON 備份。');
  }
}

try {
  const stored = localStorage.getItem(storageKey);
  if (stored !== null) {
    const data = JSON.parse(stored);
    if (!validDocument(data)) throw new Error('Invalid saved document');
    board = data;
    lastSaved = stored;
  }
} catch {
  flowStatus('無法讀取瀏覽器存檔。請使用 JSON 匯入與匯出。');
}

const canvas = window.setupFlow({getDoc: () => board, changed, fieldDialog, notify});
canvas.render();

document.querySelector('[data-export]').onclick = () => {
  const blob = new Blob([JSON.stringify(board, null, 2)], {type: 'application/json'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = t('迪的工作流畫布')+'.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
};

document.querySelector('[data-import]').onclick = () => $('importFile').click();
$('importFile').onchange = async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!validDocument(data)) throw new Error('Invalid workflow');
    if (board.nodes.length && !await confirmFlow(t('要用匯入的畫布取代目前內容嗎？'))) return;
    board = data;
    canvas.render();
    $('flowFit').click();
    changed();
    notify(t('已匯入畫布'));
  } catch {
    notify(t('無法匯入，請選擇有效的畫布 JSON 檔。'));
  }
};
window.addEventListener('storage', event => {
  if (event.key === storageKey && lastSaved !== event.newValue)
    flowStatus('另一分頁已更新，請重新整理以讀取。');
});
