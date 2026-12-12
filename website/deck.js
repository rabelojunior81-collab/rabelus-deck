const english = new URLSearchParams(location.search).get('lang') === 'en';
const profiles = english ? [
  ['#a5df87','Terminal','Browser','Files','Capture','Mic mute','Overview','Volume','Mute'],
  ['#f6b879','Record','Marker','Loop','Trim','Undo','Export','Timeline','Play / pause'],
  ['#93bcff','Editor','Shell','Tests','Diff','Docs','Search','Files','Select']
] : [
  ['#a5df87','Terminal','Navegador','Arquivos','Captura','Microfone','Janelas','Volume','Silenciar'],
  ['#f6b879','Gravar','Marcar','Repetir','Cortar','Desfazer','Exportar','Linha do tempo','Reproduzir / pausar'],
  ['#93bcff','Editor','Shell','Testes','Diferenças','Docs','Buscar','Arquivos','Selecionar']
];
const get = selector => document.querySelector(selector);
const modes = [...document.querySelectorAll('nav button')];
if (english) {
  document.documentElement.lang = 'en';
  get('#language').href = '?lang=pt-BR';
  get('#language').lang = 'pt-BR';
  get('#language').textContent = 'Português';
  get('header a').textContent = 'Research';
  get('small').textContent = '● RESEARCH PREVIEW  /  0.2.0';
  get('p').textContent = 'Six keys and a dial for your Linux workspace. Explore how one hand could control sound, edit audio or navigate code on Omarchy.';
  get('nav').ariaLabel = 'Simulated profile';
  modes.forEach((button,i)=>button.textContent=['Desktop','Studio','Code'][i]);
  get('aside').innerHTML = 'Try a key or turn the dial with the arrows.<br>Local simulation · No device access.';
  get('#minus').ariaLabel = 'Turn left';
  get('#plus').ariaLabel = 'Turn right';
  get('footer').firstChild.textContent = 'Independent Omarchy community project ';
  get('footer a').textContent = 'Documentation';
  get('footer a').href = get('footer a').href.replace('README.md','README.en.md');
}
let profile, angle = 0;
function show(text) {
  get('output').textContent = text;
  get('figcaption').textContent = text;
}
function select(index) {
  profile = profiles[index];
  document.documentElement.style.setProperty('--accent',profile[0]);
  modes.forEach((button,i)=>button.setAttribute('aria-pressed',i===index));
  get('#keys').replaceChildren(...profile.slice(1,7).map((name,i)=>{
    const button = document.createElement('button');
    button.textContent = name;
    button.dataset.id = '0'+(i+1);
    button.onclick = ()=>{
      show('0'+(i+1)+' · '+name);
      button.classList.add('lit');
      setTimeout(()=>button.classList.remove('lit'),240);
    };
    return button;
  }));
  show(modes[index].textContent+' · '+profile[7]);
  get('#dial').ariaLabel = profile[8];
}
function turn(direction) {
  angle += direction*24;
  get('#dial').style.transform = 'rotate('+angle+'deg)';
  show(profile[7]+(direction>0?' +':' −'));
}
modes.forEach((button,i)=>button.onclick=()=>select(i));
get('#plus').onclick=()=>turn(1);
get('#minus').onclick=()=>turn(-1);
get('#dial').onclick=()=>show(profile[8]);
get('#dial').onkeydown=e=>{
  if (['ArrowLeft','ArrowRight'].includes(e.key)) turn(e.key==='ArrowRight'?1:-1);
};
get('#dial').onwheel=e=>{
  e.preventDefault();
  turn(Math.sign(-e.deltaY));
};
select(0);
