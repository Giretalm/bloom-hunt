const data = [
  ['The Singing Giant',
    'I stand tall above the trees, and my music floats along the breeze. Find the giant that sings without a voice!',
    'Look for the tall stone tower with bells that play music.',
    'Singing Tower',
    'images/rewards/singing-tower.png',
    'The Singing Tower is 205 feet tall and contains a carillon with 60 bells.',
    '#f4bd36'],
  ['The Mirror of Nature',
    'I hold the sky but never fly. Look into me and watch the clouds drift by.',
    'Find the calm water near the Singing Tower where you can see reflections.',
    'Reflection Pool',
    'images/rewards/reflection-pool.png',
    'Still water acts like a natural mirror, reflecting light from the objects around it.',
    '#ef9ac5'],
  ['A Splash of Spring',
    'In shades of pink, white, and red, my colorful blossoms spread. I grow in clusters for all to see, bringing springtime beauty beneath the trees.',
    'Look for a flowering shrub with clusters of colorful, funnel-shaped blossoms.',
    'Azalea',
    'images/rewards/azalea.png',
    'Azaleas belong to the rhododendron family, and many varieties bloom in spring.',
    '#8866c5'],
  ['The Rainbow Blooms',
    'I wear bright colors in the sun, attracting butterflies one by one. With layers of petals arranged just right, I make the garden colorful and bright.',
    'Look for colorful, daisy-like flowers growing on upright stems in sunny areas.',
    'Zinnia',
    'images/rewards/zinnia.png',
    'Zinnias attract butterflies, bees, and other helpful pollinators.',
    '#ed803b'],
  ['The Ancient Giants',
    'My branches stretch, my roots grow deep. Beneath my shade, the garden sleeps.',
    'Find a large tree and look up at its spreading branches.',
    'Oak Tree',
    'images/rewards/oak-tree.png',
    'Some oak trees can live for hundreds of years, providing food and shelter for wildlife.',
    '#d94e76'],
  ['The Secret Mansion',
    'I’m a house from long ago, with gardens where beautiful flowers grow. Find my walls and step back in time.',
    'Look for the historic Mediterranean-style home called Pinewood Estate.',
    'El Retiro Mansion',
    'images/rewards/el-retiro.png',
    'El Retiro was built in the 1930s and features Mediterranean-style architecture.',
    '#cf394b'],
  ['The Blooming Treasure',
    'I come in colors bright and bold, with petals that gently unfold. Find me growing in the sun!',
    'Search the flower beds for a blooming flower.',
    'Hibiscus',
    'images/rewards/hibiscus.png',
    'Many hibiscus flowers last only a day.',
    '#e34c46'],
  ['The Morning Trumpet',
    'I greet the morning with petals wide, climbing and twisting from side to side. My trumpet shape welcomes the morning light, but later I may close up tight.',
    'Look for a climbing vine with trumpet-shaped flowers that often open early in the morning.',
    'Morning Glory',
    'images/rewards/morning-glory.png',
    'Many morning glory flowers open in the morning and close later in the day.',
    '#f08739'],
  ['The Peaceful Rest',
    'When your feet are tired from exploring the land, find a quiet place to sit and enjoy something grand.',
    'Look for a garden bench where visitors can rest and enjoy the scenery.',
    'Garden Bench',
    'images/rewards/bench.png',
    'Taking quiet breaks in nature can help you relax and notice wildlife you might otherwise miss.',
    '#f5f1df'],
  ['The Elegant Beauty',
    'With graceful petals and colors rare, I bring a touch of beauty everywhere. Some of my family grow high in trees, enjoying the sunlight and gentle breeze.',
    'Look for a flower with uniquely shaped petals and a distinctive central lip.',
    'Orchid',
    'images/rewards/orchid.png',
    'Many orchids grow on trees without taking nutrients from them.',
    '#b86ab8'],
  ['The Fragrant Wonder',
    'My tiny purple flowers stand in rows, and a lovely fragrance follows wherever I grow. Bees come to visit me in the sun, collecting nectar one by one.',
    'Look for slender stems topped with clusters of small purple flowers and a pleasant fragrance.',
    'Lavender',
    'images/rewards/lavender.png',
    'Lavender is known for its fragrance and provides nectar for bees and other pollinators.',
    '#8c73c6'],
  ['The Sunshine Giant',
    'With golden petals and a face so bright, I reach toward the warm sunlight. I stand up tall for all to see, like a little sun smiling back at me.',
    'Look for a tall flower with bright yellow petals surrounding a large, dark center.',
    'Sunflower',
    'images/rewards/sunflower.png',
    'Sunflowers follow the sun throughout the day.',
    '#e75e92']
];
const $=id=>document.getElementById(id); const key='bloomHuntFinalV2';
let state={found:[],spots:Array(12).fill(null)}, active=0, pending=null;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && Array.isArray(saved.found) && saved.spots?.length === 12) state = saved;
} catch (e) { }
function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) { alert('Progress could not be saved in this browser.'); }
}
function show(id)
{
  document.querySelectorAll('main section').forEach(s => s.hidden = s.id !== id); window.scrollTo(0, 0);
  const h = $(id).querySelector('h1'); h.tabIndex = -1; h.focus();
}
function list()
{
  $('progress').textContent = `${state.found.length} of 12 discovered · ${state.spots.filter(x => x !== null)
    .length} planted`; $('clueList').replaceChildren(); data.forEach((d, i) => {
      const b = document.createElement('button'); b.className = 'clue';
      const title = document.createElement('strong'); title.textContent = `${i + 1}. ${d[0]}`;
      const desc = document.createElement('span'); desc.textContent = state.spots.includes(i) ? '✓ Planted' : state.found.includes(i) ? '✓ Discovered — ready to plant' : d[1]; b.append(title, desc); b.onclick = () => openClue(i); $('clueList').append(b);
    }); show('clues');
}
function openClue(i)
{
  active = i;
  $('findBtn').hidden = i >= 3;
  if (state.found.includes(i))
  { reveal(i); return; } $('clueTitle').textContent = data[i][0];
  $('clueText').textContent = data[i][1];
  $('hintText').textContent = data[i][2];
  $('hintText').hidden = true; $('hintBtn').textContent = 'Show Hint';
  $('hintBtn').setAttribute('aria-expanded', 'false'); show('detail');
}
function discover(i)
{ if (!state.found.includes(i)) { state.found.push(i); save(); } reveal(i); }
function reveal(i)
{
  active = i;
  const d = data[i];
  $('flower').innerHTML = `<img src="${d[4]}" alt="${d[3]}" class="flowerImage">`;
  $('flowerName').textContent = d[3];
  $('fact').textContent = d[5];
  $('plantBtn').textContent = state.spots.includes(i) ? 'View My Garden' : 'Add to My Garden';
  show('reveal');
}
function garden(i = null)
{
  pending = i !== null && state.found.includes(i) && !state.spots.includes(i) ? i : null;
  renderGarden(); show('gardenScreen');
}
function renderGarden()
{
  $('gardenCount').textContent = `${state.spots.filter(x => x !== null).length} of 12 spots planted`;
  $('plantMessage').textContent = pending === null ? 'Select a discovered treasure from your clues to add it to your garden.' : `Choose an empty spot for your ${data[pending][3]}.`;
  $('gardenGrid').replaceChildren();
  state.spots.forEach((v, i) => {
    const b = document.createElement('button');
    b.className = 'spot';
    
if (v === null) {
    b.textContent = '+';
} else {
    b.innerHTML = `<img src="${data[v][4]}" alt="${data[v][3]}" class="gardenFlower">`;
}

    b.setAttribute('aria-label', `Spot ${i + 1}: ${v === null ? 'empty' : data[v][3]}`);
    b.disabled = v !== null || pending === null;
    b.onclick = () => {
      if (pending === null || state.spots[i] !== null || state.spots.includes(pending)) return;
      state.spots[i] = pending; pending = null; save();
      renderGarden(); $('plantMessage').textContent = 'Treasure added to your garden!';
      if (state.spots.every(x => x !== null)) show('complete');
    }; $('gardenGrid').append(b);
  });
}
$('startBtn').onclick = list;
$('homeBtn').onclick = () => show('welcome');
$('gardenBtn').onclick = () => garden();
$('viewGarden').onclick = () => garden();
document.querySelectorAll('[data-back]').forEach(b => b.onclick = list);
$('hintBtn').onclick = () => {
  const hidden = !$('hintText').hidden;
  $('hintText').hidden = hidden; $('hintBtn').textContent = hidden ? 'Show Hint' : 'Hide Hint';
  $('hintBtn').setAttribute('aria-expanded', String(!hidden));
};
$('findBtn').onclick = () => { location.href = `ar.html?clue=${active}&color=${encodeURIComponent(data[active][6])}`; };
$('manualBtn').onclick = () => { if (confirm('Confirm that you found the clue location without using AR.')) discover(active); };
$('plantBtn').onclick = () => garden(active);
$('resetBtn').onclick = () => {
  if (confirm('Erase all saved flowers and clues?')) {
    state = {
      found: [],
      spots: Array(12).fill(null)
    }; save(); show('welcome');
  }
};
const params = new URLSearchParams(location.search);
if (params.has('found') || params.has('back')) {
  const i = Number(params.get(params.has('found') ? 'found' : 'back'));
  history.replaceState(null, '', location.pathname);
  if (Number.isInteger(i) && i >= 0 && i < data.length) {
    if (params.has('found')) discover(i); else openClue(i);
  }
}
