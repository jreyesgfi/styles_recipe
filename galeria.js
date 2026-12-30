(() => {
  "use strict";
  const atlas=window.ATLAS;
  if (!atlas) return;
  const {styles,geo}=atlas;
  const photos=window.ATLAS_PHOTOS||{};
  const collator=new Intl.Collator("es",{sensitivity:"base"});
  const esc=(str)=>String(str).replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
  const norm=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
  const levels=["Sin ejemplos seleccionados","Presencia documentada","Presencia muy destacada"];
  const legend='<div class="map-legend" aria-label="Leyenda del mapa"><span class="none"><i></i>Sin ejemplos</span><span class="some"><i></i>Documentada</span><span class="strong"><i></i>Destacada</span></div>';
  function mapMarkup(style,interactive){
    const parts=Object.entries(geo.countries).sort((a,b)=>Number(b[1].context)-Number(a[1].context));
    let out='<svg class="atlas-map" viewBox="'+geo.viewbox+'" xmlns="http://www.w3.org/2000/svg" aria-label="Presencia del estilo '+esc(style.name)+' en Europa" role="group">';
    // First draw borders; microstate markers are painted last, making them selectable.
    let dots='';
    for(const [code,country] of parts){
      const record=style.countries[code];
      const level=record?.level||0;
      const title=country.name+(country.context?"":' · '+levels[level]+(record?' · '+record.examples.length+' ejemplos':''));
      const classes=country.context?'map-context':'level-'+level+(interactive?' country-link':'');
      const path=country.d?'<path class="map-shape" d="'+country.d+'"/>':'';
      const inner='<title>'+esc(title)+'</title>'+path;
      if(path)out+=interactive&&!country.context
        ?'<a class="'+classes+'" data-country="'+code+'" href="#pais-'+code+'" aria-label="'+esc(title)+'">'+inner+'</a>'
        :'<g class="'+classes+'">'+inner+'</g>';
      if(country.dot){
        const shape='<title>'+esc(title)+'</title><circle class="map-shape map-dot" cx="'+country.dot[0]+'" cy="'+country.dot[1]+'" r="'+(interactive?3.5:2.5)+'"/>';
        dots+=interactive&&!country.context
          ?'<a class="'+classes+'" data-country="'+code+'" href="#pais-'+code+'" aria-label="'+esc(title)+'">'+shape+'</a>'
          :'<g class="'+classes+'">'+shape+'</g>';
      }
    }
    out+=dots+'</svg>'+legend;
    if(interactive)out+='<p class="map-hover-label" aria-live="polite">Pulsa un país para ver sus ejemplos.</p><p class="map-note">El color indica la presencia del estilo en la selección, sin expresar porcentajes.</p>';
    return out;
  }
  for(const host of document.querySelectorAll('.map-host[data-mode="mini"]')){
    const style=styles[host.dataset.map];if(style)host.innerHTML=mapMarkup(style,false);
  }
  const detail=document.getElementById("style-detail");
  if(!detail)return;
  const params=new URLSearchParams(location.search);
  const style=styles[params.get("estilo")];
  if(!style){
    detail.innerHTML='<div class="empty-country"><h3>Selecciona un estilo</h3><p>Vuelve a la <a href="index.html#cronologia">cronología del atlas</a> para consultar sus ejemplos.</p></div>';return;
  }
  document.title=style.name+" · Ejemplos por países · Atlas visual";
  document.getElementById("style-page").style.setProperty("--accent",style.accent);
  document.getElementById("back-to-style").href="index.html#"+style.id;
  const ordered=Object.entries(style.countries).sort(([a],[b])=>{
    if(a==="ES")return -1;if(b==="ES")return 1;
    return collator.compare(geo.names[a],geo.names[b]);
  });
  const eu=new Set(geo.europe);
  const total=ordered.reduce((n,[,r])=>n+r.examples.length,0);
  detail.innerHTML='<div class="detail-top"><div><div class="style-date">'+esc(style.dates)+'</div><h1>'+esc(style.name)+'</h1><p class="keywords">'+esc(style.keywords)+'</p><p class="style-intro">'+esc(style.definition||style.idea)+'</p>'+(style.features?.length?'<ul class="definition-features">'+style.features.map(f=>'<li>'+esc(f)+'</li>').join("")+'</ul>':'')+'<p class="map-instruction">'+total+' obras · '+ordered.length+' países y territorios</p></div><div class="map-host map-large" id="detail-map">'+mapMarkup(style,true)+'</div></div>'+
  '<section class="search-area" aria-labelledby="sample-title"><h2 id="sample-title">Galería de obras</h2><div class="search-row"><input type="search" id="example-search" aria-label="Buscar edificio, ciudad o país" placeholder="Busca un edificio, una ciudad o un país…" autocomplete="off"><button type="button" id="clear-search">Limpiar</button></div><p class="search-feedback" id="search-feedback" role="status"></p><nav class="country-jumps" id="country-jumps" aria-label="Países con ejemplos"></nav></section>'+
  '<div class="gallery-grid" id="country-results" aria-label="Galería fotográfica"></div><p class="detail-footnote">Pulsa una fotografía para verla completa y consultar sus créditos. Los encuadres de la galería se adaptan a la pantalla. Selección didáctica no exhaustiva. Las fronteras del mapa son las actuales y se usan únicamente para localizar las obras; los estilos históricos pueden atravesarlas y algunos edificios tienen fases o lenguajes mixtos. Se priorizan las obras reconocibles; en España se amplía la muestra. Cartografía: <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> (dominio público). Consulta contextual: <a href="https://whc.unesco.org/en/list/" target="_blank" rel="noopener">UNESCO</a>, <a href="https://www.riba.org/explore/riba-collections/architectural-styles/" target="_blank" rel="noopener">RIBA</a> y <a href="https://smarthistory.org/" target="_blank" rel="noopener">Smarthistory</a>. <a href="index.html#'+style.id+'">Volver a la ficha visual.</a></p>';
  const input=document.getElementById("example-search"),clear=document.getElementById("clear-search"),results=document.getElementById("country-results"),feedback=document.getElementById("search-feedback"),jumps=document.getElementById("country-jumps"),map=document.getElementById("detail-map");
  let activeCountry=null,temporary=null;
  let visibleWorks=[],currentWork=-1,lastTrigger=null;
  const dialog=document.createElement("dialog");
  dialog.className="work-dialog";
  dialog.innerHTML='<div class="viewer-toolbar"><span class="viewer-pos" id="viewer-pos"></span><button type="button" class="viewer-close" id="viewer-close" aria-label="Cerrar vista ampliada">✕</button></div><div class="viewer-stage"><button type="button" id="viewer-prev" class="viewer-nav prev" aria-label="Obra anterior">‹</button><div id="viewer-media"></div><button type="button" id="viewer-next" class="viewer-nav next" aria-label="Obra siguiente">›</button></div><div class="viewer-caption"><div><p class="viewer-kind" id="viewer-kind"></p><h2 id="viewer-title"></h2><p id="viewer-place"></p></div><div class="viewer-source" id="viewer-source"></div></div>';
  dialog.setAttribute('aria-labelledby','viewer-title');
  document.body.append(dialog);
  const viewerMedia=dialog.querySelector('#viewer-media'),viewerTitle=dialog.querySelector('#viewer-title'),viewerPlace=dialog.querySelector('#viewer-place'),viewerSource=dialog.querySelector('#viewer-source'),viewerKind=dialog.querySelector('#viewer-kind'),viewerPos=dialog.querySelector('#viewer-pos');
  const sourceSearch=(work)=>'https://commons.wikimedia.org/w/index.php?search='+encodeURIComponent(work.e.name+" "+work.e.city)+'&title=Special:MediaSearch&type=image';
  function placeholder(work){
    return '<div class="photo-placeholder" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="7" y="9" width="34" height="30" rx="1"/><circle cx="17" cy="18" r="3"/><path d="M7 34l11-11 8 8 5-5 10 10"/></svg><span>Fotografía pendiente</span></div>';
  }
  function showWork(i){
    if(i<0||i>=visibleWorks.length)return;
    currentWork=i;
    const work=visibleWorks[i],photo=work.photo;
    viewerTitle.textContent=work.e.name;
    viewerPlace.textContent=work.e.city+' · '+geo.names[work.code];
    viewerKind.textContent=style.name;
    viewerPos.textContent=(i+1)+' / '+visibleWorks.length;
    viewerMedia.innerHTML=photo?.src?'<img src="'+esc(photo.src)+'" alt="'+esc(work.e.name)+'" referrerpolicy="no-referrer">':placeholder(work);
    if(photo?.src){
      const img=viewerMedia.querySelector('img');
      img.addEventListener('error',()=>{viewerMedia.innerHTML=placeholder(work)},{once:true});
    }
    const credit=photo?.author?'<span>'+esc(photo.author)+(photo.license?' · '+(photo.licenseUrl?'<a href="'+esc(photo.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(photo.license)+'</a>':esc(photo.license)):'')+'</span>':photo?.file?'<span>Consulta los créditos y la licencia en la ficha original.</span>':'<span>Sin fotografía seleccionada para esta obra.</span>';
    viewerSource.innerHTML=credit+'<a href="'+esc(photo?.source||sourceSearch(work))+'" target="_blank" rel="noopener noreferrer">'+(photo?.source?'Fotografía y créditos ↗':'Buscar imágenes de la obra ↗')+'</a>'+(photo?.article?'<a href="'+esc(photo.article)+'" target="_blank" rel="noopener noreferrer">Más información ↗</a>':'');
    dialog.querySelector('#viewer-prev').disabled=i===0;
    dialog.querySelector('#viewer-next').disabled=i===visibleWorks.length-1;
  }
  function openWork(i,trigger){
    lastTrigger=trigger;
    showWork(i);
    if(!dialog.open){dialog.showModal();document.body.classList.add('viewer-open');dialog.querySelector('#viewer-close').focus();}
  }
  dialog.querySelector('#viewer-close').addEventListener('click',()=>dialog.close());
  dialog.querySelector('#viewer-prev').addEventListener('click',()=>showWork(currentWork-1));
  dialog.querySelector('#viewer-next').addEventListener('click',()=>showWork(currentWork+1));
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{document.body.classList.remove('viewer-open');if(lastTrigger?.isConnected)lastTrigger.focus({preventScroll:true})});
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();showWork(currentWork-1)}if(e.key==='ArrowRight'){e.preventDefault();showWork(currentWork+1)}});
  function ratioOf(photo){
    if(photo?.ratio) return photo.ratio;
    try{
      if(!photo?.src?.startsWith("data:image/webp;base64,"))return 1.25;
      const b=atob(photo.src.split(",",2)[1].slice(0,56)), u=i=>b.charCodeAt(i);
      if(b.slice(12,16)==="VP8 "&&u(23)===157&&u(24)===1&&u(25)===42){
        return ((u(26)|u(27)<<8)&16383)/((u(28)|u(29)<<8)&16383);
      }
      if(b.slice(12,16)==="VP8X")return (1+u(24)+(u(25)<<8)+(u(26)<<16))/(1+u(27)+(u(28)<<8)+(u(29)<<16));
      if(b.slice(12,16)==="VP8L"){const bits=u(21)|(u(22)<<8)|(u(23)<<16)|(u(24)<<24);return (1+(bits&16383))/(1+((bits>>>14)&16383));}
    }catch{}
    return 1.25;
  }
  let layoutColumns=0;
  function layoutRows(force=false){
    const w=results.clientWidth, columns=w>=1780?5:w>=945?4:w>=630?3:w>=305?2:1;
    if(!force&&columns===layoutColumns)return;
    layoutColumns=columns;
    const cards=[...results.querySelectorAll(".gallery-work")], notice=[...results.querySelectorAll(".empty-country")];
    const rows=Math.ceil(cards.length/columns);
    const small=rows?Math.floor(cards.length/rows):0, extra=rows?cards.length%rows:0;
    const fragment=document.createDocumentFragment();
    for(const n of notice)fragment.append(n);
    let at=0;
    for(let i=0;i<rows;i++){
      const row=document.createElement("div");row.className="gallery-row";
      const size=small+(i<extra?1:0);
      for(let j=0;j<size;j++){
        const card=cards[at++], ratio=Number(card.dataset.ratio)||1.25;
        const weight=columns<=2?Math.max(.92,Math.min(1.38,ratio)):Math.max(.78,Math.min(1.65,ratio));
        const slot=document.createElement("div");slot.className="gallery-slot";
        slot.style.setProperty("--tile-weight",weight.toFixed(3));
        const band=document.createElement("div");band.className="country-band";
        if(card.dataset.countryName){
          const label=document.createElement("div");label.className="country-label";label.dataset.level=card.dataset.countryLevel;
          const name=document.createElement("span");name.className="country-label-name";name.textContent=card.dataset.countryName;
          const count=document.createElement("span");count.className="country-label-count";
          count.textContent=card.dataset.countryCount+(Number(card.dataset.countryCount)===1?" ejemplo":" ejemplos");
          label.append(name,count);band.append(label);
        }
        slot.append(band,card);row.append(slot);
      }
      fragment.append(row);
    }
    results.replaceChildren(fragment);
  }
  function section(code,record,items){
    const country=geo.names[code];
    return items.map((e,i)=>{
      const key=style.id+'-'+code+'-'+record.examples.indexOf(e);
      const photo=photos[key];
      const focus=({"deco-US-0":23,"nouveau-ES-0":28,"nouveau-ES-1":31,"baroque-IT-0":30,"postmodern-US-0":30,"industrial-FR-0":29,"gothic-FR-0":32,"organic-US-0":51})[key]||42;
      const index=visibleWorks.push({e,code,photo,key})-1;
      const countryTag=i===0?' data-country-name="'+esc(country)+'" data-country-level="'+record.level+'" data-country-count="'+items.length+'"':'';
      const target=i===0?' id="pais-'+code+'"':'';
      return '<button type="button" class="gallery-work'+(!photo?.src?' no-photo':'')+(i===0&&code===activeCountry?' is-country-selected':'')+'"'+target+countryTag+' data-focus style="--y:'+focus+'%" data-ratio="'+ratioOf(photo)+'" data-work="'+index+'" aria-label="Ampliar '+esc(e.name)+' — '+esc(e.city)+', '+esc(country)+'">'+(photo?.src?'<img src="'+esc(photo.src)+'" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">':placeholder({e,code}))+'<div class="work-caption"><b>'+esc(e.name)+'</b><span>'+esc(e.city)+' · '+esc(country)+'</span></div><span class="work-expand" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg></span></button>';
    }).join('');
  }
  results.addEventListener('click',event=>{const btn=event.target.closest('[data-work]');if(btn)openWork(Number(btn.dataset.work),btn)});
  results.addEventListener('error',event=>{
    if(event.target.tagName!=='IMG')return;
    const img=event.target,btn=img.closest('.gallery-work');if(!btn)return;
    img.remove();btn.classList.add('no-photo');btn.insertAdjacentHTML('afterbegin',placeholder(visibleWorks[Number(btn.dataset.work)]));
  },true);
  function render(){
    const tokens=norm(input.value).split(/\s+/).filter(Boolean);
    let list=ordered.map(([code,record])=>{
      const items=record.examples.filter(e=>tokens.every(t=>norm(geo.names[code]+" "+e.name+" "+e.city).includes(t)));
      return {code,record,items};
    }).filter(e=>e.items.length);
    visibleWorks=[];
    let html='';
    const insideList=list.filter(e=>eu.has(e.code));
    const outsideList=list.filter(e=>!eu.has(e.code));
    if(temporary && !style.countries[temporary] && !tokens.length){
      html+='<section class="empty-country" id="pais-'+temporary+'" tabindex="-1"><h3>'+esc(geo.names[temporary])+'</h3><p>Este país no cuenta con ejemplos seleccionados para este estilo en el atlas. Esto no implica que no exista ninguna influencia o manifestación puntual.</p></section>';
    }
    for(const e of insideList)html+=section(e.code,e.record,e.items);
    if(outsideList.length){for(const e of outsideList)html+=section(e.code,e.record,e.items)}
    if(!list.length && !html)html='<div class="empty-country"><h3>No hay coincidencias</h3><p>Prueba con el nombre del edificio, una ciudad o un país.</p></div>';
    results.innerHTML=html;
    layoutRows(true);
    const n=list.reduce((s,e)=>s+e.items.length,0);
    feedback.textContent=n+' '+(n===1?'ejemplo':'ejemplos')+' · '+list.length+' '+(list.length===1?'país o territorio':'países o territorios');
    jumps.innerHTML=list.map(e=>'<a href="#pais-'+e.code+'" data-jump="'+e.code+'">'+esc(geo.names[e.code])+'</a>').join("");
    for(const link of map.querySelectorAll('[data-country]'))link.classList.toggle('is-selected',link.dataset.country===activeCountry);
  }
  function goCountry(code,{update=true,scroll=true}={}){
    if(!geo.names[code])return;
    input.value="";
    activeCountry=code;
    temporary=style.countries[code]?null:code;
    render();
    if(update)history.replaceState(null,"","#pais-"+code);
    const section=document.getElementById("pais-"+code);
    if(section&&scroll){section.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});section.focus({preventScroll:true});}
  }
  map.addEventListener("click",event=>{
    const a=event.target.closest("[data-country]");if(!a)return;
    event.preventDefault();goCountry(a.dataset.country);
  });
  const label=map.querySelector(".map-hover-label");
  for(const a of map.querySelectorAll("[data-country]")){
    const show=()=>{label.textContent=a.getAttribute("aria-label")};
    a.addEventListener("mouseenter",show);a.addEventListener("focus",show);
    a.addEventListener("mouseleave",()=>{label.textContent="Pulsa un país para ver sus ejemplos."});
  }
  jumps.addEventListener("click",event=>{
    const a=event.target.closest("[data-jump]");if(!a)return;
    // Preserve current keyword filtering when following a visible country link.
    event.preventDefault();activeCountry=a.dataset.jump;render();
    history.replaceState(null,"","#pais-"+activeCountry);
    const target=document.getElementById("pais-"+activeCountry);if(target){target.scrollIntoView({behavior:"smooth"});target.focus({preventScroll:true})}
  });
  input.addEventListener("input",()=>{activeCountry=null;temporary=null;render();if(location.hash)history.replaceState(null,"",location.pathname+location.search)});
  clear.addEventListener("click",()=>{input.value="";activeCountry=null;temporary=null;render();history.replaceState(null,"",location.pathname+location.search);input.focus()});
  window.addEventListener("hashchange",()=>{const match=location.hash.match(/^#pais-([A-Z]{2})$/);if(match)goCountry(match[1],{update:false})});
  render();
  if(window.ResizeObserver)new ResizeObserver(()=>layoutRows()).observe(results);
  else window.addEventListener("resize",()=>layoutRows());
  const initial=location.hash.match(/^#pais-([A-Z]{2})$/);
  if(initial)requestAnimationFrame(()=>goCountry(initial[1],{update:false}));
})();
