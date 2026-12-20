const viewer = document.querySelector('.viewer');
const items = [...viewer.querySelectorAll('figure')];
const modal = viewer.querySelector('dialog');
const large = modal.querySelector('img');
const slides = viewer.classList.contains('slides');
let current = 0;
function display(index) {
  current = (index + items.length) % items.length;
  if (slides) items.forEach((item,i) => item.hidden = i !== current);
  const active = items[current].querySelector('img');
  if (modal.open) {
    large.src = active.src;
    large.alt = active.alt;
  }
  viewer.querySelectorAll('output').forEach(out => {
    out.textContent = (slides ? 'Slide ' : 'Photo ') + (current+1) + ' of ' + items.length;
    out.setAttribute('aria-label',out.textContent + '. ' + active.alt);
  });
}
items.forEach((item,i) => item.querySelector('a').onclick = event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  modal.showModal();
  display(i);
});
viewer.querySelectorAll('[data-step]').forEach(btn => {
  btn.onclick = () => display(current + Number(btn.dataset.step));
});
modal.querySelector('.close').onclick = () => {
  modal.close();
  if(slides) items[current].querySelector('a').focus();
};
viewer.addEventListener('keydown',event => {
  if (!slides && !modal.open) return;
  if (['ArrowLeft','ArrowRight'].includes(event.key)) {
    event.preventDefault();
    const onImage = event.target.matches('a');
    display(current + (event.key === 'ArrowLeft' ? -1 : 1));
    if (onImage) items[current].querySelector('a').focus();
  }
});
display(0);
if (slides) viewer.querySelector('nav').hidden = false;
