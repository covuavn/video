(()=>{'use strict';
const host=document.querySelector('.tactics');if(!host)return;
const buttons=[...host.querySelectorAll('[data-step]')],prev=host.querySelector('.prev'),next=host.querySelector('.next'),note=host.querySelector('.move-note'),board=host.querySelector('.board');
const stages=[
{note:'Trắng đến lượt. Hãy nhìn cột d và quân Tượng ở g5.',move:[]},
{note:'16. Qb8+ — Hậu lên b8 chiếu. Đường chiếu chạy ngang tới Vua e8.',move:['b3','b8']},
{note:'16… Nxb8 — Mã Đen rời d7 để bắt Hậu. Cột d đã mở cho Xe.',move:['d7','b8']},
{note:'17. Rd8# — Xe Trắng lên d8. Tượng g5 bảo vệ Xe: chiếu bí.',move:['d1','d8']}
];
const pieces=Object.fromEntries([...host.querySelectorAll('[data-piece]')].map(e=>[e.dataset.piece,e]));let step=0;
const square=(e,s)=>{e.style.setProperty('--x',s.charCodeAt(0)-97);e.style.setProperty('--y',8-Number(s[1]));};
function show(value){step=Math.min(3,Math.max(0,value));
square(pieces.wq,step>=1?'b8':'b3');pieces.wq.classList.toggle('is-captured',step>=2);
square(pieces.bn,step>=2?'b8':'d7');square(pieces.wr,step>=3?'d8':'d1');
host.querySelectorAll('[data-square]').forEach(e=>e.classList.toggle('mark',stages[step].move.includes(e.dataset.square)));
buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(step===i)));
note.textContent=stages[step].note;board.setAttribute('aria-label','Ván Opera. '+stages[step].note);prev.disabled=step===0;
next.innerHTML=step===3?'Xem lại <span aria-hidden="true">↺</span>':'Nước tiếp theo <span aria-hidden="true">→</span>';
}
buttons.forEach((b,i)=>b.addEventListener('click',()=>show(i)));prev.addEventListener('click',()=>show(step-1));next.addEventListener('click',()=>show(step===3?0:step+1));
host.addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;if(!e.target.closest('button'))return;e.preventDefault();show(step+(e.key==='ArrowRight'?1:-1));buttons[step].focus();});
})();
