document.querySelectorAll('.sample').forEach((button,index)=>{
 const ns='http://www.w3.org/2000/svg',make=(tag,attrs={})=>{const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));return e;};
 const svg=make('svg',{'class':'border-shading','aria-hidden':'true'}),defs=make('defs');
 const mask=make('mask',{id:'rim-mask-'+index,maskUnits:'userSpaceOnUse',x:0,y:0}),ring=make('rect',{fill:'none',stroke:'white','stroke-width':3});mask.append(ring);
 const filter=make('filter',{id:'shadow-soft-'+index,x:'-50%',y:'-50%',width:'200%',height:'200%'});filter.append(make('feGaussianBlur',{stdDeviation:10}));defs.append(mask,filter);svg.append(defs);
 const clipped=make('g',{mask:'url(#rim-mask-'+index+')'}),blurred=make('g',{filter:'url(#shadow-soft-'+index+')'});
 const shadows=Array.from({length:4},()=>{const r=make('rect',{'class':'shadow'});blurred.append(r);return r;});clipped.append(blurred);svg.append(clipped);button.append(svg);
 let w,h,perimeter,frame=0,start=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const paint=phase=>{
  const edges=[w,h,w,h],starts=[0,w,w+h,2*w+h];
  shadows.forEach((rect,i)=>{
   let position=(i+phase)%4;if(position<0)position+=4;
   const edge=Math.floor(position),progress=position-edge,center=starts[edge]+edges[edge]*progress;
   const length=Number(button.dataset.shadeWidth || 42);
   rect.setAttribute('stroke-dasharray',length+' '+(perimeter-length));rect.setAttribute('stroke-dashoffset',-(center-length/2));
  });
 };
 const size=()=>{const width=button.offsetWidth,height=button.offsetHeight;w=width-3;h=height-3;perimeter=2*(w+h);svg.setAttribute('viewBox',`0 0 ${width} ${height}`);mask.setAttribute('width',width);mask.setAttribute('height',height);[ring,...shadows].forEach(r=>{r.setAttribute('x',1.5);r.setAttribute('y',1.5);r.setAttribute('width',w);r.setAttribute('height',h);});paint(0);};
 const tick=time=>{paint((time-start)/2500);frame=requestAnimationFrame(tick);};
 button.addEventListener('mouseenter',()=>{if(reduced.matches)return;start=performance.now();frame=requestAnimationFrame(tick);});button.addEventListener('mouseleave',()=>{cancelAnimationFrame(frame);paint(0);});new ResizeObserver(size).observe(button);size();
});




