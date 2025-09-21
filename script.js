const slides = Array.from(document.querySelectorAll('.slide'));
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsWrap = document.getElementById('sliderDots');
let index = 0, timer; const delay = 4000; let autoPlay = true;

slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.addEventListener('click', () => goTo(i));
  dotsWrap.appendChild(b);
});
function render() {
  slides.forEach((s,i)=>s.classList.toggle('active',i===index));
  [...dotsWrap.children].forEach((d,i)=>d.classList.toggle('active',i===index));
}
function goTo(i){index=(i+slides.length)%slides.length;render();restart();}
function next(){goTo(index+1);} function prev(){goTo(index-1);}
nextBtn.addEventListener('click',next); prevBtn.addEventListener('click',prev);
function restart(){if(!autoPlay)return;clearInterval(timer);timer=setInterval(next,delay);} if(autoPlay){timer=setInterval(next,delay);} render();