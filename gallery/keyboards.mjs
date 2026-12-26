// I rapporti appartengono al computer, anche quando il dettaglio SVG è condiviso.
export function keyboardMeasurements(markdown) {
  const profiles = {};
  let type;
  for (const row of markdown.split('\n')) {
    if (row.startsWith('### Tastiere separate')) type='Separata';
    if (row.startsWith('### Tastiere integrate')) type='Integrata';
    const ratio = row.match(/\|\s*([\d,]+%)\s*\|\s*$/)?.[1];
    if (!type || !ratio) continue;
    for (const [,id] of row.matchAll(/#([^/]+)\/tastiera\)/g)) {
      if (profiles[id]) throw new Error('Doppia misura tastiera · '+id);
      profiles[id]={type,ratio};
    }
  }
  return profiles;
}
