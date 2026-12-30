/* ParkOps side-mounted operator panel. Move live nodes, preserving every listener. */
(()=>{const game=document.getElementById('game'),layout=game?.querySelector('.layout'),map=layout?.querySelector('.map-panel'),consolePanel=layout?.querySelector('.console'),canvas=document.getElementById('map'),tools=game?.querySelector('.tools');if(!layout||!map||!consolePanel||!canvas)return;
document.body.classList.add('ops-mode','ops-side-mode');
const panels=[...layout.querySelectorAll('.panel')].filter(p=>!consolePanel.contains(p)),metrics=panels.find(p=>p.querySelector('.metrics'));
const main=document.createElement('div');main.className='ops-main';const world=document.createElement('div');world.className='ops-map';world.style.setProperty('--ops-map-ratio',canvas.width+'/'+canvas.height);world.append(map);main.append(world,consolePanel);
const header=consolePanel.querySelector('.console-header');if(tools){tools.classList.add('ops-toolbar');header?.after(tools)}
for(const section of consolePanel.querySelectorAll(':scope > .console-zone')){if(section.querySelector('#admit'))section.classList.add('ops-entrance');else if(section.querySelector('#speed'))section.classList.add('ops-settings');else if(section.querySelector('#fleet'))section.classList.add('ops-fleet');else if(section.querySelector('#autoUnload'))section.classList.add('ops-unload');else if(section.querySelector('#auto'))section.classList.add('ops-boarding')}
for(const section of consolePanel.querySelectorAll('#theaters > .console-zone'))section.classList.add('ops-theater');
if(consolePanel.querySelector('#theaters'))consolePanel.classList.add('ops-flight');
const details=document.createElement('details');details.className='ops-details';const title=document.createElement('summary');title.textContent='Fleet & event log';const content=document.createElement('div');content.className='ops-detail-content';details.append(title,content);
for(const panel of panels){if(panel===metrics){panel.classList.add('ops-summary');consolePanel.append(panel)}else content.append(panel)}
const fleet=consolePanel.querySelector('.ops-fleet');if(fleet)content.prepend(fleet);
if(content.childElementCount)consolePanel.append(details);
layout.replaceChildren(main);layout.classList.add('ops-layout');
})();