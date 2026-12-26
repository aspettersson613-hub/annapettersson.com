// The makeup rules, each taken from a published interview, class or tutorial and credited to the artist.
// Written in our own words. None of these artists made, approved or are connected with this app.
const CREDIT = {
  marioClass: ['Mario Dedivanovic', 'Yahoo, his class with Kim Kardashian', 'https://uk.news.yahoo.com/watched-kim-kardashian-her-makeup-123707805.html'],
  marioTen: ['Mario Dedivanovic', 'Marie Claire, full face in 10 minutes', 'https://marieclaire.com/beauty/news/a24259/mario-dedivanovic-makeup-hacks'],
  marioSummer: ['Mario Dedivanovic', 'Yahoo Beauty, summer contour', 'https://www.yahoo.com/beauty/the-breakdown-mario-dedivanovics-summer-contour-124695696868.html'],
  marioLight: ['Mario Dedivanovic', 'Gulf News, class tips', 'https://gulfnews.com/entertainment/the-beauty-beat-tips-from-mario-dedivanovic-1.1964875'],
  marioGloss: ['Mario Dedivanovic', 'E! News, signature look', 'https://www.eonline.com/news/886994/kim-kardashians-makeup-artist-breaks-down-his-signature-look'],
  marioTight: ['Mario Dedivanovic', 'Who What Wear, holiday eyes', 'https://www.whowhatwear.com/beauty/makeup/mario-dedivanovic-holiday-eye-makeup-tutorial'],
  taFace: ['Patrick Ta', 'IPSY, his 8-step face', 'https://ipsy.com/blog/patrick-ta-glow-makeup-tutorial'],
  taBlush: ['Patrick Ta', 'Patrick Ta Beauty, blush placement', 'https://patrickta.com/blogs/articles/where-to-apply-blush'],
  taLast: ['Patrick Ta', 'In The Know, making makeup last', 'https://au.finance.yahoo.com/news/patrick-ta-gives-us-favorite-185647565.html'],
  taChair: ['Patrick Ta', 'Refinery29, his tutorial', 'https://refinery29.com/en-gb/patrick-ta-makeup-advice-kardashian-tutorial'],
  taParty: ['Patrick Ta', 'Who What Wear, party makeup', 'https://www.whowhatwear.com/patrick-ta-party-makeup'],
  kim: ['Kim Kardashian', 'Hola, her 10-minute routine', 'https://www.hola.com/us/beauty/20200522fncgeym9g1/kim-kardashian-makeup/'],
  mary: ['Mary Phillips', 'W Magazine, underpainting', 'https://www.wmagazine.com/beauty/underpainting-makeup-tutorial-technique-mary-phillips-interview'],
  hung: ['Hung Vanngo', 'BURO, his makeup tips', 'https://www.buro247.my/?p=11118'],
  tilBlush: ['Charlotte Tilbury', 'Blush by face shape', 'https://www.charlottetilbury.com/uk/secrets/how-to-apply-blush-to-suit-your-face-shape'],
  tilHood: ['Charlotte Tilbury', 'Who What Wear, hooded eyes', 'https://www.whowhatwear.com/beauty/makeup/eyeshadow-for-hooded-eyes'],
  tilLine: ['Charlotte Tilbury', 'MiNDFOOD, hooded eyes', 'https://www.mindfood.com/article/the-best-makeup-tips-for-hooded-eyes/'],
  til20: ['Charlotte Tilbury', '1920s makeup tutorial', 'https://www.charlottetilbury.com/secrets/history-of-makeup/20s'],
  eldridge: ['Lisa Eldridge', 'SheerLuxe, her most-asked questions', 'https://sheerluxe.com/beauty/make-up/my-most-asked-beauty-questions-lisa-eldridge'],
  dorman: ['Jamie Dorman', 'Makeup.com, choosing a primer', 'https://makeup.com/makeup-tutorials/face/silicone-vs-water-face-primers'],
  quynh: ['Mai Quynh', 'Who What Wear, eye shapes', 'https://whowhatwear.com/eye-makeup-for-your-eye-shape/slide2'],
  burton: ['Celia Burton', 'Yahoo, liner by eye shape', 'https://www.yahoo.com/lifestyle/apply-eyeliner-professional-based-eye-050900694.html'],
  elbaum: ['Jessica Elbaum', 'Yahoo, liner by eye shape', 'https://www.yahoo.com/lifestyle/apply-eyeliner-professional-based-eye-050900694.html'],
  aunique: ['Camara Aunique', 'AARP, contour by face shape', 'https://sisters.aarp.org/culture-style/beauty-fashion/easy-contouring-tips-to-balance-your-face-shape/'],
  guide: ['Makeup.com artists', 'Eye shape guide', 'https://www.makeup.com/whats-your-eye-shape'],
  mc20: ['Marie Claire UK', '1920s makeup tutorial', 'https://www.marieclaire.co.uk/beauty/make-up/1920s-make-up-beauty-tutorial-2273']
};

// Whose order to follow. A name ending in P is the powder version of that product.
const TAIL = ['lipliner', 'lipstick', 'gloss'];
const METHODS = {
  mario: { l: 'Mario', full: 'Mario Dedivanovic', c: 'marioClass', idea: 'Eyes before skin', prep: 'A good layer of moisturizer comes first.',
    why: 'He frames the eye with the brow, builds the eye, then does the skin around it. He finds the whole face comes out cleaner that way.',
    order: ['primer', 'brow', 'eyeprimer', 'eyeshadow', 'eyeliner', 'corrector', 'concealer', 'foundation', 'contour', 'bronzer', 'highlighter', 'blush', 'powder', 'contourP', 'bronzerP', 'highlighterP', 'blushP', 'mascara', ...TAIL, 'spray'] },
  patrick: { l: 'Patrick Ta', full: 'Patrick Ta', c: 'taFace', idea: 'Glow, with cream over powder', prep: 'Massage in your skincare until skin feels plump, and add lip balm now.',
    why: 'Eyeshadow first so fallout wipes away, very little powder, then cream blush stamped over powder blush and glow at the end.',
    order: ['eyeprimer', 'eyeshadow', 'eyeliner', 'primer', 'corrector', 'foundation', 'concealer', 'contour', 'bronzer', 'contourP', 'bronzerP', 'powder', 'blushP', 'blush', 'brow', 'mascara', ...TAIL, 'highlighterP', 'highlighter', 'spray'] },
  kim: { l: 'Kim K', full: 'Kim Kardashian', c: 'kim', idea: 'Base first, then bake', prep: 'Extra moisturizer, so skin still has a little slip.',
    why: 'The order she uses on herself: base and brows, a baked under-eye, cream contour, then eyes, lips, blush and highlight.',
    order: ['primer', 'corrector', 'foundation', 'brow', 'concealer', 'powder', 'contour', 'contourP', 'bronzer', 'bronzerP', 'eyeprimer', 'eyeshadow', 'mascara', 'eyeliner', ...TAIL, 'blush', 'blushP', 'highlighter', 'highlighterP', 'spray'] },
  mary: { l: 'Mary Phillips', full: 'Mary Phillips', c: 'mary', idea: 'Underpainting', prep: 'Hydrated skin, so creams melt in.',
    why: 'Contour and highlight go under the foundation, like bones under skin. It works with creams; your powders wait until after foundation. She doesn’t set an order for eyes and lips here, so the app places them last.',
    order: ['primer', 'corrector', 'contour', 'bronzer', 'concealer', 'highlighter', 'blush', 'foundation', 'powder', 'contourP', 'bronzerP', 'blushP', 'highlighterP', 'brow', 'eyeprimer', 'eyeshadow', 'eyeliner', 'mascara', ...TAIL, 'spray'] }
};
const methodOf = f => METHODS[f && f.method] ? f.method : 'mario';

// Blush by face shape: Patrick Ta's own placements in his method, Charlotte Tilbury's guide in the others.
// Neither covers every shape, so a long face uses Patrick Ta's advice throughout.
const LIFT = 'High on the cheekbones, blended up toward the temples.', ROUNDED = 'On the fullest part of the cheek, blended toward the under-eye. Keep it off the temples and above the nostrils.';
const BLUSHES = {
  ta: { oval: ['round', LIFT], round: ['round', LIFT], square: ['square', ROUNDED + ' It softens angles.'], heart: ['square', ROUNDED + ' It adds fullness.'], oblong: ['square', ROUNDED + ' It adds width.'], diamond: ['square', ROUNDED + ' It keeps cheekbones from looking sharp.'] },
  til: { oval: ['oval', 'On the apples, then up and out along the cheekbone if you want it more sculpted.'], round: ['round', 'Slightly high, on top of the apples, using the outer corner of the eye as your guide.'], square: ['square', 'Small circles on the apples, swept toward the ears. Start in line with the center of the eye, not near the nose.'], heart: ['heart', 'Start low on the apples and follow a curved U along the cheekbones to the temples.'], diamond: ['diamond', 'Stamp on top of the cheekbones and blend out toward the ears.'] }
};
const blushRule = f => { const s = SHAPES[f.shape] ? f.shape : 'oval', t = methodOf(f) !== 'patrick' && BLUSHES.til[s]; return t ? [...t, 'tilBlush'] : [...BLUSHES.ta[s], 'taBlush']; };
const blushAt = (f, place) => place || blushRule(f)[0];

// Eyes by shape: [shadow, credit, liner, credit]
const EYERULES = {
  almond: ['Light in the inner corner and lid, medium in the crease, deepest on the outer corner.', 'guide', 'Work the liner from the outer corner, starting about three quarters of the way along.', 'elbaum'],
  round: ['A smoky eye suits you. Take the dark shade along the lower waterline.', 'guide', 'Deeper tones on the top and bottom lash lines make a round eye look longer.', 'guide'],
  hooded: ['Use mattes and blend up and out, past your natural crease, checking with your eyes relaxed.', 'tilHood', 'Keep the line as thin as you can.', 'tilLine'],
  monolid: ['Pack color at the base of the lashes and diffuse it upward.', 'taChair', 'Extend the line well past the eye and exaggerate the flick.', 'burton'],
  upturned: ['Almost any shadow works. A soft wash of color balances the eye.', 'guide', 'A thin line on the outer three quarters, going up and out but not too high.', 'guide'],
  downturned: ['Follow the eye’s natural shape, with depth at the outer corner and the center of the lid left open.', 'guide', 'A wing or cat eye adds lift.', 'guide']
};

// [where, how, credit] for each product and method. '*' is used when the chosen artist has not covered it in our sources.
const RULES = {
  primer: { '*': ['Press into the center of the face', 'A thin layer, pressed in and not rubbed. He looks for one without silicone.', 'hung'], patrick: ['All over, before foundation', 'A light, hydrating primer is his first trick for makeup that lasts.', 'taLast'] },
  corrector: { '*': ['Dark areas, mainly under the eyes', 'Neutralize blue or gray tones before anything else goes on.', 'mary'] },
  foundation: { '*': ['Everywhere except under the eyes', 'Brush it on, then tap it in with a damp sponge so it melts. Leave the under-eye for concealer, and brush upward on the neck.', 'marioClass'], patrick: ['Start at the center of the face', 'Brush it on, then press it in with a clean sponge. Use less than you think and only build where you need it.', 'taFace'], kim: ['Dab all over with a brush', 'Work it over slightly dewy skin, with a smaller brush for the eyelids.', 'kim'], mary: ['Press over your contour and highlight', 'Use a sheer, light foundation on a fluffy brush, in small upward strokes. Do the highlighted areas first, then the contour. Full coverage would hide your work.', 'mary'] },
  concealer: { '*': ['Under the eyes, down the nose bridge and on the chin', 'Blend with a damp sponge, then finish with your ring finger.', 'marioTen'], patrick: ['Under the eyes, center of the forehead, nose bridge, chin', 'Go one or two shades lighter than your skin. It works like a highlighter.', 'taFace'], kim: ['Under the eyes, on the lids, beside the nose and brows', 'Blend with a sponge.', 'kim'], mary: ['Between the brows, down the nose, around the nostrils, under the eyes', 'This is your highlight, and it goes on before foundation. For extra lift, add a little right under the cheek contour.', 'mary'] },
  powder: { '*': ['Under the eyes, then a light set', 'Pat it on under the eyes, leave it 20 to 30 seconds, then sweep it away.', 'marioTen'], patrick: ['T-zone only', 'A very small amount. The rest of the face stays glowy.', 'taFace'], kim: ['Bake under the eyes', 'Press translucent powder over the concealer and let it sit while you contour.', 'kim'] },
  contour: { '*': ['Cheekbones, temples and jaw', 'For a natural look, pick only one or two of these areas.', 'marioLight'], patrick: ['Hollows of the cheeks, edge of the forehead, under the jaw', 'Push it in with an angled fluffy brush, then blend it into your foundation. He prefers cream because it blends better.', 'taFace'], kim: ['Cheeks, jawline and hairline', 'Use a cream stick, then blend with a sponge.', 'kim'], mary: ['Tail of the brow up to the temple, along the hairline, under the cheekbone, jaw', 'Brush upward. Place the cheek line higher for lift or lower for a more sculpted look.', 'mary'] },
  bronzer: { '*': ['Only around the edges of the face', 'Keep it on the perimeter to add warmth and shape.', 'hung'], mario: ['Over your contour, and in the crease of the lids', 'A matte bronzer shapes the face quickly. Sweep the same shade through the crease.', 'marioSummer'], patrick: ['Over your cream contour', 'Layer powder bronzer on top of the cream for depth.', 'taFace'] },
  blush: { '*': ['', 'Blend in light layers.', ''], patrick: ['', 'Stamp, don’t swipe.', ''] },
  highlighter: { '*': ['Cheekbones, bridge of the nose, cupid’s bow', 'Add a touch at the inner corners of the eyes and under the brow.', 'marioSummer'], patrick: ['High points of the forehead and cheeks', 'Dab cream highlighter on near the end, to bring back glow after powder.', 'taFace'], kim: ['Above the lips and along the nose', 'The last thing she adds.', 'kim'] },
  brow: { '*': ['Mostly the outer part of the brow', 'Fill, then brush through so there are no hard lines. Filling the outer half lifts the face.', 'marioTen'], patrick: ['Brush up, then fill the gaps', 'Brush the hairs up in short strokes, let them set, then fill sparse spots with pencil.', 'taFace'], thin: ['A fine arch with a long tail', 'Sketch it with a very fine pencil. No tweezing needed: flatten the lower hairs with concealer first.', 'til20'] },
  eyeprimer: { '*': ['On the lids', 'Good for oily lids, and under the eyes too, so mascara stays put.', 'eldridge'], mario: ['Instead of primer: foundation or concealer', 'He skips eye primer. Blend base onto the lids and set it with powder. If your lids are oily, a thin layer of yours is fine.', 'marioTen'] },
  eyeshadow: { '*': ['', 'Deepen the outer corner and crease first, then blend until no edge shows.', 'marioTight'], patrick: ['', 'Neutral on the lid, deeper at the outer lashes, shimmer in the center. Dust powder at an angle from the outer corner first for a sharper edge.', 'taChair'], kim: ['', 'Sweep the dark shade over the lid and under the eye, then press shimmer onto the middle with a finger.', 'kim'] },
  eyeliner: { '*': ['Top lashes, thicker toward the outside', 'Brown first, black on top, then smudge. Fill the lash roots so no skin shows through.', 'marioClass'], patrick: ['Upper and lower waterlines', 'Take it right into the inner corner for a sultry eye.', 'taChair'], kim: ['Inside the lower lid', 'Black pencil, after mascara.', 'kim'] },
  mascara: { '*': ['Start at the roots', 'Curl first, then wiggle the wand up from the base.', 'marioTen'], patrick: ['Root to tip, one eye at a time', 'Curl for no more than 10 seconds. Let the first coat dry before the second.', 'taChair'], kim: ['Root to tip', 'Curl, layer two mascaras if you have them, then separate the lashes.', 'kim'] },
  lipliner: { '*': ['Trace your lip outline', 'A pinky-nude pencil keeps lips natural but defined.', 'marioTen'], patrick: ['Start at the center, with a closed-mouth smile', 'Smiling smooths the skin. Go two or three shades darker than your lipstick, and overdraw only near the center.', 'taFace'], kim: ['Along the edge', 'Use a darker liner and soften it with your finger.', 'kim'], cupid: ['Inside your corners, high at the bow', 'Hide your lip edges with concealer, then draw an X at the center of the top lip and join it to each side.', 'mc20'] },
  lipstick: { '*': ['Fill in, then blot', 'Apply, press on a tissue, and add more if you need it.', 'taFace'], kim: ['Fill in with nude', 'Keep it inside the darker liner.', 'kim'], cupid: ['A small, rounded cupid’s bow', 'Fill a high bow and stop short of the corners. Red was the color of the era.', 'mc20'] },
  gloss: { '*': ['Over lined lips', 'Line first. It keeps gloss in place for longer.', 'marioGloss'], kim: ['Over your lipstick', 'The finishing touch on her nude lip.', 'kim'] },
  spray: { '*': ['Around the edges of the face', 'It melts powder into the skin, and the center stays matte.', 'taFace'] }
};
const LOOKBY = {
  smoky: ['marioClass', 'Layered liner, smudged and built up, is Mario Dedivanovic’s smoky eye.'], twenties: ['til20', 'Follows Charlotte Tilbury’s 1920s tutorial.'], glam: ['taFace', 'One color family on eyes, cheeks and lips is a Patrick Ta signature.'],
  everyday: ['hung', 'Hung Vanngo’s advice: strip back the base and conceal only where you need it.'], red: ['taParty', 'Brows, a red lip and highlight is Patrick Ta’s go-to party formula.'], dewy: ['taFace', 'Barely any powder and cream highlight last, the Patrick Ta way.'], bronze: ['marioSummer', 'Based on Mario Dedivanovic’s summer contour.']
};
