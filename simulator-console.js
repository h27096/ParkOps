/* Reorganize existing live control nodes without replacing their event listeners. */
(()=>{const game=document.getElementById('game'),layout=game?.querySelector('.layout'),map=layout?.querySelector('.map-panel'),consolePanel=layout?.querySelector('.console'),canvas=document.getElementById('map');if(!layout||!map||!consolePanel||!canvas)return;
document.body.classList.add('ops-mode');
const panels=[...layout.querySelectorAll('.panel')].filter(p=>!consolePanel.contains(p)),metrics=panels.find(p=>p.querySelector('.metrics'));
let main=document.createElement('div');main.className='ops-main';let world=document.createElement('div');world.className='ops-map';world.style.setProperty('--ops-map-ratio',canvas.width+'/'+canvas.height);world.append(map);main.append(world,consolePanel);
let details=document.createElement('details');details.className='ops-details';let title=document.createElement('summary');title.textContent='Operations log & additional statistics';let content=document.createElement('div');content.className='ops-detail-content';details.append(title,content);
for(let panel of panels){if(panel===metrics){panel.classList.add('ops-summary');world.append(panel)}else content.append(panel)}
layout.replaceChildren(main);if(content.childElementCount)layout.append(details);layout.classList.add('ops-layout');
})();