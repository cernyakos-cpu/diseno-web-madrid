{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const CORREO='cerny.akos@gmail.com', quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const EN=document.documentElement.lang==='en';
const euros=n=>EN?'€'+n.toLocaleString('en-GB'):n.toLocaleString('es-ES',{useGrouping:'always'})+' €';
const carta=(asunto,cuerpo)=>`mailto:${CORREO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

// Menú del móvil
const menu=$('.menu'),nav=$('.top nav');
menu?.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('ver')));
nav?.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('ver');menu.setAttribute('aria-expanded',false)}});

// Diseñador de la portada. Negocios inventados, fotos de Pexels.
const taller=$('.taller');
if(taller){
  const S={
    moda:{a:'Compramos poco y elegimos bien',b:'Conocemos a quien cose cada prenda y te contamos de dónde viene.',d:'Pruébatelo sin prisa',n:'Casa Olmo',t:'Ropa que dura más de una temporada',p:'Prendas de pequeños talleres, elegidas una a una.',c:'Ver la colección',k:'botella',l:[['Camisas','desde 49 €'],['Punto','desde 65 €'],['Abrigos','desde 140 €']]},
    pelu:{a:'Primero escuchamos, luego cortamos',b:'Vemos tu pelo, tu rutina y el tiempo que quieres dedicarle. Después decidimos juntos.',d:'Tu próxima cita, en un minuto',n:'Estudio Lola',t:'El corte que te sienta bien',p:'Corte, color y cuidado del cabello, con cita y sin prisas.',c:'Reservar cita',k:'burdeos',l:[['Corte y peinado','28 €'],['Color','desde 45 €'],['Tratamiento','30 €']]},
    cafe:{a:'Tostamos cada semana',b:'Trabajamos con lotes pequeños y cambiamos el café según la temporada.',d:'Hoy huele a pan recién hecho',n:'Café Nogal',t:'Café recién tostado, cada mañana',p:'Grano de origen, bollería del día y una mesa junto a la ventana.',c:'Ver la carta',k:'terracota',l:[['Espresso','1,80 €'],['Café con leche','2,40 €'],['Desayuno','6,50 €']]},
    rest:{a:'Del mercado a la brasa',b:'Compramos a primera hora y cocinamos con pocas cosas, bien hechas.',d:'Guárdate una mesa para esta noche',n:'La Brasa',t:'Cocina de mercado, a fuego vivo',p:'La carta cambia con lo que llega cada mañana.',c:'Reservar mesa',k:'grafito',l:[['Menú del día','15,90 €'],['Menú degustación','42 €'],['Arroces','desde 18 €']]},
    taller:{a:'Te enseñamos lo que cambiamos',b:'Fotos de cada pieza, precio cerrado y garantía por escrito.',d:'¿Un ruido raro? Tráelo y lo miramos',n:'Motor Ribera',t:'Tu coche, listo cuando te decimos',p:'Diagnóstico claro y presupuesto antes de tocar nada.',c:'Pedir presupuesto',k:'cobalto',l:[['Cambio de aceite','desde 69 €'],['Frenos','desde 95 €'],['Pre-ITV','35 €']]}};
  const K={botella:['#0d2b26','#14614f'],burdeos:['#2f0f1c','#8a2145'],terracota:['#371a10','#a3452a'],grafito:['#16181d','#33363f'],cobalto:['#111a4f','#2b3fd0']};
  const e={s:'moda',e:'elegante',k:'botella'},inp=$('#negocio'),pants=$$('.pant',taller);
  const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,26)||'tunegocio';
  const nombre=()=>inp.value.trim()||S[e.s].n;
  const marca=(g,v)=>$$(`[data-${g}]`,$('.panel')).forEach(b=>b.setAttribute('aria-pressed',b.dataset[g]===v));
  const pinta=funde=>{const o=S[e.s],n=nombre(),[d,a]=K[e.k];
    document.body.style.setProperty('--d',d);document.body.style.setProperty('--a',a);inp.placeholder=o.n;
    pants.forEach((p,i)=>{p.dataset.s=e.e;$('.m-nav b',p).textContent=n;$('strong',p).textContent=o.t;$('p',p).textContent=o.p;$$('.c',p).forEach(x=>x.textContent=o.c);
      $$('.m-serv div',p).forEach((f,j)=>{f.children[0].textContent=o.l[j][0];f.children[1].textContent=o.l[j][1]});
      const t=$$('.t2',p);t[0].textContent=o.a;t[1].textContent=o.d;$('.s-nos .d2',p).textContent=o.b;$('.n2',p).textContent=n;$('.dom',p).textContent=slug(n)+'.es';
      $$('img',p).forEach((im,k)=>{const src=`assets/img/demo-${e.s}${(i+k)%2?2:1}.webp`;if(im.getAttribute('src')!==src)im.src=src});
      if(funde)p.scrollTop=0;
      if(funde&&!quieto)p.animate([{opacity:.15,filter:'blur(6px)'},{opacity:1,filter:'none'}],{duration:480,easing:'ease-out'})});
    $('.url span').textContent=slug(n)+'.es';
    $('#idea').href=carta('Quiero una web como esta',`Hola, Akos:\n\nHe probado el diseñador de tu web y me gusta esta idea:\n\n- Negocio: ${n}\n- Sector: ${$('[data-s="'+e.s+'"]',$('.panel')).textContent}\n- Estilo: ${e.e}\n- Color: ${e.k}\n\nMe gustaría que la web sirviera para: `)};
  inp.addEventListener('input',()=>pinta());
  $('.panel').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
    for(const g of ['s','e','k'])if(b.dataset[g]){e[g]=b.dataset[g];marca(g,e[g]);if(g==='s'){e.k=S[e.s].k;marca('k',e.k)}pinta(g!=='k')}});
  pinta();
  // Las dos pantallas se desplazan y su menú funciona
  let tocado=false;
  pants.forEach(p=>{
    ['wheel','pointerdown','keydown'].forEach(t=>p.addEventListener(t,()=>{tocado=true},{passive:true}));
    p.addEventListener('scroll',()=>p.closest('.pantalla')?.classList.toggle('bajo',p.scrollTop>8),{passive:true});
    p.addEventListener('click',ev=>{const b=ev.target.closest('[data-ir]');if(!b)return;const d={nos:'.s-nos',hor:'.s-hor'}[b.dataset.ir];
      const y=d?$(d,p).offsetTop-(p.closest('.pantalla')?p.clientWidth*.14:0):0;p.scrollTo({top:y,behavior:quieto?'auto':'smooth'})})});
  // Un pequeño movimiento, una sola vez, para que se note que hay más
  if(!quieto){const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();
    setTimeout(()=>{if(tocado)return;pants.forEach(p=>p.scrollTo({top:p.clientHeight*.22,behavior:'smooth'}));setTimeout(()=>{if(!tocado)pants.forEach(p=>p.scrollTo({top:0,behavior:'smooth'}))},1100)},1500)},{threshold:.5});io.observe($('.giro'))}
  const v=$('.vista'),g=$('.giro');
  if(!quieto&&matchMedia('(hover:hover) and (min-width:961px)').matches){
    v.addEventListener('pointermove',m=>{const r=v.getBoundingClientRect();g.style.setProperty('--ry',((m.clientX-r.left)/r.width-.5)*7+'deg');g.style.setProperty('--rx',(.5-(m.clientY-r.top)/r.height)*5+'deg')});
    v.addEventListener('pointerleave',()=>{g.style.setProperty('--ry','0deg');g.style.setProperty('--rx','0deg')})}
}

// Trabajos: cada pantalla se desplaza y empieza en la parte más útil
$$('.ver img,.rollo img[data-y]').forEach(im=>{const c=im.parentElement;let puesto=false;
  const pon=()=>{if(puesto||!im.clientHeight||!im.complete)return;puesto=true;c.scrollTop=im.clientHeight*im.dataset.y;
    setTimeout(()=>c.addEventListener('scroll',()=>c.closest('.pc')?.classList.add('visto'),{passive:true}),300)};
  im.addEventListener('load',pon);pon()});

// Vídeo: solo se carga y se reproduce cuando se ve
const mira=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!quieto?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.3});
$$('video').forEach(v=>mira.observe(v));

// Calculadora
const tpv=$('.tpv');
if(tpv){
  const pide=$('#pedir');
  const suma=()=>{let t=0,m=0;const l=[];
    $$('input:checked',tpv).forEach(i=>{const p=+i.dataset.p;if(!p)return;i.dataset.m?m+=p:t+=p;l.push([i.dataset.n,euros(p)+(i.dataset.m?'/mes':'')])});
    $('.tique ul').replaceChildren(...l.map(f=>{const li=document.createElement('li');f.forEach(x=>{const s=document.createElement('span');s.textContent=x;li.append(s)});return li}));
    $('#total').textContent=euros(t);$('#mes').textContent=m?(EN?`Plus ${euros(m)} a month for maintenance.`:`Más ${euros(m)} al mes de mantenimiento.`):(EN?'No monthly fee.':'Sin cuota mensual.');
    pide.href=carta('Presupuesto web','Hola, Akos:\n\nHe hecho este cálculo en tu web:\n\n'+l.map(f=>'- '+f.join(': ')).join('\n')+`\n\nTotal: ${euros(t)} + IVA`+(m?` y ${euros(m)}/mes + IVA`:'')+'\n\nMi negocio es: ')};
  tpv.addEventListener('change',suma);suma();
}

// Contacto: prepara un correo, no guarda nada
$('.carta')?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);
  location.href=carta(`${d.get('que')}: ${d.get('nombre')}`,`Hola, Akos:\n\n${d.get('texto')}\n\nNegocio: ${d.get('nombre')}\nMe interesa: ${d.get('que')}`);
  $('.aviso').textContent=EN?`Your email app opens with the message written. If it doesn't open, write to me at ${CORREO}.`:`Se abre tu programa de correo con el mensaje escrito. Si no se abre, escríbeme a ${CORREO}.`});

// Demo de reservas
const res=$('#demo-citas');
if(res){let dia,hora;const D=$('.dias',res),H=$('.horas',res),ok=$('.ok',res),go=$('.go',res);
  const marca=(c,b)=>$$('button',c).forEach(x=>x.setAttribute('aria-pressed',x===b));
  const bot=(txt,f)=>{const b=document.createElement('button');b.type='button';b.textContent=txt;b.setAttribute('aria-pressed',false);b.onclick=()=>f(b);return b};
  const horas=k=>{hora=null;go.disabled=true;H.replaceChildren(...['10:00','11:00','12:30','16:00','17:30','19:00'].map((h,i)=>{const b=bot(h,b=>{hora=h;marca(H,b);go.disabled=false});b.disabled=(i*3+k)%4===0;return b}))};
  for(let i=1,k=0;k<5;i++){const d=new Date();d.setDate(d.getDate()+i);if(d.getDay()===0||['25-12','1-1','6-1'].includes(d.getDate()+'-'+(d.getMonth()+1)))continue;const n=k++;D.append(bot(d.toLocaleDateString(EN?'en-GB':'es-ES',{weekday:'short',day:'numeric',month:'short'}),b=>{dia=d;marca(D,b);horas(n);ok.hidden=true}))}
  go.onclick=()=>{ok.hidden=false;ok.textContent=EN?`Test appointment: ${dia.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})} at ${hora}. On your website, confirmation emails would be sent here.`:`Cita de prueba: ${dia.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})} a las ${hora}. En tu web, aquí se enviarían los correos de confirmación.`};
  D.firstChild.click();
}

// Demo de tienda
const cesta=$('#demo-tienda');
if(cesta){const n={};$$('.prod',cesta).forEach(p=>$('button',p).addEventListener('click',()=>{n[p.dataset.n]=(n[p.dataset.n]||0)+1;let u=0,t=0;$$('.prod',cesta).forEach(q=>{const c=n[q.dataset.n]||0;u+=c;t+=c*q.dataset.p});$('.ok',cesta).textContent=(EN?`Basket: ${u} ${u===1?'product':'products'}, ${euros(t)}. It's a test, nothing is charged.`:`Cesta: ${u} ${u===1?'producto':'productos'}, ${euros(t)}. Es una prueba, no se cobra nada.`)}))}
}
