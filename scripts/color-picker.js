
(function(){
  const swatches = document.querySelectorAll('.color-swatch');
  const colorValue = document.getElementById('colorValue');
  const mini = document.getElementById('colorMini');
  if(!swatches.length || !mini) return;
  swatches.forEach(s=>{
    s.addEventListener('click',()=>{
      const color = s.getAttribute('data-color');
      mini.style.setProperty('--accent', color);
      if(colorValue) colorValue.textContent = color;
    });
  });
})();
