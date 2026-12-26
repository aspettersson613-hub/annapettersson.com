// Everything the app "knows": product types, order rules, looks, picks and shop links.

// ---- Shop links. Put your affiliate tag here later: every buy link and the disclosure line update by themselves.
const AFFILIATE = { shop: 'amazon', tag: '' };
const SHOPS = {
  amazon: { label: 'Amazon', url: (q, tag) => 'https://www.amazon.com/s?k=' + q + (tag ? '&tag=' + encodeURIComponent(tag) : '') },
  sephora: { label: 'Sephora', url: q => 'https://www.sephora.com/search?keyword=' + q },
  ulta: { label: 'Ulta', url: q => 'https://www.ulta.com/search?search=' + q }
};
const buyUrl = name => SHOPS[AFFILIATE.shop].url(encodeURIComponent(name), AFFILIATE.tag);

// ---- Product types. slot = place in the order. am/pm = when skincare is used.
const TYPES = {
  oilcleanser: { l: 'Oil cleanser', c: 'skin', slot: 10, pack: 'pump', base: 'oil', pm: 1, how: 'Massage onto dry skin to melt sunscreen and makeup, then rinse.' },
  cleanser: { l: 'Cleanser', c: 'skin', slot: 12, pack: 'tube', base: 'water', am: 1, pm: 1, how: 'Massage onto damp skin, rinse with lukewarm water and pat dry.' },
  exfoliant: { l: 'Exfoliating acid', c: 'skin', slot: 16, pack: 'bottle', base: 'water', pm: 1, how: 'Sweep over clean, dry skin. Skip the eye area.' },
  toner: { l: 'Toner', c: 'skin', slot: 18, pack: 'bottle', base: 'water', am: 1, pm: 1, how: 'Press in with your palms while skin is still a little damp.' },
  essence: { l: 'Essence', c: 'skin', slot: 20, pack: 'bottle', base: 'water', am: 1, pm: 1, how: 'Pat in a few drops until it feels tacky, not wet.' },
  vitaminc: { l: 'Vitamin C serum', c: 'skin', slot: 22, pack: 'dropper', base: 'water', am: 1, how: 'Press in 3 or 4 drops. Give it a minute before the next layer.' },
  serum: { l: 'Serum', c: 'skin', slot: 24, pack: 'dropper', base: 'water', am: 1, pm: 1, how: 'Press in 3 or 4 drops, thinnest serum first.' },
  retinoid: { l: 'Retinoid', c: 'skin', slot: 26, pack: 'tube', base: 'cream', pm: 1, how: 'A pea-sized amount for the whole face, on dry skin.' },
  eyecream: { l: 'Eye cream', c: 'skin', slot: 28, pack: 'jar', base: 'cream', am: 1, pm: 1, how: 'Tap along the bone under the eye with your ring finger.' },
  moisturizer: { l: 'Moisturizer', c: 'skin', slot: 30, pack: 'jar', base: 'cream', am: 1, pm: 1, how: 'Smooth over face and neck to seal in the thin layers.' },
  faceoil: { l: 'Face oil', c: 'skin', slot: 34, pack: 'dropper', base: 'oil', pm: 1, how: 'Warm 2 drops between your palms and press on top.' },
  sunscreen: { l: 'Sunscreen', c: 'skin', slot: 40, pack: 'tube', base: 'cream', am: 1, how: 'About two finger lengths for face and neck. Let it set for a few minutes.' },

  primer: { l: 'Primer', c: 'face', slot: 50, pack: 'tube', base: 'silicone', zone: 'all' },
  corrector: { l: 'Color corrector', c: 'face', slot: 52, pack: 'wand', base: 'cream', zone: 'undereye' },
  foundation: { l: 'Foundation', c: 'face', slot: 54, pack: 'pump', base: 'water', zone: 'all' },
  concealer: { l: 'Concealer', c: 'face', slot: 56, pack: 'wand', base: 'cream', zone: 'undereye' },
  contour: { l: 'Contour', c: 'face', slot: 58, pack: 'stick', base: 'cream', zone: 'contour' },
  bronzer: { l: 'Bronzer', c: 'face', slot: 60, pack: 'compact', base: 'powder', zone: 'bronzer' },
  blush: { l: 'Blush', c: 'face', slot: 62, pack: 'compact', base: 'powder', zone: 'blush' },
  highlighter: { l: 'Highlighter', c: 'face', slot: 64, pack: 'compact', base: 'powder', zone: 'highlight' },
  powder: { l: 'Setting powder', c: 'face', slot: 68, pack: 'jar', base: 'powder', zone: 'tzone' },
  brow: { l: 'Brow product', c: 'eyes', slot: 80, pack: 'pencil', base: 'wax', zone: 'brow' },
  eyeprimer: { l: 'Eye primer', c: 'eyes', slot: 82, pack: 'wand', base: 'silicone', zone: 'lid' },
  eyeshadow: { l: 'Eyeshadow', c: 'eyes', slot: 84, pack: 'palette', base: 'powder', zone: 'lid' },
  eyeliner: { l: 'Eyeliner', c: 'eyes', slot: 86, pack: 'pencil', base: 'wax', zone: 'liner' },
  mascara: { l: 'Mascara', c: 'eyes', slot: 88, pack: 'wand', base: 'wax', zone: 'lash' },
  lipliner: { l: 'Lip liner', c: 'lips', slot: 90, pack: 'pencil', base: 'wax', zone: 'lipline' },
  lipstick: { l: 'Lipstick', c: 'lips', slot: 92, pack: 'bullet', base: 'wax', zone: 'lips' },
  gloss: { l: 'Lip gloss', c: 'lips', slot: 94, pack: 'wand', base: 'oil', zone: 'lips' },
  spray: { l: 'Setting spray', c: 'face', slot: 99, pack: 'spray', base: 'water', zone: 'all' }
};
const CATS = { all: 'All', skin: 'Skincare', face: 'Face', eyes: 'Eyes', lips: 'Lips' };
const BASES = { water: 'Water-based', silicone: 'Silicone-based', oil: 'Oil-based', cream: 'Cream', powder: 'Powder', wax: 'Wax or pencil', unknown: 'Not sure' };
const WEIGHT = { water: 0, unknown: 1, silicone: 2, cream: 3, wax: 3, oil: 5, powder: 6 };

// ---- Quick answers when a photo does not show the shade
const TONES = [['Fair', '#f6dcc6'], ['Light', '#ecc6a4'], ['Light medium', '#deb088'], ['Medium', '#cc9568'], ['Tan', '#b57c4e'], ['Deep tan', '#9a633b'], ['Deep', '#7c4b2c'], ['Rich', '#5c3520'], ['Darkest', '#3f2416']];
const LIPS = [['Nude', '#c58f7c'], ['Rose', '#b9646a'], ['Pink', '#d9667f'], ['Coral', '#e0604a'], ['Red', '#b3132b'], ['Berry', '#8a2846'], ['Plum', '#5b2138'], ['Brown', '#7d4636']];
const SWATCH = {
  lipstick: LIPS, lipliner: LIPS, gloss: [['Clear', '#e8c3bb'], ...LIPS], foundation: TONES, concealer: TONES,
  corrector: [['Peach', '#f0b08a'], ['Orange', '#dd7f4e'], ['Green', '#b5cfa5'], ['Lavender', '#cbb8dc'], ['Yellow', '#eed68f']],
  blush: [['Pink', '#e58a9a'], ['Peach', '#eca184'], ['Rose', '#cf7076'], ['Coral', '#e47a62'], ['Berry', '#a8455f'], ['Mauve', '#b17a85']],
  bronzer: [['Light', '#c99a72'], ['Medium', '#b07c50'], ['Tan', '#94603a'], ['Deep', '#6d4227']], contour: [['Light', '#b08e76'], ['Medium', '#8f6b53'], ['Tan', '#755240'], ['Deep', '#4f3428']],
  highlighter: [['Pearl', '#f4e9e4'], ['Champagne', '#efd9bd'], ['Gold', '#e2bb7c'], ['Pink', '#f0c6c4'], ['Bronze', '#c98f62']],
  eyeliner: [['Black', '#17141a'], ['Brown', '#4a2f24'], ['Gray', '#5c5a60'], ['Navy', '#23304f'], ['Plum', '#4c2740'], ['Nude', '#ecd2bd']],
  brow: [['Blonde', '#b0906a'], ['Taupe', '#8b7463'], ['Auburn', '#7a4632'], ['Soft brown', '#6b4e3d'], ['Dark brown', '#46322a'], ['Black', '#26201f']],
  eyeshadow: [['Ivory', '#f0e2d6'], ['Beige', '#dcbfa8'], ['Peach', '#e2a688'], ['Gold', '#d2a055'], ['Bronze', '#a06a42'], ['Brown', '#6e4638'], ['Pink', '#d99aa0'], ['Burgundy', '#6d2a38'], ['Plum', '#5e3a55'], ['Gray', '#8c8794'], ['Black', '#2b262d'], ['Blue', '#5a7596'], ['Green', '#6d7c55']]
};

const SOURCES = {
  oil: ['Yahoo Life, layering guide', 'https://www.yahoo.com/lifestyle/science-beauty-complete-guide-skin-130000254.html'],
  water: ['Yahoo Life, does order matter', 'https://www.yahoo.com/lifestyle/much-does-order-skin-care-151956771.html'],
  layering: ['NewBeauty, layering mistakes', 'https://www.newbeauty.com/view/skin-care-layering-mistakes-to-avoid'],
  base: ['mindbodygreen, foundation pilling', 'https://mindbodygreen.com/articles/why-your-foundation-is-pilling-what-to-do-about-it'],
  match: ['Makeup.com, water vs silicone', 'https://www.makeup.com/product-and-reviews/foundation/breakdown-of-foundation-ingredients'],
  order: ['Ulta, order of makeup', 'https://www.ulta.com/discover/beauty-education/right-order-to-apply-makeup'],
  contour: ['Clinique, contour by face shape', 'https://www.clinique.com/skin-school-blog/how-to/contour-and-highlight-your-face'],
  blush: ["L'Oréal Paris, blush by face shape", 'https://www.lorealparisusa.com/beauty-magazine/makeup/face-makeup/blush-by-face-shape'],
  eyes: ['Makeup.com, eye shapes', 'https://www.makeup.com/whats-your-eye-shape'],
  twenties: ['Marie Claire UK, 1920s makeup', 'https://www.marieclaire.co.uk/beauty/make-up/1920s-make-up-beauty-tutorial-2273']
};

[TYPES, BASES].forEach(o => Object.setPrototypeOf(o, null)); // so a stray name such as "constructor" never matches

// ---- Placement by face shape and eye shape
const SHAPES = {
  oval: { l: 'Oval', contour: ['cheek', 'temple'], blush: 'oval', tell: 'Longer than wide, soft jaw',
    c: 'Under the cheekbones and lightly at the temples. You only need definition, not correction.',
    b: 'On the apples for a fresh look, or swept along the top of the cheekbone for a lifted one.' },
  round: { l: 'Round', contour: ['cheek', 'temple', 'jaw'], blush: 'round', tell: 'About as wide as long, widest at the cheeks',
    c: 'Under the cheekbones, at the temples and along the jaw, to add length.',
    b: 'Skip the apples. Sweep along the top of the cheekbones toward the temples.' },
  square: { l: 'Square', contour: ['cheek', 'temple', 'jaw'], blush: 'square', tell: 'Forehead, cheeks and jaw about equal, defined jaw',
    c: 'At the temples and the corners of the jaw to soften the angles, plus the cheekbones.',
    b: 'Round and soft on the apples, blended until there is no edge.' },
  heart: { l: 'Heart', contour: ['temple', 'cheek', 'chin'], blush: 'heart', tell: 'Widest at the temples, pointed chin',
    c: 'Along the sides of the forehead and in the cheeks, with a touch under the chin.',
    b: 'In a C shape, from the cheekbone up to just above the tail of the brow.' },
  diamond: { l: 'Diamond', contour: ['cheek', 'chin', 'jaw'], blush: 'diamond', tell: 'Prominent cheekbones, narrow forehead and chin',
    c: 'Under the cheekbones, along the jaw and at the tip of the chin.',
    b: 'On top of the cheekbones, blended out toward the ears.' },
  oblong: { l: 'Oblong', contour: ['cheek', 'jaw', 'temple'], blush: 'oblong', tell: 'Clearly longer than wide',
    c: 'Along the jaw and at the temples, with a little on the cheekbones.',
    b: 'Straight across the cheeks. A level line makes a long face look shorter.' }
};
const EYES = {
  almond: { l: 'Almond', s: 'Light on the lid, medium in the crease, deepest on the outer corner.', n: 'Almost any liner suits you. Start thin and thicken outward.' },
  round: { l: 'Round', s: 'Pull the dark shade out past the outer corner to lengthen the eye.', n: 'Line top and bottom. A dark lower waterline narrows a round eye.' },
  hooded: { l: 'Hooded', s: 'Look straight ahead and blend the crease shade slightly above your fold, so it still shows.', n: 'Keep it thin, use a waterproof formula, and draw the flick with your eyes open.' },
  monolid: { l: 'Monolid', s: 'Build a gradient: darkest at the lashes, fading up toward the brow.', n: 'Make it thick enough to see with eyes open. A nude lower waterline opens the eye.' },
  upturned: { l: 'Upturned', s: 'Add a little depth along the outer lower lid to balance the lift.', n: 'A thin line on the outer three quarters follows your natural lift.' },
  downturned: { l: 'Downturned', s: 'Keep depth on the outer corner, blend it upward and leave the center of the lid bright.', n: 'Flick up before you reach the outer corner for lift.' }
};

// ---- Looks. Colors are targets; the app swaps in the closest shade on the shelf.
const LOOKS = [
  { id: 'smoky', name: 'Smoky eye', field: '#a79fc0', words: 'smok|new year|nye|midnight|club|night out', evening: 1, eyesFirst: 1, finish: 'satin',
    brow: { style: 'arch' }, eye: { crease: '#6b5560', lid: '#8c8794', outer: '#2b262d', lower: '#3b333c', shimmer: 1, smoke: 1 },
    liner: { style: 'smudge', hex: '#17141a' }, lash: 1, blush: { hex: '#c98079', op: .4 }, contour: .5, highlight: .7,
    lip: { hex: '#b97a6e', style: 'natural', finish: 'satin' }, liplin: '#9c6157',
    key: ['foundation', 'eyeshadow', 'eyeliner', 'mascara', 'lipstick'], why: 'All the weight is on the eyes, so the lip stays nude and the cheek stays quiet.' },
  { id: 'glam', name: 'Soft glam', field: '#e9a99b', words: 'glam|wedding|date|bridal|engagement', evening: 1, finish: 'satin',
    brow: { style: 'arch' }, eye: { crease: '#a8755d', lid: '#dcae94', outer: '#6e4638', lower: '#a8755d', shimmer: 1, smoke: .55 },
    liner: { style: 'wing', hex: '#2a1b18' }, lash: .85, blush: { hex: '#de8078', op: .5 }, contour: .45, highlight: .8,
    lip: { hex: '#bd6f66', style: 'over', finish: 'satin' }, liplin: '#9c564c',
    key: ['foundation', 'concealer', 'blush', 'eyeshadow', 'mascara', 'lipstick'], why: 'Warm matte crease, light on the lid and one rosy family across cheeks and lips.' },
  { id: 'everyday', name: 'Everyday', field: '#b9cfc9', words: 'every|work|office|natural|no.?makeup|school|quick', finish: 'dewy',
    brow: { style: 'natural' }, eye: { crease: '#c19a86', lid: '#e2bfae', outer: '#b58a76', lower: null, shimmer: 0, smoke: .25 },
    liner: { style: 'none', hex: '#3a2722' }, lash: .5, blush: { hex: '#e58e86', op: .42 }, contour: 0, highlight: .4,
    lip: { hex: '#cf8078', style: 'natural', finish: 'gloss' }, liplin: null,
    key: ['concealer', 'blush', 'mascara', 'brow'], why: 'Even skin, lifted lashes and a flush. Ten minutes at most.' },
  { id: 'red', name: 'Classic red lip', field: '#e0796f', words: 'red|christmas|holiday|classic|hollywood|valentine', evening: 1, finish: 'satin',
    brow: { style: 'arch' }, eye: { crease: '#c09a86', lid: '#ead0bf', outer: '#a98270', lower: null, shimmer: 0, smoke: .25 },
    liner: { style: 'wing', hex: '#17141a' }, lash: .85, blush: { hex: '#d9807b', op: .3 }, contour: .35, highlight: .5,
    lip: { hex: '#b3132b', style: 'natural', finish: 'matte' }, liplin: '#9c1024',
    key: ['foundation', 'concealer', 'eyeliner', 'mascara', 'lipstick'], why: 'One strong feature. Clean lids and a neat wing let the lip lead.' }
];
// No longer offered on the Looks tab. Kept so that one saved earlier still opens from saved looks.
const RETIRED = [
  { id: 'twenties', name: '1920s party', field: '#d8b25c', words: '192|twent|flapper|gatsby|vintage|jazz', evening: 1, eyesFirst: 1, finish: 'matte',
    brow: { style: 'thin' }, eye: { crease: '#5d4a4a', lid: '#574b52', outer: '#33282d', lower: '#4a3d42', shimmer: 0, smoke: .9 },
    liner: { style: 'smudge', hex: '#17141a' }, lash: 1, blush: { hex: '#c9515a', op: .6, place: 'square' }, contour: 0, highlight: 0,
    lip: { hex: '#7e1226', style: 'cupid', finish: 'matte' }, liplin: '#6d1022',
    key: ['foundation', 'powder', 'blush', 'brow', 'eyeshadow', 'eyeliner', 'mascara', 'lipstick'], why: 'Thin rounded brows, kohl-rimmed eyes, round rouge and a small dark cupid’s bow on matte skin.' },
  { id: 'dewy', name: 'Glass skin', field: '#f1b9c4', words: 'glass|dewy|korean|k-?beauty|glow|fresh', finish: 'dewy',
    brow: { style: 'natural' }, eye: { crease: '#e0b3a8', lid: '#f0d3cb', outer: '#cf9d92', lower: null, shimmer: 1, smoke: .2 },
    liner: { style: 'tight', hex: '#4a3029' }, lash: .5, blush: { hex: '#f08d95', op: .42 }, contour: 0, highlight: .9,
    lip: { hex: '#d8566a', style: 'natural', finish: 'gloss' }, liplin: null,
    key: ['foundation', 'blush', 'highlighter', 'mascara', 'gloss'], why: 'Thin hydrating layers, light on the high points and a glossy tint. Go easy on powder.' },
  { id: 'mod', name: '1960s mod', field: '#8db8d6', words: '196|sixt|mod|graphic|twiggy|retro', evening: 1, finish: 'matte',
    brow: { style: 'natural' }, eye: { crease: '#4a3f45', lid: '#eef0f2', outer: '#4a3f45', lower: null, shimmer: 0, smoke: .3, cut: 1 },
    liner: { style: 'graphic', hex: '#17141a' }, lash: 1, blush: { hex: '#eda59a', op: .35 }, contour: 0, highlight: .2,
    lip: { hex: '#dda493', style: 'natural', finish: 'satin' }, liplin: null,
    key: ['foundation', 'eyeshadow', 'eyeliner', 'mascara', 'lipstick'], why: 'A pale lid, a sharp crease line, big lashes and a barely-there lip.' },
  { id: 'bronze', name: 'Bronzed', field: '#d99a5f', words: 'bronz|beach|summer|vacation|sunset|gold', finish: 'dewy',
    brow: { style: 'natural' }, eye: { crease: '#a3683f', lid: '#d79b5c', outer: '#7a4a2c', lower: '#a3683f', shimmer: 1, smoke: .5 },
    liner: { style: 'tight', hex: '#3a2318' }, lash: .8, blush: { hex: '#e07c5f', op: .42 }, contour: .3, bronzer: .5, highlight: .9,
    lip: { hex: '#c07256', style: 'natural', finish: 'gloss' }, liplin: null,
    key: ['foundation', 'bronzer', 'highlighter', 'eyeshadow', 'mascara', 'gloss'], why: 'Warmth where the sun would land, a gold lid and a glossy caramel lip.' }
];

// ---- Picks: award winners and tested favourites, with who picked them. Prices are what the source listed in US dollars.
const MC = ['Marie Claire Beauty Awards 2026', 'https://www.marieclaire.com/beauty/makeup/beauty-awards-2026-makeup-winners/'];
const TD = ['Shop TODAY Beauty Awards 2026', 'https://www.today.com/shop/best-makeup-products-beauty-awards-2026-rcna587462'];
const TS = ['Shop TODAY Beauty Awards 2026', 'https://www.today.com/shop/shop-today-beauty-awards-rcna156533'];
const PICKS = {
  cleanser: [['Youth to the People Adaptogen Supershroom Calming Cleanser', 39, 'Winner for sensitive skin', TS]],
  vitaminc: [['Pacifica Glow Baby Booster Serum', 18, 'Best vitamin C serum, at a low price', TS]],
  moisturizer: [['Versed Daily Recovery Rich Barrier Cream', 20, 'Winner for dry skin', TS]],
  sunscreen: [['Beauty of Joseon Day Dew Sunscreen', 18, 'Readers’ pick for face sunscreen', ['Marie Claire Readers’ Choice 2026', 'https://www.marieclaire.com/beauty/marie-claire-readers-choice-awards-2026/']]],
  primer: [['e.l.f. Power Grip Primer', 11, 'Picked for long wear without pilling', ['Ulta, pilling guide', 'https://www.ulta.com/discover/beauty-education/why-does-makeup-pill-separate']], ['Iconic London Underglow Blurring Primer', 34, 'Best primer: blurs with a soft glow', MC]],
  corrector: [['Sarah Creal Face Flex Color Corrector', 58, 'Best corrector for dark circles', MC]],
  foundation: [['Makeup by Mario SurrealSkin Natural Finish Foundation', 48, 'Winner for a skin-like finish', TD], ['NARS Natural Matte Longwear Foundation', 55, 'Winner for full coverage', TD]],
  concealer: [['e.l.f. Soft Glam Satin Concealer', 5, 'Best value, with high coverage', TD], ['ILIA Skin Blur Serum Concealer', 32, 'Best concealer: long wear, skincare feel', MC]],
  contour: [['Haus Labs Precision Sculpt Shaping Balm', 30, 'Best contour stick: stays put once set', TD]],
  bronzer: [['Rhode Pocket Bronze', 25, 'Best bronzer: easy to blend, eight shades', TD], ['Rare Beauty Warm Wishes Soft Matte Powder Bronzer', 30, 'Best powder bronzer: natural, never cakey', MC]],
  blush: [['Catrice Velvet Pudding Blurring Blush', 7, 'Best value cream blush', TD], ['Glossier Cloud Paint Plush Blush', 26, 'Best powder blush: long wearing', MC]],
  highlighter: [['Simihaze Beauty Lightbeam Liquid Highlighter', 28, 'Best liquid highlighter', MC], ['Kosas Shiny Objects Wet Glisten Highlighter', 34, 'Best powder highlighter: no chalky cast', MC]],
  powder: [['Laura Mercier Ultra-Blur Translucent Setting Powder', 48, 'Won at both Marie Claire and TODAY', MC]],
  brow: [['ColourPop Brow Boss Waterproof Eyebrow Pencil', 9, 'Best brow filler: fine, natural strokes', TD], ['Anastasia Beverly Hills Archibrow', 30, 'Best brow pencil: ultra-thin tip', MC]],
  eyeshadow: [['Patrick Ta Major Dimensions Eyeshadow Palette', 46, 'Best palette: strong pigment', TD], ['Makeup by Mario Ethereal Eyes Palette', 69, 'Best palette: nudes in mixed finishes', MC]],
  eyeliner: [['NYX Epic Inky Stix Eyeliner', 13, 'Best gel liner: precise and quick to dry', TD], ['Victoria Beckham Satin Kajal Liner', 35, 'Best pencil: creamy enough to smudge', MC]],
  mascara: [['Maybelline Sky Tubes Tubing Mascara', 11, 'Best tubing mascara: no flakes or smudges', TD], ['Dior Diorshow Overvolume Waterproof', 40, 'Best for volume', MC]],
  lipliner: [['Merit Signature Lip Liner', 24, 'Best lip liner: pigmented, no sharpener', TD], ['YSL Kiss Shaper Sculpting Lip Liner', 29, 'Best lip liner: resists transfer', MC]],
  lipstick: [['Maybelline Serum Lipstick', 10, 'Best value: good pigment, not chalky', TD], ['Charlotte Tilbury Matte Revolution Lipstick', 37, 'Best matte lipstick', MC]],
  gloss: [['Tarte Maracuja Juicy Lip Gloss', 27, 'Best gloss: high shine, not tacky', MC]],
  spray: [['Urban Decay All Nighter Waterproof Setting Spray', 34, 'Best waterproof spray: lasts for hours', TD], ['ONE/SIZE On ’Til Dawn Setting Spray', 34, 'Best setting spray: mattifying hold', MC]]
};

// ---- Sample shelf, shown until the first real product is saved
const SAMPLE = [
  ['cleanser', 'Gel cleanser', 'water', ['#bfe0df']], ['vitaminc', 'Vitamin C serum', 'water', ['#eeb15c']], ['serum', 'Hyaluronic serum', 'water', ['#c5dcec']],
  ['moisturizer', 'Barrier cream', 'cream', ['#f3ede6']], ['faceoil', 'Rosehip oil', 'oil', ['#d9883f']], ['retinoid', 'Retinol cream', 'cream', ['#f2dc8f']], ['sunscreen', 'SPF 50 fluid', 'cream', ['#f7c948']],
  ['primer', 'Pore-smoothing primer', 'silicone', ['#e9d2cb']], ['foundation', 'Skin tint foundation', 'water', ['#d9a982']], ['concealer', 'Satin concealer', 'cream', ['#e6bf9d']],
  ['blush', 'Rose powder blush', 'powder', ['#d9787a']], ['powder', 'Translucent powder', 'powder', ['#f1e2d3']], ['brow', 'Brow pencil', 'wax', ['#5a4034']],
  ['eyeshadow', 'Cool smoky quad', 'powder', ['#e6d6cf', '#8c8794', '#6b5560', '#2b262d']], ['mascara', 'Black mascara', 'wax', ['#17141a']],
  ['lipstick', 'Nude rose lipstick', 'wax', ['#b97a6e']], ['lipstick', 'Blue-red lipstick', 'wax', ['#b3132b']]
].map((a, i) => ({ id: 'sample' + i, type: a[0], name: a[1], brand: '', base: a[2], shades: a[3], sample: 1 }));
