// My Vanity, taken off the website for now. To bring it back: put this entry back in portfolio/tools.js,
// the img/ files back in portfolio/img (share-vanity.png in extra/img), sample/ back in samples/vanity,
// and "vanity" back in build.py (see the git history).
{
  id: 'my-vanity',
  name: 'My Vanity',
  kind: 'Claude artifact',
  photo: 'img/photo-lake.webp',
  line: 'A digital closet, but for makeup and skincare.',
  ask: 'What can I create with what I own?',
  gain: 'Take the guesswork out of getting ready. Photograph what you own, then follow a look step by step, with every product in order.',
  value: 'Less time deciding, less money on things you don’t need. My Vanity organizes what you own and tells you what to use, in what order.',
  helps: ['Add up to 15 products from a single photo', 'Follow each routine and look one step at a time', 'Check if a new product is worth it before you buy'],
  icon: '<img src="img/vanity-icon.svg" alt="">',
  shots: [['img/vanity-d.webp', 'Looks', 'A smoky eye on a drawn face, with other looks below'], ['img/vanity-routine.webp', 'Routine', 'A morning skincare routine in order'], ['img/vanity-shelf.webp', 'Shelf', 'Every product on the shelf'], ['img/vanity-face.webp', 'My face', 'A map of where makeup goes']],
  sample: 'Shown with example entries.',
  link: 'https://claude.ai/artifact/AHcVscv95eNB7aEjbyV4QM', linkText: 'Try the sample',
  inspiration: [
    'There are apps that show you everything in your closet and help you put an outfit together. I wanted the same thing for my makeup and skincare.',
    'Most looks start with a shopping list. I wanted to start with what’s already on my shelf.'
  ],
  purpose: [
    'My Vanity helps you use what you own. Photograph your products and it sorts them, puts them in the right order, and turns them into looks you can follow step by step.',
    'If something is missing, it shows you which one product would make the biggest difference.'
  ],
  does: [
    ['Your shelf', 'Every product in one place, with its type, shade and formula.'],
    ['The right order', 'Morning, night and makeup routines, with a reason for each step and a warning when two products may clash.'],
    ['Step-by-step looks', 'Four ready-made looks, from everyday to a smoky eye, built from the products on your shelf.'],
    ['What if', 'See how many looks one new product would complete before you buy it.']
  ],
  ai: [
    ['Reads your products', 'Take a photo of up to 15 products at once. Claude names and sorts them, and you check the list before it saves.'],
    ['Maps your face', 'Finds your features in a photo, so placement is drawn for you.'],
    ['Creates any look', 'Describe what you’re after, and Claude designs it.'],
    ['Searches reviews', 'Looks up current options at different prices when you do want to buy.']
  ],
  note: 'Shades and placement are Claude’s best estimate, so check them in person. The skincare tips are general information, not medical advice.',
  steps: [
    ['Paste the prompt', 'Start a new chat in Claude, paste it in, and send.'],
    ['Photograph your products', 'Lay them out with the labels facing you, in good light.'],
    ['Make it yours', 'Ask Claude for new looks, different colors or anything else you want.']
  ],
  prompt: `Build me a makeup and skincare organizer called "My Vanity" as an interactive artifact. Think of a digital closet, but for beauty: it knows what I own, puts it in the right order, and builds looks from it. Build a complete first version before asking me anything, then tell me what I can change.

WHAT IT NEEDS
- Claude inside the page, able to look at photos and search the web.
- Private storage in my Claude account for my shelf, my looks and my face settings. Each person who opens the page sees only their own.
- My face photo stays in my browser. Send it to Claude only when I add it, to find my features, and tell me that before I choose one. Never save it with my shelf.
- Start with a sample shelf of about 17 unbranded products so I can look around. Label it clearly as a sample, and clear it when I add my first real product.

THE PAGES (navigation along the bottom)

1. Looks
- A large face at the top wearing the chosen look, with the look's name and one sentence on what makes it work.
- Four ready-made looks: smoky eye, soft glam, everyday and classic red lip.
- A box to describe any look, which Claude then designs.
- A switch between "With what I own" and "With everything", so I can compare my version with the full look.
- My products for the look, in order. Choose the closest shade I own. If it isn't a good match, say so. If I'm missing something, suggest a stand-in from my shelf where one would work, such as a lipstick used as blush.
- A full-screen, step-by-step mode: one product at a time, where it goes, how to apply it, and the face building up as I go.
- Save the looks I like.

2. Routine
- Three tabs: morning skincare, night skincare and makeup.
- Line my products up in order, with one plain sentence on why each goes where it does. Thin, water-based layers go first, oils go last at night, and sunscreen is the last step every morning.
- Warn me about likely problems: silicone primer under water-based foundation can pill, and an exfoliating acid and a retinoid should take turns on different nights. Remind me about sunscreen if I don't own one.

3. Shelf
- Add products from one or more photos, up to 15 at a time. List each one's name, brand, type, shade and formula base, and let me correct the list before it saves.
- Never guess a shade in silence. If the label can't be read, ask me one short question at a time, let me tap the closest color, and let me skip it.
- Let me add by hand, edit, delete, and filter by skincare, face, eyes and lips.
- Show my own product photo when there is one, and a simple drawing of the packaging when there isn't.

4. My face
- Use a photo or set my features by hand: face shape, eye shape and spacing, brows, lips, nose, undertone, skin, hair and eye color.
- Show where contour, blush, highlight, liner and brows go on my features, and let me tap an area for advice.
- Let me see looks on my own photo, with a slider for how strong the makeup is and dots I can drag if the placement is off. Also offer drawn styles: a portrait, an artist's chart, a flat color map and close-ups.
- Describe only features that matter for makeup placement. Never comment on attractiveness, age, ethnicity or health.

5. What if
- Work out which single product would complete the most looks, using what I already own, and show that number large.
- Name the type, formula and shades to look for. Let me ask Claude to search current reviews for three options at different prices, each with its source link.
- If I don't need anything, say so.

RULES THAT MATTER
- Base the order and technique advice on published sources and link to them. Don't suggest that any artist or brand is involved.
- Keep skincare advice general. Say that retinoids aren't for use in pregnancy, and send me to a doctor for reactions, prescriptions or skin conditions.
- Be honest about uncertainty. Never invent a product, price, review or link.
- If something fails, keep what I've added and explain it in plain words.

THE LOOK
- Bold, flat color panels with a different color for each look and page: lilac, golden yellow, coral, sky blue and sage, on white with near-black text.
- A well-drawn face with believable shading, and neat drawings of the products.
- Large rounded buttons, one friendly sans-serif typeface, light and dark mode, and a layout made for a phone first. No emoji.`
}
