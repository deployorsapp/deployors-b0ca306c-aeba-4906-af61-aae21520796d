
document.documentElement.classList.add('js');
(function(){
  const views = document.querySelectorAll('[data-view]');
  function showView(name){
    views.forEach(v=>{
      if(v.getAttribute('data-view')===name) v.classList.add('active');
      else v.classList.remove('active');
    });
    window.scrollTo({top:0,behavior:'smooth'});
  }
  document.querySelectorAll('[data-view-link]').forEach(link=>{
    link.addEventListener('click',(e)=>{
      e.preventDefault();
      showView(link.getAttribute('data-view-link'));
    });
  });
  document.querySelectorAll('[data-nav-home]').forEach(link=>{
    link.addEventListener('click',(e)=>{
      e.preventDefault();
      showView('home');
    });
  });
  document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click',(e)=>{
      const targetId = anchor.getAttribute('href').slice(1);
      if(!targetId) return;
      const target = document.getElementById(targetId);
      if(!target) return;
      e.preventDefault();
      showView('home');
      setTimeout(()=>{target.scrollIntoView({behavior:'smooth'});},80);
    });
  });
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if(menuToggle && mainNav){
    menuToggle.addEventListener('click',()=>{
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuToggle.innerHTML = isOpen ? '<i data-icon="x" aria-hidden="true"></i>' : '<i data-icon="menu" aria-hidden="true"></i>';
    });
    mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded','false');
      menuToggle.innerHTML = '<i data-icon="menu" aria-hidden="true"></i>';
    }));
  }
})();
