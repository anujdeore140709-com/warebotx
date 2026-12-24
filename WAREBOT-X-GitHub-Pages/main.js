
const pages={},dlg=document.querySelector('dialog'),frame=document.querySelector('iframe');
pages.simulation='./simulation.html';
pages.warehouse='./warehouse.html';
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{let v=b.dataset.view;dlg.querySelector('h2').textContent=v==='simulation'?'Warehouse simulation':'Project presentation';frame.src=dlg.querySelector('a').href=pages[v];dlg.showModal()});
dlg.querySelector('button').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=()=>frame.removeAttribute('src');
addEventListener('scroll',()=>document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',(a.hash==='#system')===(document.querySelector('#system').getBoundingClientRect().top<innerHeight/2))));
