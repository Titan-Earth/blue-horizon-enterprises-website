document.addEventListener('DOMContentLoaded',()=>{

  // Mobile menu toggle
  const mobileBtn = document.querySelector('.mobile-menu');
  if(mobileBtn){
    mobileBtn.addEventListener('click', ()=> {
      const nav = document.querySelector('.main-nav');
      const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!expanded));
      if(nav) nav.style.display = expanded ? 'none' : 'flex';
    });
  }

  // Simple fade-in on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e => {
      if(e.isIntersecting) e.target.classList.add('inview');
    });
  }, {threshold:0.12});
  document.querySelectorAll('section').forEach(s => io.observe(s));

});
