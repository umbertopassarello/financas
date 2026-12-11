// =====================================================================
// MODALS
// =====================================================================
function openModal(id){document.getElementById(id).classList.add('open');}
function closeModal(id){document.getElementById(id).classList.remove('open');}
function confirmDeletion(message){
  const dialog=document.getElementById('confirmDialog');
  if(dialog.open)return Promise.resolve(false);
  document.getElementById('confirmMessage').textContent=message;
  dialog.returnValue='';
  return new Promise(resolve=>{
    dialog.showModal();
    dialog.addEventListener('close',()=>resolve(dialog.returnValue==='delete'),{once:true});
  });
}
document.querySelectorAll('.mo').forEach(el=>el.addEventListener('click',e=>{if(e.target===el)el.classList.remove('open');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.mo.open').forEach(el=>el.classList.remove('open'));});
