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
 neoclassic:'M0 124L190 14L380 124M0 124H380 M43 113L190 28L337 113M43 113H337 M0 139H380 M26 140V153H84V140 M36 153V290 M74 153V290 M161 140V153H219V140 M171 153V290 M209 153V290 M306 153V290 M344 153V290',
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
 // Architectural studies, drawn in order around the map and gallery entrance.
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const polar=(i,n,r)=>[100+r*Math.sin(2*Math.PI*i/n),70-r*Math.cos(2*Math.PI*i/n)].join(' ');
 const ring=r=>'M'+(100-r)+' 70a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0';
 const rose=n=>ring(65)+repeat(n,i=>'M'+polar(i-.5,n,13)+'Q'+polar(i-.8,n,55)+' '+polar(i,n,61)+'Q'+polar(i+.8,n,55)+' '+polar(i+.5,n,13))+ring(13)+ring(6);
 const star=(n,r)=>'M'+repeat(2*n,i=>polar(i,2*n,i%2?r:66)+' ')+'Z';
 const arcades=(n,h,base=134)=>repeat(n,i=>'M'+(4+i*192/n)+' '+base+'V'+h+'a'+96/n+' '+96/n+' 0 0 1 '+192/n+' 0V'+base);
 const grid=(n,m)=>repeat(n+1,i=>'M'+(8+184*i/n)+' 12V128')+repeat(m+1,i=>'M8 '+(12+116*i/m)+'H192');
 const fan=n=>repeat(n,i=>'M100 138L'+(100+130*Math.sin((i/(n-1)-.5)*1.62))+' '+(138-130*Math.cos((i/(n-1)-.5)*1.62)));
 const vine='M2 128C118 134 38 6 146 12C218 16 198 108 143 96C94 85 140 29 159 60';
 const leaf='M0 132C80 135 116 52 190 6Q179 124 62 114M54 116Q62 28 190 6';
 const pediment='M3 86L100 26L197 86M3 86H197M27 80L100 36L173 80M27 80H173M0 96H200M12 108H188';
 const studies={
  greek:[pediment,'M4 20H196M4 33H196M26 33C-16 65 51 98 57 59C59 38 28 42 36 58M174 33C216 65 149 98 143 59C141 38 172 42 164 58M52 72H148M54 81H146M60 81V140M140 81V140M78 81V140M100 81V140M122 81V140',repeat(3,i=>'M'+(64*i)+' 96h52V44h-40v38h26V58h-13')+'M0 32H200M0 108H200'],
  roman:[arcades(6,31,52)+'M4 52H196M4 58H196'+arcades(3,90),ring(64)+ring(21)+repeat(10,i=>'M'+polar(i,10,21)+'L'+polar(i,10,64)), 'M0 134A100 100 0 0 1 200 134M23 134A77 77 0 0 1 177 134'+repeat(8,i=>{
    const angle=(i-3.5)*Math.PI/9;
    const point=r=>[100+r*Math.sin(angle),134-r*Math.cos(angle)].join(' ');
    return 'M'+point(77)+'L'+point(100)
  })+'M0 134H30M170 134H200'],
  byzantine:[rose(8),arcades(5,98)+'M4 78Q100-64 196 78ZM100 7Q28 40 44 78M100 7Q172 40 156 78',star(8,46)+ring(26)],
  andalusi:[star(8,35)+star(8,50),repeat(5,i=>'M'+(40*i)+' 78a20 23 0 0 1 40 0')+'M0 44H200M0 112H200',star(12,40)+star(6,23)],
  romanesque:[arcades(2,80)+ring(19).replace('81 70','81 23'),rose(6),'M4 22H196V36H4ZM22 36Q32 95 64 97H136Q168 95 178 36M54 97V106H146V97M65 106V140M135 106V140'],
  gothic:[rose(12),'M5 135Q10 70 100 4Q190 70 195 135M5 135Q5 91 52 65Q100 91 100 135M100 135Q100 91 148 65Q195 91 195 135M119 60A19 19 0 1 1 81 60A19 19 0 1 1 119 60',repeat(3,i=>'M'+(10+i*60)+' 132V80q0-34 30-58q30 24 30 58v52')],
  renaissance:['M40 10H160V130H40ZM40 70H160M100 10V130'+ring(60),'M8 113Q15 34 100 22Q185 34 192 113ZM100 22Q53 44 51 113M100 22Q147 44 149 113M88 22V5H112V22M0 124H200',arcades(3,86)+'M0 39H200M0 29H200'],
  baroque:[vine,'M0 105Q28 18 82 56V78Q44 48 20 105M200 105Q172 18 118 56V78Q156 48 180 105M100 4V128',fan(9)+'M0 66Q100-40 200 66'],
  rococo:[leaf,vine+'M0 112Q62 112 72 46',fan(7)+'M8 46Q15 10 50 18Q100-14 150 18Q185 10 192 46'],
  neoclassic:[pediment+'M29 108V137M55 108V137M145 108V137M171 108V137',arcades(1,111)+'M4 111H196M20 111V60M180 111V60M100 15V111','M55 0V84H145V0M41 84H159V95H41ZM34 95Q12 104 34 113H166Q188 104 166 95ZM16 124H184'],
  historic:[rose(10),pediment+'M78 80L100 54L122 80',arcades(4,77)+'M4 53V28H22V10H45V28H70V10H92V28H114V10H137V28H162V10H182V28H196V53'],
  industrial:[grid(3,2)+'M8 128L100 12L192 128',ring(48)+ring(18)+repeat(12,i=>'M'+polar(i,12,18)+'L'+polar(i,12,48))+'M'+repeat(48,i=>polar(i,48,i%4<2?64:55)+' ')+'Z','M0 125V72L66 20V72L132 20V72L198 20V125ZM0 85H198'],
  nouveau:[leaf+'M92 91Q144 92 167 68',vine+'M92 54Q46 48 44 8Q98 25 92 54M92 54Q69 37 44 8M75 91Q126 53 155 117Q104 126 75 91M75 91L155 117','M0 115C133 132 118 8 198 14M2 125C137 141 134 23 200 26M94 97C109 21 54 62 37 4C24 63 77 48 94 97'],
  deco:[fan(11),repeat(4,i=>'M5 '+(56+i*21)+'l95-50l95 50'),star(8,28)+star(8,18)],
  modern:[grid(5,1),'M0 114H200M20 114V49H160V90H4M96 49V16H196V74H160M66 90V134M151 90V134',repeat(4,i=>'M0 '+(30+i*22)+'h195l-21 10H0')],
  organic:[leaf+'M62 114Q131 83 190 6',repeat(4,i=>'M0 '+(80+i*16)+'c60-113 116 45 200-72'),'M2 98L94 55L198 87L98 129ZM2 81L94 38L198 70M2 64L94 21L198 53'],
  brutalist:[grid(3,1)+'M8 12L34 36H166L192 12M34 36V104L8 128M166 36V104L192 128M34 104H166','M14 9H186L132 92V140M14 9L68 92V140M68 92H132M100 9V92',repeat(4,i=>'M'+(i*48)+' 125V26l33-20v99l-33 20')],
  hightech:[ring(55)+ring(39)+grid(1,1),'M5 130V54Q5 14 45 14H200M25 130V54Q25 34 45 34H200M0 88H30M0 97H30M115 9V39M124 9V39',grid(3,1)+'M8 12L69 128L131 12L192 128'],
  postmodern:[pediment+ring(11).replace('89 70','89 61'),grid(2,1)+ring(47),'M0 117H200M20 117V53H78V117M106 117V78A35 35 0 0 1 176 78V117M10 44L49 8L88 44Z'],
  deconstruct:['M0 114L172 6L139 132L8 14L200 85','M8 82L78 11L193 34L100 134ZM78 11L100 134M8 82L193 34',repeat(5,i=>'M'+(i*35)+' 132L'+(25+i*35)+' 8L'+(i*35+60)+' 103')]
 };
 // A second study beside the text, built from separate construction strokes.
 const studiesSide={
  greek:'M20 115H180M12 124H188M44 115L48 36M156 115L152 36M36 36H164M28 13H172V23H28ZM36 23Q44 36 54 36M164 23Q156 36 146 36'+repeat(5,i=>'M'+(65+i*17.5)+' 36V115'),
  roman:'M40 10H160V130H40ZM40 10L160 130M40 130L160 10M40 10Q100 42 160 10M40 130Q100 98 160 130M40 10Q72 70 40 130M160 10Q128 70 160 130',
  byzantine:ring(44)+'M56 26V9H144V26H191V114H144V131H56V114H9V26ZM56 26H144V114H56Z',
  andalusi:star(8,27)+ring(48)+repeat(8,i=>'M'+polar(i,8,66)+'L'+polar(i+2,8,66)),
  romanesque:'M18 45H135A25 25 0 0 1 135 95H18ZM18 30H135A40 40 0 0 1 135 110H18ZM95 45V8H116V45M95 95V132H116V95',
  gothic:'M20 132V50L34 11L48 50V132M34 11V2M20 50H48M48 89Q128 78 165 12M48 113Q128 84 165 45M165 2V140M180 2V140',
  renaissance:ring(62)+ring(48)+repeat(8,i=>'M'+polar(i-.5,8,48)+'L'+polar(i+.5,8,48))+'M52 22L148 118M148 22L52 118',
  baroque:'M6 70A94 59 0 1 0 194 70A94 59 0 1 0 6 70M23 70A77 46 0 1 0 177 70A77 46 0 1 0 23 70M100 0V140M0 70H200',
  rococo:'M100 133C64 60 8 130 14 48C19 1 58 54 56 70M100 133C136 60 192 130 186 48C181 1 142 54 144 70M100 133Q13 1 100 10Q187 1 100 133M100 10V133',
  neoclassic:arcades(3,53)+'M0 12H200M0 22H200M0 116H200M0 126H200',
  historic:'M100 0V135M50 135V86L100 15L150 86V135M41 86H159M60 96H140M75 135V110A25 25 0 0 1 125 110V135',
  industrial:'M4 123A96 100 0 0 1 196 123M18 123A82 86 0 0 1 182 123M4 123H196M100 23V123M18 123L100 37L182 123',
  nouveau:'M100 140Q105 67 20 24Q4 89 100 110M100 140Q95 67 180 24Q196 89 100 110M100 110Q45 57 100 5Q155 57 100 110M100 5V110',
  deco:repeat(5,i=>'M'+(8+18*i)+' 128V'+(76-i*15)+'H'+(192-i*18)+'V128'),
  modern:'M6 42H194V92H6ZM6 64H194M6 76H194M49 92V132M151 92V132M98 42V14H167V42',
  organic:repeat(4,i=>'M'+(8+i*12)+' 114Q94 '+(-70+i*28)+' '+(192-i*12)+' 114')+'M0 114H200',
  brutalist:'M8 18H192V70H8ZM8 70L48 93H152L192 70M48 93V136M152 93V136M100 18V70M26 40H174',
  hightech:'M12 127L100 12L188 127ZM100 12V127M56 69H144M56 69L100 127L144 69'+ring(9),
  postmodern:'M6 128H194M30 128V46H170V128M10 46L74 8V46M190 46L126 8V46M75 128V93A25 25 0 0 1 125 93V128',
  deconstruct:'M6 116L142 6L84 133ZM84 133L194 39L142 6M6 116L194 39M40 89L156 72L84 133'
 };
 // Small compass and elevation studies above the map.
 const crowns={
  greek:'M4 108H196M8 96H192M22 96V42H48V96M35 42V96M87 96V42H113V96M100 42V96M152 96V42H178V96M165 42V96M4 30H196M8 42H192',
  roman:arcades(4,86)+'M4 49H196M4 39H196M4 86H196',
  byzantine:ring(53)+star(8,24)+ring(14),
  andalusi:star(8,47)+star(8,20)+ring(35),
  romanesque:arcades(5,69)+'M4 33H196M4 21H196M4 100H196',
  gothic:'M6 128Q6 60 100 8Q194 60 194 128M27 128Q27 75 100 31Q173 75 173 128M100 31V128M27 128L100 69L173 128',
  renaissance:'M12 130A88 88 0 0 1 188 130ZM100 42V130M38 68L100 130L162 68M0 32H200',
  baroque:vine+'M2 111Q50 112 74 53M2 94Q35 99 58 67',
  rococo:'M6 122Q77 120 86 55C98-21 180 31 130 61Q98 67 117 39M74 96Q96 32 191 101Q106 66 74 96',
  neoclassic:fan(7)+'M7 47Q100-29 193 47M54 93Q100 56 146 93',
  historic:rose(5),industrial:grid(4,1)+'M8 128L54 12L100 128L146 12L192 128',
  nouveau:'M5 130C84 80 20 4 120 12C185 17 161 84 127 69Q103 51 129 38M12 139Q68 75 111 107Q170 153 197 61Q153 118 111 107',
  deco:repeat(4,i=>'M'+(6+22*i)+' 125L100 '+(12+i*25)+'L'+(194-22*i)+' 125'),
  modern:grid(4,2)+'M8 70H192',organic:repeat(3,i=>'M4 '+(60+i*20)+'Q54 '+(i*20)+' 100 '+(60+i*20)+'T196 '+(60+i*20)),
  brutalist:'M8 12H192V46H8ZM26 46L57 125H82L60 46M174 46L143 125H118L140 46',
  hightech:ring(57)+ring(36)+'M0 70H200M100 0V140M60 30L140 110M140 30L60 110',
  postmodern:'M6 116V36H64V116M71 116V63A29 29 0 0 1 129 63V116M136 116L165 30L194 116M0 116H200',
  deconstruct:'M4 114L115 12L195 87L37 40L80 134L153 19'
 };
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const ns='http://www.w3.org/2000/svg';
 const records=new Map();
 const clamp=x=>Math.min(1,Math.max(0,x));
 const articles=[...document.querySelectorAll('article.style')];
 let frame=0,dirty=true,spine,origin,extent,tip=0,previousTime=0,initial=true;
 if(articles.length){
  spine=document.createElement('div');
  spine.className='atlas-spine';
  spine.setAttribute('aria-hidden','true');
  document.body.append(spine);
 }
 function layout(){
  dirty=false;
  if(!spine)return;
  const first=articles[0].getBoundingClientRect();
  const last=articles.at(-1).getBoundingClientRect();
  origin=first.top+scrollY;
  extent=last.bottom-first.top;
  spine.style.top=origin+'px';
  const x=spine.getBoundingClientRect().left+.75;
  // Link each study to a distinct point on the continuous left-hand axis.
  const entries=[];
  for(const [svg,r] of records){
   if(!svg.isConnected||!r.branch)continue;
   const box=svg.getBoundingClientRect(),a=r.article.getBoundingClientRect();
   const matrix=svg.getScreenCTM();
   if(!matrix||!box.height)continue;
   const point=r.strokes[0].el.getPointAtLength(0).matrixTransform(matrix);
   const endX=Math.max(x+2,Math.min(box.right-3,point.x));
   const endY=Math.max(box.top+4,Math.min(box.bottom-4,point.y));
   const y=Math.max(a.top+12,box.top+box.height*.31);
   entries.push({r,a,endX,endY,y});
  }
  entries.sort((a,b)=>a.y-b.y);
  let prev=-Infinity;
  for(const {r,a,endX,endY,y} of entries){
   const start=Math.max(prev+42,y);
   prev=start;
   r.trigger=start+scrollY-origin;
   const dx=endX-x,dy=endY-start;
   const top=Math.min(start,endY)-14;
   const path=r.branch;
   const layer=path.ownerSVGElement;
   layer.style.cssText='left:'+(x-a.left-2)+'px;top:'+(top-a.top)+'px;width:'+(dx+5)+'px;height:'+(Math.abs(dy)+28)+'px';
   const rise=start-top;
   path.setAttribute('d','M2 '+rise+' C2 '+(rise+Math.min(15,dx*.22))+' '+(dx*.24)+' '+(rise+dy)+' '+(dx+2)+' '+(rise+dy));
   r.lead=.14+.11*clamp(dx/650);
  }
 }
 function paint(r,t){
  if(t===r.t)return;
  r.t=t;
  if(r.branch)r.branch.style.strokeDashoffset=1-clamp(t/r.lead);
  const cursor=clamp((t-r.lead)/(1-r.lead))*r.length;
  for(const p of r.strokes){
   const value=t===1?0:1-clamp((cursor-p.start)/p.length);
   if(p.value!==value){p.el.style.strokeDashoffset=value;p.value=value}
  }
 }
 function update(now){
  frame=0;
  if(dirty)layout();
  const h=document.documentElement.clientHeight;
  const dt=Math.min(65,Math.max(0,now-previousTime));
  previousTime=now;
  let active=false;
  if(spine){
   const goal=motion.matches?extent:Math.max(0,Math.min(extent,scrollY+h*.78-origin));
   if(initial||motion.matches||Math.abs(goal-tip)>h*1.35)tip=goal;
   else tip+=(goal-tip)*(1-Math.exp(-dt/66));
   if(Math.abs(tip-goal)<.4)tip=goal;
   else active=true;
   spine.style.height=tip+'px';
   spine.classList.toggle('drawing',tip>0&&tip<extent);
  }
  for(const [svg,r] of records){
   if(!svg.isConnected){records.delete(svg);continue}
   if(motion.matches){paint(r,1);r.since=null;continue}
   const diff=spine?(tip||Math.min(0,scrollY+h*.78-origin))-r.trigger:
    (scrollY+h>=document.documentElement.scrollHeight-1?h:h*.78)-svg.getBoundingClientRect().top;
   if(!Number.isFinite(diff))continue;
   // Re-arm below the frame, never while the reader pauses at a junction.
   if(diff<-.24*h){r.since=null;paint(r,0);continue}
   if(diff>h*.88){r.since=null;paint(r,1);continue}
   if(r.t===1)continue;
   if(diff>=0&&r.since==null)r.since=now;
   if(r.since==null)continue;
   const t=clamp((now-r.since)/r.duration);
   paint(r,t*(1.32-.32*t));
   if(t<1)active=true;
  }
  initial=false;
  if(active)schedule()
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 function invalidate(){dirty=true;schedule()}
 function draw(host,id,where,box='0 0 360 280',drawing=motifs[id]){
  if(!host||!motifs[id]||host.querySelector(':scope > .'+where))return;
  const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('class','trazo visible '+where);svg.setAttribute('aria-hidden','true');
  svg.setAttribute('viewBox',box);svg.setAttribute('preserveAspectRatio','xMidYMid meet');
  const r={article:host.closest('article.style'),lead:0,strokes:[],length:0,t:0,since:null};
  // Separate every pen lift. SVG otherwise restarts the dash on each subpath.
  for(const d of drawing.split(/(?=M)/)){
   const el=document.createElementNS(ns,'path');el.setAttribute('d',d);el.setAttribute('pathLength','1');
   el.style.strokeDashoffset=1;svg.append(el);
  }
  host.append(svg);
  // Preserve the full silhouette and leave room for stroke caps.
  const bounds=svg.getBBox();
  const pad=4;
  svg.setAttribute('viewBox',[bounds.x-pad,bounds.y-pad,bounds.width+2*pad,bounds.height+2*pad].join(' '));
  for(const el of svg.children){
   const length=Math.max(1,el.getTotalLength());
   // Let adjacent strokes meet gradually while the preceding line is finishing.
   const previous=r.strokes.at(-1);
   const overlap=previous && drawing!==motifs[id] ? .18*Math.min(previous.length,length) : 0;
   r.length-=overlap;
   r.strokes.push({el,start:r.length,length,value:1});r.length+=length
  }
  // Two pens share the same starting coordinate and finish the outline together.
  // The roof slope and horizontal base have different physical lengths.
  const fork=drawing.startsWith(pediment)||(id==='neoclassic'&&drawing===motifs[id]);
  if(fork){
   let cursor=0;
   for(let i=0;i<4;i+=2){
    const pair=r.strokes.slice(i,i+2);
    const span=Math.max(...pair.map(p=>p.length));
    for(const p of pair){p.start=cursor;p.length=span}
    cursor+=span;
   }
   for(const p of r.strokes.slice(4)){p.start=cursor;cursor+=p.length}
   r.length=cursor;
   svg.dataset.fork='pediment';
  }
  r.duration=where==='row-ink'?1150:Math.min(1860,1280+r.length*.18);
  if(r.article){
   const layer=document.createElementNS(ns,'svg');
   layer.setAttribute('aria-hidden','true');
   layer.setAttribute('class','ink-link');
   const path=document.createElementNS(ns,'path');
   path.setAttribute('pathLength','1');
   path.style.strokeDashoffset=1;
   layer.append(path);r.article.append(layer);
   r.branch=path;
   // Keep the fine ends at the original strength, darken the originating strokes.
   const opacity=parseFloat(getComputedStyle(svg).opacity);
   svg.style.opacity=Math.min(.36,opacity*2.15);
   const minX=svg.viewBox.baseVal.x,w=svg.viewBox.baseVal.width;
   for(const p of r.strokes){
    const bounds=p.el.getBBox();
    const relative=clamp((bounds.x+bounds.width*.3-minX)/w);
    p.el.style.strokeOpacity=.465+.535*(1-relative)*(1-p.start/r.length);
   }
  }
  records.set(svg,r);invalidate()
 }
 for(const a of articles){
  draw(a.querySelector('.stylehead'),a.id,'head-ink');
  // Echo the first diagnostic detail in full beneath the photograph.
  const mini=a.querySelector('.detail-mini svg');
  const profile=mini.querySelector('.f-ink').getAttribute('d');
  const accent=mini.querySelector('.f-accent')?.getAttribute('d')||'';
  draw(a.querySelector('.real figcaption'),a.id,'caption-ink',mini.getAttribute('viewBox'),profile+(profile.includes(accent)?'':accent));
  draw(a.querySelector('.recognition'),a.id,'side-ink','0 0 200 140',studiesSide[a.id]);
  const map=a.querySelector('.presence');
  draw(map,a.id,'crown','0 0 200 140',crowns[a.id]);
  studies[a.id]?.forEach((d,i)=>draw(map,a.id,['crest','edge','frieze'][i],'0 0 200 140',d));
 }
 const target=document.getElementById('style-detail');
 if(target){
  const id=new URLSearchParams(location.search).get('estilo');
  const sequence=[...(studies[id]||[]),studiesSide[id]];
  function mount(){
   const grid=target.querySelector('.gallery-grid');
   if(!grid)return false;
   draw(target.querySelector('.detail-top'),id,'head-ink');
   draw(target.querySelector('.detail-footnote'),id,'foot-ink');
   function rows(){
    let next=0;
    grid.querySelectorAll('.gallery-row').forEach((row,i)=>{
     if(i%2===0&&i!==0)return;
     const bands=[...row.querySelectorAll('.country-band')];
     const band=bands.find(b=>!b.querySelector('.country-label'))||bands.at(-1);
     if(band)draw(band,id,'row-ink','0 0 200 140',sequence[next++%sequence.length]);
    });
    schedule()
   }
   new MutationObserver(rows).observe(grid,{childList:true});
   rows();return true
  }
  if(!mount()){const observer=new MutationObserver(()=>{if(mount())observer.disconnect()});observer.observe(target,{childList:true})}
 }
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',invalidate);addEventListener('pageshow',invalidate);
 motion.addEventListener('change',schedule);
 if('ResizeObserver' in window)new ResizeObserver(invalidate).observe(document.body);
 document.fonts.ready.then(invalidate);
})();
