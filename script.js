const motion = document.querySelector('#motion');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
function pause(value) {
  document.body.classList.toggle('paused',value);
  motion.textContent = value ? '▶' : 'Ⅱ';
  motion.title = value ? 'Play animation' : 'Pause animation';
  motion.setAttribute('aria-label',motion.title);
}
pause(preference.matches);
preference.addEventListener('change',event=>pause(event.matches));
motion.onclick = ()=>pause(!document.body.classList.contains('paused'));
const filters = document.querySelectorAll('.filters button');
for (const button of filters) button.onclick = ()=>{
  for (const item of filters) item.setAttribute('aria-pressed',String(item===button));
  const tag = button.textContent;
  for (const card of document.querySelectorAll('.card')) {
    card.hidden = tag!=='All' && !card.dataset.tags.includes(tag);
  }
};
