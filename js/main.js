const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
$('#enter').addEventListener('click',()=>{sessionStorage.setItem('mila-entered','1');$('#intro').classList.add('dismissed');document.body.classList.remove('locked');burst(25)});if(!sessionStorage.getItem('mila-entered'))document.body.classList.add('locked');else $('#intro').classList.add('dismissed');
const timeline=$('#timeline');moments.forEach(([date,title,desc,img],i)=>{const el=document.createElement('article');el.className='moment reveal';el.innerHTML=`<div class="moment-image"><img src="assets/fotos/${img}" loading="lazy" alt="${title}"></div><div class="moment-text"><span class="moment-number">0${i+1} <span>✦</span> ${date}</span><h3>${title}</h3><p>${desc}</p></div>`;timeline.append(el)});
Object.entries(songs).forEach(([artist,list])=>{const target=$$('[data-artist]').find(el=>el.dataset.artist===artist);list.forEach(([title,by],i)=>{const a=document.createElement('a');a.className='track';a.href='https://www.youtube.com/results?search_query='+encodeURIComponent(artist+' '+title+' official');a.target='_blank';a.rel='noopener noreferrer';a.innerHTML=`<span class="track-no">0${i+1}</span><span class="track-play">▶</span><span class="track-title"><strong>${title}</strong><small>${by}</small></span><span class="track-arrow">↗</span>`;target.append(a)})});
letters.forEach(([title],i)=>{const b=document.createElement('button');b.className='envelope reveal';b.innerHTML=`<span class="envelope-no">CARTA 0${i+1}</span><span class="envelope-icon">✉</span><strong>${title}</strong><span class="envelope-cta">Abrir carta ↗</span>`;b.onclick=()=>{$('#letter-title').textContent=letters[i][0];$('#letter-text').textContent=letters[i][1];$('#letter-modal').classList.add('open');document.body.classList.add('locked')};$('#envelopes').append(b)});
$('#letter-close').onclick=()=>{$('#letter-modal').classList.remove('open');document.body.classList.remove('locked')};$('#letter-modal').onclick=e=>{if(e.target.id==='letter-modal')$('#letter-close').click()};
for(let i=1;i<=6;i++){const el=document.createElement('div');el.className='video-card reveal';el.innerHTML=`<video src="assets/videos/video-${String(i).padStart(2,'0')}.mp4" controls playsinline preload="metadata"></video><span>RECUERDO 0${i}</span>`;$('#videos').append(el)}
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.09});$$('.reveal').forEach(el=>obs.observe(el));
function updateCounter(){let diff=Math.max(0,Date.now()-new Date('2026-09-07T00:00:00-03:00').getTime());let v=[Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60];['days','hours','minutes','seconds'].forEach((id,i)=>$('#'+id).textContent=String(v[i]).padStart(2,'0'))}updateCounter();setInterval(updateCounter,1000);
window.addEventListener('scroll',()=>{$('#progress').style.width=(100*scrollY/(document.documentElement.scrollHeight-innerHeight))+'%'},{passive:true});
for(let i=0;i<45;i++){const s=document.createElement('span');s.className='star';s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.animationDelay=Math.random()*6+'s';$('#stars').append(s)}
// CORRECCIÓN DE ELEMENTOS INVISIBLES

document.addEventListener('DOMContentLoaded', () => {

    const elementos = document.querySelectorAll('.reveal');

    if (window.innerWidth <= 800 ||
        !('IntersectionObserver' in window)) {

        elementos.forEach(el => {
            el.classList.add('visible');
        });

        return;
    }

    const nuevoObservador = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                nuevoObservador.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.01,
        rootMargin: '0px 0px 60px 0px'
    });

    elementos.forEach(el => nuevoObservador.observe(el));

});