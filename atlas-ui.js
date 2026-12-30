(() => {
  "use strict";
  const atlas=window.ATLAS;
  if (!atlas) return;
  const {styles,geo}=atlas;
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
    if(interactive)out+='<p class="map-hover-label" aria-live="polite">Pulsa un país para ver sus ejemplos.</p><p class="map-note">Colores cualitativos de la selección: sin ejemplo seleccionado, presencia documentada y presencia muy destacada. No representan porcentajes ni un inventario exhaustivo.</p>';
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
  detail.innerHTML='<div class="detail-top"><div><div class="style-date">'+esc(style.dates)+'</div><h1>'+esc(style.name)+'</h1><p class="keywords">'+esc(style.keywords)+'</p><p class="style-intro">'+esc(style.idea)+'</p><p class="map-instruction">'+total+' ejemplos seleccionados · '+ordered.length+' territorios o países.</p></div><div class="map-host map-large" id="detail-map">'+mapMarkup(style,true)+'</div></div>'+
  '<section class="search-area" aria-labelledby="sample-title"><h2 id="sample-title">Edificios y lugares de referencia</h2><div class="search-row"><input type="search" id="example-search" aria-label="Buscar edificio, ciudad o país" placeholder="Busca un edificio, una ciudad o un país…" autocomplete="off"><button type="button" id="clear-search">Limpiar</button></div><p class="search-feedback" id="search-feedback" role="status"></p><nav class="country-jumps" id="country-jumps" aria-label="Países con ejemplos"></nav></section>'+
  '<div class="result-list" id="country-results"></div><p class="detail-footnote">Selección didáctica no exhaustiva. Las fronteras del mapa son las actuales y se usan únicamente para localizar las obras; los estilos históricos pueden atravesarlas y algunos edificios tienen fases o lenguajes mixtos. Se priorizan las obras reconocibles; en España se amplía la muestra. Cartografía: <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> (dominio público). Consulta contextual: <a href="https://whc.unesco.org/en/list/" target="_blank" rel="noopener">UNESCO</a>, <a href="https://www.riba.org/explore/riba-collections/architectural-styles/" target="_blank" rel="noopener">RIBA</a> y <a href="https://smarthistory.org/" target="_blank" rel="noopener">Smarthistory</a>. <a href="index.html#'+style.id+'">Volver a la ficha visual.</a></p>';
  const input=document.getElementById("example-search"),clear=document.getElementById("clear-search"),results=document.getElementById("country-results"),feedback=document.getElementById("search-feedback"),jumps=document.getElementById("country-jumps"),map=document.getElementById("detail-map");
  let activeCountry=null,temporary=null;
  function section(code,record,items){
    return '<section class="country-section'+(code==="ES"?' spain':'')+(code===activeCountry?' is-selected':'')+'" id="pais-'+code+'" data-level="'+record.level+'" tabindex="-1"><h3><i class="country-marker" aria-hidden="true"></i>'+esc(geo.names[code])+'</h3><ul class="building-list">'+items.map(e=>'<li><b>'+esc(e.name)+'</b><span>'+esc(e.city)+'</span></li>').join("")+'</ul></section>';
  }
  function render(){
    const tokens=norm(input.value).split(/\s+/).filter(Boolean);
    let list=ordered.map(([code,record])=>{
      const items=record.examples.filter(e=>tokens.every(t=>norm(geo.names[code]+" "+e.name+" "+e.city).includes(t)));
      return {code,record,items};
    }).filter(e=>e.items.length);
    let html='',outside=false;
    const insideList=list.filter(e=>eu.has(e.code));
    const outsideList=list.filter(e=>!eu.has(e.code));
    if(temporary && !style.countries[temporary] && !tokens.length){
      html+='<section class="empty-country" id="pais-'+temporary+'" tabindex="-1"><h3>'+esc(geo.names[temporary])+'</h3><p>Este país no cuenta con ejemplos seleccionados para este estilo en el atlas. Esto no implica que no exista ninguna influencia o manifestación puntual.</p></section>';
    }
    for(const e of insideList)html+=section(e.code,e.record,e.items);
    if(outsideList.length){html+='<h2 class="world-divider">Fuera del mapa europeo</h2>';for(const e of outsideList)html+=section(e.code,e.record,e.items)}
    if(!list.length && !html)html='<div class="empty-country"><h3>No hay coincidencias</h3><p>Prueba con el nombre del edificio, una ciudad o un país.</p></div>';
    results.innerHTML=html;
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
  const initial=location.hash.match(/^#pais-([A-Z]{2})$/);
  if(initial)requestAnimationFrame(()=>goCountry(initial[1],{update:false}));
})();
