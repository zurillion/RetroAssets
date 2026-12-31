'use strict';

const $ = id => document.getElementById(id);
const grid = $('grid'), query = $('query'), brand = $('brand');
const year = $('year'), sort = $('sort');
const viewer = $('viewer'), info = $('info'), stage = $('stage'), image = $('image');
const artwork = $('artwork'), front = $('front');
const frontGap = .07;
// Solo queste viste dall’alto richiedono un secondo SVG nella vista completa.
const separateFronts = new Set(['Atari_Mega_ST', 'Atari_Mega_STE', 'Atari_TT030']);
const repo = 'zurillion/RetroAssets';
function assetURL(path) {
  const encoded = path.split('/').map(encodeURIComponent).join('/');
  const version = assetVersions[path];
  return './' + encoded + (version ? '?v=' + version : '');
}
const serial = n => String(n).padStart(2, '0');
const normalize = str => str.toLowerCase().replace(/\+(?=\s|$)/g,'plus').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g, '');
const titleOf = item => [item.name, item.variation].filter(Boolean).join(' · ');
const prefs = {
  read(key) { try { return localStorage.getItem('retro.'+key); } catch { return ''; } },
  write(key, value) { try { localStorage.setItem('retro.'+key, value); } catch {} }
};
// Usa l'inventario versionato insieme a models.js. Il ramo main può già
// contenere varianti che questa versione della pagina non conosce.
const catalogueAll = catalogue(inventory);
const mode = new URLSearchParams(location.search).get('catalogo');
const consoles = mode==='console';
const isConsole = item => consoleFamilies.has(item.id);
const grouped = catalogueAll.filter(item=>consoles ? isConsole(item) :
  !isConsole(item) || item.id==='Amiga_CD32' || item.id==='Mattel_Aquarius')
  .map((item,i)=>({...item,number:i+1}));
const singles = numberByAddition(grouped.flatMap(item => item.variants || [item]));
const split = $('split');
const catalogLink = [...document.querySelectorAll('[data-catalog]')].find(a=>a.dataset.catalog===mode)
  || document.querySelector('[data-catalog=""]');
catalogLink.setAttribute('aria-current','page');
const devices = !consoles && catalogLink.dataset.catalog
  ? peripheralItems(catalogueAll.flatMap(item=>item.variants || [item]),mode) : null;
if (consoles) {
  $('show-mouse').parentElement.hidden = true;
  $('show-side').parentElement.hidden = true;
  document.title = 'Console · RetroAssets';
  $('heading').textContent = 'Console';
  grid.setAttribute('aria-label','Console');
  query.placeholder = 'Cerca una console';
  query.setAttribute('aria-label',query.placeholder);
}
const deviceType = $('device-type'), whole = $('whole');
const entryPart = item => item.focusPart && !whole.checked ? item.focusPart : item.views[0];
if (devices) {
  const keyboards = mode==='tastiere';
  const heading = catalogLink.textContent;
  document.title = heading+' · RetroAssets';
  $('heading').textContent = heading;
  grid.setAttribute('aria-label',heading);
  document.querySelector('.collection-switches').hidden = true;
  $('peripheral-options').hidden = $('catalog-note').hidden = false;
  query.placeholder = keyboards ? 'Cerca tastiera o computer' : 'Cerca controller o modello';
  query.setAttribute('aria-label',query.placeholder);
  $('catalog-note').textContent = keyboards
    ? 'La percentuale confronta la larghezza della tastiera o del blocco tasti con quella dello chassis nel disegno.'
    : 'I mouse sono alla stessa scala. Le misure escludono il cavo e ≈ indica una stima. Gli altri controller si adattano alla scheda.';
  deviceType.onchange = filter;
  whole.onchange = () => {
    for (const item of items) {
      item.tile.href = hashFor(item,entryPart(item));
      setPreview(item);
    }
  };
}
let items;
let selection = [], current, detail, session = [];
let previousTile = null, family = null, galleryY = 0;
const familyTitle = () => family ? family.name+' · RetroAssets' : pageTitle;
const pageTitle = document.title;

const previewSize = $('preview-size');
let preferredColumns = Number(prefs.read('columns'));

function resizePreviews() {
  const target = family ? $('variants') : grid;
  const width = target.clientWidth;
  const limit = family ? Math.min(6, family.variants.length) : 6;
  const max = Math.min(limit, Math.max(2, Math.floor((width + 12) / 190)));
  const small = matchMedia(family ? '(max-width:670px)' : '(max-width:580px)').matches;
  const initial = small ? 1 : matchMedia('(max-width:980px)').matches ? 2 : 3;
  const columns = Math.min(max, preferredColumns > 0 && Number.isInteger(preferredColumns) ? preferredColumns : initial);
  target.style.setProperty('--columns', columns);
  target.classList.toggle('dense', columns >= 4 || (columns === 2 && width < 560));
  target.classList.toggle('single', columns === 1);
  // Verso destra le schede diventano più grandi, quindi le colonne diminuiscono.
  previewSize.max = max;
  previewSize.value = max + 1 - columns;
  const label = columns === 1 ? '1 anteprima per riga' : columns + ' anteprime per riga';
  previewSize.setAttribute('aria-valuetext', label);
  previewSize.title = 'Dimensione delle anteprime · ' + label;
  $('preview-smaller').disabled = columns === max;
  $('preview-larger').disabled = columns === 1;
}

previewSize.oninput = () => {
  preferredColumns = Number(previewSize.max) + 1 - previewSize.valueAsNumber;
  resizePreviews();
  prefs.write('columns', preferredColumns);
};
$('preview-smaller').onclick = () => { previewSize.stepDown(); previewSize.oninput(); };
$('preview-larger').onclick = () => { previewSize.stepUp(); previewSize.oninput(); };
window.addEventListener('resize',resizePreviews);

function layout(list) {
  grid.classList.toggle('list',list);
  $('preview-tools').hidden = list;
  if (!list) resizePreviews();
  $('as-grid').setAttribute('aria-pressed',String(!list));
  $('as-list').setAttribute('aria-pressed',String(list));
  prefs.write('view',list ? 'list' : 'grid');
}

function theme(dark) {
  document.documentElement.classList.toggle('night',dark);
  $('theme').querySelector('use').setAttribute('href',dark ? '#i-sun' : '#i-moon');
  $('theme').title = dark ? 'Tema chiaro' : 'Tema scuro';
  $('theme').setAttribute('aria-label',$('theme').title);
  document.querySelector('[name="theme-color"]').content = dark ? '#18191c' : '#f9f8f4';
  prefs.write('theme',dark ? 'night' : 'day');
}

// La copertina resta la stessa anche quando il filtro seleziona un'altra annata.
function datedItem(item) {
  if (!year.value || !item.variants || item.year === year.value) return item;
  return item.variants.find(v => v.year === year.value) || item;
}

function orderItems() {
  items.sort((a,b) => sort.value.startsWith('date-')
    ? compareModels(datedItem(a), datedItem(b), sort.value)
    : compareModels(a,b,sort.value));
}

function filter() {
  const words = query.value.trim().split(/\s+/).map(normalize);
  selection = items.filter(item => {
    const dated = datedItem(item);
    if (item.variants) {
      showDate(item.tile.querySelector('time'),dated);
      item.tile.setAttribute('aria-description',dated.dateLabel);
    }
    const matches = (!devices || !deviceType.value || item.deviceType===deviceType.value) &&
      (!brand.value || item.brand === brand.value) &&
      (!year.value || dated.year === year.value) && words.every(s => item.index.includes(s));
    item.tile.hidden = !matches;
    return matches;
  });
  const n = selection.length;
  const unit = devices ? (n === 1 ? ' configurazione' : ' configurazioni') : (n === 1 ? ' modello' : ' modelli');
  $('count').textContent = n + unit;
  $('empty').hidden = n !== 0;
  $('clear').hidden = !query.value;
}

function fillOptions(select, field) {
  const chosen = select.value;
  select.options.length = 1;
  const values = [...new Set(items.flatMap(item =>
    [item[field], ...(item.variants || []).map(v=>v[field])]).filter(Boolean))].sort(nameOrder.compare);
  for (const value of values) select.add(new Option(value,value));
  if (values.includes(chosen)) select.value = chosen;
}

function showDate(time,item) {
  time.hidden = !item.release;
  time.textContent = item.dateLabel;
  if (item.release) time.dateTime = item.release;
  else time.removeAttribute('datetime');
}

const sideSwitch = $('show-side'), viewerSide = $('viewer-side');
const hasSide = item => item.views.some(v=>v.key==='fianco');
function drawingKey(path, bare, side) {
  return side ? (bare ? 'bare-side:' : 'side:')+path : path;
}
const mouseSwitch = $('show-mouse'), viewerMouse = $('viewer-mouse');
const bundles = new Map(), packed = new Map(), plain = new Map();
function registerDrawings(data) {
  for (const [path,bytes] of Object.entries(data)) packed.set(path,bytes);
}
async function bareDrawing(id,path) {
  if (!bundles.has(id)) bundles.set(id,new Promise((resolve,reject)=>{
    const script = document.createElement('script');
    script.src = 'gallery/bare/'+encodeURIComponent(id)+'.js?v='+bareVersions[id];
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  }));
  await bundles.get(id);
  if (!plain.has(path)) {
    const bytes = Uint8Array.from(atob(packed.get(path)),c=>c.charCodeAt(0));
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const svg = new Blob([await new Response(stream).arrayBuffer()],{type:'image/svg+xml'});
    plain.set(path,URL.createObjectURL(svg));
  }
  return plain.get(path);
}

function showBare(id) { return !mouseSwitch.checked && !!mouseNames[id]; }
let viewerRequest = 0;
const pngButton = $('png-file'), pngSize = $('png-size'), pngStatus = $('png-status');
const svgFolder = $('svg-folder');
let exporting = false;
const localFiles = new Map();
const savedSize = prefs.read('pngSize');
if ([...pngSize.options].some(option=>option.value===savedSize)) pngSize.value = savedSize;
pngSize.onchange = () => prefs.write('pngSize',pngSize.value);
function frontOffset() { return front.naturalWidth === 1820 ? 350 : 370; }

// Da file:// il canvas non può leggere direttamente le immagini del disco.
// L'utente può autorizzare la cartella SVG. I file restano sul dispositivo.
function needsFolder(img) { return img.src.startsWith('file:'); }
function localPath(img) {
  return decodeURIComponent(img.src.split('?')[0].split('/SVG/').at(-1));
}
svgFolder.onchange = () => {
  localFiles.clear();
  for (const file of svgFolder.files) {
    const path = file.webkitRelativePath;
    if (path.startsWith('SVG/') && path.endsWith('.svg')) localFiles.set(path.slice(4),file);
  }
  svgFolder.value = '';
  if (svgFolder.dataset.request !== String(viewerRequest) || !viewer.open) return;
  if ([image,front].some(img=>!img.hidden && needsFolder(img) && !localFiles.has(localPath(img)))) {
    pngStatus.textContent = 'Scegli la cartella SVG di RetroAssets e riprova.';
    return;
  }
  downloadPNG();
};
svgFolder.oncancel = () => { pngStatus.textContent = ''; };

async function downloadPNG() {
  if (pngButton.disabled || exporting) return;
  const layers = front.hidden ? [image] : [image,front];
  if (layers.some(img=>needsFolder(img) && !localFiles.has(localPath(img)))) {
    pngStatus.textContent = 'Per esportare offline scegli la cartella SVG di RetroAssets. I file restano sul dispositivo.';
    svgFolder.dataset.request = String(viewerRequest);
    svgFolder.click();
    return;
  }
  const request = viewerRequest;
  const size = Number(pngSize.value);
  const filename = $('svg-file').download.replace(/\.svg$/i,'.png');
  const canvas = document.createElement('canvas');
  const urls = [];
  exporting = pngButton.disabled = pngSize.disabled = true;
  pngStatus.textContent = 'Preparazione PNG…';
  try {
    const pictures = await Promise.all(layers.map(async img=>{
      if (!needsFolder(img)) return img;
      const copy = new Image();
      copy.src = URL.createObjectURL(localFiles.get(localPath(img)));
      urls.push(copy.src);
      await copy.decode();
      return copy;
    }));
    if (request !== viewerRequest || !viewer.open) return;
    const w = image.naturalWidth, h = image.naturalHeight;
    const y = h + frontGap*w;
    const width = front.hidden ? w : Math.max(w,frontOffset()+front.naturalWidth);
    const height = front.hidden ? h : y + front.naturalHeight;
    const scale = size/Math.max(width,height);
    canvas.width = Math.max(1,Math.round(width*scale));
    canvas.height = Math.max(1,Math.round(height*scale));
    const ctx = canvas.getContext('2d');
    ctx.scale(canvas.width/width,canvas.height/height);
    ctx.drawImage(pictures[0],0,0,w,h);
    if (!front.hidden) ctx.drawImage(pictures[1],frontOffset(),y,front.naturalWidth,front.naturalHeight);
    const blob = await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    if (!blob?.size) throw new Error('PNG non disponibile');
    const link = document.createElement('a');
    link.download = filename;
    link.href = URL.createObjectURL(blob);
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    if (request === viewerRequest) pngStatus.textContent = '';
  } catch (error) {
    console.error(error);
    if (request === viewerRequest) pngStatus.textContent =
      'Esportazione non riuscita. Prova una dimensione inferiore o scarica lo SVG.';
  } finally {
    canvas.width = canvas.height = 0;
    for (const url of urls) URL.revokeObjectURL(url);
    exporting = pngSize.disabled = false;
    pngButton.disabled = !stage.classList.contains('ready');
  }
}
pngButton.onclick = downloadPNG;
const monitorSwitch = $('show-monitor');
const viewerSwitch = $('viewer-monitor');
const powerSwitch = $('power');
const viewerPower = $('viewer-power');
const activePower = path => powerSwitch.checked && powerViews[path];
const activeMonitor = item => monitorSwitch.checked && monitorViews[item.id];

const waiting = new IntersectionObserver(entries=>{
  for (const entry of entries) if (entry.isIntersecting) {
    waiting.unobserve(entry.target);
    entry.target.loadBare?.();
  }
},{rootMargin:'500px'});

function setPreview(item) {
  const img = item.tile.querySelector('img');
  const preview = item.cover || item;
  waiting.unobserve(img);
  img.loadBare = null;
  const request = img.request = Symbol();
  img.classList.remove('scaled-mouse');
  if (item.focusPart && !whole.checked) {
    img.onerror = null;
    if (item.mouseHeight) {
      img.classList.add('scaled-mouse');
      img.style.setProperty('--mouse-height', (item.mouseHeight/130*83)+'%');
    }
    img.src = assetURL(item.focusPart.path);
    return;
  }
  const monitor = activeMonitor(preview);
  const alt = activePower(monitor?.path || item.views[0].path) || monitor;
  const badge = item.tile.querySelector('.badge-preview');
  const side = sideSwitch.checked && hasSide(preview);
  if (badge) {
    badge.hidden = side;
    const comparison = item.views.find(v=>v.key===item.comparison);
    badge.src = assetURL(activePower(comparison.path)?.path || comparison.path);
  }
  if (side || showBare(preview.id)) {
    img.onerror = null;
    img.removeAttribute('src');
    img.loadBare = () => bareDrawing(preview.id,drawingKey(alt?.path || item.views[0].path,showBare(preview.id),side)).then(url=>{
      if (request === img.request) img.src = url;
    }).catch(()=>{ if (request === img.request) img.alt = 'Anteprima non disponibile'; });
    waiting.observe(img);
    return;
  }
  const thumb = previewIds.includes(preview.id) && 'gallery/thumbs/'+preview.id+'.webp';
  const sources = (alt ? [alt.thumb,alt.path] : [thumb,item.views[0].path])
    .filter(Boolean).map(assetURL);
  img.onerror = () => { if (sources.length) img.src = sources.shift(); };
  img.src = sources.shift();
}

function bindSwitch(key,main,local) {
  const requested = new URLSearchParams(location.search).get(key);
  main.checked = requested === null ? (key==='mouse' ? prefs.read(key)!=='false' : prefs.read(key)==='true') : requested === '1';
  main.onchange = local.onchange = event => {
    main.checked = local.checked = event.target.checked;
    prefs.write(key,String(main.checked));
    const url = new URL(location.href);
    if (url.searchParams.has(key)) {
      url.searchParams.delete(key);
      history.replaceState(history.state,'',url);
    }
    for (const item of [...items,...(family?.variants || [])]) {
      const preview = item.cover || item;
      if (bareVersions[preview.id] || monitorViews[preview.id] || (key==='power' && powerViews[preview.views[0].path]))
        setPreview(item);
    }
    if (viewer.open) show(current,detail);
  };
}

function makeTile(item, inFamily = false) {
  const tile = $('tile').content.firstElementChild.cloneNode(true);
  item.index = normalize([item.brand,item.name,item.id,item.variation,item.aliases,item.summary,item.deviceType,mouseNames[item.id],item.dateLabel,...item.views.slice(1).map(v=>v.label)].join(' '));
  item.tile = tile;
  tile.setAttribute('href',hashFor(item,entryPart(item)));
  tile.setAttribute('aria-label','Ingrandisci ' + titleOf(item));
  if (item.release) tile.setAttribute('aria-description',item.dateLabel);
  if (item.variants) {
    tile.classList.add('group-tile');
    const label = item.variants.length+' varianti';
    tile.setAttribute('aria-label',item.name+', '+label);
    tile.querySelector('.expand use').setAttribute('href','#i-layers');
    const count = document.createElement('span');
    count.className = 'variant-count';
    count.textContent = label;
    tile.querySelector('.producer').after(count);
  } else tile.setAttribute('aria-haspopup','dialog');
  tile.style.setProperty('--hue',item.hue);
  const img = tile.querySelector('img');
  img.addEventListener('load',()=>{
    const aspect = img.naturalWidth/img.naturalHeight;
    tile.dataset.shape = aspect > 2.45 ? 'panorama' : aspect < 1.33 ? 'alto' : 'normale';
  });
  if (item.number<=3) img.loading = 'eager';
  setPreview(item);
  tile.querySelector('.serial').textContent = serial(item.number);
  tile.querySelector('.producer').textContent = item.brand;
  showDate(tile.querySelector('time'),item);
  tile.querySelector('h2').textContent = item.name;
  if (inFamily) {
    tile.querySelector('h2').textContent = item.variantTitle || item.variation;
    tile.querySelector('.producer').textContent = 'Variante';
    const comparison = item.views.find(v=>v.key===item.comparison);
    if (comparison) {
      const badge = document.createElement('img');
      badge.className = 'badge-preview';
      badge.hidden = sideSwitch.checked && comparison.key==='fianco';
      badge.src = assetURL(activePower(comparison.path)?.path || comparison.path);
      badge.alt = '';
      tile.querySelector('.caption').before(badge);
    }
  }
  if (item.summary) {
    const summary = document.createElement('span');
    summary.className = 'device-summary';
    summary.textContent = item.summary;
    tile.querySelector('h2').append(summary);
    tile.setAttribute('aria-label',titleOf(item)+' · '+item.summary);
  }
  if (inFamily ? item.description : item.variation) {
    const sub = document.createElement('span');
    sub.className = 'variant';
    sub.textContent = inFamily ? item.description : item.variation;
    tile.querySelector('h2').insertBefore(sub,tile.querySelector('.device-summary'));
  }
  tile.addEventListener('click',e=>{
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    if (!item.variants) previousTile = tile;
    history.pushState({gallery:true},'',tile.hash);
    openHash();
  });
  return tile;
}

function render() {
  items = devices || (split.checked ? singles : grouped);
  if (devices) fillOptions(deviceType,'deviceType');
  fillOptions(brand,'brand');
  fillOptions(year,'year');
  orderItems();
  waiting.disconnect();
  const fragment = document.createDocumentFragment();
  for (const item of items) {
    fragment.append(makeTile(item));
  }
  grid.replaceChildren(fragment);
  filter();
}

$('top-link').onclick = e => {
  e.preventDefault();
  window.scrollTo(0,0);
};

$('as-grid').onclick = () => layout(false);
$('as-list').onclick = () => layout(true);
$('theme').onclick = () => theme(!document.documentElement.classList.contains('night'));
$('about').onclick = () => info.showModal();
$('info-close').onclick = () => info.close();
info.addEventListener('click',e=>{
  if (e.target!==info) return;
  const r = info.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) info.close();
});
split.onchange = () => {
  prefs.write('split', String(split.checked));
  render();
};
query.oninput = brand.onchange = filter;
year.onchange = () => {
  orderItems();
  grid.replaceChildren(...items.map(item=>item.tile));
  filter();
};
sort.onchange = () => {
  prefs.write('sort',sort.value);
  year.onchange();
};
$('clear').onclick = () => { query.value = ''; filter(); query.focus(); };
$('reset').onclick = () => { query.value = brand.value = year.value = deviceType.value = ''; year.onchange(); query.focus(); };

// Ogni vista ha un indirizzo stabile. Avanti e indietro chiudono o riaprono la scheda.
function hashFor(item, part) {
  return '#' + encodeURIComponent(item.id) + (part.key ? '/' + encodeURIComponent(part.key) : '');
}

function setFamily(group) {
  if (family === group) return;
  const old = family;
  if (!old) galleryY = window.scrollY;
  family = group;
  $('collection').hidden = !!group;
  $('family').hidden = !group;
  document.title = familyTitle();
  // Lo stesso controllo segue la griglia attiva, anche arrivando dalla vista elenco.
  const tools = $('preview-tools');
  if (group) $('family').querySelector('.intro').append(tools);
  else $('collection').querySelector('.layout').before(tools);
  const lateral = group?.variants.some(hasSide);
  if (lateral) tools.before(sideSwitch.parentElement);
  else powerSwitch.parentElement.before(sideSwitch.parentElement);
  sideSwitch.setAttribute('aria-controls', lateral ? 'variants' : 'grid');
  tools.hidden = group ? group.variants.length < 2 : grid.classList.contains('list');
  previewSize.setAttribute('aria-controls', group ? 'variants' : 'grid');
  resizePreviews();
  if (group) {
    $('family-name').textContent = group.name;
    $('family-count').textContent = group.variants.length+' varianti';
    $('variants').replaceChildren(...group.variants.map(v => makeTile(v,true)));
    window.scrollTo(0,0);
    $('family-name').focus({preventScroll:true});
  } else {
    window.scrollTo(0,galleryY);
    old?.tile.focus({preventScroll:true});
  }
}

function updateCycle(prefix, item) {
  $(prefix+'pos').textContent = serial(session.indexOf(item)+1) + ' / ' + serial(session.length);
  $(prefix+'prev').disabled = $(prefix+'next').disabled = session.length < 2;
}

function show(item, part = item.views[0]) {
  current = item;
  detail = part;
  const monitor = !part.key && activeMonitor(item);
  const source = monitor?.path || part.path;
  // Le STacy condividono il dettaglio spento, ma hanno scrivanie diverse.
  const powerSource = source.replace('Atari_STacy_schermo.svg',item.id+'_schermo.svg');
  const powered = activePower(powerSource);
  const svgPath = powered?.path || source;
  const modular = !part.key && !!monitorViews[item.id];
  viewerSwitch.parentElement.hidden = !modular;
  const hasMouse = !part.key && !!mouseNames[item.id];
  const supportsSide = !part.key && hasSide(item);
  const side = supportsSide && sideSwitch.checked;
  viewerSide.parentElement.hidden = !supportsSide;
  viewerSide.checked = sideSwitch.checked;
  const bare = hasMouse && !mouseSwitch.checked;
  const request = ++viewerRequest;
  viewerMouse.parentElement.hidden = !hasMouse;
  viewerMouse.checked = mouseSwitch.checked;
  $('monitor-control').hidden = !hasMouse && !supportsSide && !modular && !powerViews[powerSource];
  viewerSwitch.checked = monitorSwitch.checked;
  viewerPower.checked = powerSwitch.checked;
  const hint = modular && !monitor && powerSwitch.checked && !powered
    ? 'Attiva Mostra monitor per vedere lo schermo.' : '';
  $('monitor-label').textContent = [monitor?.name,powered?.label,hint].filter(Boolean).join(' · ');
  updateCycle('',item);
  $('maker').textContent = item.brand;
  showDate($('released'),item);
  $('model').textContent = titleOf(item);
  const keyboardLabel = $('keyboard-label');
  const accessory = item.focusPart && part.key===item.focusPart.key ? item.summary :
    part.key === 'mouse' ? mouseNames[item.id] : item.keyboardLabel;
  keyboardLabel.textContent = accessory || '';
  keyboardLabel.hidden = !accessory;
  const select = $('parts');
  select.replaceChildren(...item.views.map(v=>new Option(viewLabel(item,v),v.key)));
  select.value = part.key;
  select.parentElement.hidden = item.views.length === 1;
  viewer.style.setProperty('--hue',item.hue);
  document.title = [titleOf(item),part.key && viewLabel(item,part),'RetroAssets'].filter(Boolean).join(' · ');
  const svgLink = $('svg-file');
  svgLink.hidden = bare || side;
  svgLink.download = svgPath.split('/').pop().replace('.svg', (side ? '_con_fianco' : '')+(bare ? '_senza_mouse.svg' : '.svg'));
  svgLink.href = assetURL(svgPath);
  svgLink.title = 'Scarica '+svgLink.download;
  pngButton.disabled = true;
  pngButton.title = 'Scarica '+svgLink.download.replace('.svg','.png');
  pngStatus.textContent = '';
  pointers.clear();
  stage.classList.remove('moving','ready','zoomed');
  $('error').hidden = true;
  $('raw-link').href = 'https://github.com/'+repo+'/blob/main/'+svgPath.split('/').map(encodeURIComponent).join('/');
  if (!viewer.open) viewer.showModal();
  fit();
  image.alt = titleOf(item) + (side ? ', con fianco a destra' : '') + (monitor ? ' con '+monitor.name : part.key ? ', ' + viewLabel(item,part) : '')
    + (powered ? ', ' + (powered.label || 'spia accesa') : '');
  const panel = !part.key && !monitor && !powered && separateFronts.has(item.group || item.id) && item.views.find(v => v.key === 'frontale');
  front.hidden = !panel;
  front.style.marginTop = (frontGap * 100) + '%';
  front.alt = panel ? titleOf(item) + ', ' + panel.label : '';
  const images = panel ? [image, front] : [image];
  function ready() {
    if (!viewer.open || detail !== part || stage.classList.contains('ready')) return;
    if (!images.every(img => img.complete && img.naturalWidth)) return;
    stage.classList.add('ready');
    pngButton.disabled = exporting;
    fit();
  }
  for (const img of images) {
    img.onload = ready;
    img.onerror = () => { $('error').hidden = false; };
  }
  if (panel) front.src = assetURL(panel.path);
  else {
    front.onload = front.onerror = null;
    front.removeAttribute('src');
  }
  if (!bare && !side) {
    image.src = assetURL(svgPath);
    ready();
    return;
  }
  image.removeAttribute('src');
  bareDrawing(item.id,drawingKey(svgPath,bare,side)).then(url=>{
    if (request !== viewerRequest || !viewer.open) return;
    image.onload = () => {
      if (request !== viewerRequest) return;
      ready();
      svgLink.hidden = false;
      svgLink.href = url;
    };
    image.src = url;
  }).catch(()=>{ if (request===viewerRequest) $('error').hidden = false; });
}

function replace(item,part=item.views[0]) {
  history.replaceState(history.state,'',hashFor(item,part));
  show(item,part);
}

function cycle(delta) {
  if (session.length < 2) return;
  const active = viewer.open ? current : family;
  const target = session[(session.indexOf(active)+delta+session.length)%session.length];
  history.replaceState(history.state,'',hashFor(target,entryPart(target)));
  openHash();
}

function closeViewer() {
  if (!viewer.open) return;
  viewer.close();
  document.title = familyTitle();
  pointers.clear();
  previousTile?.focus({preventScroll:true});
  previousTile = null;
}

function exit() {
  if (history.state?.gallery) history.back();
  else {
    const target = viewer.open && family ? '#'+encodeURIComponent(family.id) : '';
    history.replaceState(null,'',location.pathname+location.search+target);
    openHash();
  }
}

$('back-gallery').onclick = e=>{
  if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  e.preventDefault();
  exit();
};

function openHash() {
  let id, key;
  try { [id,key] = location.hash.slice(1).split('/').map(decodeURIComponent); }
  catch { id = ''; }
  // Le prime schede Network Server usavano due numeri separati da un trattino basso.
  // Nei file dei dettagli alcuni filtri interpretano la coppia come dimensioni di un banner.
  const network = /^Apple_Network_Server_700_(150|200)$/.exec(id);
  if (network) {
    id = 'Apple_Network_Server_700at'+network[1]+'MHz';
    history.replaceState(null, '', '#' + id + (key ? '/' + encodeURIComponent(key) : ''));
  }
  // Anche i link brevi senza catalogo aprono la sezione del modello.
  if (!devices && id && !grouped.some(it=>it.id===id || it.variants?.some(v=>v.id===id))) {
    const target = catalogueAll.find(it=>it.id===id || it.variants?.some(v=>v.id===id));
    if (target) {
      const url = new URL(location.href);
      if (isConsole(target)) url.searchParams.set('catalogo','console');
      else url.searchParams.delete('catalogo');
      location.replace(url.href);
      return;
    }
  }
  // Il VIC-21 di Lechmere era un pacchetto commerciale del VIC-20.
  if (id === 'Commodore_VIC-20_Lechmere') {
    id = 'Commodore_VIC-20_Strisce';
    history.replaceState(null, '', '#' + id + (key ? '/' + encodeURIComponent(key) : ''));
  }
  // Un link diretto a una famiglia resta valido anche in modalità separata.
  if (!devices && split.checked && grouped.some(it => it.variants && it.id === id)) {
    split.checked = false;
    render();
  }
  if (!id && family && !split.checked && prefs.read('split') === 'true') {
    split.checked = true;
    render();
  }
  const group = items.find(it=>it.variants && (it.id===id || it.variants.some(v=>v.id===id))) || null;
  const candidates = group ? group.variants : items;
  const item = (devices && candidates.find(it=>it.id===id && it.focusPart.key===key))
    || candidates.find(it=>it.id===id);
  if (!item || family !== group) closeViewer();
  if (info.open) info.close();
  setFamily(group);
  // Solo una variante ingrandita scorre fra le versioni della stessa famiglia.
  const card = group || item;
  session = group && item ? group.variants : selection.includes(card) ? selection : items;
  if (!item) {
    if (group) updateCycle('family-',group);
    return;
  }
  show(item,item.views.find(p=>p.key===key) || entryPart(item));
}

$('family-prev').onclick = $('prev').onclick = () => cycle(-1);
$('family-next').onclick = $('next').onclick = () => cycle(1);
$('close').onclick = exit;
viewer.addEventListener('cancel',e=>{ e.preventDefault(); exit(); });
$('parts').onchange = e=>replace(current,current.views.find(p=>p.key===e.target.value));
window.addEventListener('hashchange',openHash);

// Lo zoom cambia le dimensioni effettive dell'SVG, mantenendo i tracciati nitidi.
let zoom = 1, cx = 0, cy = 0, w = 0, h = 0, baseW = 0, baseH = 0;
const clamp = (n,low,high) => Math.max(low,Math.min(n,high));
function draw() {
  const rw = baseW*zoom, rh = baseH*zoom;
  const limitX = Math.max(0,(rw-w)/2), limitY = Math.max(0,(rh-h)/2);
  cx = clamp(cx,-limitX,limitX);
  cy = clamp(cy,-limitY,limitY);
  artwork.style.width = rw+'px';
  artwork.style.height = rh+'px';
  artwork.style.left = (w-rw)/2 + cx + 'px';
  artwork.style.top = (h-rh)/2 + cy + 'px';
  stage.classList.toggle('zoomed',zoom>1);
  $('scale').textContent = Math.round(100*zoom)+'%';
  $('smaller').disabled = $('fit').disabled = zoom<=1;
  $('bigger').disabled = zoom>=8;
}
function fit() {
  if (!viewer.open) return;
  w = stage.clientWidth;
  h = stage.clientHeight;
  // L’unità e il frontale Atari sono disegnati nella stessa scala.
  // Il mouse aumenta la larghezza della tavola, senza ingrandire il frontale.
  const extra = front.hidden ? 0 : frontGap + front.naturalHeight / image.naturalWidth;
  if (!front.hidden && image.naturalWidth) {
    front.style.width = 100 * front.naturalWidth / image.naturalWidth + '%';
    front.style.marginLeft = 100 * frontOffset() / image.naturalWidth + '%';
  }
  const ratio = 1 / (image.naturalHeight / image.naturalWidth + extra) || 1;
  baseW = Math.min(w * (w<700 ? .95 : .87), h*.9*ratio);
  baseH = baseW/ratio;
  zoom = 1;
  cx = cy = 0;
  draw();
}
function magnify(z, x=0, y=0, dx=0, dy=0) {
  const nextZoom = clamp(z,1,8);
  cx = x - (x-cx)*nextZoom/zoom + dx;
  cy = y - (y-cy)*nextZoom/zoom + dy;
  zoom = nextZoom;
  draw();
}
$('bigger').onclick = () => magnify(zoom*1.5);
$('smaller').onclick = () => magnify(zoom/1.5);
$('fit').onclick = fit;
new ResizeObserver(fit).observe(stage);

const pointers = new Map();
let origin, moved;
function point(e) {
  const r = stage.getBoundingClientRect();
  return {x:e.clientX-r.left-w/2,y:e.clientY-r.top-h/2};
}
function pair() {
  const [a,b] = pointers.values();
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
}
stage.addEventListener('wheel',e=>{
  if (!stage.classList.contains('ready')) return;
  e.preventDefault();
  const p = point(e);
  const delta = e.deltaY * (e.deltaMode===1 ? 18 : e.deltaMode===2 ? h : 1);
  magnify(zoom*Math.exp(-clamp(delta,-200,200)*(e.ctrlKey ? .012 : .0028)),p.x,p.y);
},{passive:false});
stage.onpointerdown = e=>{
  if (e.button!==0 || !stage.classList.contains('ready') || pointers.size>1) return;
  if (!pointers.size) { origin = point(e); moved = false; }
  else moved = true;
  pointers.set(e.pointerId,point(e));
  stage.setPointerCapture(e.pointerId);
};
stage.onpointermove = e=>{
  if (!pointers.has(e.pointerId)) return;
  const p = point(e), old = pointers.get(e.pointerId);
  if (pointers.size===2) {
    const before = pair();
    pointers.set(e.pointerId,p);
    const after = pair();
    magnify(zoom * after.d/before.d,before.x,before.y,after.x-before.x,after.y-before.y);
  } else {
    if (!moved && Math.hypot(p.x-origin.x,p.y-origin.y)<5) return;
    moved = true;
    pointers.set(e.pointerId,p);
    if (zoom>1) {
      stage.classList.add('moving');
      cx += p.x-old.x; cy += p.y-old.y;
      draw();
    }
  }
};
stage.onpointerup = e=>{
  if (!pointers.delete(e.pointerId)) return;
  if (!moved) zoom===1 ? magnify(2.5,origin.x,origin.y) : fit();
  stage.classList.remove('moving');
};
stage.onpointercancel = stage.onlostpointercapture = e=>{
  pointers.delete(e.pointerId);
  stage.classList.remove('moving');
};

document.addEventListener('keydown',e=>{
  if (e.altKey || e.ctrlKey || e.metaKey || info.open) return;
  if (e.target.matches('input, select, textarea') && e.key!=='Escape') return;
  if (family && (viewer.open ? e.key==='ArrowDown' : e.key==='ArrowUp')) {
    e.preventDefault();
    if (viewer.open) exit();
    else $('variants').querySelector('.tile').click();
    return;
  }
  if ((viewer.open || family) && (e.key==='ArrowLeft' || e.key==='ArrowRight')) {
    e.preventDefault();
    cycle(e.key==='ArrowLeft' ? -1 : 1);
    return;
  }
  if (viewer.open) {
    const run = {'+':()=>magnify(zoom*1.5),'=':()=>magnify(zoom*1.5),'-':()=>magnify(zoom/1.5),'0':fit}[e.key];
    if (run) { e.preventDefault(); run(); }
  } else if (family && e.key==='Escape') exit();
  else if (!family && e.key==='/') {
    e.preventDefault();
    query.focus();
  }
});

theme(prefs.read('theme')==='night');
layout(prefs.read('view')==='list');
const savedSort = prefs.read('sort');
if ([...sort.options].some(option=>option.value===savedSort)) sort.value = savedSort;
bindSwitch('side',sideSwitch,viewerSide);
bindSwitch('mouse',mouseSwitch,viewerMouse);
bindSwitch('monitor',monitorSwitch,viewerSwitch);
bindSwitch('power',powerSwitch,viewerPower);
const startParams = new URLSearchParams(location.search);
if (startParams.has('q')) query.value = startParams.get('q');
split.checked = startParams.has('split') ? startParams.get('split')==='1' : prefs.read('split') === 'true';
render();
const requestedBrand = startParams.get('marca');
if (requestedBrand && [...brand.options].some(option=>option.value===requestedBrand)) {
  brand.value = requestedBrand;
  filter();
}
openHash();
