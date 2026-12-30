document.documentElement.classList.add('js');
var header=document.getElementById('topo'),flutua=document.getElementById('flutua');
function aoRolar(){var y=window.scrollY;header.classList.toggle('solid',y>40);flutua.classList.toggle('mostra',y>window.innerHeight*0.85);}
window.addEventListener('scroll',aoRolar,{passive:true});aoRolar();
var burger=document.getElementById('burger'),menu=document.getElementById('menu');
function fechaMenu(){menu.classList.remove('aberto');document.body.classList.remove('menu-aberto');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Abrir menu');document.body.style.overflow='';}
burger.addEventListener('click',function(){var aberto=menu.classList.toggle('aberto');document.body.classList.toggle('menu-aberto',aberto);burger.setAttribute('aria-expanded',String(aberto));burger.setAttribute('aria-label',aberto?'Fechar menu':'Abrir menu');document.body.style.overflow=aberto?'hidden':'';if(aberto){var primeiro=menu.querySelector('a');if(primeiro)primeiro.focus();}});
menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',fechaMenu);});
menu.addEventListener('click',function(e){if(e.target===menu)fechaMenu();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('aberto')){fechaMenu();burger.focus();}});
window.addEventListener('resize',function(){if(window.innerWidth>1120&&menu.classList.contains('aberto'))fechaMenu();});
var reduzMovCedo=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduzMovCedo&&'IntersectionObserver' in window){
  var ioReveal=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){e.target.classList.add('in');ioReveal.unobserve(e.target);}
  });},{threshold:.01,rootMargin:'0px 0px -4% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){
    if(el.closest('.hero')||el.getBoundingClientRect().top>window.innerHeight*0.92){el.classList.add('pre');ioReveal.observe(el);}
  });
  var revelaFallback=function(){document.querySelectorAll('.reveal.pre:not(.in)').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<window.innerHeight*0.96&&r.bottom>0){el.classList.add('in');ioReveal.unobserve(el);}});};
  window.addEventListener('scroll',revelaFallback,{passive:true});
  window.addEventListener('resize',revelaFallback);
  window.addEventListener('load',revelaFallback);
  setTimeout(revelaFallback,1200);
  var ioSec=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('sec-in');ioSec.unobserve(e.target);}});},{threshold:.04});
  document.querySelectorAll('.sec').forEach(function(el){ioSec.observe(el);});
}
var listaExp=document.getElementById('linha-tempo'),progTempo=document.getElementById('progresso-tempo'),trilhoTempo=document.getElementById('trilho-tempo'),cabecaTempo=document.getElementById('cabeca-tempo');
var itensExp=Array.prototype.slice.call(document.querySelectorAll('.item-exp'));
var reduzMov=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var tempoTick=false;
function atualizaTempo(){
  tempoTick=false;
  if(!listaExp)return;
  if(reduzMov){progTempo.style.transform='scaleY(1)';if(cabecaTempo)cabecaTempo.style.top='100%';itensExp.forEach(function(el){el.classList.add('ativo');});return;}
  var r=(trilhoTempo||listaExp).getBoundingClientRect(),vh=window.innerHeight,linha=vh*0.66;
  var p=(linha-r.top)/Math.max(r.height,1);p=Math.max(0,Math.min(1,p));
  progTempo.style.transform='scaleY('+p.toFixed(4)+')';
  if(cabecaTempo){cabecaTempo.style.top=(p*100).toFixed(2)+'%';cabecaTempo.classList.toggle('visivel',p>0.005&&p<0.995);}
  itensExp.forEach(function(el){el.classList.toggle('ativo',el.getBoundingClientRect().top<linha);});
}
function agendaTempo(){if(!tempoTick){tempoTick=true;requestAnimationFrame(atualizaTempo);}}
window.addEventListener('scroll',agendaTempo,{passive:true});
window.addEventListener('resize',agendaTempo);
window.addEventListener('load',atualizaTempo);
atualizaTempo();
var vidGaleria=document.getElementById('video-galeria');
if(vidGaleria&&!reduzMov&&'IntersectionObserver' in window){
  new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){
      if(!vidGaleria.src&&vidGaleria.dataset.src)vidGaleria.src=vidGaleria.dataset.src;
      var p=vidGaleria.play();if(p&&p.catch)p.catch(function(){});
    } else vidGaleria.pause();
  });},{threshold:.25,rootMargin:'200px 0px'}).observe(vidGaleria);
}
/* progresso de leitura + parallax leve das fotos de secao */
var barraLeitura=document.getElementById('progresso-leitura');
var fotosParallax=Array.prototype.slice.call(document.querySelectorAll('.faixa-arara img,.aval-foto img'));
var parTick=false;
function atualizaScrollFX(){
  parTick=false;
  var max=document.documentElement.scrollHeight-window.innerHeight;
  if(barraLeitura)barraLeitura.style.transform='scaleX('+(max>0?Math.min(1,window.scrollY/max):0).toFixed(4)+')';
  if(reduzMov)return;
  fotosParallax.forEach(function(img){
    var r=img.parentElement.getBoundingClientRect();
    if(r.bottom<0||r.top>window.innerHeight)return;
    var centro=(r.top+r.height/2-window.innerHeight/2)/window.innerHeight;
    img.style.setProperty('--py',(-centro*22).toFixed(1)+'px');
  });
}
function agendaScrollFX(){if(!parTick){parTick=true;requestAnimationFrame(atualizaScrollFX);}}
window.addEventListener('scroll',agendaScrollFX,{passive:true});
window.addEventListener('resize',agendaScrollFX);
window.addEventListener('load',atualizaScrollFX);
atualizaScrollFX();
var lb=document.getElementById('lightbox'),lbImg=document.getElementById('lb-img');
document.querySelectorAll('.galeria button').forEach(function(b){b.addEventListener('click',function(){lbImg.src=b.getAttribute('data-full');var im=b.querySelector('img');lbImg.alt=im?im.alt:'Foto ampliada do Refúgio Canaã';if(typeof lb.showModal==='function')lb.showModal();});});
document.getElementById('fechar-lb').addEventListener('click',function(){lb.close();});
lb.addEventListener('click',function(e){if(e.target===lb)lb.close();});
var campoData=document.getElementById('data');if(campoData)campoData.min=new Date().toISOString().slice(0,10);
var campos={tipo:document.getElementById('tipo'),data:document.getElementById('data'),pessoas:document.getElementById('pessoas'),nome:document.getElementById('nome'),obs:document.getElementById('obs')};
var previa=document.getElementById('previa');
function montaMensagem(){
  var l=['Olá! Quero informações sobre o Refúgio Canaã.','Tipo de visita: '+campos.tipo.value];
  if(campos.data.value){var p=campos.data.value.split('-');l.push('Data pretendida: '+p[2]+'/'+p[1]+'/'+p[0]);}
  if(campos.pessoas.value)l.push('Pessoas: '+campos.pessoas.value);
  if(campos.nome.value.trim())l.push('Nome: '+campos.nome.value.trim());
  if(campos.obs.value.trim())l.push('Observações: '+campos.obs.value.trim());
  return l.join('\n');
}
function atualizaPrevia(){previa.textContent=montaMensagem();}
Object.keys(campos).forEach(function(k){campos[k].addEventListener('input',atualizaPrevia);campos[k].addEventListener('change',atualizaPrevia);});
atualizaPrevia();
document.querySelectorAll('[data-tipo]').forEach(function(a){a.addEventListener('click',function(){campos.tipo.value=a.getAttribute('data-tipo');atualizaPrevia();});});
document.getElementById('form-reserva').addEventListener('submit',function(e){e.preventDefault();window.open('https://wa.me/5567999221330?text='+encodeURIComponent(montaMensagem()),'_blank','noopener');});
