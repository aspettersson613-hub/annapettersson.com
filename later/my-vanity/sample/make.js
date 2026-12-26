// The sample notice and the "make your own" panel
const MAKE={
 "lead": "The products on this shelf are made up, so you can see it working. Try anything: nothing you change is saved.",
 "steps": [
  [
   "Paste the prompt",
   "Start a new chat in Claude, paste it in, and send."
  ],
  [
   "Photograph your products",
   "Lay them out with the labels facing you, in good light."
  ],
  [
   "Make it yours",
   "Ask Claude for new looks, different colors or anything else you want."
  ]
 ],
 "prompt": "Build me a makeup and skincare organizer called \"My Vanity\" as an interactive artifact. Think of a digital closet, but for beauty: it knows what I own, puts it in the right order, and builds looks from it. Build a complete first version before asking me anything, then tell me what I can change.\n\nWHAT IT NEEDS\n- Claude inside the page, able to look at photos and search the web.\n- Private storage in my Claude account for my shelf, my looks and my face settings. Each person who opens the page sees only their own.\n- My face photo stays in my browser. Send it to Claude only when I add it, to find my features, and tell me that before I choose one. Never save it with my shelf.\n- Start with a sample shelf of about 17 unbranded products so I can look around. Label it clearly as a sample, and clear it when I add my first real product.\n\nTHE PAGES (navigation along the bottom)\n\n1. Looks\n- A large face at the top wearing the chosen look, with the look's name and one sentence on what makes it work.\n- Four ready-made looks: smoky eye, soft glam, everyday and classic red lip.\n- A box to describe any look, which Claude then designs.\n- A switch between \"With what I own\" and \"With everything\", so I can compare my version with the full look.\n- My products for the look, in order. Choose the closest shade I own. If it isn't a good match, say so. If I'm missing something, suggest a stand-in from my shelf where one would work, such as a lipstick used as blush.\n- A full-screen, step-by-step mode: one product at a time, where it goes, how to apply it, and the face building up as I go.\n- Save the looks I like.\n\n2. Routine\n- Three tabs: morning skincare, night skincare and makeup.\n- Line my products up in order, with one plain sentence on why each goes where it does. Thin, water-based layers go first, oils go last at night, and sunscreen is the last step every morning.\n- Warn me about likely problems: silicone primer under water-based foundation can pill, and an exfoliating acid and a retinoid should take turns on different nights. Remind me about sunscreen if I don't own one.\n\n3. Shelf\n- Add products from one or more photos, up to 15 at a time. List each one's name, brand, type, shade and formula base, and let me correct the list before it saves.\n- Never guess a shade in silence. If the label can't be read, ask me one short question at a time, let me tap the closest color, and let me skip it.\n- Let me add by hand, edit, delete, and filter by skincare, face, eyes and lips.\n- Show my own product photo when there is one, and a simple drawing of the packaging when there isn't.\n\n4. My face\n- Use a photo or set my features by hand: face shape, eye shape and spacing, brows, lips, nose, undertone, skin, hair and eye color.\n- Show where contour, blush, highlight, liner and brows go on my features, and let me tap an area for advice.\n- Let me see looks on my own photo, with a slider for how strong the makeup is and dots I can drag if the placement is off. Also offer drawn styles: a portrait, an artist's chart, a flat color map and close-ups.\n- Describe only features that matter for makeup placement. Never comment on attractiveness, age, ethnicity or health.\n\n5. What if\n- Work out which single product would complete the most looks, using what I already own, and show that number large.\n- Name the type, formula and shades to look for. Let me ask Claude to search current reviews for three options at different prices, each with its source link.\n- If I don't need anything, say so.\n\nRULES THAT MATTER\n- Base the order and technique advice on published sources and link to them. Don't suggest that any artist or brand is involved.\n- Keep skincare advice general. Say that retinoids aren't for use in pregnancy, and send me to a doctor for reactions, prescriptions or skin conditions.\n- Be honest about uncertainty. Never invent a product, price, review or link.\n- If something fails, keep what I've added and explain it in plain words.\n\nTHE LOOK\n- Bold, flat color panels with a different color for each look and page: lilac, golden yellow, coral, sky blue and sage, on white with near-black text.\n- A well-drawn face with believable shading, and neat drawings of the products.\n- Large rounded buttons, one friendly sans-serif typeface, light and dark mode, and a layout made for a phone first. No emoji.",
 "more": "https://claude.ai/artifact/8SGid7Re95GLyRaws685gr#my-vanity",
 "name": "My Vanity"
};
const MAKECSS=`--mk:#1d1418;--mkt:#fff;--mkb:#8eb8d6;--mkbt:#1d1418;--mkr:30px`;
{
const e=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const st=document.createElement('style');
st.textContent=`:root{${MAKECSS}}
#mk{background:var(--mk);color:var(--mkt)}#mk>div{max-width:1240px;margin:auto;padding:14px 16px;display:flex;flex-wrap:wrap;gap:10px 28px;align-items:center}#mk p{margin:0;flex:1 1 320px;max-width:none;font-size:16px;line-height:1.45}
.mkbtn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border-radius:var(--mkr);background:var(--mkb);color:var(--mkbt);font-weight:600;flex:none}
#mkd{color:#1b1518;background:#fff;color-scheme:light;border:0;border-radius:22px;padding:26px;width:min(680px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 32px);overflow:auto;margin:auto}#mkd::backdrop{background:#000a}
#mkd h2{font-size:28px;margin:0 60px 8px 0}#mkd p{margin:0 0 14px;max-width:62ch}#mkd ol{margin:0 0 18px;padding-inline-start:22px}#mkd li{padding:4px 0}
#mkd pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.5 inherit;font-family:inherit;background:#f4f1f2;padding:16px;max-height:240px;overflow:auto;margin:0 0 16px}
#mkd .mkrow{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center}#mkd .mkbtn{background:var(--mk);color:var(--mkt)}#mkx{position:absolute;top:18px;inset-inline-end:18px;min-height:44px;padding:0 8px;font-weight:600;text-decoration:underline;text-underline-offset:3px}#mkd a{font-weight:600;min-height:44px;display:inline-flex;align-items:center}`;
document.head.append(st);
const b=document.createElement('aside');b.id='mk';b.setAttribute('aria-label','About this sample');
b.innerHTML=`<div><p><b>This is a sample.</b> ${e(MAKE.lead)} Want your own? Copy the prompt and Claude will build it for you.</p><button class="mkbtn" type="button" data-make>Copy the prompt</button></div>`;
document.body.prepend(b);
const d=document.createElement('dialog');d.id='mkd';d.setAttribute('aria-labelledby','mkh');
d.innerHTML=`<button type="button" id="mkx">Close</button><h2 id="mkh">Make your own</h2><p>This prompt asks Claude to build you a ${e(MAKE.name)} like this one, for your own life.</p><ol>${MAKE.steps.map(([a,c])=>`<li><b>${e(a)}.</b> ${e(c)}</li>`).join('')}</ol><pre id="mkp" tabindex="0" aria-label="The prompt"></pre><div class="mkrow"><button type="button" class="mkbtn" id="mkc">Copy the prompt</button><a href="${MAKE.more}" target="_blank" rel="noopener">Read the story behind it</a></div><p id="mks" role="status" style="margin:10px 0 0"></p>`;
document.body.append(d);
const $=i=>document.getElementById(i);$('mkp').textContent=MAKE.prompt;
async function copy(){
  let ok=false;try{await navigator.clipboard.writeText(MAKE.prompt);ok=true}catch{}
  if(!ok){const r=document.createRange();r.selectNodeContents($('mkp'));const s=getSelection();s.removeAllRanges();s.addRange(r);try{ok=document.execCommand('copy')}catch{}}
  $('mks').textContent=ok?'Copied. Paste it into a new chat with Claude.':'The prompt is selected. Press Ctrl+C or Cmd+C, or hold and choose Copy.';
}
addEventListener('click',x=>{const t=x.target.closest('[data-make]');if(!t)return;$('mks').textContent='';d.showModal();copy()});
$('mkc').onclick=copy;$('mkx').onclick=()=>d.close();d.addEventListener('click',x=>{if(x.target===d)d.close()});
}
