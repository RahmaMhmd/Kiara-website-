document.getElementById("open-search").addEventListener("click", function() {
  window.open("SEARCH.html", "_blank", "width=500,height=500"); 
});
const images = [
  { src: "banner-image-1.jpg", title:"SOFT LEATHER JACKETS", desc:"Scelerisque duis aliquam qui lorem ipsum dolor amet, consectetur adipisicing elit." },
  { src: "banner-image-2.jpg", title:"SOFT LEATHER JACKETS", desc:"Scelerisque duis aliquam qui lorem ipsum dolor amet, consectetur adipisicing elit." },
  { src: "banner-image-3.jpg", title:"SOFT LEATHER JACKETS", desc:"Scelerisque duis aliquam qui lorem ipsum dolor amet, consectetur adipisicing elit." },
  { src: "banner-image-4.jpg", title:"SOFT LEATHER JACKETS", desc:"Scelerisque duis aliquam qui lorem ipsum dolor amet, consectetur adipisicing elit." },
  { src: "banner-image-5.jpg", title:"SOFT LEATHER JACKETS", desc:"Scelerisque duis aliquam qui lorem ipsum dolor amet, consectetur adipisicing elit." }
];

const track = document.getElementById('track');
const viewport = document.getElementById('viewport');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let visible = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--visible')) || 3;
function updateVisible(){ visible = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--visible')) || 3; }


function buildCards(){
  track.innerHTML = '';
  images.forEach((it, i) => {
    const a = document.createElement('article');
    a.className = 'card';
    a.dataset.index = i;
    a.innerHTML = `
      <div class="img-wrap"><img src="${it.src}" alt="${it.title}"></div>
      <h3 class="card-title">${it.title}</h3>
      <p class="card-desc">${it.desc}</p>
      <a class="discover" href="#top">DISCOVER NOW</a>
    `;
    track.appendChild(a);
  });
}
buildCards();
function computeStep(){
  const card = track.querySelector('.card');
  if (!card) return 0;
  const cardRect = card.getBoundingClientRect();
  const style = getComputedStyle(track);
  const gap = parseFloat(style.gap) || 0;
  return cardRect.width + gap;
}
let index = 0;
function maxIndex(){
  updateVisible();
  return Math.max(0, images.length - visible);
}
function slideTo(i){
  const step = computeStep();
  const max = maxIndex();
  if (i > max) i = 0;           
  if (i < 0) i = max;
  index = i;
  const x = - index * step;
  track.style.transform = `translateX(${x}px)`;
}
nextBtn.addEventListener('click', () => {
  slideTo(index + 1);
  flashCurrentImage();
});
prevBtn.addEventListener('click', () => {
  slideTo(index - 1);
  flashCurrentImage();
});
track.addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  if (e.target.closest('a.discover')) return;

  const img = card.querySelector('img');
  if (img){
    img.classList.add('shrink-temp');
    img.style.transition = 'transform .18s ease';
    img.style.transform = 'scale(.96)';
    setTimeout(()=> { img.style.transform = ''; img.classList.remove('shrink-temp'); }, 200);
  }
  if (e.target.classList.contains('card-title')){
    const title = e.target;
    title.classList.add('underline-on');
    setTimeout(()=> title.classList.remove('underline-on'), 900);
  }
  const clickedIndex = Number(card.dataset.index);
  const newIndex = Math.min(clickedIndex, maxIndex());
  slideTo(newIndex);
});
track.addEventListener('pointerover', (e) => {
  const title = e.target.closest('.card')?.querySelector('.card-title');
  if (!title) return;
  if (e.target === title || title.contains(e.target)){
    const card = title.closest('.card');
    card.classList.add('title-hover');
  }
});
track.addEventListener('pointerout', (e) => {
  const title = e.target.closest('.card')?.querySelector('.card-title');
  if (!title) return;
  if (e.target === title || title.contains(e.target)){
    const card = title.closest('.card');
    card.classList.remove('title-hover');
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') nextBtn.click();
  if (e.key === 'ArrowLeft') prevBtn.click();
});

let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    slideTo(index);
  }, 80);
});
function flashCurrentImage(){
  const currentCard = track.querySelector(`.card[data-index="${index}"]`);
  if (currentCard){
    const img = currentCard.querySelector('img');
    if (img){
      img.style.transition = 'transform .14s ease';
      img.style.transform = 'scale(.98)';
      setTimeout(()=> img.style.transform = '', 140);
    }
  }
}
slideTo(0);
