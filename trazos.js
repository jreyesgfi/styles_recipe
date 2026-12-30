(()=>{
 const motifs={
 greek:'M24 28H374M24 40H374 M58 40V55H168V40 M67 55Q68 71 83 77H143Q158 71 159 55 M81 84H145 M86 84L80 298 M99 84L96 298 M113 84V298 M127 84L130 298 M140 84L146 298 M261 40V55H371V40 M270 55Q271 71 286 77H346Q361 71 362 55 M289 84L283 298 M302 84L299 298 M316 84V298 M330 84L333 298 M343 84L349 298',
 roman:'M15 285V166A156 156 0 0 1 327 166V285 M39 285V166A132 132 0 0 1 303 166V285 M7 166H48 M294 166H338 M171 10V34 M93 31L105 52 M249 31L237 52 M36 88L57 100 M306 88L285 100',
 byzantine:'M12 173A161 161 0 0 1 334 173 M32 173A141 141 0 0 1 314 173 M0 173H360 M173 12Q58 58 67 173Q79 214 149 264 M173 12Q288 58 279 173Q267 214 197 264 M173 12V173',
 andalusi:'M95 288V207C-14 80 103 12 184 12S382 80 273 207V288 M120 288V201C26 96 115 34 184 34S342 96 248 201V288 M53 287V0H315V287 M80 207H134 M234 207H288',
 romanesque:'M16 270V163A159 159 0 0 1 334 163V270 M39 270V163A136 136 0 0 1 311 163V270 M65 270V163A110 110 0 0 1 285 163V270 M91 270V163A84 84 0 0 1 259 163V270 M4 163H106 M242 163H350 M4 174H106 M242 174H350',
 gothic:'M28 294V217Q28 78 179 4Q330 78 330 217V294 M49 294V217Q49 93 179 28Q309 93 309 217V294 M49 227Q49 153 114 114Q179 153 179 227V294 M179 227Q179 153 244 114Q309 153 309 227 M214 104A35 35 0 1 1 144 104A35 35 0 1 1 214 104',
 renaissance:'M0 25H370M0 34H370 M0 167H370 M22 285V167A80 80 0 0 1 182 167V285 M182 167A80 80 0 0 1 342 167V285 M165 167V181H199V167 M172 181V280 M192 181V280 M102 87V34 M262 87V34',
 baroque:'M15 270C230 290 312 4 154 12C38 18 62 175 155 139C216 116 174 47 145 79 M15 252C204 271 284 31 156 30C68 29 82 150 151 121 M163 192Q213 133 348 150 M190 203Q233 151 355 167',
 rococo:'M6 259C116 265 67 143 138 139C222 134 172 229 144 190C133 176 149 169 154 174 M112 249C165 277 256 193 233 125C191 2 352 0 333 72C320 121 259 86 289 63 M223 199Q307 87 349 157Q304 126 223 199',
 neoclassic:'M0 124L190 14L380 124H0 M43 113L190 28L337 113H43 M0 139H380 M26 140V153H84V140 M36 153V290 M74 153V290 M161 140V153H219V140 M171 153V290 M209 153V290 M306 153V290 M344 153V290',
 historic:'M12 284V198Q12 71 154 12Q296 71 296 198V284 M36 284V198Q36 88 154 39Q272 88 272 198V284 M36 235Q40 154 95 138Q150 154 154 235Q158 154 213 138Q268 154 272 235 M154 235V284 M154 39V138',
 industrial:'M2 260L328 26 M2 277L341 34 M0 260H364 M60 219L126 260V171L192 260V124L258 260V76L324 260V29 M2 273H360',
 nouveau:'M10 278C213 263 34 80 221 24C345-13 371 145 271 139C206 135 241 55 279 89 M28 292C239 260 65 93 224 41 M113 205C122 92 31 146 40 56C60 109 141 87 113 205 M119 215C161 151 259 230 281 155Q202 172 119 215',
 deco:'M22 276V147H68V105H114V62H160V14H206V62H252V105H298V147H344V276 M68 105V276 M114 62V276 M160 14V276 M206 14V276 M252 62V276 M298 105V276 M22 224L183 105L344 224',
 modern:'M14 48H352V208H14Z M14 100H352 M14 142H352 M85 100V142 M156 100V142 M227 100V142 M298 100V142 M58 208V284 M184 208V284 M310 208V284 M169 48V18H271',
 organic:'M0 101H322V121H0 M51 163H375V184H51Z M96 121V163 M253 121V163 M184 101V8H252V101 M107 184V240 M0 270Q66 210 141 247T316 205 M0 287Q70 228 141 264T316 222',
 brutalist:'M8 40H241L337 7 M241 40V149L337 115V7 M8 40V149H241 M47 149V216H285V133 M85 216V287 M235 216V287 M41 68H109V115H41Z M137 68H205V115H137Z',
 hightech:'M32 287V36H278V287 M32 36L278 245H32L278 36 M302 287V61Q302 12 253 12H0 M326 287V61Q326-12 253-12 M32 140H278',
 postmodern:'M8 123L113 36V72H219V36L324 123H8 M8 138H324 M47 138V286 M78 138V286 M254 138V286 M285 138V286 M136 286V204A30 30 0 0 1 196 204V286',
 deconstruct:'M4 197L107 38L264 11L349 205L156 275Z M107 38L156 275L264 11 M4 197L208 159L349 205 M107 38L208 159'
 };
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const ns='http://www.w3.org/2000/svg';
 const records=new Map();
 const clamp=x=>Math.min(1,Math.max(0,x));
 let frame=0;
 function update(){
  frame=0;
  const h=document.documentElement.clientHeight;
  const limit=Math.max(0,document.documentElement.scrollHeight-h);
  const changes=[];
  for(const [svg,r] of records){
   if(!svg.isConnected){records.delete(svg);continue}
   const b=svg.getBoundingClientRect();
   if(!b.height)continue;
   // Relate the pen position to the viewport, including the final scrollable pixel.
   const center=b.top+b.height/2;
   const start=h*.98;
   const end=Math.max(h*.31,center+scrollY-limit);
   let t=motion.matches||!limit||scrollY>=limit-1?1:clamp((start-center)/Math.max(1,start-end));
   if(t!==r.t)changes.push([r,t]);
  }
  for(const [r,t] of changes){
   r.t=t;
   const cursor=t*r.length;
   for(const p of r.strokes){
    const value=1-clamp((cursor-p.start)/p.length);
    if(p.value!==value){p.el.style.strokeDashoffset=value;p.value=value}
   }
  }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 function draw(host,id,where,box='0 0 360 280'){
  if(!host||!motifs[id]||host.querySelector(':scope > .trazo'))return;
  const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('class','trazo visible '+where);svg.setAttribute('aria-hidden','true');
  svg.setAttribute('viewBox',box);svg.setAttribute('preserveAspectRatio','xMidYMid meet');
  const r={strokes:[],length:0,t:-1};
  // Separate every pen lift. SVG otherwise restarts the dash on each subpath.
  for(const d of motifs[id].split(/(?=M)/)){
   const el=document.createElementNS(ns,'path');el.setAttribute('d',d);el.setAttribute('pathLength','1');
   el.style.strokeDashoffset=1;svg.append(el);
  }
  host.append(svg);
  for(const el of svg.children){
   const length=Math.max(1,el.getTotalLength());
   r.strokes.push({el,start:r.length,length,value:1});r.length+=length
  }
  records.set(svg,r);schedule()
 }
 for(const a of document.querySelectorAll('article.style')){
  draw(a.querySelector('.stylehead'),a.id,'head-ink');
  draw(a.querySelector('.real figcaption'),a.id,'caption-ink','0 0 360 152');
  draw(a.querySelector('.recognition'),a.id,'side-ink');
 }
 const target=document.getElementById('style-detail');
 if(target){
  const id=new URLSearchParams(location.search).get('estilo');
  function mount(){
   const grid=target.querySelector('.gallery-grid');
   if(!grid)return false;
   draw(target.querySelector('.detail-top'),id,'head-ink');
   draw(target.querySelector('.detail-footnote'),id,'foot-ink');
   function rows(){
    grid.querySelectorAll('.gallery-row').forEach((row,i)=>{
     if(i%2===0&&i!==0)return;
     const bands=[...row.querySelectorAll('.country-band')];
     const band=bands.find(b=>!b.querySelector('.country-label'))||bands.at(-1);
     if(band)draw(band,id,'row-ink',i%4===1?'0 36 360 158':'0 0 360 158');
    });
    schedule()
   }
   new MutationObserver(rows).observe(grid,{childList:true});
   rows();return true
  }
  if(!mount()){const observer=new MutationObserver(()=>{if(mount())observer.disconnect()});observer.observe(target,{childList:true})}
 }
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);addEventListener('pageshow',schedule);
 motion.addEventListener('change',schedule);
 if('ResizeObserver' in window)new ResizeObserver(schedule).observe(document.body);
 document.fonts.ready.then(schedule);
})();
