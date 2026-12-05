let current=0;const images=Array.from({length:20},(_,i)=>`assets/fotos/foto-${String(i+1).padStart(2,'0')}.jpg`);const gallery=document.querySelector('#gallery');images.forEach((src,i)=>{const b=document.createElement('button');b.className='gallery-item reveal';b.setAttribute('aria-label',`Abrir recuerdo ${i+1}`);b.innerHTML=`<img src="${src}" loading="lazy" alt="Nuestro recuerdo ${i+1}"><span>RECUERDO ${String(i+1).padStart(2,'0')} ↗</span>`;b.onclick=()=>show(i);gallery.append(b)});function show(i){current=(i+images.length)%images.length;document.querySelector('#lightbox-image').src=images[current];document.querySelector('#lightbox-count').textContent=`${current+1} / ${images.length}`;document.querySelector('#lightbox').classList.add('open');document.body.classList.add('locked')}function close(){document.querySelector('#lightbox').classList.remove('open');document.body.classList.remove('locked')}document.querySelector('#lightbox-close').onclick=close;document.querySelector('#prev').onclick=()=>show(current-1);document.querySelector('#next').onclick=()=>show(current+1);document.querySelector('#lightbox').onclick=e=>{if(e.target.id==='lightbox')close()};document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();document.querySelector('#letter-close').click()}if(document.querySelector('#lightbox').classList.contains('open')){if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)}});
// NAVEGACIÓN TÁCTIL DE FOTOGRAFÍAS

let touchStartX = 0;
let touchStartY = 0;

const galeriaTactil = document.querySelector('#lightbox');

galeriaTactil.addEventListener('touchstart', e => {

    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;

}, { passive: true });

galeriaTactil.addEventListener('touchend', e => {

    const touchEndX = e.changedTouches[0].screenX;
    const touchEndY = e.changedTouches[0].screenY;

    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;

    if (Math.abs(diffX) > Math.abs(diffY)) {

        if (diffX > 50) {
            show(current + 1);
        }

        if (diffX < -50) {
            show(current - 1);
        }

    }

}, { passive: true });