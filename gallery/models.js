// File di base, marchio, nome, colore, variante, modello di origine, altre chiavi di ricerca.
const models = [
  ['ZX_Spectrum_48K', 'Sinclair', 'ZX Spectrum 48K', '#f4c274', '', '', 'speccy'],
  ['Commodore_64', 'Commodore', 'Commodore 64', '#b9d4e9', '', '', 'C64 CBM'],
  ['Atari_800', 'Atari', 'Atari 800', '#bdd9bf'],
  ['Apple_IIe', 'Apple', 'Apple IIe', '#eac4b2', '', '', 'enhanced'],
  ['Amstrad_CPC_464', 'Amstrad', 'CPC 464', '#cfc6e5', '', '', 'datacorder'],
  ['Oric-1', 'Oric', 'Oric-1', '#a8d7d4'],
  ['TI-99_4A', 'Texas Instruments', 'TI-99/4A', '#f3d9a1'],
  ['ZX80', 'Sinclair', 'ZX80', '#c3cfe0'],
  ['DK_Tronics', "DK’Tronics", 'Tastiera per ZX Spectrum', '#efbeaa', '', '', 'Sinclair'],
  ['TRS-80_Model_I', 'Radio Shack', 'TRS-80 Model I', '#b4d7cf', '', '', 'Tandy'],
  ['Dragon_32', 'Dragon Data', 'Dragon 32', '#c7c7e4'],
  ['Sinclair_QL', 'Sinclair', 'Sinclair QL', '#edb9ad', '', '', 'quantum leap'],
  ['TRS-80_Color_Computer_1', 'Radio Shack', 'TRS-80 Color Computer 1', '#bdcee5', '', '', 'Tandy CoCo 1'],
  ['TRS-80_Color_Computer_2', 'Radio Shack', 'TRS-80 Color Computer 2', '#bfdac4', '', '', 'Tandy CoCo 2 Colour'],
  ['TRS-80_Model_I_Keypad', 'Radio Shack', 'TRS-80 Model I', '#f4d396', 'Con tastierino numerico', 'TRS-80_Model_I', 'Tandy'],
  ['TRS-80_Color_Computer_1_Logo_SX', 'Radio Shack', 'TRS-80 Color Computer 1', '#efc3b0', 'Logo a sinistra', 'TRS-80_Color_Computer_1', 'Tandy CoCo 1'],
  ['TRS-80_Color_Computer_2_64K', 'Radio Shack', 'TRS-80 Color Computer 2', '#cfc8e6', '64K', 'TRS-80_Color_Computer_2', 'Tandy CoCo 2 Colour'],
  ['Philips_VG-8020', 'Philips', 'VG-8020', '#acd7d2', '', '', 'MSX MSX1 VG8020 Philips MSX VG 8020'],
  ['Acorn_Electron', 'Acorn', 'Electron', '#b9cde7', '', '', 'Elk BBC BASIC'],
  ['ZX81', 'Sinclair', 'ZX81', '#e8c0af', '', '', 'ZX 81 ZX-81']
];

const partLabels = {
  tastiera: 'Tastiera', tastierino: 'Tastierino numerico', registratore: 'Registratore',
  targhetta: 'Targhetta', targhetta_orizzontale: 'Targhetta orizzontale',
  targhetta_64K: 'Targhetta 64K', logo: 'Logo', modello: 'Sigla del modello',
  comandi: 'Comandi', adesivi: 'Adesivi', microdrive: 'Microdrive',
  pannello: 'Pannello superiore', cursori: 'Tasti direzionali'
};

function catalogue(paths) {
  const bases = paths.filter(path => /^SVG\/[^/]+\.svg$/i.test(path)).map(path => path.slice(4, -4));
  const parts = paths.filter(path => /^SVG\/More\/[^/]+\.svg$/i.test(path)).map(path => path.slice(9, -4));
  const order = Object.keys(partLabels);
  const known = new Map(models.map(row => [row[0], row]));
  const keys = [...known.keys()].filter(id => bases.includes(id)).concat(bases.filter(id => !known.has(id)).sort());
  return keys.map((id, i) => {
    const [_, brand, name, hue, variation = '', base = '', aliases = ''] = known.get(id) ||
      [id, id.split('_')[0], id.replaceAll('_',' '), models[i % 6][3]];
    const root = base || id;
    const prefix = root + '_';
    const details = parts.filter(f => f.startsWith(prefix)).map(f => f.slice(prefix.length))
      .filter(s => {
        if (root === 'TRS-80_Model_I' && ['tastierino','targhetta','targhetta_orizzontale'].includes(s))
          return base ? s !== 'targhetta' : s === 'targhetta';
        if (root === 'TRS-80_Color_Computer_2' && ['targhetta','targhetta_64K'].includes(s))
          return base ? s === 'targhetta_64K' : s === 'targhetta';
        return true;
      })
      .sort((a,b) => order.indexOf(a) - order.indexOf(b))
      .map(s => ({label:partLabels[s] || s.replaceAll('_',' '), path:'SVG/More/' + prefix + s + '.svg', key:s}));
    const png = 'PNG/' + id + '.png';
    return {
      id, brand, name, hue, variation, aliases, number:i+1,
      png:paths.includes(png) ? png : null,
      views:[{label:'Vista completa', path:'SVG/'+id+'.svg', key:''}, ...details]
    };
  });
}
