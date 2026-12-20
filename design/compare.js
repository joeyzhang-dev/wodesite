// Number keys are only enabled in the explicit comparison preview.
(()=>{
 const url=new URL(location.href);
 const designs=[...document.querySelectorAll('template[data-sigil]')];
 function choose(id){
  const design=designs.find(t=>t.dataset.sigil===id);
  if(!design)return false;
  document.querySelector('.afterimage')?.remove();
  document.querySelector('.rosary > svg').replaceWith(design.content.cloneNode(true));
  return true
 }
 if(!choose(url.searchParams.get('sigil')))return;
 addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||!choose(e.key))return;
  url.searchParams.set('sigil',e.key);
  history.replaceState(null,'',url)
 });
})();
