const motion = document.querySelector('#motion');
if (motion) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  function pause(value) {
    document.body.classList.toggle('playing', !value);
    motion.textContent = value ? '▶' : 'Ⅱ';
    motion.title = value ? 'Play train animation' : 'Pause train animation';
    motion.setAttribute('aria-label', motion.title);
  }
  pause(preference.matches);
  motion.hidden = false;
  preference.addEventListener('change', event => pause(event.matches));
  motion.onclick = () => pause(document.body.classList.contains('playing'));
}
const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  const buttons = filters.querySelectorAll('button');
  const cards = document.querySelectorAll('.card');
  for (const button of buttons) button.onclick = () => {
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    const tag = button.textContent;
    let total = 0;
    for (const card of cards) {
      card.hidden = tag !== 'All' && !card.dataset.tags.includes(tag);
      if (!card.hidden) total++;
    }
    document.querySelector('#count').textContent =
      total + ' projects · Each project opens in a new tab.';
  };
}
function followSection() {
  const id = location.hash.slice(1);
  const legacy = {projects:'projects.html',experience:'experience.html',skills:'skills.html'};
  if (motion && Object.hasOwn(legacy,id)) location.replace(legacy[id]);
  const target = document.getElementById(id);
  if (target instanceof HTMLDetailsElement) target.open = true;
}
followSection();
window.addEventListener('hashchange',followSection);
