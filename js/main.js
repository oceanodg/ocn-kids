/* Oceano Kids — interações, animações e medição */
{

/* caixa "conhecer o espaço" */
const dv=document.getElementById('dlg-visita');
const montar=()=>{const n=document.getElementById('dv-nome').value.trim(),i=document.getElementById('dv-idade').value.trim(),m=document.getElementById('dv-msg').value.trim();
let t=m||'Olá! Quero conhecer a Oceano Kids.';if(n)t='Olá! Sou '+n+'. '+t.replace(/^Olá!\s*/,'');if(i)t+=' (Idade da criança: '+i+')';
document.getElementById('dv-enviar').href='https://wa.me/5561996545717?text='+encodeURIComponent(t)};
['dv-nome','dv-idade','dv-msg'].forEach(id=>document.getElementById(id).addEventListener('input',montar));
document.getElementById('form-visita').addEventListener('submit',e=>e.preventDefault());
document.querySelectorAll('[data-visita]').forEach(a=>a.addEventListener('click',e=>{if(dv&&dv.showModal){e.preventDefault();dv.showModal()}}));
dv.querySelector('[data-fechar]').addEventListener('click',()=>dv.close());
dv.addEventListener('click',e=>{if(e.target===dv)dv.close()});
/* fotos sob demanda e pausa das animações fora da tela */
if('IntersectionObserver' in window){
const obsBg=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.style.backgroundImage='url('+e.target.dataset.bg+')';obsBg.unobserve(e.target)}},{rootMargin:'500px 0px'});
document.querySelectorAll('[data-bg]').forEach(el=>obsBg.observe(el));
const obsFora=new IntersectionObserver(es=>{for(const e of es)e.target.classList.toggle('fora',!e.isIntersecting)},{rootMargin:'100px 0px'});
document.querySelectorAll('.hero,#culto,#videos,.marquee,#cuidado,#agenda,.final').forEach(el=>obsFora.observe(el));
}else document.querySelectorAll('[data-bg]').forEach(el=>el.style.backgroundImage='url('+el.dataset.bg+')');
/* título do hero palavra por palavra */
const h1=document.querySelector('.hero h1');
if(h1){h1.innerHTML=h1.textContent.trim().split(/\s+/).map((w,i)=>'<span class="pal" style="--i:'+i+'">'+w.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span>').join(' ');h1.classList.add('pronto')}
/* parallax leve */
const px=[...document.querySelectorAll('[data-px]')];
if(px.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let tick=false;const base=px.map(el=>{const sec=el.closest('section');return sec?sec.offsetTop+sec.offsetHeight/2:0});const mover=()=>{const c=scrollY+innerHeight/2;px.forEach((el,i)=>{el.style.translate='0 '+Math.max(-36,Math.min(36,(c-base[i])*parseFloat(el.dataset.px))).toFixed(1)+'px'});tick=false};mover();addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{if(px.some(el=>!el.closest('.fora')))mover();else tick=false})}},{passive:true})}
/* vídeos do Instagram: cada card abre o próprio reel */
const reels=[
['DgV6lFDhDuz','pais','Depoimentos','Um ano de histórias com as famílias'],
['DgVPC9khFfx','eventos','Natal','Calendário do Advento'],
['DfSYvSiuv3k','domingo','Domingo','A alegria do Senhor mora aqui'],
['Deh1sLJOaQx','eventos','Dia das Crianças','TBT de um sábado cheio de alegria'],
['DeNHvd4u09q','eventos','Dia das Crianças','Convite para o Dia das Crianças'],
['Dc91iC6OOJ1','pais','Para os pais','Enquanto você participa do culto…'],
['DbTxCUYuox0','ebf','EBF 2026','Três dias que ficam no coração'],
['DbOtvV4OaIZ','ebf','EBF 2026','Dia 2 da EBF'],
['DbML3tJOJq8','ebf','EBF 2026','O primeiro dia da EBF'],
['Da-nvkuuzrt','domingo','Crianças','O 4º motivo não existe'],
['Davqdz-uiB6','ebf','EBF 2026','Vem aí a EBF'],
['DaIgD0Eu55A','pais','Propósito','Os futuros líderes da igreja'],
['DZlsb05OT5E','ebf','EBF 2026','Contando os dias para a EBF'],
['DZSc_QWyzOl','domingo','Palavra','Deixem vir a mim as crianças'],
['DZBc_xCtAKz','pais','Maio Laranja','Proteger também é ensinar'],
['DYviTmFtHI7','domingo','Domingo','A sinceridade das crianças'],
['DYuX-WnxIeC','domingo','Domingo','O domingo chegou'],
['DYdHWh6B0Cy','domingo','Palavra','Existe um lugar para você'],
['DYLPHqQO63v','eventos','Dia das Mães','Homenagem dos pequenos às mães'],
['DX5fIEQtXno','domingo','Tour','Um tour pela Oceano Kids'],
['DXhtn6yBUYK','pais','Cuidado','Cada detalhe comunica cuidado'],
['DWUdHPNDo3Y','pais','Depoimentos','O que as famílias estão achando'],
['DUjYkvnktz_','eventos','Novo espaço','O que está sendo construído aqui'],
['DUTM4F_jWho','eventos','Novo espaço','Convite para a inauguração'],
['DSIp_oEkvbb','domingo','Crianças','O que elas mais gostam aqui'],
['DPxAOabjWtz','eventos','Família','Uma tarde de festa em família']];
const paleta=['var(--laranja)','var(--azul)','var(--roxo)','var(--verde)','var(--rosa)','var(--terracota)'];
const trilho=document.getElementById('eps');
const desenhar=f=>{trilho.innerHTML=reels.filter(r=>f==='todos'||r[1]===f).map((r,i)=>'<a class="ep" style="background:'+paleta[i%paleta.length]+';--cor:'+paleta[i%paleta.length]+';--r:'+(i%2?'1.5deg':'-1.5deg')+'" href="https://www.instagram.com/reel/'+r[0]+'/" target="_blank" rel="noopener" aria-label="Assistir no Instagram: '+r[3]+'"><img src="img/reels/'+r[0]+'.webp" width="300" height="533" loading="lazy" decoding="async" alt=""><span class="play" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l12 7-12 7z"/></svg></span><span class="tag">'+r[2]+'</span><b>'+r[3]+'</b><span class="ver">Assistir no Instagram ↗</span></a>').join('');trilho.scrollLeft=0;setas()};
const ant=document.getElementById('ant'),prox=document.getElementById('prox');
const setas=()=>{ant.disabled=trilho.scrollLeft<8;prox.disabled=trilho.scrollLeft+trilho.clientWidth>=trilho.scrollWidth-8};
const andar=d=>trilho.scrollBy({left:d*trilho.clientWidth*.85});
ant.addEventListener('click',()=>andar(-1));prox.addEventListener('click',()=>andar(1));
trilho.addEventListener('scroll',setas,{passive:true});
trilho.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();andar(1)}if(e.key==='ArrowLeft'){e.preventDefault();andar(-1)}});
document.querySelectorAll('.filtro').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filtro').forEach(x=>x.setAttribute('aria-pressed',x===b));desenhar(b.dataset.f)}));
desenhar('todos');
/* revelar ao rolar + rabiscos que se desenham */
const els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){const obsReveal=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');obsReveal.unobserve(e.target)}},{threshold:.15});els.forEach(el=>{const irm=[...el.parentElement.children].filter(c=>c.classList.contains('reveal'));el.style.transitionDelay=Math.min(irm.indexOf(el),6)*90+'ms';obsReveal.observe(el)})}else els.forEach(el=>el.classList.add('in'));
/* painel da inclusão */
const cores={regulacao:['var(--azul)','cuidado-regulacao','Sala de regulação com painel sensorial, almofadas e abafadores'],monitores:['var(--laranja)','cuidado-monitores','Três monitoras sorrindo com a camiseta da Oceano Kids'],acolhimento:['var(--rosa)','cuidado-ambiente','Monitora sentada no tapete com uma bebê no colo']};
const chips=[...document.querySelectorAll('.chip')];
const escolher=t=>{chips.forEach(c=>c.setAttribute('aria-selected',c.dataset.tab===t));document.querySelectorAll('[data-painel]').forEach(p=>p.hidden=p.dataset.painel!==t);const fp=document.getElementById('foto-painel');fp.style.background=cores[t][0]+' url(img/fotos/'+cores[t][1]+'.webp) center 30%/cover no-repeat';fp.setAttribute('aria-label',cores[t][2])};
chips.forEach((c,i)=>{c.addEventListener('click',()=>escolher(c.dataset.tab));c.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=chips[(i+(e.key==='ArrowRight'?1:chips.length-1))%chips.length];n.focus();escolher(n.dataset.tab)}})});
/* contador dos 1.000 m² */
const num=document.querySelector('[data-count]');
if(num&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){const obsNum=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;obsNum.disconnect();const t0=performance.now();const passo=t=>{const k=Math.min(1,(t-t0)/1400),v=Math.round(1000*(1-Math.pow(1-k,3)));num.textContent=v.toLocaleString('pt-BR')+' m²';if(k<1)requestAnimationFrame(passo)};requestAnimationFrame(passo)});obsNum.observe(num)}
/* ===== medição (Google Tag Manager) — só registra; o GTM decide o que enviar conforme o consentimento ===== */
let utm={};
try{const q=new URLSearchParams(location.search);['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(k=>{const v=q.get(k);if(v)utm[k]=v});
if(Object.keys(utm).length)sessionStorage.setItem('okids-utm',JSON.stringify(utm));else utm=JSON.parse(sessionStorage.getItem('okids-utm')||'{}')}catch(e){utm={}}
const rastrear=(evento,extra)=>{window.dataLayer=window.dataLayer||[];window.dataLayer.push(Object.assign({event:evento},utm,extra||{}))};
document.addEventListener('click',e=>{
  const a=e.target.closest('a,button,summary');if(!a)return;
  const href=a.getAttribute('href')||'';const sec=(a.closest('section,header,footer,dialog')||{}).id||(a.closest('section,header,footer,dialog')||{}).className||'';
  if(/wa\.me/.test(href))rastrear('whatsapp_clique',{origem:a.id==='dv-enviar'?'caixa_visita':String(sec).split(' ')[0]});
  else if(/google\.com\/maps/.test(href))rastrear('rota_clique',{app:'google_maps',origem:String(sec).split(' ')[0]});
  else if(/waze\.com/.test(href))rastrear('rota_clique',{app:'waze',origem:String(sec).split(' ')[0]});
  else if(/instagram\.com\/reel\//.test(href))rastrear('reel_clique',{reel:href.split('/reel/')[1].replace('/',''),titulo:(a.querySelector('b')||{}).textContent||''});
  else if(/instagram\.com/.test(href))rastrear('instagram_clique',{origem:String(sec).split(' ')[0]});
  else if(a.hasAttribute('data-visita'))rastrear('visita_aberta',{origem:String(sec).split(' ')[0]||'topo'});
  else if(a.tagName==='SUMMARY'&&!a.parentElement.open)rastrear('duvida_aberta',{pergunta:a.textContent.trim()});
},{capture:true});
/* ===== topo: as manchas trocam de foto devagar, uma de cada vez ===== */
const mancha=[...document.querySelectorAll('.colagem [data-fotos]')];
if(false&&mancha.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const est=mancha.map(el=>({el,fotos:el.dataset.fotos.split(','),alts:el.dataset.alts.split('|'),cam:[...el.querySelectorAll('.sl')],i:0,carregou:false}));
  const carregar=e=>{if(e.carregou)return;e.cam.forEach((c,k)=>c.style.backgroundImage='url(img/hero/'+e.fotos[k+1]+'.webp)');e.carregou=true};
  const passo=e=>{if(document.querySelector('.hero.fora')||document.hidden)return;carregar(e);e.i=(e.i+1)%e.fotos.length;e.cam.forEach((c,k)=>c.classList.toggle('on',k+1===e.i));e.el.setAttribute('aria-label',e.alts[e.i])};
  const iniciar=()=>est.forEach((e,k)=>setTimeout(()=>{setInterval(()=>passo(e),5400)},1800+k*1800));
  if(document.readyState==='complete')iniciar();else addEventListener('load',iniciar);
}
/* ===== menu do celular ===== */
const mb=document.getElementById('menu-btn'),mc=document.getElementById('menu-cel');
if(mb&&mc){const abrir=v=>{mb.setAttribute('aria-expanded',v);mb.setAttribute('aria-label',v?'Fechar menu':'Abrir menu');mc.hidden=!v};
mb.addEventListener('click',()=>abrir(mc.hidden));mc.addEventListener('click',e=>{if(e.target.closest('a'))abrir(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')abrir(false)})}
/* ===== topo ganha sombra ao rolar ===== */
const topo=document.querySelector('.topo');let rolou=null,pedTopo=false;
const verTopo=()=>{pedTopo=false;const r=scrollY>10;if(r!==rolou){rolou=r;topo.classList.toggle('rolou',r)}};
addEventListener('scroll',()=>{if(!pedTopo){pedTopo=true;requestAnimationFrame(verTopo)}},{passive:true});verTopo();
/* ===== celular: botão fixo "Visitar no domingo" some no topo, na visita e no rodapé ===== */
const ctaF=document.querySelector('.cta-fixo');
if(ctaF&&'IntersectionObserver' in window){const vis=new Set();const obsCta=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));ctaF.classList.toggle('esconde',vis.size>0)},{threshold:.1});
['inicio','visita','contato'].map(id=>document.getElementById(id)).filter(Boolean).forEach(el=>obsCta.observe(el))}
/* ===== aviso de privacidade (LGPD): a escolha libera ou não a medição ===== */
const av=document.getElementById('aviso-cookies');
if(av){let esc=null;try{esc=localStorage.getItem('okids-consentimento')}catch(e){}
if(!esc){av.hidden=false;document.body.classList.add('com-aviso')}
const decidir=sim=>{const v=sim?'granted':'denied';if(typeof window.gtag==='function')window.gtag('consent','update',{ad_storage:v,ad_user_data:v,ad_personalization:v,analytics_storage:v});
try{localStorage.setItem('okids-consentimento',sim?'sim':'nao')}catch(e){}av.hidden=true;document.body.classList.remove('com-aviso');rastrear('consentimento',{escolha:sim?'aceitou':'essencial'})};
document.getElementById('aceitar-cookies').addEventListener('click',()=>decidir(true));
document.getElementById('recusar-cookies').addEventListener('click',()=>decidir(false))}
}
