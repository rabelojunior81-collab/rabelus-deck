const toggle = document.querySelector('#toggle');
const search = document.querySelector('input');
const sections = [...document.querySelectorAll('#links section')];
const plain = value => value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
toggle.onclick = ()=>{
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded',String(open));
  toggle.querySelector('span').textContent=open?'−':'＋';
  if(open) search.focus();
};
search.oninput = ()=>{
  const query=plain(search.value.trim());
  for(const section of sections){
    for(const link of section.querySelectorAll('a'))
      link.hidden=!plain(link.textContent).includes(query);
    section.hidden=!section.querySelector('a:not([hidden])');
  }
  document.querySelector('#empty').hidden=sections.some(s=>!s.hidden);
};
search.onkeydown = e=>{
  if(e.key==='Enter') document.querySelector('#links a:not([hidden])')?.click();
};
document.documentElement.classList.add('js');
