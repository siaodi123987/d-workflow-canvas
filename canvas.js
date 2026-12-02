// D’s Workflow Canvas · MIT
(() => {
"use strict";

const phrases = {
  "迪的工作流畫布": ["D’s Workflow Canvas", "Dのワークフローキャンバス", "Lienzo de flujos de D"],
  "語言": ["Language", "言語", "Idioma"],
  "匯出 JSON": ["Export JSON", "JSONを書き出す", "Exportar JSON"],
  "匯入": ["Import", "読み込む", "Importar"],
  "＋ 步驟": ["＋ Step", "＋ ステップ", "＋ Paso"],
  "＋ 判斷": ["＋ Decision", "＋ 分岐", "＋ Decisión"],
  "＋ 大卡": ["＋ Large card", "＋ 大きなカード", "＋ Tarjeta grande"],
  "復原": ["Undo", "元に戻す", "Deshacer"],
  "重做": ["Redo", "やり直す", "Rehacer"],
  "建立群組": ["Create group", "グループを作成", "Crear grupo"],
  "選取區排列 →": ["Arrange selection →", "選択範囲を整列 →", "Alinear selección →"],
  "搜尋卡片": ["Search cards", "カードを検索", "Buscar tarjetas"],
  "搜尋卡片名稱與說明": ["Search card titles and descriptions", "カード名と説明を検索", "Buscar en títulos y descripciones"],
  "定位": ["Find", "該当カードへ移動", "Localizar"],
  "選取的連線": ["Selected connection", "選択中の接続線", "Conexión seleccionada"],
  "改接終點": ["Change endpoint", "接続先を変更", "Cambiar destino"],
  "編輯連線": ["Edit connection", "接続線を編集", "Editar conexión"],
  "切斷連線": ["Disconnect", "接続を解除", "Desconectar"],
  "自動儲存已開啟": ["Autosave is on", "自動保存はオンです", "Guardado automático activado"],
  "處理版本差異": ["Resolve conflict", "競合を解決", "Resolver conflicto"],
  "找回草稿": ["Recover draft", "下書きを復元", "Recuperar borrador"],
  "儲存於此瀏覽器": ["Saved in this browser", "このブラウザーに保存", "Se guarda en este navegador"],
  "節點連線": ["Card connections", "カード間の接続線", "Conexiones entre tarjetas"],
  "畫布選單": ["Canvas menu", "キャンバスメニュー", "Menú del lienzo"],
  "新增步驟": ["Add step", "ステップを追加", "Añadir paso"],
  "新增判斷": ["Add decision", "分岐を追加", "Añadir decisión"],
  "新增大卡": ["Add large card", "大きなカードを追加", "Añadir tarjeta grande"],
  "編輯": ["Edit", "編集", "Editar"],
  "刪除": ["Delete", "削除", "Eliminar"],
  "卡片顏色": ["Card color", "カードの色", "Color de tarjeta"],
  "預設色": ["Default color", "既定の色", "Color predeterminado"],
  "自訂顏色": ["Custom color", "色を指定", "Color personalizado"],
  "縮小": ["Zoom out", "縮小", "Alejar"],
  "放大": ["Zoom in", "拡大", "Acercar"],
  "看全圖": ["Fit to view", "全体を表示", "Ver todo"],
  "卡片說明": ["Card description", "カードの説明", "Descripción de la tarjeta"],
  "關閉側欄": ["Close sidebar", "サイドバーを閉じる", "Cerrar panel lateral"],
  "說明": ["Description", "説明", "Descripción"],
  "刪除卡片": ["Delete card", "カードを削除", "Eliminar tarjeta"],
  "工作流版本差異": ["Conflicting changes", "変更の競合", "Cambios en conflicto"],
  "稍後": ["Later", "後で", "Más tarde"],
  "採用雲端": ["Use cloud version", "クラウド版を使う", "Usar versión en la nube"],
  "採用草稿": ["Use draft", "下書きを使う", "Usar borrador"],
  "新增卡片": ["Add card", "カードを追加", "Añadir tarjeta"],
  "類型": ["Type", "種類", "Tipo"],
  "步驟": ["Step", "ステップ", "Paso"],
  "判斷": ["Decision", "分岐", "Decisión"],
  "大卡": ["Large card", "大きなカード", "Tarjeta grande"],
  "卡片名稱": ["Card title", "カード名", "Título de la tarjeta"],
  "取消": ["Cancel", "キャンセル", "Cancelar"],
  "新增": ["Add", "追加", "Añadir"],
  "確定": ["Confirm", "確定", "Confirmar"],
  "上緣對齊": ["Align top", "上揃え", "Alinear arriba"],
  "垂直置中": ["Center vertically", "上下中央揃え", "Centrar verticalmente"],
  "底部對齊": ["Align bottom", "下揃え", "Alinear abajo"],
  "從任一側圓點拖出連線 · 放在空白處新增卡片 · 點線可改接或切斷 · 空白處右鍵拖曳平移": ["Drag from any port to connect · Drop on empty space to add a card · Click a connection to change or remove it · Right-drag empty space to pan", "接続点からドラッグして接続 · 余白にドロップしてカードを追加 · 線をクリックして接続先を変更・解除 · 余白を右ドラッグして移動", "Arrastra desde un punto para conectar · Suelta en un espacio vacío para añadir una tarjeta · Haz clic en una conexión para cambiarla o quitarla · Arrastra el fondo con el botón derecho para moverte"],
  "拖到或點選目標卡片 · Esc 取消": ["Drag to or click the target card · Esc to cancel", "接続先にドラッグするか、カードをクリック · Escでキャンセル", "Arrastra hasta la tarjeta de destino o haz clic en ella · Esc para cancelar"],
  "下次排列：{0}": ["Next alignment: {0}", "次の整列：{0}", "Próxima alineación: {0}"],
  "已選 {0} 張 · Del 刪除": ["Cards selected: {0} · Del to delete", "{0}枚選択中 · Deleteで削除", "Tarjetas seleccionadas: {0} · Supr para eliminar"],
  "請選擇另一個連線位置": ["Choose a different connection point.", "別の接続点を選んでください。", "Elige otro punto de conexión."],
  "在線上插入卡片": ["Insert card into connection", "接続線にカードを挿入", "Insertar tarjeta en la conexión"],
  "新增下一步": ["Add next step", "次のステップを追加", "Añadir el siguiente paso"],
  "是": ["Yes", "はい", "Sí"],
  "否": ["No", "いいえ", "No"],
  "條件或說明": ["Condition or description", "条件または説明", "Condición o descripción"],
  "刪除連線": ["Delete connection", "接続線を削除", "Eliminar conexión"],
  "改接連線終點": ["Change connection endpoint", "接続先を変更", "Cambiar el destino de la conexión"],
  "Enter 換行 · Ctrl+Enter 完成 · Esc 取消": ["Enter for a new line · Ctrl+Enter to finish · Esc to cancel", "Enterで改行 · Ctrl+Enterで確定 · Escでキャンセル", "Intro para una nueva línea · Ctrl+Intro para terminar · Esc para cancelar"],
  "雙擊編輯說明": ["Double-click to edit the description", "ダブルクリックで説明を編集", "Haz doble clic para editar la descripción"],
  "雙擊新增說明": ["Double-click to add a description", "ダブルクリックで説明を追加", "Doble clic para añadir una descripción"],
  "雙擊改名": ["Double-click to rename", "ダブルクリックで名前を変更", "Haz doble clic para cambiar el nombre"],
  "編輯「{0}」說明": ["Edit the description of “{0}”", "「{0}」の説明を編集", "Editar la descripción de «{0}»"],
  "左側連線點": ["Left port", "左の接続点", "Punto izquierdo"],
  "右側連線點": ["Right port", "右の接続点", "Punto derecho"],
  "上側連線點": ["Top port", "上の接続点", "Punto superior"],
  "下側連線點": ["Bottom port", "下の接続点", "Punto inferior"],
  "展開群組": ["Expand group", "グループを展開", "Expandir grupo"],
  "收合群組": ["Collapse group", "グループを折りたたむ", "Contraer grupo"],
  "編輯群組": ["Edit group", "グループを編集", "Editar grupo"],
  "群組名稱": ["Group name", "グループ名", "Nombre del grupo"],
  "解除群組": ["Ungroup", "グループを解除", "Desagrupar"],
  "判斷出口": ["Decision branches", "分岐先", "Ramas de decisión"],
  "出口名稱": ["Branch name", "分岐名", "Nombre de la rama"],
  "移除出口": ["Remove branch", "分岐を削除", "Quitar rama"],
  "移除此出口與相連的線？": ["Remove this branch and its connections?", "この分岐と接続線を削除しますか？", "¿Quitar esta rama y sus conexiones?"],
  "＋ 新增出口": ["＋ Add branch", "＋ 分岐を追加", "＋ Añadir rama"],
  "新增判斷出口": ["Add decision branch", "分岐先を追加", "Añadir rama de decisión"],
  "確定刪除「{0}」及其連線？": ["Delete “{0}” and its connections?", "「{0}」とその接続線を削除しますか？", "¿Eliminar «{0}» y sus conexiones?"],
  "確定刪除選取的 {0} 張卡片及其連線？": ["Delete the {0} selected cards and their connections?", "選択した{0}枚のカードとその接続線を削除しますか？", "¿Eliminar las {0} tarjetas seleccionadas y sus conexiones?"],
  "選取區排列：{0}": ["Selection aligned: {0}", "選択範囲の整列：{0}", "Alineación de la selección: {0}"],
  "找不到符合的卡片": ["No matching cards found.", "該当するカードがありません。", "No se encontraron tarjetas."],
  "編輯卡片": ["Edit card", "カードを編集", "Editar tarjeta"],
  "奶油黃": ["Butter yellow", "クリームイエロー", "Amarillo mantequilla"],
  "蜜桃橙": ["Peach", "ピーチ", "Melocotón"],
  "櫻花粉": ["Cherry blossom pink", "桜色", "Rosa cerezo"],
  "藕紫": ["Dusty mauve", "くすみモーブ", "Malva suave"],
  "薰衣草紫": ["Lavender", "ラベンダー", "Lavanda"],
  "霧藍": ["Misty blue", "ミストブルー", "Azul bruma"],
  "淺青": ["Pale cyan", "淡いシアン", "Cian claro"],
  "薄荷綠": ["Mint green", "ミントグリーン", "Verde menta"],
  "嫩芽綠": ["Spring green", "若草色", "Verde brote"],
  "暖灰": ["Warm gray", "ウォームグレー", "Gris cálido"],
  "另一分頁已更新。請先匯出目前草稿，再重新整理。": ["Another tab has saved changes. Export your draft before reloading.", "別のタブで更新されました。再読み込みの前に下書きを書き出してください。", "Otra pestaña ha guardado cambios. Exporta tu borrador antes de recargar."],
  "已儲存於此瀏覽器": ["Saved in this browser", "このブラウザーに保存しました", "Guardado en este navegador"],
  "瀏覽器無法儲存。請匯出 JSON 備份。": ["Browser storage is unavailable. Export a JSON backup.", "ブラウザーに保存できません。JSONでバックアップしてください。", "No se puede guardar en el navegador. Exporta una copia en JSON."],
  "無法讀取瀏覽器存檔。請使用 JSON 匯入與匯出。": ["Could not read the browser save. Use JSON import and export.", "ブラウザーの保存データを読み込めません。JSONの読み込み・書き出しを使ってください。", "No se pudieron leer los datos guardados. Usa la importación y exportación de JSON."],
  "要用匯入的畫布取代目前內容嗎？": ["Replace this canvas with the imported one?", "現在の内容を読み込んだキャンバスで置き換えますか？", "¿Reemplazar este lienzo por el importado?"],
  "已匯入畫布": ["Canvas imported.", "キャンバスを読み込みました。", "Lienzo importado."],
  "無法匯入，請選擇有效的畫布 JSON 檔。": ["Import failed. Choose a valid canvas JSON file.", "読み込めませんでした。有効なキャンバスのJSONファイルを選んでください。", "No se pudo importar. Elige un archivo JSON de lienzo válido."],
  "另一分頁已更新，請重新整理以讀取。": ["Another tab saved changes. Reload to see them.", "別のタブで更新されました。再読み込みして確認してください。", "Hay cambios en otra pestaña. Recarga para verlos."],
  "兩版修改有重疊，請選擇要保留的內容": ["Conflicting edits. Choose what to keep.", "変更が競合しています。残す内容を選んでください。", "Hay cambios en conflicto. Elige qué conservar."],
  "等待自動儲存…": ["Waiting to save…", "自動保存を待機中…", "Pendiente de guardado…"],
  "瀏覽器草稿無法寫入，等待雲端儲存…": ["Could not save a local draft. Waiting for cloud save…", "下書きを端末に保存できません。クラウドへの保存を待機中…", "No se pudo guardar el borrador local. Esperando el guardado en la nube…"],
  "完成目前的編輯後將同步": ["Changes will sync when you finish editing.", "編集が終わると同期されます。", "Los cambios se sincronizarán al terminar de editar."],
  "正在儲存工作流…": ["Saving workflow…", "ワークフローを保存中…", "Guardando el flujo…"],
  "其他分頁正在編輯，稍後重試": ["Another tab is editing. Retrying shortly…", "別のタブで編集中です。しばらくして再試行します。", "Otra pestaña está editando. Se reintentará en breve."],
  "✓ 工作流已自動儲存": ["✓ Workflow autosaved", "✓ 自動保存しました", "✓ Flujo guardado automáticamente"],
  "工作流尚未寫入，將自動重試": ["Workflow not saved yet. Retrying automatically…", "未保存です。自動で再試行します。", "El flujo aún no se ha guardado. Se reintentará automáticamente."],
  "✓ 工作流已同步": ["✓ Workflow synced", "✓ 同期しました", "✓ Flujo sincronizado"],
  "瀏覽器草稿不可用，仍會同步到雲端": ["Local drafts are unavailable. Cloud sync is still on.", "端末に下書きを保存できません。クラウド同期は有効です。", "Los borradores locales no están disponibles. La sincronización en la nube sigue activa."],
  "備份空間不足，請先匯出草稿": ["Backup storage is full. Export your draft first.", "バックアップ容量が足りません。先に下書きを書き出してください。", "No hay espacio para la copia. Exporta primero el borrador."],
  "以匯入內容取代工作流並自動儲存？": ["Replace the workflow with the imported canvas and save it automatically?", "読み込んだ内容でワークフローを置き換え、自動保存しますか？", "¿Reemplazar el flujo por el lienzo importado y guardarlo automáticamente?"],
  "這次需要選擇整張畫布。選擇後會保留另一份草稿備份。": ["Choose one entire canvas. The other version will be kept as a draft backup.", "今回はキャンバス全体を選んでください。もう一方は下書きとして保存されます。", "Elige un lienzo completo. La otra versión se conservará como borrador."],
  "以下項目有兩種修改。選擇後，其餘可合併的修改會一起保留。": ["Choose a version for the conflicts below. Other compatible edits will be merged.", "以下の競合について残す版を選んでください。他の変更は可能な範囲で統合されます。", "Elige una versión para estos conflictos. Los demás cambios compatibles se combinarán."],
  "已刪除": ["Deleted", "削除済み", "Eliminado"],
  "草稿": ["Draft", "下書き", "Borrador"],
  "雲端": ["Cloud", "クラウド", "Nube"],
  "輸入要找回的草稿編號：": ["Enter the number of the draft to recover:", "復元する下書きの番号を入力してください：", "Introduce el número del borrador que quieres recuperar:"],
  "{0} 張卡片": ["Cards: {0}", "カード{0}枚", "Tarjetas: {0}"],
  "保留目前的草稿備份，再開啟選取的草稿？": ["Back up the current draft and open the selected one?", "現在の下書きをバックアップして、選択した下書きを開きますか？", "¿Crear una copia del borrador actual y abrir el seleccionado?"],
  "請先匯出目前的草稿": ["Export the current draft first.", "先に現在の下書きを書き出してください。", "Exporta primero el borrador actual."],
  "找不到兩版共同的舊存檔": ["No common saved version was found.", "共通の保存版が見つかりません。", "No se encontró una versión guardada común."],
  "兩版的卡片、群組或連線需要一起保留": ["Cards, groups and connections must be kept together.", "カード、グループ、接続線はまとめて残す必要があります。", "Las tarjetas, los grupos y las conexiones deben conservarse juntos."],
  "名稱": ["Name", "名前", "Nombre"],
  "位置": ["Position", "位置", "Posición"],
  "條件出口": ["Decision branches", "分岐先", "Ramas de decisión"],
  "群組": ["Group", "グループ", "Grupo"],
  "收合狀態": ["Collapsed state", "折りたたみ状態", "Estado de plegado"],
  "卡片": ["Card", "カード", "Tarjeta"],
  "連線": ["Connections", "接続線", "Conexiones"],
  "無法取得工作流版本": ["Could not retrieve the workflow version.", "ワークフローのバージョンを取得できません。", "No se pudo obtener la versión del flujo."],
  "請先處理工作流版本差異": ["Resolve the workflow conflict first.", "先にワークフローの競合を解決してください。", "Resuelve primero el conflicto del flujo."],
  "工作流儲存失敗": ["Could not save the workflow.", "ワークフローを保存できませんでした。", "No se pudo guardar el flujo."],
  "請填寫此欄位": ["Please fill in this field.", "この項目を入力してください。", "Completa este campo."]
};

const languageCodes = ['zh-Hant', 'en', 'ja', 'es'];
const preferenceKey = 'd-workflow-canvas.language';
let language = 'zh-Hant';
try {
  const saved = localStorage.getItem(preferenceKey);
  if (languageCodes.includes(saved)) language = saved;
} catch { /* Preferences are optional when storage is unavailable. */ }

function t(key, ...values) {
  const index = languageCodes.indexOf(language) - 1;
  const text = index < 0 ? key : phrases[key]?.[index] ?? key;
  return text.replace(/\{(\d+)\}/g, (_, n) => String(values[n]));
}

function flowStatus(key) {
  const status = document.getElementById('flowSaveState');
  status.dataset.flowText = key;
  status.textContent = t(key);
}

function confirmFlow(message) {
  const dialog = document.getElementById('flowConfirm');
  dialog.querySelector('p').textContent = message;
  dialog.returnValue = 'cancel';
  dialog.showModal();
  return new Promise(resolve => dialog.addEventListener('close',
    () => resolve(dialog.returnValue === 'ok'), {once:true}));
}

function setupLanguage(onChange) {
  const section = document.getElementById('flow');
  const select = document.getElementById('flowLanguage');
  const standalone = !document.querySelector('nav [data-view="flow"]');
  for (const dialog of [document.getElementById('flowAddDialog'), document.getElementById('form')]) {
    dialog.addEventListener('invalid', event => {
      if (!section.hidden && event.target.validity.valueMissing) event.target.setCustomValidity(t('請填寫此欄位'));
    }, true);
    dialog.addEventListener('input', event => event.target.setCustomValidity?.(''));
    dialog.addEventListener('close', () => {
      for (const field of dialog.querySelectorAll('input, textarea')) field.setCustomValidity('');
    });
  }
  function apply() {
    section.lang = language;
    if (standalone) {
      document.documentElement.lang = language;
      document.title = t('迪的工作流畫布');
    }
    select.value = language;
    for (const el of document.querySelectorAll('[data-flow-text]')) el.textContent = t(el.dataset.flowText);
    for (const el of section.querySelectorAll('[data-flow-aria]')) el.setAttribute('aria-label', t(el.dataset.flowAria));
    for (const el of section.querySelectorAll('[data-flow-placeholder]')) el.placeholder = t(el.dataset.flowPlaceholder);
    section.querySelector('.eyebrow').hidden = language === 'en';
    onChange();
  }
  select.addEventListener('change', () => {
    language = select.value;
    try { localStorage.setItem(preferenceKey, language); } catch { /* Keep the in-tab preference. */ }
    apply();
  });
  apply();
}

function flowDialogButtons(dialog, active) {
  dialog.lang = active ? document.getElementById('flowLanguage').value : 'zh-Hant';
  for (const [value, key] of [['cancel','取消'],['ok','確定']]) {
    dialog.querySelector('button[value="'+value+'"]').textContent = active ? t(key) : key;
  }
}

const WIDTH = 172;
const HEIGHT = 86;
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
function cardBox(n) {
  if(n.kind==='large')return {x:n.x,y:n.y,w:280,h:108};
  return {x:n.x, y:n.y, w:WIDTH, h:HEIGHT + 30 * (n.ports?.length || 0)};
}
function bounds(rects) {
  const x = Math.min(...rects.map(r=>r.x)), y = Math.min(...rects.map(r=>r.y));
  return {x, y, w:Math.max(...rects.map(r=>r.x+r.w))-x, h:Math.max(...rects.map(r=>r.y+r.h))-y};
}
const overlaps = (a,b,pad=0) => a.x < b.x+b.w+pad && a.x+a.w+pad > b.x &&
  a.y < b.y+b.h+pad && a.y+a.h+pad > b.y;

function openSpace(box, obstacles) {
  const r = {...box, x:Math.round(box.x), y:Math.round(box.y)};
  for (;;) {
    const hits = obstacles.filter(other=>overlaps(r,other,16));
    if (!hits.length) return r;
    r.y = Math.max(...hits.map(other=>other.y+other.h+22));
  }
}

// Ignore DFS back edges for ranking. They remain in the document and route underneath.
function arrange(items, connections, obstacles, alignment='top', origin=bounds(items)) {
  const targets = new Map(items.map(item=>[item.id, []]));
  const ranks = new Map(items.map(item=>[item.id, 0]));
  for (const [a,b] of connections) if(a!==b && targets.has(a) && targets.has(b)) targets.get(a).push(b);
  const active = new Set(), done = new Set(), order = [], forward = new Map();
  function visit(id) {
    if (done.has(id)) return;
    active.add(id);
    const next = targets.get(id).filter(target=>!active.has(target));
    forward.set(id,next);
    for (const target of next) visit(target);
    active.delete(id); done.add(id); order.push(id);
  }
  const sorted = [...items].sort((a,b)=>a.x-b.x || a.y-b.y);
  for (const item of sorted) visit(item.id);
  for (const id of order.reverse()) for (const target of forward.get(id))
    ranks.set(target, Math.max(ranks.get(target),ranks.get(id)+1));
  const positions = new Map(), columnHeights = new Map();
  const columnGap = 110, rowGap = 53;
  const columns = new Map();
  for(const item of sorted) {
    const rank = ranks.get(item.id);
    if (!columns.has(rank)) columns.set(rank,[]);
    columns.get(rank).push(item);
  }
  for(const [rank,column] of columns){
    columnHeights.set(rank,column.reduce((sum,item)=>sum+item.h,0)+(column.length-1)*rowGap);
  }
  const tallest=Math.max(...columnHeights.values());
  let x = origin.x;
  for(const rank of [...columns.keys()].sort((a,b)=>a-b)) {
    const column = columns.get(rank);
    const spare=tallest-columnHeights.get(rank);
    let y=origin.y+(alignment==='bottom'?spare:alignment==='center'?Math.round(spare/2):0);
    for(const item of column.sort((a,b)=>a.y-b.y)) {
      positions.set(item.id,{...item,x,y});
      y+=item.h+rowGap;
    }
    x += Math.max(...column.map(item=>item.w))+columnGap;
  }
  // Clear outside cards as a block so all columns retain the chosen alignment.
  let shift;
  do {
    shift=0;
    for(const spot of positions.values())for(const obstacle of obstacles){
      if(overlaps(spot,obstacle,16))shift=Math.max(shift,Math.ceil(obstacle.y+obstacle.h+22-spot.y));
    }
    if(shift)for(const spot of positions.values())spot.y+=shift;
  } while(shift);
  return positions;
}

const cardColors=new Map(Object.entries({
  '奶油黃':'#fff0b8','蜜桃橙':'#ffdac3','櫻花粉':'#ffd6df','藕紫':'#efd4e8','薰衣草紫':'#e4dcfa',
  '霧藍':'#d6e7fb','淺青':'#ccedf2','薄荷綠':'#d4efe1','嫩芽綠':'#e3edc8','暖灰':'#e5e2de'
}));
const customColor=value=>typeof value==='string' && /^#[0-9a-f]{6}$/i.test(value);
function colorInk(hex) {
  const [r,g,b]=hex.slice(1).match(/../g).map(pair=>{
    const v=parseInt(pair,16)/255;
    return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4;
  });
  return .2126*r+.7152*g+.0722*b>.179?'#000':'#fff';
}

function setupFlow({getDoc, changed, fieldDialog, notify}) {
  const $ = id=>document.getElementById(id);
  const viewport=$('flowViewport'), surface=$('flowSurface'), panel=$('flowInspector');
  const history=[], future=[], selection=new Set();
  const alignments=[['top','上緣對齊'],['center','垂直置中'],['bottom','底部對齊']];
  let lastLayout=null;
  let selectedEdge=null, hoveredTarget=null, focusedCard=null;
  let inspected=null, wire=null, drag=null, space=false, knownDoc=getDoc(), initialized=false;
  let scale=1, tx=0, ty=0;
  const basicHint='從任一側圓點拖出連線 · 放在空白處新增卡片 · 點線可改接或切斷 · 空白處右鍵拖曳平移';
  const groups=()=>getDoc().groups || [];
  const node=id=>getDoc().nodes.find(n=>n.id===id);
  const group=id=>groups().find(g=>g.id===id);
  const members=id=>getDoc().nodes.filter(n=>n.group===id);
  const uid=()=>crypto.randomUUID();
  const snapshot=()=>JSON.stringify(getDoc());
  const svg=(tag,attrs)=>{const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs)) el.setAttribute(k,v); return el;};
  function el(tag,cls,txt) {
    const item=document.createElement(tag); if(cls)item.className=cls;
    if(txt!==undefined)item.textContent=txt; return item;
  }
  function button(txt,title,action,cls) {
    const b=el('button',cls,txt); b.type='button'; b.title=title; b.setAttribute('aria-label',title);
    b.onclick=e=>{e.stopPropagation();action(e);}; return b;
  }
  function boxStyle(item,r) {
    Object.assign(item.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});
  }
  function record(before) {
    if(before===snapshot())return false;
    history.push(before); if(history.length>100)history.shift(); future.length=0;
    changed(); return true;
  }
  function edit(fn) {
    const before=snapshot(); fn(); record(before); render();
  }
  function restore(back) {
    const source=back?history:future, dest=back?future:history;
    if(!source.length)return;
    dest.push(snapshot());const doc=getDoc(), stored=JSON.parse(source.pop());
    for(const key of Object.keys(doc)) delete doc[key];
    Object.assign(doc,stored);wire=null;drag=null;changed();render();
  }
  function groupBox(g) {
    const list=members(g.id); if(!list.length)return null;
    const r=bounds(list.map(cardBox));
    return {x:r.x-12,y:r.y-34,w:g.collapsed?WIDTH:r.w+24,h:g.collapsed?54:r.h+46};
  }
  function visibleBox(n) {
    const g=n.group && group(n.group);
    return g?.collapsed ? groupBox(g) : cardBox(n);
  }
  function currentRects() {
    return getDoc().nodes.filter(n=>!n.group).map(cardBox).concat(groups().map(groupBox).filter(Boolean));
  }
  function screenPoint(e) {
    const r=viewport.getBoundingClientRect();return {x:(e.clientX-r.left-tx)/scale,y:(e.clientY-r.top-ty)/scale};
  }
  function transform() {
    surface.style.transform='translate('+tx+'px,'+ty+'px) scale('+scale+')';
    const grid=12*scale*(scale<.5?4:1);
    viewport.style.backgroundSize=grid+'px '+grid+'px';
    viewport.style.backgroundPosition=tx%grid+'px '+ty%grid+'px';
    $('flowScale').textContent=Math.round(scale*100)+'%';
  }
  function zoom(value,x=viewport.clientWidth/2,y=viewport.clientHeight/2) {
    const next=clamp(value,Math.min(scale,.08),2.5);
    tx=x-(x-tx)*next/scale;ty=y-(y-ty)*next/scale;scale=next;transform();
  }
  function center(r) {
    tx=viewport.clientWidth/2-(r.x+r.w/2)*scale;ty=viewport.clientHeight/2-(r.y+r.h/2)*scale;transform();
  }
  function fit() {
    const rects=currentRects();
    for(const line of $('edges').querySelectorAll('.flowLine')) {
      const b=line.getBBox();rects.push({x:b.x,y:b.y,w:b.width,h:b.height});
    }
    if(!rects.length){scale=1;tx=ty=32;transform();return;}
    const r=bounds(rects);scale=Math.min(1,Math.max(1,viewport.clientWidth-64)/r.w,Math.max(1,viewport.clientHeight-85)/r.h);center(r);
  }
  function connectedCards(start) {
    const upstream=new Map(), downstream=new Map();
    for(const {from,to} of getDoc().edges){
      if(!upstream.has(to))upstream.set(to,[]);
      if(!downstream.has(from))downstream.set(from,[]);
      upstream.get(to).push(from);
      downstream.get(from).push(to);
    }
    if(!upstream.has(start) && !downstream.has(start))return null;
    function reachable(links) {
      const visited=new Set([start]);
      for(const id of visited){
        for(const next of links.get(id) || [])visited.add(next);
      }
      return visited;
    }
    // Trace each direction from the selection without turning into a sibling branch.
    const related=reachable(upstream);
    for(const id of reachable(downstream))related.add(id);
    return related;
  }
  function selected(ids,add=false,focus=null) {
    selectedEdge=null;
    focusedCard=focus;
    if(!add)selection.clear();
    for(const id of ids)selection.add(id);
    updateSelection();
  }
  function updateSelection() {
    for(const id of selection)if(!node(id))selection.delete(id);
    if(lastLayout && (lastLayout.ids.size!==selection.size || [...selection].some(id=>!lastLayout.ids.has(id))))lastLayout=null;
    if(selection.size!==1 || !selection.has(focusedCard))focusedCard=null;
    const connected=focusedCard!==null ? connectedCards(focusedCard) : null;
    if(!connected)focusedCard=null;
    for(const card of $('nodes').children){
      const id=card.dataset.node;
      card.classList.toggle('chosen',selection.has(id));
      card.classList.toggle('outsideConnection',!!connected && !connected.has(id));
    }
    for(const b of $('flowGroups').children)b.classList.toggle('chosen',members(b.dataset.group).every(n=>selection.has(n.id)));
    $('groupNodes').disabled=selection.size<2 || [...selection].some(id=>node(id)?.group);
    $('layoutNodes').disabled=selection.size<2;
    $('layoutNodes').title=t('下次排列：{0}',t(alignments[lastLayout?.next??0][1]));
    $('flowUndo').disabled=!history.length; $('flowRedo').disabled=!future.length;
    if(selectedEdge && !getDoc().edges.includes(selectedEdge))selectedEdge=null;
    $('edgeActions').hidden=!selectedEdge;
    for(const item of $('edges').querySelectorAll('.flowWire')){
      item.classList.toggle('activeWire',item.edge===selectedEdge);
    }
    $('selectionCount').textContent=selectedEdge ? node(selectedEdge.from).name+' → '+node(selectedEdge.to).name : selection.size?t('已選 {0} 張 · Del 刪除',selection.size):'';
    $('flowHint').textContent=wire?t('拖到或點選目標卡片 · Esc 取消'):t(basicHint);
    viewport.classList.toggle('wiring',!!wire);
  }
  const sideNames={left:'左',right:'右',top:'上',bottom:'下'};
  const normals={left:[-1,0],right:[1,0],top:[0,-1],bottom:[0,1]};
  const opposite={left:'right',right:'left',top:'bottom',bottom:'top'};
  function anchor(n,side,port) {
    const r=visibleBox(n), [dx,dy]=normals[side];
    const idx=side==='right' && port && !group(n.group)?.collapsed ? n.ports?.findIndex(p=>p.id===port) : -1;
    return {x:r.x+r.w*(1+dx)/2,y:idx>=0?r.y+HEIGHT+idx*30+15:r.y+r.h*(1+dy)/2};
  }
  function curve(a,b,fromSide,toSide){
    const bend=clamp(Math.hypot(b.x-a.x,b.y-a.y)*.45,32,160);
    const [dx,dy]=normals[fromSide], [ex,ey]=normals[toSide];
    const cx=a.x+dx*bend,cy=a.y+dy*bend,ex2=b.x+ex*bend,ey2=b.y+ey*bend;
    return {path:`M ${a.x} ${a.y} C ${cx} ${cy} ${ex2} ${ey2} ${b.x} ${b.y}`,
      mx:(a.x+3*cx+3*ex2+b.x)/8,my:(a.y+3*cy+3*ey2+b.y)/8};
  }
  function dropTarget(e){
    const target=document.elementFromPoint(e.clientX,e.clientY);
    const card=target?.closest('[data-node]'), socket=target?.closest('[data-side]');
    return {card,target,side:socket?.dataset.side||'left',port:socket?.dataset.port||''};
  }
  function addEdge(from,to,port='',label='',docks={}) {
    getDoc().edges.push({from,to,label,...(port?{port}:{}),...docks});
  }
  function startWire(from,port='',fromSide='right') {
    selectedEdge=null;wire={from,port,fromSide};updateSelection();
  }
  function selectEdge(edge) {
    wire=null;selectedEdge=edge;selection.clear();updateSelection();
    viewport.focus({preventScroll:true});
  }
  function disconnect(edge) {
    if(!edge || !getDoc().edges.includes(edge))return;
    edit(()=>{getDoc().edges=getDoc().edges.filter(e=>e!==edge);selectedEdge=null;wire=null;});
    viewport.focus({preventScroll:true});
  }
  $('cutEdge').onclick=()=>disconnect(selectedEdge);
  $('editEdge').onclick=()=>{if(selectedEdge)editEdge(selectedEdge);};
  $('retargetEdge').onclick=()=>{
    if(!selectedEdge)return;
    wire={from:selectedEdge.from,port:selectedEdge.port||'',fromSide:selectedEdge.fromSide||'right',edge:selectedEdge};
    updateSelection();viewport.focus({preventScroll:true});
  };
  function validTarget(to,side='left',toPort='') {
    return wire && node(to) && wire.from!==to && !getDoc().edges.some(e=>
      e!==wire.edge && e.from===wire.from && e.to===to && (e.port||'')===wire.port &&
      (e.fromSide||'right')===wire.fromSide && (e.toSide||'left')===side && (e.toPort||'')===toPort);
  }
  function attach(connection,to,toSide,toPort=''){
    if(connection.edge){
      connection.edge.to=to;connection.edge.toSide=toSide;
      if(toPort)connection.edge.toPort=toPort;else delete connection.edge.toPort;
    }else addEdge(connection.from,to,connection.port,'',{fromSide:connection.fromSide,toSide,...(toPort?{toPort}:{})});
  }
  function connect(to,side='left',toPort='') {
    if(!validTarget(to,side,toPort)){notify(t('請選擇另一個連線位置'));return;}
    clearPreview();
    edit(()=>{attach(wire,to,side,toPort);wire=null;});
  }
  async function addCard({kind='step',source,port='',edge,at,connection}={}) {
    const dialog=$('flowAddDialog');
    $('flowAddTitle').textContent=edge?t('在線上插入卡片'):source?t('新增下一步'):t('新增卡片');
    $('flowNewName').value='';$('flowNewKind').value=kind;dialog.returnValue='cancel';
    dialog.showModal();$('flowNewName').focus();
    await new Promise(resolve=>dialog.addEventListener('close',resolve,{once:true}));
    const name=$('flowNewName').value.trim();
    if(dialog.returnValue!=='ok' || !name)return;
    const n={id:uid(),name,note:'',x:0,y:0};
    if($('flowNewKind').value==='large')n.kind='large';
    if($('flowNewKind').value==='decision') n.ports=['是','否'].map(key=>({id:uid(),label:t(key)}));
    const a=source && node(source), b=edge && node(edge.to);
    if(source && (!a || (port && !a.ports?.some(p=>p.id===port))))return;
    if((edge || connection?.edge) && !getDoc().edges.includes(edge || connection.edge))return;
    const base=at || (b ? {x:(a.x+b.x)/2,y:(a.y+b.y)/2} :
      a ? {x:a.x+cardBox(a).w+96,y:a.y} : {x:(viewport.clientWidth*.42-tx)/scale,y:(viewport.clientHeight*.32-ty)/scale});
    if(a?.group && (!b || a.group===b.group))n.group=a.group;
    const spot=at?{x:Math.round(at.x),y:Math.round(at.y)}:openSpace({...cardBox(n),...base},getDoc().nodes.map(cardBox));
    if(connection){
      const [dx,dy]=normals[opposite[connection.fromSide]], size=cardBox(n);
      spot.x-=Math.round(size.w*(1+dx)/2);
      spot.y-=Math.round(size.h*(1+dy)/2);
    }
    n.x=spot.x;n.y=spot.y;
    edit(()=>{getDoc().nodes.push(n);
      if(connection)attach(connection,n.id,opposite[connection.fromSide]);
      else if(edge){
        const target=edge.to, docks={toSide:edge.toSide||'left',...(edge.toPort?{toPort:edge.toPort}:{})};
        edge.to=n.id;edge.toSide='left';delete edge.toPort;
        addEdge(n.id,target,n.ports?.[0].id,'',docks);
      }
      else if(a)addEdge(a.id,n.id,port);
      wire=null;selection.clear();selection.add(n.id);
    });
    const r=cardBox(n);
    if(tx+r.x*scale<0 || ty+r.y*scale<0 || tx+(r.x+r.w)*scale>viewport.clientWidth || ty+(r.y+r.h)*scale>viewport.clientHeight)center(r);
  }
  async function editEdge(edge) {
    const res=await fieldDialog(t('編輯連線'),[[t('條件或說明'),edge.label,50,true]],t('刪除連線'));
    if(!res)return;
    edit(()=>{if(res==='remove')getDoc().edges=getDoc().edges.filter(e=>e!==edge);else edge.label=res[0];});
  }
  function drawEdges() {
    const layer=$('edges');layer.replaceChildren();
    const defs=svg('defs',{}),marker=svg('marker',{id:'flowArrow',viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:6,markerHeight:6,orient:'auto'});
    marker.append(svg('path',{d:'M0 0 L10 5 L0 10 Z',fill:'#57715a'}));const previewMarker=marker.cloneNode(true);previewMarker.id='flowPreviewArrow';previewMarker.firstChild.setAttribute('fill','#ab7629');
    defs.append(marker,previewMarker);layer.append(defs);
    const all=getDoc().nodes,lookup=new Map(all.map(n=>[n.id,n]));
    const boxes=new Map(all.map(n=>[n.id,visibleBox(n)])), obstacles=[...boxes.values()];
    let lane=0;
    for(const edge of getDoc().edges) {
      const a=lookup.get(edge.from),b=lookup.get(edge.to);
      if(!a||!b||a.group && a.group===b.group && group(a.group)?.collapsed)continue;
      const ar=boxes.get(a.id),br=boxes.get(b.id), fromSide=edge.fromSide||'right',toSide=edge.toSide||'left';
      const start=anchor(a,fromSide,edge.port),endPoint=anchor(b,toSide,edge.toPort);
      const {x:ax,y:ay}=start,{x:bx,y:by}=endPoint;
      let path, mx,my;
      if(fromSide!=='right' || toSide!=='left'){
        ({path,mx,my}=curve(start,endPoint,fromSide,toSide));
      }else if(bx>=ax+24) {
        mx=(ax+bx)/2;my=(ay+by)/2;path='M '+ax+' '+ay+' C '+mx+' '+ay+' '+mx+' '+by+' '+bx+' '+by;
      }else{
        const gap=18+(lane++%6)*9;
        const between=obstacles.filter(r=>r.x<=ax+gap && r.x+r.w>=bx-gap);
        const bottom=Math.max(ar.y+ar.h,br.y+br.h,...between.map(r=>r.y+r.h))+gap+18;
        mx=(ax+bx)/2;my=bottom;
        path='M '+ax+' '+ay+' H '+(ax+gap)+' V '+bottom+' H '+(bx-gap)+' V '+by+' H '+bx;
      }
      const wrap=svg('g',{class:'flowWire'}),line=svg('path',{d:path,class:'flowLine','marker-end':'url(#flowArrow)'}),hit=svg('path',{d:path,class:'edgeHit'});
      const branch=a.ports?.find(p=>p.id===edge.port)?.label;
      const label=svg('text',{x:mx,y:my-10,'text-anchor':'middle',class:'edgeLabel'});
      label.textContent=[branch,edge.label].filter(Boolean).join(' · '); wrap.edge=edge;
      wrap.setAttribute('aria-label',a.name+' → '+b.name);
      label.onclick=hit.onclick=()=>selectEdge(edge);
      label.ondblclick=hit.ondblclick=()=>editEdge(edge);
      wrap.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();selectEdge(edge);};
      const ins=svg('g',{transform:'translate('+mx+' '+my+')',class:'flowInsert',tabindex:0,role:'button','aria-label':t('在線上插入卡片')});
      const plus=svg('text',{'text-anchor':'middle',y:4});plus.textContent='+';
      ins.append(svg('circle',{r:9}),plus);ins.onclick=()=>addCard({source:a.id,edge});
      ins.onkeydown=e=>{if(e.key==='Enter')ins.onclick();};
      const end=svg('circle',{cx:bx+20*normals[toSide][0],cy:by+20*normals[toSide][1],r:8,class:'flowEndpoint',tabindex:0,role:'button','aria-label':t('改接連線終點')});
      end.onpointerdown=e=>{if(space||e.button!==0)return;e.stopPropagation();wire={from:a.id,port:edge.port||'',fromSide:edge.fromSide||'right',edge};wireGesture(e);};
      end.onkeydown=e=>{if(e.key==='Enter'){wire={from:a.id,port:edge.port||'',fromSide:edge.fromSide||'right',edge};updateSelection();}};
      wrap.append(line,hit,label,ins,end);layer.append(wrap);
    }
  }
  function wireGesture(e) {
    updateSelection();const p=screenPoint(e); drag={mode:'wire',p,clientX:e.clientX,clientY:e.clientY,id:e.pointerId};
    viewport.setPointerCapture(e.pointerId);
  }
  function clearPreview() {
    hoveredTarget?.classList.remove('wireTarget');
    hoveredTarget=null;
    $('flowWirePreview')?.remove();
  }
  function previewWire(e) {
    const source=node(wire.from);
    if(!source)return;
    const start=anchor(source,wire.fromSide,wire.port);
    const {card,side,port}=dropTarget(e);
    const target=card && validTarget(card.dataset.node,side,port)?card:null;
    if(hoveredTarget!==target) {
      hoveredTarget?.classList.remove('wireTarget');target?.classList.add('wireTarget');hoveredTarget=target;
    }
    const tip=target?anchor(node(target.dataset.node),side,port):screenPoint(e);
    let path=$('flowWirePreview');
    if(!path){
      path=svg('path',{id:'flowWirePreview',fill:'none','marker-end':'url(#flowPreviewArrow)'});
      $('edges').append(path);
    }
    path.setAttribute('d',curve(start,tip,wire.fromSide,target?side:opposite[wire.fromSide]).path);
  }
  function inlineTitle(title,n) {
    if(title.querySelector('input'))return;
    const input=el('input');input.maxLength=80;input.value=n.name;input.setAttribute('aria-label',t('卡片名稱'));
    title.replaceChildren(input);input.focus();input.select();
    let cancel=false;
    input.onkeydown=e=>{if(e.isComposing)return;if(e.key==='Escape' || e.key==='Enter'){cancel=e.key==='Escape';e.preventDefault();input.blur();}};
    input.onblur=()=>{const value=input.value.trim();
      if(!cancel && value && value!==n.name)edit(()=>{n.name=value;});else title.textContent=n.name;};
  }
  function inlineNote(note,n) {
    if(note.querySelector('textarea'))return;
    const before=snapshot(),original=n.note;
    const input=el('textarea');input.maxLength=4000;input.value=n.note;
    input.setAttribute('aria-label',t('卡片說明'));
    input.title=t('Enter 換行 · Ctrl+Enter 完成 · Esc 取消');
    note.replaceChildren(input);input.focus();
    function sync(value) {
      if(n.note===value)return;
      n.note=value;
      if(inspected===n.id)$('flowNote').value=value;
      changed();
    }
    input.oninput=()=>sync(input.value);
    input.onkeydown=e=>{
      if(e.isComposing)return;
      if(e.key==='Escape' || (e.key==='Enter' && (e.ctrlKey||e.metaKey))){
        e.preventDefault();e.stopPropagation();
        if(e.key==='Escape')sync(original);
        input.blur();
      }
    };
    input.onblur=()=>{
      note.textContent=n.note;note.title=n.note||t('雙擊編輯說明');
      if(n.note!==original){record(before);updateSelection();}
    };
  }
  function drawCard(n) {
    const large=n.kind==='large';
    const card=el('article','node'+(large?' largeCard':n.ports?' decision':''));card.dataset.node=n.id;card.tabIndex=0;
    if(cardColors.has(n.color))card.style.backgroundColor=cardColors.get(n.color);
    if(customColor(n.color)){
      card.style.backgroundColor=n.color;card.style.setProperty('--custom-ink',colorInk(n.color));
      card.classList.add('customPaint');
    }
    card.setAttribute('aria-label',n.name);boxStyle(card,cardBox(n));
    const head=el('div','flowCardHead'),title=el('b','flowCardTitle',n.name);
    title.title=t('雙擊改名');title.ondblclick=()=>inlineTitle(title,n);
    head.append(title);card.append(head);
    if(!large){
      head.append(button('⋯',t('編輯「{0}」說明',n.name),()=>{inspected=n.id;showInspector();$('flowNote').focus();},'flowDetails'));
      const note=el('small','flowCardNote',n.note);note.dataset.emptyHint=t('雙擊新增說明');note.title=n.note||t('雙擊編輯說明');
      note.ondblclick=()=>inlineNote(note,n);card.append(note);
    }
    function socket(side,port=''){
      const label=n.ports?.find(p=>p.id===port)?.label;
      const link=button('',[n.name,label,t(sideNames[side]+'側連線點')].filter(Boolean).join(' · '),e=>{
        if(e.detail!==0)return;
        if(wire)connect(n.id,side,port);else startWire(n.id,port,side);
      },'flowPort');
      link.dataset.side=side;
      if(port){
        link.dataset.port=port;
        link.style.top=(HEIGHT+n.ports.findIndex(p=>p.id===port)*30+14)+'px';
      }
      link.onpointerdown=e=>{
        if(space || e.button!==0)return;
        e.stopPropagation();
        if(wire && wire.from!==n.id){connect(n.id,side,port);return;}
        startWire(n.id,port,side);wireGesture(e);
      };
      card.append(link);
    }
    for(const side of Object.keys(sideNames))socket(side);
    const controls=(container,port)=>{
      if(port)socket('right',port);
      container.append(button('＋',t('新增下一步'),()=>addCard({source:n.id,port}),'flowNext'));
    };
    if(n.ports) {
      card.append(el('span','flowKind',t('判斷')));
      n.ports.forEach((p,index)=>{const row=el('div','flowPortRow');row.style.top=(HEIGHT+index*30-1)+'px';
        row.append(el('span','',p.label));controls(row,p.id);card.append(row);});
    } else {const row=el('div','flowStepActions');controls(row,'');card.append(row);}
    card.onkeydown=e=>{if(e.target!==card)return;
      if(e.key==='Enter'){e.preventDefault();if(wire)connect(n.id);else inlineTitle(title,n);}
      if(e.key==='F2')inlineTitle(title,n);};
    return card;
  }
  function drawGroups() {
    const layer=$('flowGroups');layer.replaceChildren();
    for(const g of groups()) {
      const r=groupBox(g);if(!r)continue;
      const frame=el('div','flowGroup'+(g.collapsed?' folded':''));frame.dataset.group=g.id;boxStyle(frame,r);
      const bar=el('div','flowGroupBar'),name=el('strong','',g.name);name.title=g.name;
      bar.append(button(g.collapsed?'▸':'▾',g.collapsed?t('展開群組'):t('收合群組'),()=>edit(()=>{g.collapsed=!g.collapsed;})),name,
        button('⋯',t('編輯群組'),async()=>{
          const res=await fieldDialog(t('編輯群組'),[[t('群組名稱'),g.name,80]],t('解除群組'));
          if(!res)return;
          edit(()=>{if(res==='remove'){for(const n of members(g.id))delete n.group;getDoc().groups=groups().filter(other=>other!==g);}else if(res[0])g.name=res[0];});
        }));
      frame.append(bar);layer.append(frame);
    }
  }
  function paint() {
    drawGroups();const cards=$('nodes');cards.replaceChildren();
    for(const n of getDoc().nodes)if(!group(n.group)?.collapsed)cards.append(drawCard(n));
    drawEdges();updateSelection();
  }
  function render() {
    clearPreview();
    if(getDoc()!==knownDoc){knownDoc=getDoc();history.length=future.length=0;wire=null;selection.clear();inspected=null;}
    paint();showInspector();
    if(!initialized && viewport.clientWidth){initialized=true;fit();}
  }
  function showInspector() {
    const n=node(inspected);panel.hidden=!n||n.kind==='large';if(panel.hidden)return;
    $('inspectorName').textContent=n.name;$('flowNote').value=n.note;
    const editor=$('branchEditor');editor.replaceChildren();
    if(!n.ports)return;
    editor.append(el('h3','',t('判斷出口')));
    for(const p of n.ports) {
      const row=el('div','flowBranchEdit'),input=el('input');input.maxLength=50;input.value=p.label;input.setAttribute('aria-label',t('出口名稱'));
      input.onchange=()=>{const v=input.value.trim();if(v)edit(()=>{p.label=v;});else input.value=p.label;};
      const remove=button('×',t('移除出口'),async()=>{
        const touches=e=>(e.from===n.id && e.port===p.id) || (e.to===n.id && e.toPort===p.id);
        if(getDoc().edges.some(touches) && !await confirmFlow(t('移除此出口與相連的線？')))return;
        edit(()=>{getDoc().edges=getDoc().edges.filter(e=>!touches(e));n.ports=n.ports.filter(v=>v!==p);});
      });remove.disabled=n.ports.length===1;
      row.append(input,remove);editor.append(row);
    }
    editor.append(button(t('＋ 新增出口'),t('新增判斷出口'),async()=>{
      const res=await fieldDialog(t('新增判斷出口'),[[t('出口名稱'),'',50]]);if(res?.[0])edit(()=>n.ports.push({id:uid(),label:res[0]}));
    }));
  }
  let noteStart=null;
  $('flowNote').onfocus=()=>{noteStart=snapshot();};
  $('flowNote').oninput=()=>{const n=node(inspected);if(!n)return;n.note=$('flowNote').value;changed();
    for(const card of $('nodes').children)if(card.dataset.node===n.id){
      const note=card.querySelector('.flowCardNote');note.textContent=n.note;note.title=n.note||t('雙擊編輯說明');
    }};
  $('flowNote').onblur=()=>{if(noteStart!==null){record(noteStart);noteStart=null;updateSelection();}};
  $('closeInspector').onclick=()=>{inspected=null;showInspector();};
  async function deleteCards(ids) {
    const removed=new Set(ids);
    const doc=getDoc(), cards=doc.nodes.filter(n=>removed.has(n.id));
    if(!cards.length)return;
    const message=cards.length===1 ? t('確定刪除「{0}」及其連線？',cards[0].name) : t('確定刪除選取的 {0} 張卡片及其連線？',cards.length);
    if(!await confirmFlow(message) || getDoc()!==doc)return;
    edit(()=>{
      doc.nodes=doc.nodes.filter(n=>!removed.has(n.id));
      doc.edges=doc.edges.filter(e=>!removed.has(e.from) && !removed.has(e.to));
      const affectedGroups=new Set(cards.map(n=>n.group));
      for(const n of doc.nodes)affectedGroups.delete(n.group);
      if(doc.groups)doc.groups=doc.groups.filter(g=>!affectedGroups.has(g.id));
      if(removed.has(inspected))inspected=null;
      wire=null;
    });
  }
  $('removeNode').onclick=()=>deleteCards([inspected]);
  $('groupNodes').onclick=async()=>{const res=await fieldDialog(t('建立群組'),[[t('群組名稱'),'',80]]);
    if(!res?.[0])return;edit(()=>{const g={id:uid(),name:res[0],collapsed:false};(getDoc().groups??=[]).push(g);
      for(const id of selection)node(id).group=g.id;});};
  $('layoutNodes').onclick=()=>{
    const items=new Map(),outside=new Map(), owners=new Map();
    for(const n of getDoc().nodes) {
      const g=group(n.group), folded=g?.collapsed, id=folded?g.id:n.id;
      owners.set(n.id,id);
      (selection.has(n.id)?items:outside).set(id,{id,...(folded?groupBox(g):cardBox(n))});
    }
    const current=[...items.values()],area=bounds(current);
    const index=lastLayout?.next??0,[alignment,label]=alignments[index];
    const origin=lastLayout && lastLayout.area.x===area.x && lastLayout.area.y===area.y ? lastLayout.origin : area;
    const positions=arrange(current,getDoc().edges.map(e=>[owners.get(e.from),owners.get(e.to)]),[...outside.values()],alignment,origin);
    lastLayout={ids:new Set(selection),origin,area:bounds([...positions.values()]),next:(index+1)%alignments.length};
    edit(()=>{for(const id of selection){const n=node(id),key=owners.get(id),before=items.get(key),after=positions.get(key);n.x+=after.x-before.x;n.y+=after.y-before.y;}});
    notify(t('選取區排列：{0}',t(label)));
  };
  function find() {
    const term=$('flowSearch').value.trim().toLocaleLowerCase();if(!term)return;
    const hits=getDoc().nodes.filter(n=>(n.name+' '+n.note).toLocaleLowerCase().includes(term));
    if(!hits.length){notify(t('找不到符合的卡片'));return;}
    const current=hits.findIndex(n=>selection.size===1 && selection.has(n.id));
    const n=hits[(current+1)%hits.length],g=group(n.group);
    if(g?.collapsed)edit(()=>{g.collapsed=false;});
    selected([n.id]);scale=Math.max(scale,.8);center(cardBox(n));notify(n.name+'　'+((current+1)%hits.length+1)+' / '+hits.length);
  }
  $('flowSearch').onkeydown=e=>{if(e.key==='Enter' && !e.isComposing)find();};$('findNode').onclick=find;
  $('addNode').onclick=()=>addCard();$('addDecision').onclick=()=>addCard({kind:'decision'});
  $('addLarge').onclick=()=>addCard({kind:'large'});
  $('flowAddDialog').querySelector('[value="cancel"]').type='button';
  $('flowAddDialog').querySelector('[value="cancel"]').onclick=()=>$('flowAddDialog').close('cancel');
  $('flowUndo').onclick=()=>restore(true);$('flowRedo').onclick=()=>restore(false);
  $('flowMinus').onclick=()=>zoom(scale/1.2);$('flowPlus').onclick=()=>zoom(scale*1.2);$('flowFit').onclick=fit;
  viewport.addEventListener('wheel',e=>{if(e.target.closest('textarea'))return;e.preventDefault();const r=viewport.getBoundingClientRect();
    zoom(scale*Math.exp(-clamp(e.deltaY,-160,160)*.002),e.clientX-r.left,e.clientY-r.top);},{passive:false});
  const onBackground=target=>!target.closest('[data-node],.flowGroupBar,.flowGroup.folded,.flowWire,button,input,textarea');
  const contextMenu=$('flowContext');
  let contextPoint=null, contextCard=null, contextWire=null;
  for(const [name,color] of cardColors){
    const swatch=el('button','',t(name));swatch.type='button';swatch.dataset.color=name;
    swatch.style.setProperty('--swatch',color);$('flowColors').append(swatch);
  }
  function closeContext(){contextMenu.hidden=true;contextPoint=null;contextCard=null;contextWire=null;}
  function openContext(d,n=null,connection=null){
    contextWire=connection;
    contextPoint=d.p;contextCard=n?.id;contextMenu.hidden=false;
    $('flowCreateActions').hidden=!!n;$('flowCardActions').hidden=!n;
    if(n){
      selected([n.id]);
      const palette=$('flowColors'),activeColor=n.color||'';
      palette.style.setProperty('--swatch',n.ports?'var(--decision-default)':'var(--step-default)');
      const picker=$('flowCustomColor');
      picker.value=customColor(n.color)?n.color:cardColors.get(n.color)||getComputedStyle(palette).getPropertyValue('--swatch').trim();
      picker.parentElement.classList.toggle('current',customColor(n.color));
      for(const swatch of palette.children)swatch.setAttribute('aria-pressed',String(activeColor===swatch.dataset.color));
    }
    contextMenu.style.left=clamp(d.clientX,4,innerWidth-contextMenu.offsetWidth-4)+'px';
    contextMenu.style.top=clamp(d.clientY,4,innerHeight-contextMenu.offsetHeight-4)+'px';
    (n?$('flowCardActions'):$('flowCreateActions')).querySelector('button').focus({preventScroll:true});
  }
  contextMenu.onclick=async e=>{
    const option=e.target.closest('button');if(!option)return;
    const at=contextPoint,id=contextCard,connection=contextWire;closeContext();
    if(option.dataset.kind && at){addCard({kind:option.dataset.kind,at,connection,source:connection?.from,port:connection?.port});return;}
    const n=node(id);if(!n)return;
    if(option.dataset.action==='delete'){deleteCards([id]);return;}
    if(option.dataset.action==='edit'){
      const fields=[[t('卡片名稱'),n.name,80]];
      if(n.kind!=='large')fields.push([t('說明'),n.note,4000,true]);
      const res=await fieldDialog(t('編輯卡片'),fields);
      if(res?.[0] && node(id)===n)edit(()=>{n.name=res[0];if(res.length>1)n.note=res[1];});
    }else if(option.dataset.color===''){
      edit(()=>{delete n.color;});
    }else if(cardColors.has(option.dataset.color)){
      edit(()=>{n.color=option.dataset.color;});
    }
  };
  $('flowCustomColor').onchange=e=>{
    const n=node(contextCard),color=e.target.value;
    if(!n||!customColor(color))return;
    edit(()=>{n.color=color;});closeContext();
  };
  contextMenu.oncontextmenu=e=>e.preventDefault();
  contextMenu.onfocusout=e=>{if(!e.relatedTarget && e.target===$('flowCustomColor'))return;
    if(!contextMenu.contains(e.relatedTarget))closeContext();};
  document.addEventListener('pointerdown',e=>{if(!contextMenu.contains(e.target))closeContext();},true);
  window.addEventListener('resize',closeContext);window.addEventListener('scroll',e=>{if(!contextMenu.contains(e.target))closeContext();},true);
  viewport.addEventListener('wheel',closeContext,{passive:true});
  viewport.oncontextmenu=e=>{
    if(e.target.closest('input,textarea,[contenteditable="true"]'))return;
    const card=e.target.closest('[data-node]');
    if(drag?.mode==='pan'||rightPan||onBackground(e.target)){e.preventDefault();return;}
    if(card){e.preventDefault();openContext(e,node(card.dataset.node));}
  };
  let rightPan=false;
  viewport.onpointerdown=e=>{
    if(drag || e.button>2 || e.target.closest('input,textarea'))return;
    rightPan=e.button===2 && onBackground(e.target);
    if(e.button===2 && !rightPan)return;
    const p=screenPoint(e),card=e.target.closest('[data-node]'),frame=e.target.closest('[data-group]');
    const ids=card?[card.dataset.node]:frame?members(frame.dataset.group).map(n=>n.id):[];
    let mode;
    if(space||e.button===1||rightPan){mode='pan';e.preventDefault();}
    else if(wire && card && !e.target.closest('button')){connect(card.dataset.node);return;}
    else if(e.target.closest('button,.flowWire'))return;
    else if(ids.length) {
      selectedEdge=null;
      if(e.shiftKey && ids.every(id=>selection.has(id))){for(const id of ids)selection.delete(id);updateSelection();return;}
      if(!ids.every(id=>selection.has(id)))selected(ids,e.shiftKey);
      mode='move';
    }else {wire=null;clearPreview();if(!e.shiftKey)selected([]);mode='select';}
    const starts=new Map([...selection].map(id=>{const n=node(id);return [id,{x:n.x,y:n.y}];}));
    drag={mode,p,starts,tx,ty,id:e.pointerId,rightPan,clickedCard:card&&!e.shiftKey?card.dataset.node:null,before:mode==='move'?snapshot():null,clientX:e.clientX,clientY:e.clientY};
    // Capture only after actual motion so a double click still lands on the title.
    if(mode!=='move')viewport.setPointerCapture(e.pointerId);
  };
  viewport.onpointermove=e=>{
    if(!drag && wire){previewWire(e);return;}
    if(!drag || e.pointerId!==drag.id)return;
    const d=drag,dx=e.clientX-d.clientX,dy=e.clientY-d.clientY;
    if(!d.moved && Math.hypot(dx,dy)<3)return;
    if(!d.moved){d.moved=true;viewport.setPointerCapture(e.pointerId);}
    if(d.mode==='pan'){tx=d.tx+dx;ty=d.ty+dy;transform();return;}
    const p=screenPoint(e);
    if(d.mode==='wire'){
      previewWire(e);return;
    }
    if(d.mode==='move'){
      const offX=Math.round(dx/scale),offY=Math.round(dy/scale);
      for(const [id,start] of d.starts){const n=node(id);n.x=start.x+offX;n.y=start.y+offY;}paint();return;
    }
    const box={x:Math.min(p.x,d.p.x),y:Math.min(p.y,d.p.y),w:Math.abs(p.x-d.p.x),h:Math.abs(p.y-d.p.y)};
    boxStyle($('flowMarquee'),box);$('flowMarquee').hidden=false;
    selected([...d.starts.keys(),...getDoc().nodes.filter(n=>overlaps(visibleBox(n),box)).map(n=>n.id)]);
  };
  function finish(e,cancel=false) {
    if(!drag || drag.id!==e.pointerId)return;
    const d=drag;drag=null;if(viewport.hasPointerCapture(e.pointerId))viewport.releasePointerCapture(e.pointerId);
    $('flowMarquee').hidden=true;clearPreview();
    if(!cancel && !d.moved){
      if(d.mode==='pan' && d.rightPan)openContext(d);
      if(d.mode==='move' && d.clickedCard)selected([d.clickedCard],false,d.clickedCard);
    }
    if(d.mode==='move' && d.moved){
      if(cancel){for(const [id,p] of d.starts)Object.assign(node(id),p);}else record(d.before);
      paint();
    }
    if(d.mode==='wire' && (cancel || d.moved)){
      if(!cancel && wire){
        const {card,target,side,port}=dropTarget(e);
        if(card && validTarget(card.dataset.node,side,port))connect(card.dataset.node,side,port);
        else if(target && viewport.contains(target) && onBackground(target))
          openContext({p:screenPoint(e),clientX:e.clientX,clientY:e.clientY},null,wire);
      }
      wire=null;
      updateSelection();
    }
  }
  window.addEventListener('pointerup',e=>finish(e));window.addEventListener('pointercancel',e=>finish(e,true));
  let copiedCard=null;
  function pasteCard(){
    const copy=structuredClone(copiedCard), original=node(copy.id);
    copy.id=uid();
    if(copy.ports)copy.ports=copy.ports.map(p=>({...p,id:uid()}));
    if(copy.group && !group(copy.group))delete copy.group;
    const box=cardBox(original||copiedCard);
    const spot=openSpace({...cardBox(copy),x:box.x+box.w+36,y:box.y},getDoc().nodes.map(cardBox));
    copy.x=spot.x;copy.y=spot.y;
    edit(()=>{getDoc().nodes.push(copy);selected([copy.id]);});
    const r=cardBox(copy);
    if(tx+r.x*scale<0 || ty+r.y*scale<0 || tx+(r.x+r.w)*scale>viewport.clientWidth || ty+(r.y+r.h)*scale>viewport.clientHeight)center(r);
  }
  document.addEventListener('keydown',e=>{
    if($('flow').hidden || document.querySelector('dialog[open]') || e.isComposing)return;
    if(!contextMenu.hidden){
      if(e.key==='Escape'){e.preventDefault();closeContext();viewport.focus({preventScroll:true});}
      return;
    }
    if(e.target.isContentEditable || e.target.closest('input,textarea,select'))return;
    const key=e.key.toLowerCase(),ctrl=e.ctrlKey||e.metaKey;
    if(ctrl && !e.shiftKey && !e.altKey && !drag && !wire &&
        (viewport.contains(e.target) || e.target===document.body)){
      if(key==='c' && selection.size===1){e.preventDefault();copiedCard=structuredClone(node([...selection][0]));return;}
      if(key==='v' && copiedCard){e.preventDefault();if(!e.repeat)pasteCard();return;}
    }
    if(key==='delete' && selectedEdge && !ctrl && !e.altKey && !e.shiftKey && !drag && !wire && !e.repeat &&
      (viewport.contains(e.target) || $('edgeActions').contains(e.target) || e.target===document.body)){
      e.preventDefault();disconnect(selectedEdge);return;
    }
    if(key==='delete' && !ctrl && !e.altKey && !e.shiftKey && !e.repeat && !drag && !wire && selection.size &&
      (viewport.contains(e.target)||e.target===document.body)){
      e.preventDefault();deleteCards(selection);
    }
    else if(ctrl && ['z','y'].includes(key)){e.preventDefault();if(!drag)restore(key==='z'&&!e.shiftKey);}
    else if(ctrl && key==='f'){e.preventDefault();$('flowSearch').focus();}
    else if(e.code==='Space'){space=true;viewport.classList.add('panning');e.preventDefault();}
    else if(key==='escape'){
      if(drag?.mode==='wire')finish({pointerId:drag.id},true);
      wire=null;selectedEdge=null;inspected=null;render();
    }
  });
  function releaseSpace(){space=false;viewport.classList.remove('panning');}
  window.addEventListener('keyup',e=>{if(e.code==='Space')releaseSpace();});
  window.addEventListener('blur',()=>{
    releaseSpace();
    if(drag?.mode==='wire')finish({pointerId:drag.id},true);
    if(wire){wire=null;clearPreview();updateSelection();}
  });
  setupLanguage(()=>{
    for(const swatch of $('flowColors').querySelectorAll('[data-color]')){
      swatch.textContent=t(swatch.dataset.color || '預設色');
    }
    render();
  });
  return {render, editing:()=>!!drag || !!document.querySelector('dialog[open], #flow input:focus:not(#flowSearch), #flow textarea:focus')};
}

window.workflowLanguage = {t, flowStatus, flowDialogButtons, confirmFlow};
window.setupFlow = setupFlow;
})();
