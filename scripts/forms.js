
(function(){
  function showMessage(form, id, type, text){
    const msg = document.getElementById(id);
    if(!msg) return;
    msg.textContent = text;
    msg.className = 'auth-message ' + type;
    setTimeout(()=>{msg.className='auth-message';},4000);
  }
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit',async(e)=>{
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      const data = Object.fromEntries(new FormData(contactForm).entries());
      try{
        await Deployors.save('messages',{name:data.name, email:data.email, message:data.message});
        showMessage(contactForm,'contactMsg','success','تم استلام رسالتك بنجاح. سنتواصل معك قريبًا.');
        contactForm.reset();
      }catch(err){
        showMessage(contactForm,'contactMsg','error',err.message||'حدث خطأ، حاول مرة أخرى.');
      }finally{btn.disabled=false;}
    });
  }
  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit',async(e)=>{
      e.preventDefault();
      const btn = loginForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      const data = Object.fromEntries(new FormData(loginForm).entries());
      try{
        await Deployors.signIn(data.email, data.password);
        showMessage(loginForm,'loginMsg','success','تم تسجيل الدخول بنجاح.');
        setTimeout(()=>{document.querySelector('[data-view-link="home"]')?.click();},1000);
      }catch(err){
        showMessage(loginForm,'loginMsg','error',err.message||'بيانات الدخول غير صحيحة.');
      }finally{btn.disabled=false;}
    });
  }
  const signupForm = document.getElementById('signupForm');
  if(signupForm){
    signupForm.addEventListener('submit',async(e)=>{
      e.preventDefault();
      const btn = signupForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      const data = Object.fromEntries(new FormData(signupForm).entries());
      try{
        await Deployors.save('public_applications',{
          storeName:data.storeName,
          name:data.name,
          email:data.email,
          phone:data.phone,
          category:data.category,
          plan:data.plan
        });
        showMessage(signupForm,'signupMsg','success','تم استلام طلبك بنجاح! سنتواصل معك لتجهيز متجرك.');
        signupForm.reset();
      }catch(err){
        showMessage(signupForm,'signupMsg','error',err.message||'تعذر إرسال الطلب، حاول مرة أخرى.');
      }finally{btn.disabled=false;}
    });
  }
})();
