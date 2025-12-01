// Small utilities: reveal on scroll
const reveal = ()=>{
  document.querySelectorAll('.fade-up').forEach(el=>{
    const r = el.getBoundingClientRect();
    if(r.top < window.innerHeight - 60) el.classList.add('visible')
  })
}
window.addEventListener('scroll', reveal);
window.addEventListener('load', ()=>{reveal();setupGallery();});

// Mobile menu toggle (simple)
function toggleMenu(){
  const nav = document.querySelector('nav');
  if(nav.style.display === 'flex') nav.style.display = '';
  else nav.style.display = 'flex';
}

// Gallery lightbox
function setupGallery(){
  const imgs = document.querySelectorAll('.gallery img');
  imgs.forEach(img=>{
    img.addEventListener('click', ()=>{
      const overlay = document.createElement('div');
      overlay.style.position='fixed';
      overlay.style.inset='0';
      overlay.style.background='rgba(2,6,23,0.7)';
      overlay.style.display='flex';
      overlay.style.alignItems='center';
      overlay.style.justifyContent='center';
      overlay.style.zIndex='9999';

      const big = document.createElement('img');
      big.src = img.src;
      big.style.maxWidth='90%';
      big.style.maxHeight='90%';
      big.style.borderRadius='12px';
      overlay.appendChild(big);

      overlay.addEventListener('click', ()=>document.body.removeChild(overlay));
      document.body.appendChild(overlay);
    })
  })
}

// Contact form simulated submit
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const status = document.getElementById('formStatus');
  status.textContent = 'Mengirim...';
  setTimeout(()=>{
    status.textContent = 'Pesan berhasil dikirim. Terima kasih!';
    this.reset();
  },900);
});

// Smooth scroll for nav
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const id = this.getAttribute('href');
    if(id.length > 1){
      e.preventDefault();
      document.querySelector(id).scrollIntoView({behavior:'smooth',block:'start'});
      const nav = document.querySelector('nav');
      if(window.innerWidth < 880) nav.style.display = '';
    }
  })
});
