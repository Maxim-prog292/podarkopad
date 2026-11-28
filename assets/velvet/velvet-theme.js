/* Exhibition velvet material layer. Geometry and input stay in each game's engine. */
(()=>{'use strict';const NS='http://www.w3.org/2000/svg',base=new URL('./media/',document.currentScript.src),asset=name=>new URL(name,base).href;
document.body.classList.add('velvet-theme');
const library=document.createElementNS(NS,'svg');library.setAttribute('aria-hidden','true');library.classList.add('paper-symbols');library.innerHTML=`<defs>
<filter id="velvet-relief" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/><feDiffuseLighting in="b" surfaceScale="2.6" diffuseConstant=".92" lighting-color="#fff5de" result="l"><feDistantLight azimuth="225" elevation="58"/></feDiffuseLighting><feComposite in="l" in2="SourceAlpha" operator="in" result="c"/><feBlend in="SourceGraphic" in2="c" mode="multiply"/></filter>
<filter id="velvet-gift-dark" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope=".42"/><feFuncG type="linear" slope=".44"/><feFuncB type="linear" slope=".52"/></feComponentTransfer></filter>
<filter id="velvet-gift-gold" color-interpolation-filters="sRGB"><feColorMatrix values=".9 .4 0 0 .12 .6 .4 0 0 .08 .25 .2 0 0 .02 0 0 0 1 0"/></filter>
<radialGradient id="velvet-ball-light" cx="32%" cy="25%"><stop stop-color="#ffffff" stop-opacity=".28"/><stop offset=".7" stop-color="#ebdabb" stop-opacity="0"/><stop offset="1" stop-color="#554a38" stop-opacity=".2"/></radialGradient>
</defs>`;document.body.prepend(library);const defs=library.querySelector('defs'),patterns=new Map();
function n(tag,attrs={},parent){const node=document.createElementNS(NS,tag);for(const[k,v]of Object.entries(attrs))node.setAttribute(k,v);if(parent)parent.append(node);return node;}
function image(parent,name,x,y,width,height,extra={}){return n('image',{href:asset(name),x,y,width,height,preserveAspectRatio:'xMidYMid meet',...extra},parent);}
function cloth(color){if(patterns.has(color))return patterns.get(color);const id='velvet-cloth-'+patterns.size;const p=n('pattern',{id,width:96,height:96,patternUnits:'userSpaceOnUse'},defs);n('rect',{width:96,height:96,fill:color},p);image(p,'cloth-cream.webp',0,0,96,96,{opacity:'.2',style:'mix-blend-mode:luminosity'});patterns.set(color,id);return id;}
const milk='url(#'+cloth('#e6d9bf')+')',pine='url(#'+cloth('#42553a')+')',burgundy='url(#'+cloth('#740d23')+')',gold='url(#'+cloth('#c39b56')+')';
function replace(id,fn){const symbol=document.getElementById(id);if(!symbol)return;symbol.replaceChildren();symbol.dataset.velvet='true';fn(symbol);}
function picture(id,name,box){replace(id,s=>image(s,name,0,0,...box));}
picture('paper-star','gold-star.webp',[40,40]);picture('paper-snowflake','snowflake.webp',[40,40]);picture('paper-fir','tree-plain.webp',[160,300]);picture('paper-snowy-fir','tree-snow.webp',[160,300]);picture('paper-sprig','sprig.webp',[100,55]);picture('paper-gift','gift.webp',[100,110]);picture('paper-small-gift','gift.webp',[90,95]);picture('paper-art-gifts','gifts.webp',[200,200]);picture('paper-art-tree','tree.webp',[200,200]);picture('paper-snowbank','snowbank.webp',[200,60]);
replace('paper-branch',s=>image(s,'fir.webp',0,0,380,210));
replace('paper-danger-gift',s=>{image(s,'gift.webp',0,0,100,110,{filter:'url(#velvet-gift-dark)'});n('path',{d:'M34 51L67 84M67 51L34 84',stroke:'#f0d8bc','stroke-width':9,'stroke-linecap':'round'},s);});
replace('paper-bonus-gift',s=>{image(s,'gift.webp',0,0,100,110,{filter:'url(#velvet-gift-gold)'});image(s,'star.webp',32,48,38,38);});
replace('paper-snowball',s=>{n('circle',{cx:50,cy:50,r:45,fill:milk},s);n('circle',{cx:50,cy:50,r:45,fill:'url(#velvet-ball-light)'},s);image(s,'snowflake.webp',35,34,32,32,{opacity:'.4'});});
replace('paper-snowman',s=>{const g=n('g',{filter:'url(#velvet-relief)'},s);n('path',{d:'M28 113L7 96M16 104L15 90M103 119L125 98M115 107L125 110',stroke:'#98744f','stroke-width':5,'stroke-linecap':'round',fill:'none'},g);n('ellipse',{cx:64,cy:139,rx:49,ry:43,fill:`var(--snow-body,${milk})`},g);n('circle',{cx:64,cy:75,r:35,fill:`var(--snow-face,${milk})`},g);n('path',{d:'M31 48Q36 45 38 30Q40 13 60 13H72Q93 15 94 35L98 48Z',fill:`var(--snow-hat,${burgundy})`},g);n('rect',{x:27,y:45,width:76,height:12,rx:6,fill:`var(--snow-brim,${burgundy})`},g);n('circle',{cx:63,cy:10,r:9,fill:milk},g);n('path',{d:'M34 100Q60 111 93 100L95 111Q64 126 32 110Z',fill:`var(--snow-scarf,${burgundy})`},g);n('path',{d:'M76 112H90L88 148L74 145Z',fill:`var(--snow-tail,${burgundy})`},g);for(const x of[50,77])n('circle',{cx:x,cy:71,r:3,fill:'var(--snow-eyes,#253930)'},g);n('path',{d:'M64 76L85 81L64 85Z',fill:'#c18c4b'},g);n('path',{d:'M49 87Q63 99 78 87',fill:'none',stroke:'var(--snow-mouth,#655a45)','stroke-width':2,'stroke-linecap':'round'},g);for(const y of[134,156])n('circle',{cx:62,cy:y,r:4,fill:'#4c6144'},g);});
replace('paper-art-snowman',s=>n('use',{href:'#paper-snowman',x:38,y:9,width:124,height:181},s));
replace('paper-art-snowballs',s=>{n('use',{href:'#paper-snowball',x:20,y:55,width:143,height:143},s);image(s,'gift.webp',112,8,69,79);});
replace('paper-art-frost',s=>{n('rect',{x:13,y:14,width:175,height:173,rx:24,fill:milk,stroke:'#c79a4a','stroke-width':4},s);image(s,'tree-snow.webp',40,30,120,144);n('path',{d:'M29 161Q99 113 172 51',fill:'none',stroke:'#f4ede0','stroke-width':24,'stroke-linecap':'round',opacity:'.88'},s);image(s,'snowflake.webp',24,27,38,38);});
// Materialise remaining vector parts with the same cloth; semantic colors survive.
function textile(root){const nodes=root.querySelectorAll?[...(root.matches?.('[fill]')?[root]:[]),...root.querySelectorAll('[fill]')]:[];for(const el of nodes){if(el.closest('[data-velvet="true"]')||el.closest('pattern')||el.classList.contains('tree-bulb')||el.tagName==='text')continue;const fill=el.getAttribute('fill');if(/^#[a-f\d]{3,8}$/i.test(fill)){const key=fill.toLowerCase();el.setAttribute('fill','url(#'+cloth(key)+')');}}}
for(const svg of document.querySelectorAll('svg'))if(svg!==library)textile(svg);
for(const id of['paper-basket','paper-book','tree-trunk','tree-bough','tree-tip','toy-red-ball','toy-blue-ball','toy-icicle','toy-bird','toy-house','toy-cosmonaut','toy-cone','toy-bell']){const el=document.getElementById(id);if(el&&!el.dataset.velvet){const g=n('g',{filter:'url(#velvet-relief)'});while(el.firstChild)g.append(el.firstChild);el.append(g);}}
// Backgrounds come from existing Blender cloth renders. Keep the snow pool separate.
for(const scene of document.querySelectorAll('[data-paper-scene]')){const old=scene.querySelector('.paper-landscape');if(old)old.remove();scene.classList.add('velvet-scene');for(const[cls,flip]of[['velvet-fir-left',false],['velvet-fir-right',true]]){const img=document.createElement('img');img.src=asset('fir.webp');img.className=cls;img.alt='';img.draggable=false;if(flip)img.style.transform='scaleX(-1)';scene.append(img);}const flurry=scene.querySelector('.paper-flurry');if(flurry)Array.from(flurry.children).forEach((el,i)=>{if(i%2)el.remove();});}
// Newly rendered table/forest paths use materials too, without observing moving attributes.
const observer=new MutationObserver(records=>{for(const record of records)for(const added of record.addedNodes){if(added.nodeType!==1||library.contains(added))continue;if(added.tagName?.toLowerCase()==='svg'||added.ownerSVGElement)textile(added);}});observer.observe(document.body,{childList:true,subtree:true});
// Native Blender renders replace the temporary vector material stand-ins.
const models=window.RMIVelvetModels||{};
function modelImage(parent,id,state,box,options={}){
 const model=models[id];if(!model?.states?.[state])return null;
 const [x,y,w,h]=box,[sw,sh]=model.size,[left,top,right,bottom]=model.bounds;
 const scale=Math.min(w/(right-left),h/(bottom-top));
 let px=x+(w-(right-left)*scale)/2-left*scale;
 let py=model.align==='bottom'?y+h-bottom*scale:y+(h-(bottom-top)*scale)/2-top*scale;
 if(options.basketCatch){const fit=w/(right-left);px=x+w/2-sw*.5*fit;py=y+w*(17/180)-sh*.40817397832870483*fit;return n('image',{href:new URL(model.states[state],document.baseURI).href,x:px,y:py,width:sw*fit,height:sh*fit,preserveAspectRatio:'none'},parent);}
 return n('image',{href:new URL(model.states[state],document.baseURI).href,x:px,y:py,width:sw*scale,height:sh*scale,preserveAspectRatio:'none'},parent);
}
function nativeSymbol(symbol,id,state,options={}){
 if(!models[id]?.states?.[state])return;
 if(!document.getElementById(symbol))n('symbol',{id:symbol,viewBox:'0 0 130 190'},defs);
 replace(symbol,s=>{const box=s.getAttribute('viewBox').split(/\s+/).map(Number);s.setAttribute('overflow','visible');modelImage(s,id,state,box,options);});
}
nativeSymbol('paper-basket','N01','assembled');
for(const [symbol,state]of [['paper-basket-back','back'],['paper-basket-front','front_rim']]){if(models.N01?.states?.[state]){const node=n('symbol',{id:symbol,viewBox:'0 0 130 65',overflow:'visible'},defs);node.dataset.velvet='true';modelImage(node,'N01',state,[0,0,130,65],{basketCatch:true});}}
nativeSymbol('paper-gift','A02','front');nativeSymbol('paper-small-gift','A02','angle_left');nativeSymbol('paper-danger-gift','A01','danger_cross');nativeSymbol('paper-bonus-gift','A01','bonus_star');
nativeSymbol('paper-snowball','N02','idle');
// Editable Blender UI extras: cup, hourglass and crescent.
nativeSymbol('paper-cup','U01','idle');
nativeSymbol('paper-hourglass','U02','idle');
nativeSymbol('paper-moon','U03','idle');nativeSymbol('paper-book','N04','open');
for(const[symbol,state]of [['paper-snowman','normal'],['paper-snowman-bonus','bonus'],['paper-snowman-coal','danger'],['paper-snowman-frozen','frozen']])nativeSymbol(symbol,'N03',state);
for(let frame=1;frame<=8;frame++)nativeSymbol('paper-snowman-melt-'+frame,'N03','melt_'+String(frame).padStart(2,'0'));
if(models.N01&&models.A02)replace('paper-art-gifts',s=>{modelImage(s,'A02','angle_left',[24,2,92,125]);modelImage(s,'A02','angle_right',[93,17,82,111]);modelImage(s,'N01','assembled',[16,113,170,83]);});
if(models.N04)replace('paper-art-quiz',s=>modelImage(s,'N04','open',[12,12,176,176]));
if(models.A06)replace('paper-art-frost',s=>{n('rect',{x:9,y:12,width:182,height:177,rx:23,fill:milk,stroke:'#c79a4a','stroke-width':4},s);modelImage(s,'A06','assembled',[20,25,160,141]);n('path',{d:'M25 162Q104 119 173 49',fill:'none',stroke:'#f4ede0','stroke-width':17,'stroke-linecap':'round',opacity:'.72'},s);});
window.VelvetTheme=Object.freeze({asset,cloth,modelImage,models});
})();
