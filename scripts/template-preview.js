
(function(){
  const templates = {
    fashion: { name: 'قالب متجر أزياء', photo: 'fashion-dress', desc: 'واجهة أنيقة مع فلاتر للمقاسات والألوان.' },
    electronics: { name: 'قالب متجر إلكترونيات', photo: 'tech-abstract', desc: 'تصميم تقني سريع مع بطاقات مواصفات واضحة.' },
    perfume: { name: 'قالب متجر عطور', photo: 'perfume-glass', desc: 'أجواء فاخرة وخلفيات داكنة جذابة.' },
    cosmetics: { name: 'قالب متجر مستحضرات تجميل', photo: 'skincare-serum', desc: 'ألوان ناعمة وإبراز للمكونات الفعالة.' },
    food: { name: 'قالب متجر أغذية', photo: 'grocery-fresh', desc: 'عرض شهي مع تقسيمات للفئات والتوصيل السريع.' },
    home: { name: 'قالب متجر منتجات منزلية', photo: 'home-decor', desc: 'تصميم دافئ وعملي مع مجموعات متناسقة.' }
  };
  const modal = document.querySelector('[data-modal]');
  const content = document.querySelector('[data-modal-content]');
  const closeBtn = document.querySelector('[data-modal-close]');
  if(!modal || !content || !closeBtn) return;

  document.querySelectorAll('[data-template-preview]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const key = btn.getAttribute('data-template-preview');
      const t = templates[key];
      if(!t) return;
      content.innerHTML = `
        <img data-photo="${t.photo}" alt="${t.name}">
        <h3>${t.name}</h3>
        <p>${t.desc}</p>
        <button class="btn btn-primary" data-modal-close>اغلاق المعاينة</button>
      `;
      modal.hidden = false;
    });
  });

  function closeModal(){ modal.hidden = true; }
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click',(e)=>{ if(e.target===modal) closeModal(); });
  document.addEventListener('keydown',(e)=>{ if(e.key==='Escape' && !modal.hidden) closeModal(); });
})();
