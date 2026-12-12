const profiles = [
  ['#a5df87','Terminal','Browser','Files','Capture','Mic mute','Overview','Volume','Mute'],
  ['#f6b879','Record','Marker','Loop','Trim','Undo','Export','Timeline','Play / pause'],
  ['#93bcff','Editor','Shell','Tests','Diff','Docs','Search','Files','Select']
];
const get = selector => document.querySelector(selector);
const modes = [...document.querySelectorAll('nav button')];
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
