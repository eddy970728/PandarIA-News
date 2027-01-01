const VAPID='BMm5nkb-_N_VvVzCmwQKqE_kB9ug3PaTP55DKXDDtgeRqeDsivsqMSXHyhyV43_2pwi7rErmY_t0Gwv8DRTkcj4';
const bytes=b=>Uint8Array.from(atob(b.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-b.length%4)%4)),c=>c.charCodeAt(0));
const dlg=document.getElementById('avisos-dlg'),cuerpo=document.getElementById('avisos-cuerpo');
const decir=h=>{cuerpo.innerHTML=h};
async function activar(){
  try{
    if(await Notification.requestPermission()!=='granted')return decir('<p>No diste permiso. Actívalo en Ajustes → Notificaciones → PandarIA News y vuelve a probar.</p>');
    const reg=await navigator.serviceWorker.ready;
    const sus=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(VAPID)});
    decir('<p>Permiso concedido. Falta un paso: copia este código y guárdalo en GitHub como secreto <b>PUSH_SUB</b>.</p><textarea readonly rows="5"></textarea><button id="copiar">Copiar código</button><p><a href="https://github.com/eddy970728/PandarIA-News/settings/secrets/actions/new" target="_blank" rel="noopener">Abrir los secretos de GitHub ↗</a></p>');
    const t=cuerpo.querySelector('textarea');t.value=JSON.stringify(sus);
    cuerpo.querySelector('#copiar').onclick=async e=>{try{await navigator.clipboard.writeText(t.value)}catch{t.select();document.execCommand('copy')}e.target.textContent='Copiado ✓'};
  }catch(e){decir('<p>No se pudieron activar los avisos en este navegador.</p>')}
}
document.getElementById('avisos').onclick=()=>{
  if(!('PushManager'in window)||!('Notification'in window))decir('<p>En iPhone, primero añade el periódico a la pantalla de inicio: botón Compartir de Safari → «Añadir a pantalla de inicio». Ábrelo desde ese icono y toca 🔔 otra vez.</p>');
  else{decir('<p>Recibirás un aviso cuando salga la edición de las 06:00 y cuando pase algo urgente.</p><button id="activar">Activar avisos</button>');cuerpo.querySelector('#activar').onclick=activar}
  dlg.showModal();
};
