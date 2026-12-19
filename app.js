'use strict';
const $ = (id) => document.getElementById(id);
const audio = $('audio'), play = $('play'), state = $('player-state'), note = $('player-note');
const stream = 'https://stream.zeno.fm/a972sf9drchvv';
let wantsPlayback = false, timer, deferredInstall;
const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
for (let i=0;i<55;i++){
  const bar=document.createElement('i');
  bar.style.setProperty('--height', (6+31*Math.abs(Math.sin(i*1.52)*Math.cos(i*.22)))+'px');
  bar.style.setProperty('--delay',(-i*.071)+'s');
  $('waves').append(bar);
}
function ui(type, title, detail){
  state.textContent=title;note.textContent=detail;
  const active=type==='playing'||type==='connecting';
  play.classList.toggle('active',active);
  play.setAttribute('aria-label',active?'Detener radio':'Escuchar radio en vivo');
  $('waves').classList.toggle('playing',type==='playing');
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState=type==='playing'?'playing':'paused';
}
function fail(){
  if(!wantsPlayback)return;
  wantsPlayback=false;clearTimeout(timer);audio.pause();audio.removeAttribute('src');audio.load();
  ui('error','No se pudo conectar','Comprueba tu internet y vuelve a intentarlo.');
}
async function start(){
  if(wantsPlayback)return;
  wantsPlayback=true;ui('connecting','Conectando…','Sintonizando Musicalísima FM 97.1');
  audio.src=stream;audio.load();
  clearTimeout(timer);timer=setTimeout(fail,22000);
  try{await audio.play();}catch(e){if(wantsPlayback&&e.name!=='AbortError')fail();}
}
function stop(){
  wantsPlayback=false;clearTimeout(timer);audio.pause();audio.removeAttribute('src');audio.load();
  ui('idle','Escuchar en vivo','Pulsa para sintonizar');
}
play.addEventListener('click',()=>wantsPlayback?stop():start());
audio.addEventListener('playing',()=>{if(wantsPlayback){clearTimeout(timer);ui('playing','Estás escuchando','Musicalísima FM 97.1 · En directo');}});
audio.addEventListener('waiting',()=>{if(wantsPlayback){ui('connecting','Reconectando…','Esperando la señal de la emisora');clearTimeout(timer);timer=setTimeout(fail,22000);}});
audio.addEventListener('error',fail);
audio.addEventListener('ended',fail);
audio.addEventListener('pause',()=>{if(wantsPlayback&&!audio.ended)stop();});
if(isIOS){$('volume-row').hidden=true;$('volume-row').style.display='none';}
else{audio.volume=.8;$('volume').addEventListener('input',()=>{audio.volume=Number($('volume').value);audio.muted=false;$('mute').textContent='Silenciar';});$('mute').addEventListener('click',()=>{audio.muted=!audio.muted;$('mute').textContent=audio.muted?'Activar sonido':'Silenciar';$('mute').setAttribute('aria-label',audio.muted?'Activar sonido':'Silenciar sonido');});}
if('mediaSession' in navigator){
  try{
    navigator.mediaSession.metadata=new MediaMetadata({title:'Musicalísima FM 97.1',artist:'La voz que nos une',album:'Radio en directo',artwork:[{src:new URL('./icons/icon-512.png',location.href).href,sizes:'512x512',type:'image/png'}]});
    navigator.mediaSession.setActionHandler('play',start);
    navigator.mediaSession.setActionHandler('pause',stop);
    navigator.mediaSession.setActionHandler('stop',stop);
  }catch(_){}
}
window.addEventListener('beforeinstallprompt',(event)=>{event.preventDefault();deferredInstall=event;});
window.addEventListener('appinstalled',()=>{deferredInstall=undefined;$('install').hidden=true;});
if(standalone())$('install').hidden=true;
$('install').addEventListener('click',async()=>{
  if(deferredInstall){const prompt=deferredInstall;deferredInstall=undefined;try{await prompt.prompt();await prompt.userChoice;}catch(_){$('install-dialog').showModal();}}
  else $('install-dialog').showModal();
});
$('about').addEventListener('click',()=>$('about-dialog').showModal());
document.querySelectorAll('dialog').forEach(d=>{d.querySelectorAll('.close,.done').forEach(b=>b.addEventListener('click',()=>d.close()));d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});});
$('share').addEventListener('click',async()=>{
  const url=new URL('./',location.href).href;
  try{
    if(navigator.share){await navigator.share({title:'Musicalísima FM 97.1',text:'La voz que nos une. Escucha nuestra emisora comunitaria.',url});}
    else if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(url);$('feedback').textContent='Enlace copiado. ¡Compártelo con tus amigos!';}
    else{window.prompt('Copia el enlace de la aplicación:',url);}
  }catch(e){if(e.name!=='AbortError')window.prompt('Copia el enlace de la aplicación:',url);}
});
if('serviceWorker' in navigator && window.isSecureContext)window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('No se pudo registrar el modo instalable:',e));});
const installationSteps = document.querySelectorAll(
    '#install-dialog .steps'
);

if (/Android/i.test(navigator.userAgent)) {
    installationSteps[1].style.display = 'none';
} else if (isIOS) {
    installationSteps[0].style.display = 'none';

    document.getElementById('install').addEventListener(
        'click',
        function(event) {
            event.stopImmediatePropagation();
            window.location.href = './iphone.html';
        },
        true
    );
}
