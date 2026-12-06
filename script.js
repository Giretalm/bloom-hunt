const data = [
  ['The Singing Giant',
    'I stand tall above the trees, and my music floats along the breeze. Find the giant that sings without a voice!',
    'Look for the tall stone tower with bells that play music.',
    'Sunflower',
    'images/flowers/sunflower.png',
    'Young sunflowers can follow the sun as it moves across the sky.',
    '#f4bd36'],
  ['The Mirror of Nature',
    'I hold the sky but never fly. Look into me and watch the clouds drift by.',
    'Find the calm water near the Singing Tower where you can see reflections.',
    'Water lily',
    'images/flowers/water-lily.png',
    'Water lily leaves float on the surface of water.',
    '#ef9ac5'],
  ['The Hidden Path',
    'Through trees and flowers, I twist and bend. Follow my trail to see what’s around the end.',
    'Explore one of the garden’s winding walking paths.',
    'Violet',
    'images/flowers/violet.png',
    'Many violets have five petals.',
    '#8866c5'],
  ['The Colorful Visitors',
    'I flutter through the garden air, with colorful wings beyond compare. Watch me dance from bloom to bloom!',
    'Look near flowering plants for an insect with beautiful wings.',
    'Zinnia',
    'images/flowers/zinnia.png',
    'Zinnias attract butterflies and other pollinators.',
    '#ed803b'],
  ['The Ancient Giants',
    'My branches stretch, my roots grow deep. Beneath my shade, the garden sleeps.',
    'Find a large tree and look up at its spreading branches.',
    'Camellia',
    'images/flowers/camellia.png',
    'Camellias are evergreen shrubs.',
    '#d94e76'],
  ['The Secret Mansion',
    'I’m a house from long ago, with gardens where beautiful flowers grow. Find my walls and step back in time.',
    'Look for the historic Mediterranean-style home called Pinewood Estate.',
    'Rose',
    'images/flowers/rose.png',
    'Rose fruits are called rose hips.',
    '#cf394b'],
  ['The Blooming Treasure',
    'I come in colors bright and bold, with petals that gently unfold. Find me growing in the sun!',
    'Search the flower beds for a blooming flower.',
    'Hibiscus',
    'images/flowers/hibiscus.png',
    'Many hibiscus flowers last only a day.',
    '#e34c46'],
  ['The Feathered Singer',
    'I have no instrument, yet I sing. Listen for my song as I spread my wings.', 'Pause near the trees and listen for birds calling.', 'Trumpet flower', '🌷', 'Tubular flowers can attract hummingbirds.', '#f08739'],
  ['The Peaceful Rest',
    'When your feet are tired from exploring the land, find a quiet place to sit and enjoy something grand.',
    'Look for a garden bench where visitors can rest and enjoy the scenery.',
    'Daisy',
    'images/flowers/daisy.png',
    'A daisy flower head contains many tiny flowers.',
    '#f5f1df'],
  ['The Rocky Guardian',
    'I’m made of stone and stand so still. You may find me near a garden or hill.',
    'Look for decorative stonework or a stone feature along the garden paths.',
    'Orchid',
    'images/flowers/orchid.png',
    'Many orchids grow on trees without taking nutrients from them.',
    '#b86ab8'],
  ['The Garden’s Tiny Workers',
    'I buzz around from flower to flower, helping plants grow with my tiny power.',
    'Watch flowering plants for a small buzzing insect collecting nectar.',
    'Lavender',
    'images/flowers/lavender.png',
    'Lavender flowers provide nectar for bees.',
    '#8c73c6'],
  ['The Highest View',
    'High above the land I stand, with beautiful views across the sand. Find the place where Florida’s hills rise high.',
    'Explore the elevated garden landscape on Iron Mountain, where Bok Tower Gardens is located.',
    'Tulip',
    'images/flowers/tulip.png',
    'Tulips grow from bulbs.',
    '#e75e92']
];
const $=id=>document.getElementById(id); const key='bloomHuntFinalV1';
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
  active = i; if (state.found.includes(i))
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
  $('plantBtn').textContent = state.spots.includes(i) ? 'View My Garden' : 'Plant Flower';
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
  $('plantMessage').textContent = pending === null ? 'Select a discovered flower from your clues to plant it.' : `Choose an empty spot for your ${data[pending][3]}.`;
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
      renderGarden(); $('plantMessage').textContent = 'Flower planted!';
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
