/* QUANTUM 6.2 — offline interactive 3D physics laboratory */
(() => {
'use strict';

function qOriginNotice(){return `<aside class="q-origin-notice" role="note" aria-label="مالکیت محتوای اختصاصی کوانتوم"><span class="q-origin-mark">Q</span><div class="q-origin-copy"><b>محتوای اختصاصی QUANTUM · طراحی و توسعهٔ ویژهٔ این مجموعه</b><span>آزمایش‌ها و شبیه‌سازی‌های این بخش برای کوانتوم طراحی و پیاده‌سازی شده‌اند و از مجموعهٔ آمادهٔ آزمایش کپی نشده‌اند. <strong>کپی، بازنشر یا استفاده خارج از سامانه بدون اجازهٔ کتبی سازنده و مسئول پروژه مجاز نیست.</strong> © QUANTUM</span></div></aside>`;}

const q6Experiments = [
 {id:'buoyancy',icon:'🌊',name:'شناوری و اصل ارشمیدس',desc:'شناوری، چگالی، وزن ظاهری و حجم مایع جابه‌جا‌شده',level:'مکانیک سیالات',group:'مکانیک',controls:[['چگالی مایع',500,1400,1000,10,'kg/m³'],['چگالی جسم',200,1800,700,10,'kg/m³'],['حجم جسم',0.2,2,1,0.1,'L'],['گرانش',1,15,9.81,.01,'m/s²']]},
 {id:'pendulum',icon:'〰️',name:'آونگ و نوسان',desc:'پایهٔ بلندشونده، نخ با طول قابل تنظیم و گوی معلق؛ بررسی دوره تناوب بدون برخورد گوی با سکو',level:'حرکت نوسانی',group:'مکانیک',controls:[['طول نخ',.2,2,1,.05,'m'],['گرانش',1,15,9.81,.01,'m/s²'],['زاویه آغازین',5,45,20,1,'°']]},
 {id:'rocket',icon:'🚀',name:'موشک و نیروی پیشران',desc:'موشک کوچک‌تر با صعود پیوسته، دوربین دنبال‌کننده و نمایش زنده ارتفاع و سرعت',level:'حرکت و گرانش',group:'مکانیک',controls:[['نیروی پیشران',100,1200,650,10,'N'],['جرم موشک',5,60,25,1,'kg'],['گرانش',1,15,9.81,.01,'m/s²']]},
 {id:'ohm',icon:'🔋',name:'مدار الکتریکی و قانون اهم',desc:'ساختار مدار، ولتاژ، مقاومت، جریان و توان الکتریکی',level:'الکتریسیته',group:'الکتریسیته',controls:[['ولتاژ منبع',1,24,12,.5,'V'],['مقاومت',2,100,12,1,'Ω'],['مقاومت داخلی',0,5,.5,.1,'Ω']]},
 {id:'optics',icon:'🔦',name:'بازتاب نور در آینه',desc:'پرتو تابش، پرتو بازتاب و اندازه‌گیری زاویه‌ها',level:'نورشناسی',group:'نور',controls:[['زاویه تابش',5,85,35,1,'°'],['ضریب بازتاب',.5,1,1,.01,''],['عرض آینه',1,4,2,.1,'m']]},
 {id:'energy',icon:'⚡',name:'تبدیل انرژی در مسیر',desc:'انرژی پتانسیل، جنبشی، سرعت و اتلاف بر اثر اصطکاک',level:'کار و انرژی',group:'مکانیک',controls:[['ارتفاع آغازین',1,20,10,.5,'m'],['جرم جسم',.5,10,2,.1,'kg'],['ضریب اتلاف',0,.5,.08,.01,'']]},
 {id:'waves',icon:'〰️',name:'موج مکانیکی سه‌بعدی',desc:'انتشار موج، دامنه، طول موج، بسامد و سرعت',level:'موج و ارتعاش',group:'موج',controls:[['دامنه',.1,1,.5,.05,'m'],['طول موج',.5,5,2,.1,'m'],['بسامد',.2,3,1,.05,'Hz']]},
 {id:'incline',icon:'📐',name:'سطح شیب‌دار و اصطکاک',desc:'نیروهای وارد بر جسم، اصطکاک ایستایی و جنبشی و شتاب',level:'دینامیک',group:'مکانیک',controls:[['جرم جسم',.5,10,2,.1,'kg'],['زاویه سطح',5,50,25,1,'°'],['ضریب اصطکاک',0,.8,.2,.01,'']]},
 {id:'thermal',icon:'🌡️',name:'گرمایش نمونهٔ فلزی',desc:'انتقال انرژی گرمایی، توان گرم‌کن و تغییر دما',level:'گرما و ترمودینامیک',group:'گرما',controls:[['جرم نمونه',.2,3,.5,.1,'kg'],['توان گرم‌کن',50,500,150,10,'W'],['زمان گرمایش',10,180,60,5,'s']]},
 {id:'orbit',icon:'🛰️',name:'مدار گرانشی ماهواره',desc:'سرعت مداری، دوره گردش و ارتفاع ماهواره',level:'گرانش و نجوم',group:'فضا',controls:[['ارتفاع مدار',200,2000,500,25,'km'],['جرم ماهواره',50,1000,250,10,'kg'],['جرم سیاره',.5,2,1,.05,'× زمین']]},
 {id:'projectile',icon:'🏀',name:'پرتابه و مسیر سهمی',desc:'پرتاب توپ، برد افقی، اوج مسیر و زمان پرواز',level:'حرکت دوبعدی',group:'مکانیک',controls:[['سرعت پرتاب',5,35,20,.5,'m/s'],['زاویه پرتاب',10,80,45,1,'°'],['گرانش',1,15,9.81,.01,'m/s²']]},
 {id:'collision',icon:'⚽',name:'برخورد و پایستگی تکانه',desc:'برخورد دو جسم، سرعت نهایی و انتقال تکانه',level:'تکانه و برخورد',group:'مکانیک',controls:[['جرم جسم اول',.5,8,2,.1,'kg'],['سرعت جسم اول',1,12,6,.1,'m/s'],['جرم جسم دوم',.5,8,3,.1,'kg']]},
 {id:'spring',icon:'🌀',name:'فنر و قانون هوک',desc:'نیروی بازگرداننده، ثابت فنر، جرم و نوسان',level:'حرکت نوسانی',group:'مکانیک',controls:[['ثابت فنر',5,100,30,1,'N/m'],['جرم آویزان',.2,5,1,.1,'kg'],['کشیدگی آغازین',.02,.5,.2,.01,'m']]},
 {id:'magnetic',icon:'🧲',name:'میدان مغناطیسی سیم‌پیچ',desc:'اثر جریان و تعداد دورها بر میدان مغناطیسی',level:'مغناطیس',group:'الکتریسیته',controls:[['جریان الکتریکی',.2,5,2,.1,'A'],['تعداد دور سیم‌پیچ',50,800,300,10,'دور'],['طول سیم‌پیچ',.1,.8,.3,.01,'m']]},
 {id:'induction',icon:'⚡',name:'القای الکترومغناطیسی',desc:'حرکت آهنربا، شار مغناطیسی و نیروی محرکه القایی',level:'القای الکترومغناطیسی',group:'الکتریسیته',controls:[['تعداد دور',50,1000,400,10,'دور'],['سرعت آهنربا',.1,5,1.5,.1,'m/s'],['شار مغناطیسی',.001,.05,.02,.001,'Wb']]},
 {id:'refraction',icon:'💎',name:'شکست نور در منشور',desc:'تغییر مسیر پرتو در مرز دو محیط و قانون اسنل',level:'نورشناسی',group:'نور',controls:[['زاویه تابش',5,80,40,1,'°'],['ضریب محیط اول',1,1.5,1,0.01,''],['ضریب محیط دوم',1.1,2,1.5,0.01,'']]},
 {id:'pressure',icon:'💧',name:'فشار هیدروستاتیک',desc:'اثر عمق، چگالی مایع و گرانش بر فشار و خروج آب',level:'مکانیک سیالات',group:'مکانیک',controls:[['عمق نقطه',.1,5,2,.1,'m'],['چگالی مایع',700,1400,1000,10,'kg/m³'],['گرانش',1,15,9.81,.01,'m/s²']]},
 {id:'solar',icon:'🪐',name:'سامانهٔ سیاره‌ای سه‌بعدی',desc:'مدار سیاره‌ها، فاصله از ستاره و تفاوت دوره گردش',level:'نجوم و گرانش',group:'فضا',controls:[['شعاع مدار',.5,5,1,.1,'AU'],['جرم ستاره',.5,2,1,.05,'× خورشید'],['سرعت نمایش',.2,2,1,.1,'×']]},
 {id:'aero',icon:'🛩️',name:'تونل باد و آیرودینامیک',desc:'تونل باد شفاف با فن ورودی، شبکه هموارساز، نازل انقباضی، بال سه‌بعدی و ذرات ردیاب جریان؛ نیروی برا و پسا را بررسی کن.',level:'سیالات و پرواز',group:'مکانیک',controls:[['سرعت جریان هوا',5,40,20,1,'m/s'],['زاویهٔ حملهٔ بال',0,18,6,1,'°'],['مساحت مؤثر بال',8,32,16,1,'m²']]},
 {id:'motor',icon:'⚙️',name:'موتور الکتریکی سه‌بعدی',desc:'موتور DC برش‌خورده با روتور و سیم‌پیچ متحرک، محور خروجی و پروانه پنج‌پره؛ دور پروانه و گشتاور را اندازه بگیر.',level:'الکترومغناطیس و انرژی',group:'الکتریسیته',controls:[['ولتاژ منبع',3,24,12,1,'V'],['گشتاور بار',.02,.4,.1,.01,'N·m'],['تعداد دور سیم‌پیچ',50,500,200,10,'دور']]}
];

// Preserve current activity/auth/panel integrations while replacing the lab catalog.
labs.splice(0,labs.length,...q6Experiments);
const q6OldHome=homePage;
homePage=function(){return q6OldHome().replace('2D + 3D','20 × 3D').replace('⚛','◉').replace('شش آزمایش','بیست آزمایش');};
const qEnglishNames={buoyancy:'Buoyancy & Archimedes',pendulum:'Pendulum Motion',rocket:'Rocket Propulsion',ohm:'Electric Circuit & Ohm’s Law',optics:'Reflection of Light',energy:'Work & Energy',waves:'Mechanical Waves',incline:'Inclined Plane & Friction',thermal:'Thermal Heating',orbit:'Satellite Orbit',projectile:'Projectile Motion',collision:'Momentum & Collision',spring:'Hooke’s Law & Spring',magnetic:'Magnetic Field Coil',induction:'Electromagnetic Induction',refraction:'Light Refraction',pressure:'Hydrostatic Pressure',solar:'Planetary System',aero:'Wind Tunnel & Aerodynamics',motor:'Electric Motor'};
tile=function(l){return `<article class="labtile lab-selectable q6-labtile" role="button" tabindex="0" data-lab="${l.id}" aria-label="ورود به آزمایش ${l.name}"><div class="q6-card-visual"><span class="q6-3d-tag">INTERACTIVE LAB</span><div class="q6-icon-glass"><span class="emoji">${l.icon}</span><i></i></div><div class="q6-card-orbit orbit-one"></div><div class="q6-card-orbit orbit-two"></div></div><div class="q6-card-title"><h3>${l.name}</h3><span class="q6-en-name" lang="en" dir="ltr">${qEnglishNames[l.id]||'Physics Experiment'}</span></div><p>${l.desc}</p><span class="tag">${l.level}</span><div class="tile-hint">ورود به محیط آزمایش <span>←</span></div></article>`;};
labsPage=function(){const groups=[...new Set(labs.map(x=>x.group))];return qOriginNotice()+`<section class="q6-labs-intro"><div><span class="eyebrow">QUANTUM 3D EXPERIMENT CENTER</span><h2>۲۰ آزمایش با صحنه‌های سه‌بعدی تعاملی</h2><p>صحنه‌ها با مش‌های سه‌بعدی، عمق‌سنجی، مواد شفاف و نورپردازی اجرا می‌شوند؛ دوربین را بچرخان، زوم کن و حرکت مدل را آغاز کن.</p></div><div class="q6-count-orb"><strong>20</strong><span>3D LABS</span></div></section><div class="q6-filterbar"><span>دسته‌بندی آزمایش‌ها</span>${groups.map(g=>`<span class="q6-filter-chip">${g}</span>`).join('')}</div><div class="labgrid q6-labgrid">${labs.map(tile).join('')}</div><p class="q6-footnote">موتور سه‌بعدی در صورت پشتیبانی دستگاه با WebGL اجرا می‌شود و در دستگاه‌های ناسازگار، نمایش پرسپکتیو جایگزین فعال خواهد شد. حرکت دوربین با کشیدن صحنه و زوم با دو انگشت یا دکمه‌ها انجام می‌شود.</p>`;};
bindLabTiles=function(){document.querySelectorAll('.lab-selectable').forEach(card=>{if(card.dataset.q6Bound)return;card.dataset.q6Bound='1';const enter=()=>{if(card.classList.contains('selected'))return;card.classList.add('selected');card.setAttribute('aria-pressed','true');setTimeout(()=>openLab(card.dataset.lab),180)};card.addEventListener('click',enter);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enter();}});});};

const q6Configs=Object.fromEntries(q6Experiments.map(x=>[x.id,x]));
const q6Fmt=(n,d=2)=>Number.isFinite(n)?n.toFixed(d):'—';
function q6Read(lab){return q6Configs[lab].controls.map((c,i)=>{const e=document.getElementById('q6p'+i);return e?Number(e.value):c[3];});}
const q6En={ /* [name, description, category, [control labels]] */
buoyancy:['Buoyancy & Archimedes','Floating, density, apparent weight and displaced volume','Fluid mechanics',['Liquid density','Object density','Object volume','Gravity']],
pendulum:['Pendulum Motion','Period, angle and energy of a real (large-angle) pendulum','Oscillation',['String length','Gravity','Starting angle']],
rocket:['Rocket Propulsion','Thrust, burning fuel and air drag during ascent','Motion & gravity',['Thrust','Dry mass','Gravity','Fuel mass']],
ohm:['Electric Circuit & Ohm’s Law','Current, terminal voltage, power and efficiency','Electricity',['Source EMF','Load resistance','Internal resistance']],
optics:['Reflection of Light','Incident and reflected rays and their angles','Optics',['Angle of incidence','Reflectance','Mirror width']],
energy:['Work & Energy','Potential, kinetic and lost energy along a curved track','Work & energy',['Starting height','Mass','Loss fraction']],
waves:['Mechanical Waves','Amplitude, wavelength, frequency and speed','Waves',['Amplitude','Wavelength','Frequency']],
incline:['Inclined Plane & Friction','Forces, static and kinetic friction, acceleration','Dynamics',['Mass','Slope angle','Friction coefficient']],
thermal:['Thermal Heating','Heating a metal sample, with heat loss to the room','Thermodynamics',['Sample mass','Heater power','Heating time','Specific heat']],
orbit:['Satellite Orbit','Orbital speed, period and escape speed','Gravity & astronomy',['Altitude','Satellite mass','Planet mass']],
projectile:['Projectile Motion','Trajectory with and without air drag','2D motion',['Launch speed','Launch angle','Gravity','Air drag factor']],
collision:['Momentum & Collision','Elastic to inelastic collisions of two carts','Collisions',['Mass 1','Velocity 1','Mass 2','Velocity 2','Restitution e']],
spring:['Hooke’s Law & Spring','Damped oscillation of a mass on a spring','Oscillation',['Spring constant','Mass','Initial displacement','Damping']],
magnetic:['Magnetic Field Coil','Field of a finite solenoid','Magnetism',['Current','Turns','Coil length']],
induction:['Electromagnetic Induction','A magnet moving through a coil and the induced EMF','Induction',['Turns','Magnet speed','Peak flux']],
refraction:['Light Refraction','Snell’s law, critical angle and Fresnel reflectance','Optics',['Angle of incidence','Index 1','Index 2']],
pressure:['Hydrostatic Pressure','Gauge and absolute pressure, outflow speed','Fluid mechanics',['Depth','Liquid density','Gravity']],
solar:['Planetary System','Kepler’s third law and orbital speed','Astronomy',['Orbit radius','Star mass','Display speed']],
aero:['Wind Tunnel & Aerodynamics','Lift, drag and stall of a finite wing','Flight',['Air speed','Angle of attack','Wing area']],
motor:['Electric Motor','A DC motor under load: current, speed and efficiency','Electromagnetism',['Source voltage','Load torque','Coil turns']]};
q6Configs.rocket.controls.push(['جرم سوخت',1,20,8,.5,'kg']);
q6Configs.thermal.controls.push(['گرمای ویژه (آلومینیوم ۹۰۰، آهن ۴۵۰، مس ۳۸۵)',130,900,450,5,'J/kg·K']);
q6Configs.projectile.controls.push(['ضریب مقاومت هوا',0,.05,0,.001,'kg/m']);
q6Configs.collision.controls.push(['سرعت جسم دوم',-8,8,0,.1,'m/s'],['ضریب بازگشت e',0,1,0,.05,'']);
q6Configs.spring.controls.push(['میرایی',0,2,.1,.05,'kg/s']);
const agm=(a,b)=>{for(let i=0;i<10;i++)[a,b]=[(a+b)/2,Math.sqrt(a*b)];return a};
const range=(a,b,f,n=100)=>Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return [x,f(x)]});
const sample=(arr,t,k)=>arr[Math.min(arr.length-1,Math.max(0,Math.round(t/k)))];
const simCache={};
function cached(key,fn){if(!simCache[key])simCache[key]=fn();return simCache[key];}
function rk4(y,f,h){const a=f(y),b=f(y.map((v,i)=>v+h/2*a[i])),c=f(y.map((v,i)=>v+h/2*b[i])),d=f(y.map((v,i)=>v+h*c[i]));return y.map((v,i)=>v+h/6*(a[i]+2*b[i]+2*c[i]+d[i]));}
function q6Model(id,p,t){const n=q6Fmt,m=[],M=(fa,en,v)=>m.push([fa,en,v]);let f='',s=['',''],st={},ch;
const L=(x,y,lines,mark)=>({x,y,lines,mark}),one=(pts,c='#35d6d0',nm)=>({pts,c,n:nm});
const [a,b,c,d,e]=p,D=Math.PI/180;
switch(id){
case 'buoyancy':{const V=c/1000,sub=Math.min(1,b/a),Fb=a*d*V*sub,W=b*d*V,app=Math.max(0,W-Fb);M('نیروی شناوری','Buoyant force',n(Fb)+' N');M('وزن جسم','Weight',n(W)+' N');M('وزن ظاهری','Apparent weight',n(app)+' N');M('درصد فرورفتگی','Submerged',n(sub*100,1)+' %');M('حجم جابه‌جا‌شده','Displaced volume',n(V*sub*1000)+' L');f='F_b = ρ_liquid · g · V_displaced';
 s=b<a?['جسم شناور می‌ماند: نیروی شناوری با وزن برابر است.','The object floats: buoyancy equals its weight.']:b==a?['چگالی‌ها برابرند؛ جسم غوطه‌ور می‌ماند.','Equal densities: the object stays suspended.']:['جسم فرو می‌رود؛ نیروسنج وزن ظاهری را نشان می‌دهد.','The object sinks; a force meter would read the apparent weight.'];
 ch=L(['چگالی جسم (kg/m³)','Object density (kg/m³)'],['نیرو (N)','Force (N)'],[one(range(200,1800,x=>x*d*V),'#ff9f5a',['وزن','Weight']),one(range(200,1800,x=>a*d*V*Math.min(1,x/a)),'#35d6d0',['شناوری','Buoyancy'])],b);break;}
case 'pendulum':{const th0=c*D,T=2*Math.PI*Math.sqrt(a/b)/agm(1,Math.cos(th0/2)),H=T/400;
 const sim=cached('p'+p,()=>{let y=[th0,0];const out=[y];for(let i=0;i<400;i++){y=rk4(y,v=>[v[1],-b/a*Math.sin(v[0])],H);out.push(y);}return out;});
 const [th,w]=sample(sim,t%T,H);st={th};const v=a*w;M('دوره تناوب','Period',n(T,3)+' s');M('بسامد','Frequency',n(1/T,3)+' Hz');M('زاویه لحظه‌ای','Angle now',n(th/D,1)+'°');M('سرعت گوی','Bob speed',n(Math.abs(v))+' m/s');M('بیشینه سرعت','Maximum speed',n(Math.sqrt(2*b*a*(1-Math.cos(th0))))+' m/s');f='d²θ/dt² = −(g/L) sin θ   ;   T = 2π√(L/g) / AGM(1, cos(θ₀/2))';
 s=['حل عددی معادله غیرخطی آونگ (RK4)؛ نخ بی‌جرم و بدون مقاومت هوا.','Numerical (RK4) solution of the nonlinear equation; massless string, no air drag.'];
 ch=L(['زمان (s)','Time (s)'],['زاویه (°)','Angle (°)'],[one(range(0,2*T,x=>sample(sim,x%T,H)[0]/D,160))],t%(2*T));break;}
case 'rocket':{const F=a,dry=b,g=c,fuel=d,ve=500,mdot=F/ve,tb=fuel/mdot,H=.02;
 const sim=cached('r'+p,()=>{let h=0,v=0,x=0;const out=[];for(let i=0;i<=3000;i++){const tt=i*H,burn=tt<tb,mass=dry+Math.max(0,fuel-mdot*tt),drag=.5*1.225*Math.exp(-h/8500)*.5*.03*v*Math.abs(v),net=(burn?F:0)-mass*g-drag;let acc=net/mass;if(h<=0&&v<=0&&acc<0)acc=0;out.push({t:tt,h,v,acc,mass,burn,net:acc*mass});v+=acc*H;h+=v*H;if(h<0){h=0;v=0;if(!burn)break;}}return out;});
 const end=sim[sim.length-1].t,now=sample(sim,end>1?t%(end+1):0,H);st={h:now.h,burning:now.burn};const peak=Math.max(...sim.map(q=>q.h));
 M('نیروی خالص','Net force',n(now.net,1)+' N');M('شتاب','Acceleration',n(now.acc)+' m/s²');M('سرعت','Speed',n(now.v,1)+' m/s');M('ارتفاع','Altitude',n(now.h,1)+' m');M('جرم فعلی','Mass now',n(now.mass,1)+' kg');M('زمان سوخت','Burn time',n(tb,1)+' s');M('اوج','Apogee',n(peak,0)+' m');f='m(t) dv/dt = F − m(t)g − ½ρC_dAv²   ;   ṁ = F / vₑ';
 s=F>(dry+fuel)*g?['جرم با سوختن کم می‌شود و شتاب بالا می‌رود. فرض‌ها: vₑ = 500 m/s ،‏ C_d = 0.5 ،‏ A = 0.03 m².','Mass falls as fuel burns, so acceleration grows. Assumed: vₑ = 500 m/s, C_d = 0.5, A = 0.03 m².']:['در آغاز پیشران از وزن کمتر است؛ موشک تا سبک شدن کافی بلند نمی‌شود.','Thrust is below the initial weight; the rocket stays down until it is light enough, if ever.'];
 const pts=sim.filter((q,i)=>i%10==0).map(q=>[q.t,q.h]);ch=L(['زمان (s)','Time (s)'],['ارتفاع (m)','Altitude (m)'],[one(pts)],now.t);break;}
case 'ohm':{const I=a/(b+c),U=I*b;M('جریان','Current',n(I,3)+' A');M('ولتاژ دو سر مقاومت','Terminal voltage',n(U)+' V');M('توان مقاومت','Load power',n(U*I)+' W');M('اتلاف داخلی','Internal loss',n(I*I*c)+' W');M('بازده','Efficiency',n(100*b/(b+c),1)+' %');f='I = ε / (R + r)   ;   V = ε − Ir   ;   P = I²R';s=['بیشترین توان به مقاومت می‌رسد وقتی R = r باشد.','The load receives maximum power when R = r.'];ch=L(['مقاومت (Ω)','Resistance (Ω)'],['توان (W)','Power (W)'],[one(range(2,100,R=>(a/(R+c))**2*R))],b);break;}
case 'optics':{M('زاویه تابش','Incidence',n(a,1)+'°');M('زاویه بازتاب','Reflection',n(a,1)+'°');M('زاویه بین دو پرتو','Angle between rays',n(2*a,1)+'°');M('شدت بازتاب','Reflected intensity',n(b*100,0)+' %');f='θ_i = θ_r';s=['زاویه‌ها از خط عمود بر آینه سنجیده می‌شوند.','Angles are measured from the normal to the mirror.'];ch=L(['زاویه تابش (°)','Incidence (°)'],['زاویه (°)','Angle (°)'],[one(range(5,85,x=>x),'#35d6d0',['بازتاب','Reflection']),one(range(5,85,x=>2*x),'#ff9f5a',['بین دو پرتو','Between rays'])],a);break;}
case 'energy':{const H0=a,g=9.81,X=2*H0,H=.01;
 const sim=cached('e'+p,()=>{let x=0,v=0;const out=[];for(let i=0;i<6000;i++){const sl=-2*H0/X*(1-x/X),h=H0*(1-x/X)**2,k=Math.hypot(1,sl);out.push({h,v});if(x>=X*.985)break;v+=g*(-sl/k)*(1-c)*H;x+=v/k*H;}return out;});
 const now=sample(sim,t%(sim.length*H+1),H),Ep=b*g*now.h,Ek=.5*b*now.v**2,E0=b*g*H0,loss=Math.max(0,E0-Ep-Ek);st={u:(1-Math.sqrt(now.h/H0))};
 M('ارتفاع','Height',n(now.h)+' m');M('سرعت','Speed',n(now.v)+' m/s');M('انرژی پتانسیل','Potential energy',n(Ep,1)+' J');M('انرژی جنبشی','Kinetic energy',n(Ek,1)+' J');M('اتلاف','Lost energy',n(loss,1)+' J');f='mgH = mgh + ½mv² + E_loss   ;   E_loss = k·mg(H − h)';s=['ضریب k سهمی از انرژی آزادشده است که تلف می‌شود.','k is the share of released potential energy that is lost.'];
 ch=L(['ارتفاع (m)','Height (m)'],['انرژی (J)','Energy (J)'],[one(range(0,H0,h=>b*g*h),'#ff9f5a',['پتانسیل','Potential']),one(range(0,H0,h=>b*g*(H0-h)*(1-c)),'#35d6d0',['جنبشی','Kinetic']),one(range(0,H0,h=>b*g*(H0-h)*c),'#ff5d73',['اتلاف','Lost'])],now.h);break;}
case 'waves':{const v=b*c;M('سرعت موج','Wave speed',n(v)+' m/s');M('دوره تناوب','Period',n(1/c)+' s');M('عدد موج','Wave number',n(2*Math.PI/b)+' rad/m');M('بسامد زاویه‌ای','Angular frequency',n(2*Math.PI*c)+' rad/s');M('بیشینه سرعت ذره','Max particle speed',n(2*Math.PI*c*a)+' m/s');f='y = A sin(kx − ωt)   ;   v = fλ';s=['ذره‌ها بالا و پایین می‌روند؛ انرژی در طول موج منتقل می‌شود.','Particles move up and down while energy travels along the wave.'];ch=L(['مکان x (m)','Position x (m)'],['جابه‌جایی (m)','Displacement (m)'],[one(range(0,5,x=>a*Math.sin(2*Math.PI*(x/b-c*t)),160))]);break;}
case 'incline':{const th=b*D,g=9.81,N=a*g*Math.cos(th),P=a*g*Math.sin(th),fr=Math.min(c*N,P),acc=(P-fr)/a,T=acc>.001?Math.sqrt(2*2.4/acc):1,tt=acc>.001?t%(T+.6):0;st={s:acc>.001?Math.min(2.4,.5*acc*tt*tt):0};
 M('مؤلفه وزن','Weight along slope',n(P)+' N');M('نیروی عمودی','Normal force',n(N)+' N');M('اصطکاک','Friction',n(fr)+' N');M('شتاب','Acceleration',n(acc)+' m/s²');M('سرعت','Speed',n(Math.min(tt,T)*acc)+' m/s');M('زاویه لغزش','Slip angle',n(Math.atan(c)/D,1)+'°');f='a = max(0, g(sin θ − μ cos θ))';s=acc>0?['جسم سر می‌خورد. ضریب ایستایی و جنبشی برابر فرض شده است.','The block slides. Static and kinetic coefficients are taken as equal.']:['اصطکاک ایستایی جسم را ساکن نگه می‌دارد.','Static friction holds the block at rest.'];
 ch=L(['زاویه (°)','Angle (°)'],['شتاب (m/s²)','Acceleration (m/s²)'],[one(range(5,50,x=>Math.max(0,g*(Math.sin(x*D)-c*Math.cos(x*D)))))],b);break;}
case 'thermal':{const cp=d||450,hA=.8,T0=20,tau=a*cp/hA,T=x=>T0+b/hA*(1-Math.exp(-x/tau)),now=Math.min(c,(t*10)%(c+10));st={dT:T(now)-T0};
 M('دمای نمونه','Temperature',n(T(now),1)+' °C');M('دمای پایانی','Final temperature',n(T(c),1)+' °C');M('انرژی گرم‌کن','Heater energy',n(b*c,0)+' J');M('اتلاف به محیط','Heat lost',n(b*c-a*cp*(T(c)-T0),0)+' J');M('زمان مدل','Model time',n(now,0)+' s');f='mc dT/dt = P − hA(T − T₀)';s=['دمای آغازین ۲۰ درجه و hA = 0.8 W/K. زمان روی صحنه ۱۰ برابر تندتر می‌گذرد.','Start 20 °C, hA = 0.8 W/K. Time on screen runs 10× faster.'];
 ch=L(['زمان (s)','Time (s)'],['دما (°C)','Temperature (°C)'],[one(range(0,c,T),'#ff7a59',['با اتلاف','With loss']),one(range(0,c,x=>T0+b*x/(a*cp)),'#ffd166',['بدون اتلاف','No loss'])],now);break;}
case 'orbit':{const mu=3.986004418e14*c,r=(6371+a)*1000,v=Math.sqrt(mu/r),T=2*Math.PI*Math.sqrt(r**3/mu);M('سرعت مداری','Orbital speed',n(v/1000,3)+' km/s');M('دوره گردش','Period',n(T/60,1)+' min');M('سرعت فرار','Escape speed',n(v*Math.SQRT2/1000,3)+' km/s');M('گرانش در مدار','Gravity at altitude',n(mu/r/r)+' m/s²');M('انرژی مداری','Orbital energy',n(-mu*b/(2*r)/1e9)+' GJ');f='v = √(GM/r)   ;   T = 2π√(r³/GM)';s=['جرم ماهواره سرعت و دوره را تغییر نمی‌دهد. شعاع سیاره ثابت (زمین) فرض شده است.','Satellite mass does not change speed or period. The planet keeps Earth’s radius.'];ch=L(['ارتفاع (km)','Altitude (km)'],['سرعت (km/s)','Speed (km/s)'],[one(range(200,2000,h=>Math.sqrt(mu/((6371+h)*1000))/1000))],a);break;}
case 'projectile':{const th=b*D,g=c,k=d||0,mass=.45,H=.005;
 const run=kk=>{let y=[0,0,a*Math.cos(th),a*Math.sin(th)];const out=[y];for(let i=0;i<20000;i++){y=rk4(y,q=>{const sp=Math.hypot(q[2],q[3]);return [q[2],q[3],-kk/mass*sp*q[2],-g-kk/mass*sp*q[3]];},H);if(y[1]<0)break;out.push(y);}return out;};
 const sim=cached('j'+p,()=>({air:run(k),vac:run(0)})),air=sim.air,T=(air.length-1)*H,now=sample(air,t%(T+.8),H),R=air[air.length-1][0],hm=Math.max(...air.map(q=>q[1])),vR=a*a*Math.sin(2*th)/g,vH=(a*Math.sin(th))**2/(2*g);
 st={x:now[0],y:now[1],pts:air.filter((q,i)=>i%Math.ceil(air.length/70)==0).concat([air[air.length-1]]),R:vR,H:vH};
 M('برد','Range',n(R,1)+' m');M('اوج','Maximum height',n(hm,1)+' m');M('زمان پرواز','Flight time',n(T)+' s');M('سرعت لحظه‌ای','Speed now',n(Math.hypot(now[2],now[3]),1)+' m/s');M('برد در خلأ','Range in vacuum',n(vR,1)+' m');f='m dv/dt = mg − k|v|v';s=['توپ ۰٫۴۵ کیلوگرمی. ضریب صفر یعنی خلأ؛ برای توپ فوتبال حدود ۰٫۰۰۷ است.','0.45 kg ball. Zero drag means vacuum; a football is about 0.007.'];
 const xy=o=>o.filter((q,i)=>i%10==0).concat([o[o.length-1]]).map(q=>[q[0],q[1]]);ch=L(['فاصله افقی (m)','Distance (m)'],['ارتفاع (m)','Height (m)'],[one(xy(sim.vac),'#ffd166',['خلأ','Vacuum']),one(xy(air),'#35d6d0',['با هوا','With air'])],now[0]);break;}
case 'collision':{const m1=a,u1=b,m2=c,u2=d||0,res=e||0,M0=m1+m2,hit=u1>u2,v1=hit?(m1*u1+m2*u2-m2*res*(u1-u2))/M0:u1,v2=hit?(m1*u1+m2*u2+m1*res*(u1-u2))/M0:u2,K=(x,y)=>.5*m1*x*x+.5*m2*y*y,Th=hit?1.7/((u1-u2)*.25):1,tt=t%(Th+2.2);
 const pos=(x0,u,v)=>x0+.25*(tt<Th||!hit?u*tt:u*Th+v*(tt-Th));let x1=pos(-1.25,u1,v1),x2=pos(1.25,u2,v2);st={x1:Math.max(-2.3,Math.min(2.3,x1)),x2:Math.max(-2.3,Math.min(2.3,x2))};
 M('سرعت ۱ پس از برخورد','Velocity 1 after',n(v1)+' m/s');M('سرعت ۲ پس از برخورد','Velocity 2 after',n(v2)+' m/s');M('تکانه کل','Total momentum',n(m1*u1+m2*u2)+' kg·m/s');M('انرژی پیش','Energy before',n(K(u1,u2))+' J');M('انرژی پس','Energy after',n(K(v1,v2))+' J');f='m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂   ;   e = (v₂ − v₁)/(u₁ − u₂)';s=hit?['تکانه همیشه پایسته است؛ انرژی جنبشی فقط در e = 1 پایسته می‌ماند.','Momentum is always conserved; kinetic energy only when e = 1.']:['جسم اول به دومی نمی‌رسد؛ برخوردی رخ نمی‌دهد.','Cart 1 never catches cart 2, so there is no collision.'];
 ch=L(['ضریب بازگشت','Restitution'],['انرژی پس (J)','Energy after (J)'],[one(range(0,1,x=>hit?K((m1*u1+m2*u2-m2*x*(u1-u2))/M0,(m1*u1+m2*u2+m1*x*(u1-u2))/M0):K(u1,u2)))],res);break;}
case 'spring':{const k=a,mm=b,x0=c,cd=d||0,w0=Math.sqrt(k/mm),g=cd/(2*mm),wd=Math.sqrt(Math.max(1e-9,w0*w0-g*g)),x=tt=>x0*Math.exp(-g*tt)*(Math.cos(wd*tt)+g/wd*Math.sin(wd*tt)),tm=t%20;st={x:x(tm)};
 M('دوره تناوب','Period',n(2*Math.PI/wd,3)+' s');M('مکان لحظه‌ای','Position now',n(x(tm),3)+' m');M('نیروی فنر','Spring force',n(-k*x(tm))+' N');M('کشیدگی تعادل','Static stretch',n(mm*9.81/k,3)+' m');M('انرژی آغازین','Initial energy',n(.5*k*x0*x0,3)+' J');f='m ẍ + b ẋ + k x = 0';s=['مکان از نقطه تعادل سنجیده می‌شود؛ میرایی دامنه را کم می‌کند.','Position is measured from equilibrium; damping shrinks the amplitude.'];ch=L(['زمان (s)','Time (s)'],['مکان (m)','Position (m)'],[one(range(0,10,x,300))],tm%10);break;}
case 'magnetic':{const R=.03,mu=4e-7*Math.PI,at=z=>mu*b*a/(2*c)*((c/2-z)/Math.hypot(c/2-z,R)+(c/2+z)/Math.hypot(c/2+z,R))*1000;M('میدان در مرکز','Field at centre',n(at(0),3)+' mT');M('میدان در سر سیم‌پیچ','Field at the end',n(at(c/2),3)+' mT');M('تقریب سیم‌پیچ بلند','Long-coil estimate',n(mu*b*a/c*1000,3)+' mT');M('دور در متر','Turns per metre',n(b/c,0));f='B(z) = (μ₀NI / 2ℓ)·[cos α₁ + cos α₂]';s=['سیم‌پیچ با طول محدود و شعاع ۳ سانتی‌متر؛ میدان در لبه‌ها تقریباً نصف می‌شود.','Finite solenoid of 3 cm radius; the field roughly halves at the ends.'];ch=L(['فاصله از مرکز (m)','Distance from centre (m)'],['میدان (mT)','Field (mT)'],[one(range(-c,c,at))],0);break;}
case 'induction':{const N=a,v=b,P0=c,r=.05,A=.25,T=2*A/v,flux=x=>P0/(1+(x/r)**2)**1.5,emf=tt=>{const x=-A+v*tt;return N*3*P0*x*v/(r*r)/(1+(x/r)**2)**2.5;},slow=Math.max(1,3/T),tt=(t/slow)%T,x=-A+v*tt;st={mx:x/A*1.5};
 const peak=Math.max(...range(0,T,emf,400).map(q=>Math.abs(q[1])));M('نیروی محرکه لحظه‌ای','EMF now',n(emf(tt))+' V');M('بیشینه نیروی محرکه','Peak EMF',n(peak)+' V');M('شار لحظه‌ای','Flux now',n(flux(x)*1000,3)+' mWb');M('فاصله آهنربا','Magnet position',n(x*100,1)+' cm');f='ε = −N dΦ/dt   ;   Φ(x) = Φ₀ / (1 + (x/a)²)^{3/2}';s=['علامت ولتاژ هنگام ورود و خروج آهنربا برعکس می‌شود (قانون لنز). a = 5 cm. حرکت آهسته‌شده نمایش داده می‌شود.','The sign flips as the magnet enters and leaves (Lenz’s law). a = 5 cm. Shown in slow motion.'];ch=L(['زمان (s)','Time (s)'],['ولتاژ (V)','EMF (V)'],[one(range(0,T,emf,200))],tt);break;}
case 'refraction':{const th=a*D,n1=b,n2=c,sn=n1/n2*Math.sin(th),tir=sn>1,r=tir?null:Math.asin(sn);let R=1;if(!tir){const c1=Math.cos(th),c2=Math.cos(r);R=(((n1*c1-n2*c2)/(n1*c1+n2*c2))**2+((n1*c2-n2*c1)/(n1*c2+n2*c1))**2)/2;}
 M('زاویه شکست','Refraction angle',tir?'—':n(r/D,1)+'°');M('بازتاب (فرنل)','Fresnel reflectance',n(R*100,1)+' %');M('عبور','Transmitted',n((1-R)*100,1)+' %');M('زاویه بحرانی','Critical angle',n1>n2?n(Math.asin(n2/n1)/D,1)+'°':'—');f='n₁ sin θ₁ = n₂ sin θ₂';s=tir?['بازتاب کلی داخلی رخ می‌دهد.','Total internal reflection occurs.']:n2>n1?['پرتو به خط عمود نزدیک‌تر می‌شود.','The ray bends toward the normal.']:n2<n1?['پرتو از خط عمود دور می‌شود.','The ray bends away from the normal.']:['پرتو بدون شکست عبور می‌کند.','The ray passes straight through.'];
 ch=L(['زاویه تابش (°)','Incidence (°)'],['زاویه شکست (°)','Refraction (°)'],[one(range(0,80,x=>{const q=n1/n2*Math.sin(x*D);return q>1?NaN:Math.asin(q)/D;},200))],a);break;}
case 'pressure':{const P=b*c*a;M('فشار گیج','Gauge pressure',n(P/1000)+' kPa');M('فشار مطلق','Absolute pressure',n((101325+P)/1000)+' kPa');M('نیرو بر ۱۰۰ cm²','Force on 100 cm²',n(P*.01)+' N');M('سرعت خروج آب','Outflow speed',n(Math.sqrt(2*c*a))+' m/s');f='P = P₀ + ρgh   ;   v = √(2gh)';s=['فشار به عمق بستگی دارد، نه به شکل ظرف.','Pressure depends on depth, not on the shape of the container.'];ch=L(['عمق (m)','Depth (m)'],['فشار (kPa)','Pressure (kPa)'],[one(range(0,5,h=>b*c*h/1000))],a);break;}
case 'solar':{const r=a*1.496e11,M0=1.98847e30*b,T=2*Math.PI*Math.sqrt(r**3/(6.6743e-11*M0)),v=Math.sqrt(6.6743e-11*M0/r);M('سرعت مداری','Orbital speed',n(v/1000)+' km/s');M('دوره گردش','Period',n(T/86400,1)+' '+(lang==='en'?'days':'روز'));M('دوره (سال)','Period (years)',n(T/3.15576e7,3));M('شتاب گرانشی','Gravitational acceleration',n(v*v/r*1000,3)+' mm/s²');f='T² = 4π²r³ / GM';s=['مدارها دایره‌ای فرض شده‌اند و اندازه‌ها به مقیاس نیستند.','Orbits are circular and sizes are not to scale.'];ch=L(['شعاع (AU)','Radius (AU)'],['دوره (سال)','Period (years)'],[one(range(.5,5,x=>Math.sqrt(x**3/b)))],a);break;}
case 'aero':{const AR=6,q=.5*1.225*a*a,cl=x=>{const lin=2*Math.PI*(x+2)*D*AR/(AR+2);return x<=14?lin:lin-(x-14)**2*.035;},cd=x=>.012+cl(x)**2/(Math.PI*.85*AR)+(x>14?.02*(x-14):0),Lf=q*c*cl(b),Df=q*c*cd(b);M('نیروی برا','Lift',n(Lf,0)+' N');M('نیروی پسا','Drag',n(Df,1)+' N');M('ضریب برا','Lift coefficient',n(cl(b),3));M('ضریب پسا','Drag coefficient',n(cd(b),4));M('نسبت برا به پسا','Lift / drag',n(Lf/Df,1));M('فشار دینامیکی','Dynamic pressure',n(q,0)+' Pa');f='L = ½ρv²SC_L   ;   D = ½ρv²SC_D   ;   C_D = C_D₀ + C_L²/(πeAR)';s=b>14?['واماندگی: جریان از روی بال جدا شده، برا افت و پسا زیاد می‌شود.','Stall: the flow separates, lift drops and drag climbs.']:['بال با نسبت منظری ۶ و زاویه برای صفرِ ۲− درجه؛ مدل آموزشی است، نه CFD.','Wing of aspect ratio 6, zero-lift angle −2°. A teaching model, not CFD.'];ch=L(['زاویه حمله (°)','Angle of attack (°)'],['ضریب','Coefficient'],[one(range(0,18,cl),'#35d6d0',['C_L','C_L']),one(range(0,18,x=>cd(x)*10),'#ff9f5a',['C_D × 10','C_D × 10'])],b);break;}
case 'motor':{const V=a,load=b,N=c,k=.0002*N,R=1,stall=k*V/R<=load,I=stall?V/R:load/k,w=stall?0:(V-I*R)/k,pin=V*I,po=load*w;M('جریان','Current',n(I)+' A');M('سرعت','Speed',n(w*60/(2*Math.PI),0)+' rpm');M('گشتاور','Torque',n(k*I)+' N·m');M('توان ورودی','Input power',n(pin,1)+' W');M('توان مکانیکی','Mechanical power',n(po,1)+' W');M('بازده','Efficiency',n(100*po/pin,0)+' %');f='τ = kI   ;   V = IR + kω';s=stall?['بار بیشتر از توان موتور است؛ موتور قفل شده است.','The load exceeds the motor’s torque; it has stalled.']:['بار بیشتر، جریان بیشتر و سرعت کمتر. مقاومت سیم‌پیچ ۱ اهم.','More load means more current and less speed. Winding resistance 1 Ω.'];ch=L(['گشتاور بار (N·m)','Load torque (N·m)'],['سرعت (rpm)','Speed (rpm)'],[one(range(.02,.4,x=>Math.max(0,(V-x/k*R)/k)*60/(2*Math.PI)))],load);break;}
}
return {m,formula:f,s,st,chart:ch};}

// QUANTUM solid-mesh renderer: GPU WebGL with depth buffer and a local perspective fallback.
function q6Renderer(canvas,id){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true,stencil:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});
 const ctx=gl?null:canvas.getContext('2d');const Z0={refraction:1.15,ohm:1.25,aero:1.05,rocket:1.15,orbit:1.1,solar:1.1,motor:1.05,projectile:1.1,waves:1.15,pressure:1.2,energy:1.2}[id]||1.4;let W=0,H=0,dpr=1,yaw=-.38,pitch=-.3,zoom=Z0,drag=null,raf=0,last=0,lastUi=0,t=0,playing=false,disposed=false,params=q6Read(id),onFrame=null;
 let glProgram=null,glBuffer=null,glLocations=null;
 if(gl){
  const compile=(type,source)=>{const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){const msg=gl.getShaderInfoLog(sh)||'shader compile error';gl.deleteShader(sh);throw new Error(msg);}return sh;};
  try{
   const vs=compile(gl.VERTEX_SHADER,'attribute vec3 aPosition;attribute vec4 aColor;attribute vec3 aNormal;attribute vec3 aWorld;attribute float aMat;uniform float uFocalX;uniform float uFocalY;varying vec4 vColor;varying vec3 vN;varying vec3 vP;varying vec3 vW;varying float vM;void main(){float z=aPosition.z;gl_Position=vec4(aPosition.x*uFocalX,aPosition.y*uFocalY,1.0033389*z-0.2003339,z);vColor=aColor;vN=aNormal;vP=aPosition;vW=aWorld;vM=aMat;}');
   const fs=compile(gl.FRAGMENT_SHADER,`precision mediump float;varying vec4 vColor;varying vec3 vN;varying vec3 vP;varying vec3 vW;varying float vM;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){if(vM>3.5){gl_FragColor=vColor;return;}vec3 base=vColor.rgb;float alpha=vColor.a;float gloss=0.55,shine=48.0;
if(vM>0.5&&vM<1.5){float plank=floor(vW.x/0.55);float g=noise(vec2(vW.x*34.0+plank*7.0,vW.z*2.2));float g2=noise(vec2(vW.x*9.0,vW.z*0.7+plank));base=mix(vec3(0.36,0.19,0.09),vec3(0.71,0.46,0.24),0.25+0.45*g2+0.3*g)*(0.86+0.22*hash(vec2(plank,3.0)));base*=smoothstep(0.0,0.035,fract(vW.x/0.55))*0.35+0.65;gloss=0.22;shine=22.0;}
else if(vM>1.5&&vM<2.5){float g=noise(vW.xz*26.0),g2=noise(vW.xz*2.3);base=mix(vec3(0.16,0.38,0.12),vec3(0.45,0.66,0.22),g*0.55+g2*0.45);gloss=0.02;shine=8.0;}
vec3 N=normalize(vN),Vd=normalize(-vP);if(dot(N,Vd)<0.0)N=-N;vec3 L=normalize(vec3(-0.45,0.75,-0.5)),L2=normalize(vec3(0.8,0.25,-0.3));
float d=max(dot(N,L),0.0),d2=max(dot(N,L2),0.0);float sp=pow(max(dot(N,normalize(L+Vd)),0.0),shine)*gloss+pow(max(dot(N,normalize(L2+Vd)),0.0),shine)*gloss*0.35;if(vM>0.5)sp*=0.3;
float fres=pow(1.0-max(dot(N,Vd),0.0),3.0);vec3 amb=mix(vec3(0.30,0.27,0.30),vec3(0.52,0.57,0.68),N.y*0.5+0.5);
vec3 c=base*(amb+vec3(1.0,0.95,0.86)*d*0.72+vec3(0.35,0.5,0.8)*d2*0.3)+sp+fres*vec3(0.35,0.5,0.7)*(vM<0.5?0.35:0.0);
if(alpha<0.96&&vM<0.5){alpha=clamp(alpha+fres*0.5+sp*0.8,0.0,0.95);c+=sp;}
if(vM>0.5&&vM<2.5){float far=smoothstep(3.0,6.2,length(vW.xz));alpha*=1.0-far;}
if(vM<0.5){vec3 R=reflect(-Vd,N);float env=smoothstep(-0.25,0.95,R.y)*0.55+smoothstep(0.86,0.99,R.x*0.6+R.y*0.55)*1.3;c+=vec3(0.75,0.86,1.0)*env*(0.05+fres*0.32);}c=mix(c,c*c*(3.0-2.0*min(c,vec3(1.0))),0.22);gl_FragColor=vec4(c,alpha);}`);
   glProgram=gl.createProgram();gl.attachShader(glProgram,vs);gl.attachShader(glProgram,fs);gl.linkProgram(glProgram);if(!gl.getProgramParameter(glProgram,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(glProgram)||'program link error');
   glBuffer=gl.createBuffer();glLocations={pos:gl.getAttribLocation(glProgram,'aPosition'),color:gl.getAttribLocation(glProgram,'aColor'),normal:gl.getAttribLocation(glProgram,'aNormal'),world:gl.getAttribLocation(glProgram,'aWorld'),mat:gl.getAttribLocation(glProgram,'aMat'),fx:gl.getUniformLocation(glProgram,'uFocalX'),fy:gl.getUniformLocation(glProgram,'uFocalY')};
   gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,0);
  }catch(err){console.warn('QUANTUM WebGL fallback:',err);glProgram=null;}
 }
 const resize=()=>{const r=canvas.getBoundingClientRect();W=Math.max(280,r.width);H=Math.max(240,r.height);dpr=Math.min(1.75,window.devicePixelRatio||1);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);if(gl&&glProgram){gl.viewport(0,0,canvas.width,canvas.height);}else if(ctx){ctx.setTransform(dpr,0,0,dpr,0,0);}draw();};
 const V=(x,y,z)=>[x,y,z];
 function makeScene(){const faces=[],lines=[];const S=q6Model(id,params,t).st;
  const addFace=(pts,color,alpha=1)=>faces.push({pts,color,alpha});
  const line=(pts,color='#8bc9ef',width=1.5,alpha=1)=>lines.push({pts,color,width,alpha});
  const box=(cx,cy,cz,sx,sy,sz,color,alpha=1)=>{let x0=cx-sx/2,x1=cx+sx/2,y0=cy-sy/2,y1=cy+sy/2,z0=cz-sz/2,z1=cz+sz/2;let f=[[V(x0,y0,z0),V(x1,y0,z0),V(x1,y1,z0),V(x0,y1,z0)],[V(x0,y0,z1),V(x0,y1,z1),V(x1,y1,z1),V(x1,y0,z1)],[V(x0,y0,z0),V(x0,y0,z1),V(x1,y0,z1),V(x1,y0,z0)],[V(x0,y1,z0),V(x1,y1,z0),V(x1,y1,z1),V(x0,y1,z1)],[V(x0,y0,z0),V(x0,y1,z0),V(x0,y1,z1),V(x0,y0,z1)],[V(x1,y0,z0),V(x1,y0,z1),V(x1,y1,z1),V(x1,y1,z0)]];f.forEach(q=>{addFace([q[0],q[1],q[2]],color,alpha);addFace([q[0],q[2],q[3]],color,alpha)});};
  const sphere=(cx,cy,cz,r,color,lat=9,lon=14)=>{for(let i=0;i<lat;i++){let p1=-Math.PI/2+i*Math.PI/lat,p2=-Math.PI/2+(i+1)*Math.PI/lat;for(let j=0;j<lon;j++){let a1=j*2*Math.PI/lon,a2=(j+1)*2*Math.PI/lon;const pt=(p,a)=>V(cx+r*Math.cos(p)*Math.cos(a),cy+r*Math.sin(p),cz+r*Math.cos(p)*Math.sin(a));let A=pt(p1,a1),B=pt(p2,a1),C=pt(p2,a2),D=pt(p1,a2);addFace([A,B,C],color);addFace([A,C,D],color);}}};
  const cylY=(cx,cy,cz,r,h,color,n=16)=>{for(let j=0;j<n;j++){let a=j*2*Math.PI/n,b=(j+1)*2*Math.PI/n,A=V(cx+r*Math.cos(a),cy-h/2,cz+r*Math.sin(a)),B=V(cx+r*Math.cos(b),cy-h/2,cz+r*Math.sin(b)),C=V(cx+r*Math.cos(b),cy+h/2,cz+r*Math.sin(b)),D=V(cx+r*Math.cos(a),cy+h/2,cz+r*Math.sin(a));addFace([A,B,C],color);addFace([A,C,D],color);addFace([V(cx,cy+h/2,cz),D,C],color);}};
  const path=(fn,a,b,n,color,width=2,alpha=1)=>{let pts=[];for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;pts.push(fn(u));}line(pts,color,width,alpha);};
  const arrow=(a,b,color)=>{line([a,b],color,3,1);const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz)||1,ux=dx/L,uy=dy/L,uz=dz/L;const base=V(b[0]-ux*.22,b[1]-uy*.22,b[2]-uz*.22),side1=V(base[0]+uz*.09,base[1],base[2]-ux*.09),side2=V(base[0]-uz*.09,base[1],base[2]+ux*.09);line([side1,b,side2],color,2,1);};
  // QUANTUM 6.2: replace abstract block assemblies with recognizable physical apparatus.
  faces.length=0; lines.length=0;
  // Scenery: wooden bench for laboratory scenes, grass and trees outdoors, stars in space.
  const tri=(p,c,al=1,mt=0)=>faces.push({pts:p,color:c,alpha:al,mat:mt}),quad=(a,b,c,d,col,mt=0)=>{tri([a,b,c],col,1,mt);tri([a,c,d],col,1,mt);};
  if(id==='orbit'||id==='solar'){for(let i=0;i<90;i++){const x=Math.sin(i*91.7)*6,y=Math.sin(i*47.3)*4,z=3+Math.sin(i*13.1);line([V(x,y,z),V(x+.02,y,z)],['#ffffff','#ffe9a8','#a8d8ff'][i%3],2,.8);}}
  else if(id==='rocket'||id==='projectile'){for(let i=-6;i<6;i++)for(let j=-4;j<5;j++)quad(V(i*1.2,-1.3,j*1.2),V(i*1.2+1.2,-1.3,j*1.2),V(i*1.2+1.2,-1.3,j*1.2+1.2),V(i*1.2,-1.3,j*1.2+1.2),(i+j)&1?'#54a548':'#5cb04f',2);for(const [x,z,h] of [[-3,2,1],[-2.2,2.6,.7],[2.6,2.3,1.1],[3.3,1.2,.8]]){quad(V(x-.07,-1.3,z),V(x+.07,-1.3,z),V(x+.07,-1.3+h*.5,z),V(x-.07,-1.3+h*.5,z),'#8a5a34');for(let k=0;k<3;k++){const y=-1.3+h*(.35+k*.27),w=h*(.42-k*.1);for(let q=0;q<8;q++){const a=q*Math.PI/4,b=(q+1)*Math.PI/4;tri([V(x+w*Math.cos(a),y,z+w*Math.sin(a)),V(x+w*Math.cos(b),y,z+w*Math.sin(b)),V(x,y+h*.45,z)],k%2?'#2f8f4e':'#3aa35a');}}}}
  else{const wood=['#b7793f','#a86b35','#c2874b'];const G=(x,z)=>id==='motor'?V(-1.22,-x,z):V(x,-1.22,z);for(let i=0;i<14;i++){const x=-5.6+i*.8;quad(G(x,-3.6),G(x+.78,-3.6),G(x+.78,3.6),G(x,3.6),wood[i%3],1);}}
  
  const cylBetween=(A,B,r1,r2,color,n=24,alpha=1)=>{
    const ax=B[0]-A[0],ay=B[1]-A[1],az=B[2]-A[2],L=Math.hypot(ax,ay,az)||1,ux=ax/L,uy=ay/L,uz=az/L;
    let ref=Math.abs(uy)<.88?V(0,1,0):V(1,0,0);let vx=uy*ref[2]-uz*ref[1],vy=uz*ref[0]-ux*ref[2],vz=ux*ref[1]-uy*ref[0];let vl=Math.hypot(vx,vy,vz)||1;vx/=vl;vy/=vl;vz/=vl;const wx=uy*vz-uz*vy,wy=uz*vx-ux*vz,wz=ux*vy-uy*vx;
    for(let i=0;i<n;i++){let a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;const pt=(P,r,t)=>V(P[0]+r*(vx*Math.cos(t)+wx*Math.sin(t)),P[1]+r*(vy*Math.cos(t)+wy*Math.sin(t)),P[2]+r*(vz*Math.cos(t)+wz*Math.sin(t)));let p1=pt(A,r1,a),p2=pt(A,r1,b),p3=pt(B,r2,b),p4=pt(B,r2,a);addFace([p1,p2,p3,p4],color,alpha);addFace([A,p2,p1],color,alpha);addFace([B,p4,p3],color,alpha);}
  };
  const latheY=(cx,cy,cz,profile,color,n=32,alpha=1)=>{
    for(let k=0;k<profile.length-1;k++){let [r1,y1]=profile[k],[r2,y2]=profile[k+1];for(let j=0;j<n;j++){let a=j*2*Math.PI/n,b=(j+1)*2*Math.PI/n;const pt=(r,y,t)=>V(cx+r*Math.cos(t),cy+y,cz+r*Math.sin(t));addFace([pt(r1,y1,a),pt(r1,y1,b),pt(r2,y2,b),pt(r2,y2,a)],color,alpha);}}
    const [rb,yb]=profile[0],[rt,yt]=profile[profile.length-1];for(let j=0;j<n;j++){let a=j*2*Math.PI/n,b=(j+1)*2*Math.PI/n;addFace([V(cx,cy+yb,cz),V(cx+rb*Math.cos(b),cy+yb,cz+rb*Math.sin(b)),V(cx+rb*Math.cos(a),cy+yb,cz+rb*Math.sin(a))],color,alpha);addFace([V(cx,cy+yt,cz),V(cx+rt*Math.cos(a),cy+yt,cz+rt*Math.sin(a)),V(cx+rt*Math.cos(b),cy+yt,cz+rt*Math.sin(b))],color,alpha);}
  };
  const torusY=(cx,cy,cz,R,r,color,nu=40,nv=10,alpha=1)=>{
    for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){let u=i*2*Math.PI/nu,u2=(i+1)*2*Math.PI/nu,v=j*2*Math.PI/nv,v2=(j+1)*2*Math.PI/nv;const p=(a,b)=>V(cx+(R+r*Math.cos(b))*Math.cos(a),cy+r*Math.sin(b),cz+(R+r*Math.cos(b))*Math.sin(a));addFace([p(u,v),p(u2,v),p(u2,v2),p(u,v2)],color,alpha);}
  };
  const ellipsoid=(cx,cy,cz,rx,ry,rz,color,lat=14,lon=24)=>{for(let i=0;i<lat;i++){let p1=-Math.PI/2+i*Math.PI/lat,p2=-Math.PI/2+(i+1)*Math.PI/lat;for(let j=0;j<lon;j++){let a1=j*2*Math.PI/lon,a2=(j+1)*2*Math.PI/lon;const pt=(p,a)=>V(cx+rx*Math.cos(p)*Math.cos(a),cy+ry*Math.sin(p),cz+rz*Math.cos(p)*Math.sin(a));let A=pt(p1,a1),B=pt(p2,a1),C=pt(p2,a2),D=pt(p1,a2);addFace([A,B,C],color);addFace([A,C,D],color);}}};
  const torusAxis=(cx,cy,cz,ax,ay,az,R,r,color,nu=36,nv=9,alpha=1)=>{let L=Math.hypot(ax,ay,az)||1;ax/=L;ay/=L;az/=L;let rx=Math.abs(ay)<.88?0:1,ry=Math.abs(ay)<.88?1:0,rz=0;let ux=ay*rz-az*ry,uy=az*rx-ax*rz,uz=ax*ry-ay*rx,ul=Math.hypot(ux,uy,uz)||1;ux/=ul;uy/=ul;uz/=ul;let vx=ay*uz-az*uy,vy=az*ux-ax*uz,vz=ax*uy-ay*ux;const p=(u,v)=>{let rr=R+r*Math.cos(v),q=r*Math.sin(v);return V(cx+ax*q+rr*(ux*Math.cos(u)+vx*Math.sin(u)),cy+ay*q+rr*(uy*Math.cos(u)+vy*Math.sin(u)),cz+az*q+rr*(uz*Math.cos(u)+vz*Math.sin(u)));};for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){let u=i*2*Math.PI/nu,u2=(i+1)*2*Math.PI/nu,v=j*2*Math.PI/nv,v2=(j+1)*2*Math.PI/nv;addFace([p(u,v),p(u2,v),p(u2,v2),p(u,v2)],color,alpha);}};
  const cartWheel=(x,y,z,r,color)=>{cylBetween(V(x,y,z-.12),V(x,y,z+.12),r,r,color,22);torusAxis(x,y,z,0,0,1,r*.78,r*.2,'#d7e4ed',22,7,.95);};
  const pointOn=(pts,u)=>{let n=pts.length-1,q=Math.max(0,Math.min(.999999,u))*n,i=Math.floor(q),f=q-i;return V(pts[i][0]+(pts[i+1][0]-pts[i][0])*f,pts[i][1]+(pts[i+1][1]-pts[i][1])*f,pts[i][2]+(pts[i+1][2]-pts[i][2])*f);};
  const tube=(pts,r,color,n=8)=>{for(let i=0;i<pts.length-1;i++)cylBetween(pts[i],pts[i+1],r,r,color,n,.98);};
  const airfoil=(z0,z1,chord,angle,color)=>{
    const spanN=8,chordN=18,aoa=angle*Math.PI/180;
    for(let s=0;s<spanN;s++)for(let j=0;j<chordN;j++){
      const zA=z0+(z1-z0)*s/spanN,zB=z0+(z1-z0)*(s+1)/spanN;
      const xA=-chord/2+chord*j/chordN,xB=-chord/2+chord*(j+1)/chordN;
      const thick=x=>.12*5*.2969*Math.sqrt(Math.max(.001,(x+chord/2)/chord))-.12*5*.126*((x+chord/2)/chord)-.12*5*.3516*((x+chord/2)/chord)**2+.12*5*.2843*((x+chord/2)/chord)**3-.12*5*.1015*((x+chord/2)/chord)**4;
      const point=(x,z,side)=>{let u=(x+chord/2)/chord,camber=.018*Math.sin(Math.PI*u),y=camber+side* Math.max(0,thick(x));return V(x*Math.cos(aoa)-y*Math.sin(aoa),x*Math.sin(aoa)+y*Math.cos(aoa),z);};
      addFace([point(xA,zA,1),point(xB,zA,1),point(xB,zB,1),point(xA,zB,1)],color,.98);
      addFace([point(xA,zB,-1),point(xB,zB,-1),point(xB,zA,-1),point(xA,zA,-1)],'#8cb9d5',.9);
    }
  };
  const floor=(w=5,d=4)=>{if(0)for(let i=0;i<=10;i++){let x=-w/2+w*i/10;line([V(x,-1.12,-d/2),V(x,-1.12,d/2)],'#5d8eac',.65,.16);}if(0)for(let i=0;i<=8;i++){let z=-d/2+d*i/8;line([V(-w/2,-1.12,z),V(w/2,-1.12,z)],'#5d8eac',.65,.16);}};
  const q9h={addFace,box,sphere,cylBetween,torusAxis,line,V};if(!q9Scene(id,params,t,S,faces,q9h))switch(id){
   case 'buoyancy':{
    floor(5.2,4.2); // graduated transparent beaker, visible water volume and floating/sinking specimen
    cylBetween(V(0,-1.0,0),V(0,.82,0),1.02,1.02,'#b7edfa',44,.10);torusY(0,.82,0,1.02,.04,'#d8fbff',48,9,.95);torusY(0,-.99,0,1.02,.045,'#b9edfa',48,9,.7);
    cylBetween(V(0,-.94,0),V(0,.10,0),.96,.96,'#20a8e0',44,.50);torusY(0,.10,0,.96,.022,'#7cecff',44,8,.95);
    for(let k=0;k<8;k++){let y=-.78+k*.115;line([V(.91,y,-.18),V(1.015,y,-.18)],'#ecfbff',1.25,.78);}
    for(let k=0;k<3;k++)torusY(0,.12+k*.012,0,.28+k*.19,.008,k===0?'#d7ffff':'#8de6ff',44,5,.55);
    const ratio=params[1]/params[0],sub=Math.min(1,ratio),objY=ratio<=1?.10+.39*(1-2*sub):-.56,volScale=.82+Math.min(.34,params[2]*.13);
    if(ratio>1){cylBetween(V(0,-.91,0),V(0,-.82,0),.78,.78,'#9cc9df',24,.45);}
    box(0,objY,0,.64*volScale,.64*volScale,.64*volScale,ratio<=1?'#e6b45e':'#bf7650',.98);box(-.12*volScale,objY+.12*volScale,.326*volScale,.22*volScale,.22*volScale,.018,'#fff0c8',.8);
    arrow(V(-.7,objY-.5,-.35),V(-.7,objY+.28,-.35),'#5ce4c5');arrow(V(.72,objY+.45,-.35),V(.72,objY-.34,-.35),'#ffbd69');
    break;}
   case 'pendulum':{
    floor(4.4,2.8);box(0,-1.02,0,2.7,.20,1.1,'#425d75');
    const L=Math.min(2.75,params[0]*1.35),maxA=params[2]*Math.PI/180;let gx=1,gy=Math.cos(maxA/2);for(let i=0;i<8;i++)[gx,gy]=[(gx+gy)/2,Math.sqrt(gx*gy)];const omega=Math.sqrt(params[1]/params[0])*gx;
    // Raise the rigid support automatically as the string gets longer. The bob's lowest point stays at least 0.34 scene-units above the platform.
    const pivotY=L*Math.cos(maxA)+.36,standTop=pivotY+.20;
    for(let x of [-.9,.9])cylBetween(V(x,-.91,0),V(x,standTop,0),.075,.075,'#91a9bd',18);
    box(0,standTop,0,2.65,.18,.30,'#96adbf');
    cylBetween(V(0,pivotY-.13,0),V(0,pivotY+.16,0),.16,.16,'#d5e6f0',24);torusY(0,pivotY,0,.17,.035,'#f1cb83',24,7);
    const ang=S.th,bob=V(Math.sin(ang)*L,pivotY-Math.cos(ang)*L,0);
    cylBetween(V(0,pivotY,0),bob,.025,.025,'#d9e8f4',12);sphere(...bob,.30,'#d2dee8',18,32);sphere(bob[0]-.10,bob[1]+.11,.19,.075,'#ffffff',10,16);torusY(bob[0],bob[1]-.08,0,.28,.022,'#f0bf64',28,7,.9);
    path(u=>V(Math.sin(u)*L,pivotY-Math.cos(u)*L,0),-maxA,maxA,70,'#55d8ed',1.7,.8);sphere(0,pivotY,0,.09,'#f8d68e',12,18);break;}
   case 'rocket':{
    floor(4.4,4);box(0,-1.12,0,3.2,.16,2.4,'#324f68');
    const rise=Math.min(400,S.h);
    // Tall launch guide rails and altitude ticks remain in view as the camera follows the ascending rocket.
    for(let x of [-.78,.78])cylBetween(V(x,-1.02,-.82),V(x,Math.max(42,rise+28),-.82),.026,.026,'#718ca2',10);
    for(let k=0;k<34;k++){let yy=rise-12+k*.8;line([V(-.92,yy,-.84),V(-.64,yy,-.84)],'#8ec9e8',1.1,.62);line([V(.64,yy,-.84),V(.92,yy,-.84)],'#8ec9e8',1.1,.62);}
        latheY(0,-.02+rise,0,[[0,-.94],[.20,-.94],[.29,-.72],[.31,.53],[.28,.72],[.20,.91],[.07,1.15],[0,1.2]],'#dceaf2',40);
    latheY(0,-.02+rise,0,[[.292,-.78],[.315,-.72],[.315,-.46],[.292,-.43]],'#596f83',32);
    torusY(0,-.56+rise,0,.305,.025,'#e1a958',36,8);torusY(0,.45+rise,0,.30,.018,'#55b6da',36,8);
    for(let z of [-.13,.13])sphere(.11,.23+rise,z,.075,'#74c7ed',12,18);
    for(let sgn of [-1,1]){addFace([V(sgn*.22,-.62+rise,-.02),V(sgn*.75,-1.0+rise,-.02),V(sgn*.22,-.08+rise,-.02)],'#e45b52',.98);addFace([V(-.02,-.62+rise,sgn*.22),V(-.02,-1.0+rise,sgn*.75),V(-.02,-.08+rise,sgn*.22)],'#c94e50',.96);}
    cylBetween(V(0,-.94+rise,0),V(0,-1.18+rise,0),.18,.21,'#485c6f',24);let flame=playing&&S.burning?.38+.42*(.5+.5*Math.sin(t*21)):.10;
    latheY(0,-1.22+rise-flame/2,0,[[.015,-flame/2],[.13,-flame*.28],[.09,flame*.26],[.015,flame/2]],'#ffad42',24,.96);latheY(0,-1.23+rise-flame*.34,0,[[.01,-flame*.22],[.075,-flame*.1],[.045,flame*.18],[.01,flame*.22]],'#fff0a0',20,.98);
    for(let j=0;j<5;j++)sphere(Math.sin(t*4+j)*.12,-1.45+rise-j*.17,.08*Math.cos(t*3+j),.06+j*.008,j%2?'#ff8b4e':'#ffd27a',9,12);arrow(V(.72,-.35+rise,0),V(.72,.72+rise,0),'#55e6bb');break;}
   case 'ohm':{
    floor(4.6,2.7);box(0,-.96,0,4.9,.16,2.4,'#1c344b');
    // battery pack
    box(-1.85,-.22,0,.58,.82,.62,'#297ab7');box(-1.85,.22,0,.22,.10,.27,'#f2c65e');box(-1.85,-.66,0,.45,.10,.5,'#b7c9d6');
    // closed copper circuit loop and components
    const wire=[V(-1.56,.12,0),V(-1.2,.12,.15),V(-.74,.12,.15),V(-.5,.12,.15),V(.48,.12,.15),V(.9,.12,.15),V(1.45,.12,0),V(1.45,-.62,0),V(-1.55,-.62,0),V(-1.56,.12,0)];tube(wire,.035,'#d69a50',9);
    const resistanceHue=params[1]>55?'#c57b69':params[1]>25?'#d9b477':'#e5c28a';cylBetween(V(-.46,.12,.15),V(.44,.12,.15),.13,.13,resistanceHue,28);for(let j=0;j<4;j++)box(-.25+j*.15,.12,.15,.045,.02,.23,['#9d4b44','#e9c34e','#9d4b44','#78534a'][j]);
    cylBetween(V(1.42,-.22,0),V(1.42,.02,0),.13,.13,'#9bb2c4',20);sphere(1.42,.23,0,.26,'#ffe28a',16,26);torusY(1.42,.02,0,.14,.026,'#cad7e0',22,7);
    // moving charge carriers on the wire
    for(let j=0;j<9;j++){const circuitCurrent=params[0]/(params[1]+params[2]);let u=(t*(.035+circuitCurrent*.03)+j/9)%1,p=pointOn(wire,u);sphere(p[0],p[1]+.07,p[2],.045,j%2?'#57e0c3':'#83d8ff',8,12);}
    // small analog ammeter
    cylBetween(V(.72,.48,.0),V(.72,.65,.0),.30,.30,'#536c83',28);sphere(.72,.68,.0,.20,'#e7f2f7',14,22);line([V(.72,.68,.02),V(.83,.78,.02)],'#d94f4f',2,.95);break;}
   case 'optics':{
    floor(4.5,3);box(0,-.95,0,2.8,.12,1.8,'#435f75');box(0,.0,0,.10,1.8,1.45,'#b9e8f4',.28);box(0,-.91,0,.72,.10,.72,'#879eb1');
    // mirror with metal backing and polished face; width follows the selected mirror size
    const mirrorSpan=.72+params[2]*.22;box(0,.0,-.13,.16,1.95,mirrorSpan,'#8da6b8',.98);box(.085,.0,-.13,.03,1.84,mirrorSpan*.92,'#e1f8ff',.85);
    const a=params[0]*Math.PI/180,hit=V(.12,.06,.22),d=2.0,reflectGlow=.35+.65*params[1];arrow(V(-d*Math.sin(a),.06+d*Math.cos(a),.22),hit,'#ffb84e');line([hit,V(d*Math.sin(a),.06+d*Math.cos(a),.22)],'#51e4c2',3,reflectGlow);line([V(.12,-1.0,.22),V(.12,1.15,.22)],'#f1fbff',1.6,.7);
    path(u=>V(.12+.46*Math.sin(u),.06+.46*Math.cos(u),.25),0,a,28,'#ffd56d',2,.85);sphere(...hit,.09,'#ffffff',12,18);
    // ray source housing
    cylBetween(V(-2.2,.06,.22),V(-1.65,.06,.22),.16,.12,'#586f86',20);cylBetween(V(-1.66,.06,.22),V(-1.53,.06,.22),.11,.08,'#f2c76f',18);break;}
   case 'energy':{
    floor(5.2,3.4);const track=[],heightScale=.60+params[0]/18;for(let i=0;i<=64;i++){let u=i/64;track.push(V(-2.2+4.4*u,-.88+1.66*heightScale*(1-u)*(1-u),0));}
    for(let z of [-.34,.34])tube(track.map(p=>V(p[0],p[1],z)),.06,'#69a9d8',10);
    for(let i=3;i<61;i+=4){let p=track[i];cylBetween(V(p[0],-1.02,-.34),V(p[0],p[1]-.04,-.34),.035,.035,'#71899d',8);cylBetween(V(p[0],-1.02,.34),V(p[0],p[1]-.04,.34),.035,.035,'#71899d',8);}
    let p=pointOn(track,S.u);sphere(p[0],p[1]+.19,0,.22,'#edaa4d',18,28);torusAxis(p[0],p[1]+.19,0,0,1,0,.22,.025,'#f7d58d',26,7);
    arrow(V(-1.8,1.05,-.45),V(-1.8,.05,-.45),'#ff7b78');for(let j=0;j<4;j++)sphere(-1.85+j*.13,.5+j*.12,.3,.035,'#77d7fa',7,10);break;}
   case 'waves':{
    floor(5.2,3.5);for(let x of [-2.4,2.4]){box(x,-.78,0,.18,.35,1.1,'#627e94');cylBetween(V(x,-.58,0),V(x,.85,0),.07,.07,'#b4c7d6',16);torusY(x,.83,0,.10,.025,'#ebc77f',18,6);}
    let amp=params[0],cycles=4.7/params[1],phase=t*2*Math.PI*params[2];const pts=[];for(let i=0;i<=130;i++){let u=i/130,x=-2.38+4.76*u,y=amp*Math.sin(u*2*Math.PI*cycles-phase),z=.12*Math.cos(u*2*Math.PI*cycles-phase);pts.push(V(x,y,z));}tube(pts,.035,'#57dbe0',8);
    for(let j=0;j<22;j++){let u=j/21,x=-2.38+4.76*u,y=amp*Math.sin(u*2*Math.PI*cycles-phase),z=.12*Math.cos(u*2*Math.PI*cycles-phase);sphere(x,y,z,.075,j%3===0?'#ffbd69':'#b9f4f0',9,13);}
    for(let j=0;j<8;j++){let u=j/7,x=-2.2+4.4*u;line([V(x,-.95,-.35),V(x,.95,-.35)],'#769ab6',.7,.25);}break;}
   case 'incline':{
    floor(5.1,3.5);let ang=params[1]*Math.PI/180,run=3.45,rise=run*Math.tan(ang),base=-.88;
    // solid triangular ramp body
    addFace([V(-1.75,base,-.95),V(1.75,base,-.95),V(-1.75,base+rise,-.95)],'#4c7898',.98);addFace([V(-1.75,base,-.95),V(1.75,base,-.95),V(1.75,base,.95),V(-1.75,base,.95)],'#344e65',.98);addFace([V(-1.75,base+rise,-.95),V(1.75,base,-.95),V(1.75,base,.95),V(-1.75,base+rise,.95)],'#6a9cba',.98);addFace([V(-1.75,base+rise,-.95),V(-1.75,base+rise,.95),V(1.75,base,.95),V(1.75,base,-.95)],'#527f9e',.95);
    for(let i=0;i<8;i++){let x=-1.55+i*.43,y=base+rise*(1-(x+1.75)/3.5)+.018;line([V(x,y,-.88),V(x,y,.88)],'#b9d8e9',.8,.4);}
    let bx=-1.2+S.s*.95*Math.cos(ang),by=base+rise*(1-(bx+1.75)/3.5)+.35,cartScale=.78+Math.min(.38,params[0]*.035);box(bx,by,0,.65*cartScale,.58*cartScale,.64*cartScale,'#e5a84e',.99);box(bx,by+.18*cartScale,.33,.28*cartScale,.12*cartScale,.025,'#fff0c4',.65);
    for(let z of [-.36,.36])cartWheel(bx,by-.28,z,.12,'#273c50');arrow(V(bx,by+.38,.48),V(bx,by-.52,.48),'#ff7c78');arrow(V(bx-.55,by-.2,.48),V(bx-.55+Math.min(.9,params[2]*1.3),by-.2,.48),'#55dec3');break;}
   case 'thermal':{
    floor(4.2,3.1);box(0,-.91,0,2.65,.18,1.8,'#354e63');box(0,-.74,0,2.25,.13,1.48,'#8b9eae');
    // water bath and metal specimen cylinder
    cylBetween(V(0,-.62,0),V(0,.62,0),.82,.82,'#a8e7f2',36,.14);cylBetween(V(0,-.58,0),V(0,.22,0),.76,.76,'#38a6d0',36,.30);torusY(0,.22,0,.78,.025,'#d8f8ff',40,8);
    const thermalRise=S.dT,sampleColor=thermalRise>90?'#d65d4e':thermalRise>45?'#d98953':thermalRise>20?'#d1a26d':'#c5d0d8';latheY(0,.0,0,[[.28,-.46],[.34,-.4],[.34,.36],[.29,.43],[0,.43]],sampleColor,36,.98);torusY(0,.43,0,.31,.025,'#f5d28b',28,7);
    for(let j=0;j<9;j++){let a=j*2*Math.PI/9;sphere(.48*Math.cos(a),.42+.04*Math.sin(t*2+j),.48*Math.sin(a),.045,j%2?'#ff8055':'#ffd06a',8,12);}
    // heater coil beneath vessel and thermometer scale
    for(let k=0;k<5;k++){let x=-.68+k*.34;path(u=>V(x,.0+.09*Math.sin(u*4*Math.PI),.67),0,1,30,'#f08a4d',2,.9);}
    cylBetween(V(.92,-.38,.05),V(.92,.66,.05),.035,.035,'#dbeaf3',12);cylBetween(V(.92,-.32,.05),V(.92,.05+Math.min(.5,params[1]/700),.05),.07,.07,'#f17e5d',16);sphere(.92,.68,.05,.09,'#fff1c6',10,14);break;}
   case 'orbit':{
    floor(5.2,4);let r=1.65+params[0]/1250,satScale=.12+params[1]/5000,earthScale=.64+(params[2]-.5)*.10;sphere(0,0,0,earthScale,'#348bd1',24,42);ellipsoid(-.22,.30,.12,.21,.08,.28,'#5ebd86',10,18);ellipsoid(.32,-.22,-.28,.16,.07,.25,'#58a979',10,18);torusY(0,0,0,earthScale+.05,.025,'#9ce4f7',44,7,.7); for(let k=0;k<3;k++)path(u=>V(r*Math.cos(u),.10*Math.sin(u*2+k),r*.76*Math.sin(u)),0,2*Math.PI,120,k===0?'#79c9e6':'#578ab4',1.1,.38);
    let an=t*(.48*Math.sqrt(params[2])/(r**1.5));let sx=r*Math.cos(an),sy=.10*Math.sin(an*2),sz=r*.76*Math.sin(an);box(sx,sy,sz,.30,.22,.34,'#c8d7e2');box(sx,sy,sz-.32,.68*satScale/.17,.045,.24,'#4e9bd4');box(sx,sy,sz+.32,.68*satScale/.17,.045,.24,'#4e9bd4');for(let j=0;j<4;j++)line([V(sx-.29+j*.19,sy-.025,sz-.43),V(sx-.29+j*.19,sy-.025,sz-.21)],'#b8e4fa',.8,.75);cylBetween(V(sx,sy-.18,sz),V(sx,sy-.4,sz),.035,.035,'#e1e9ed',10);break;}
   case 'projectile':{
    floor(5.2,3.6);box(-1.98,-.9,0,.95,.42,1.05,'#495f73');let th=params[1]*Math.PI/180,barrel=V(-1.8,-.52,0),end=V(-1.8+Math.cos(th)*.95,-.52+Math.sin(th)*.95,0);cylBetween(barrel,end,.19,.16,'#8298ab',28);torusAxis(end[0],end[1],end[2],Math.cos(th),Math.sin(th),0,.15,.03,'#d1e0e9',22,7);
    const sc=Math.min(3.8/Math.max(1,S.R),1.9/Math.max(.5,S.H)),P=q=>V(-1.3+q[0]*sc,-.45+q[1]*sc,0);line(S.pts.map(P),'#ffffff',2.4,.95);sphere(...P([S.x,S.y]),.17,'#ff7a3d',16,26);arrow(V(-1.7,-.3,.32),V(-1.7+Math.cos(th)*.8,-.3+Math.sin(th)*.8,.32),'#ff7f78');break;}
   case 'collision':{
    floor(5.3,3.5);box(0,-.88,0,5.1,.18,2.4,'#3b627c');for(let z of [-.72,.72])line([V(-2.5,-.76,z),V(2.5,-.76,z)],'#e4c78c',2,.9);const m1=params[0],v1=params[1],m2=params[2],vf=m1*v1/(m1+m2),x1=S.x1,x2=S.x2;
    const cart=(x,color,width,mass)=>{let scale=.78+Math.min(.40,mass*.035);box(x,-.42,0,width*scale,.30*scale,.92*scale,color,.98);box(x,-.22*scale,0,width*.75*scale,.10,.78*scale,'#d8e4ed',.85);for(let z of [-.48,.48])cartWheel(x,-.64*scale,z*scale,.13*scale,'#263b4e');box(x,-.42,.48*scale,.18,.15,.05,'#f5dca0',.85);};cart(x1,'#318fce',.78,m1);cart(x2,'#e5a44c',.86,m2);cylBetween(V(x1+.39,-.42,0),V(x1+.49,-.42,0),.13,.13,'#899fae',20);cylBetween(V(x2-.44,-.42,0),V(x2-.54,-.42,0),.13,.13,'#899fae',20);break;}
   case 'spring':{
    floor(4.3,3.2);box(0,-.94,0,2.7,.18,1.45,'#425a70');for(let x of [-.72,.72])cylBetween(V(x,-.84,0),V(x,1.25,0),.075,.075,'#9cb3c5',16);box(0,1.25,0,1.8,.16,.86,'#9db4c5');
    let ext=params[2],omega=Math.sqrt(params[0]/params[1]),bottom=-.45-S.x*.8;
    for(let z of [-.22,.22])cylBetween(V(-.54,1.16,z),V(-.54,bottom+.38,z),.025,.025,'#b4cad8',10);
    const pts=[];for(let i=0;i<=180;i++){let u=i/180,a=u*Math.PI*2*13;pts.push(V(.25*Math.cos(a),1.16-u*(1.16-bottom),.25*Math.sin(a)));}tube(pts,.033,'#e7b666',8);box(0,bottom-.08,0,1.02,.65,.82,'#397eaa');box(0,bottom-.43,0,1.2,.12,.92,'#a9bdca');for(let z of [-.42,.42])cartWheel(0,bottom-.43,z,.11,'#3e5366');break;}
   case 'magnetic':{
    floor(4.5,3.4);cylBetween(V(-1.0,0,0),V(1.0,0,0),.30,.30,'#73899b',32);torusAxis(0,0,0,1,0,0,.33,.035,'#d6e0e6',28,7);
    let n=Math.max(14,Math.min(34,Math.round(params[1]/24))),coilLen=Math.min(1.85,.78+params[2]*1.2),fieldAlpha=.48+Math.min(.42,params[0]/9);const helix=[];for(let i=0;i<=n*12;i++){let u=i/(n*12),a=u*n*2*Math.PI;helix.push(V(-coilLen/2+coilLen*u,.42*Math.cos(a),.42*Math.sin(a)));}tube(helix,.035,'#d99b55',9);
    for(let j=0;j<7;j++){let h=-.75+j*.25;path(u=>V(-1.9+3.8*u,h+.54*Math.sin(Math.PI*u),.68*Math.sin(2*Math.PI*u+j*.2)),0,1,60,j%2?'#52dfce':'#77baf6',1.4+params[0]*.12,fieldAlpha);}
    box(-1.2,-.18,0,.30,.52,.62,'#cb4e4b');box(1.2,-.18,0,.30,.52,.62,'#397fd0');break;}
   case 'induction':{
    floor(4.8,3.5);cylBetween(V(-.25,0,0),V(1.22,0,0),.47,.47,'#72899e',36,.15);const coilCount=Math.max(8,Math.min(28,Math.round(params[0]/36)));for(let j=0;j<coilCount;j++){let x=-.2+j*.065,pts=[];for(let k=0;k<=36;k++){let a=k/36*2*Math.PI;pts.push(V(x,.52*Math.cos(a),.52*Math.sin(a)));}tube(pts,.024,'#dca35f',7);}
    let mx=S.mx;cylBetween(V(mx-.42,0,0),V(mx,0,0),.22,.22,'#c74c4c',28);cylBetween(V(mx,0,0),V(mx+.42,0,0),.22,.22,'#477fc2',28);torusY(mx,0,0,.20,.025,'#dfe8ef',22,6);
    // galvanometer and indicator lamp respond to changing flux
    cylBetween(V(1.62,-.52,0),V(1.62,-.22,0),.32,.32,'#506c84',28);sphere(1.62,-.18,0,.24,'#dcebf1',16,24);line([V(1.62,-.18,.24),V(1.73,-.08,.24)],'#df5a55',2,.9);sphere(1.62,.45,0,.12+Math.min(.12,params[1]*params[2]*params[0]/120000),'#ffd77d',14,20);break;}
   case 'refraction':{
    floor(4.5,3.4);const pr=[V(-.7,.75,-.72),V(.7,.75,-.72),V(0,-.78,-.72),V(-.7,.75,.72),V(.7,.75,.72),V(0,-.78,.72)];[[0,1,2],[3,5,4],[0,3,4,1],[0,2,5,3],[1,4,5,2]].forEach(f=>addFace(f.map(i=>pr[i]),'#80d7ee',.20));line([pr[0],pr[1],pr[2],pr[0]],'#c8f4ff',1.5,.85);
    let th=params[0]*Math.PI/180,n1=params[1],n2=params[2],sinR=n1/n2*Math.sin(th),r=Math.asin(Math.max(-1,Math.min(1,sinR))),hit=V(-.02,.05,0),start=V(-2.0,.05+1.6*Math.cos(th),0);arrow(start,hit,'#fff4d0');const colors=['#f35d67','#ff9e4e','#ffda61','#55ce91','#55aaf3','#9e83e9'];for(let i=0;i<6;i++){let spread=(i-2.5)*.035;let finish=V(.28+1.95*Math.sin(r+spread),.05-1.95*Math.cos(r+spread),0);arrow(hit,finish,colors[i]);}
    sphere(...hit,.07,'#ffffff',10,15);break;}
   case 'pressure':{
    floor(4.8,3.5);box(0,-.02,0,2.25,2.25,1.75,'#a4e7f3',.12);box(0,-.43,0,2.08,1.40,1.62,'#168ec6',.38);torusY(0,.96,0,1.10,.035,'#d8fbff',36,8,.85);
    let depth=Math.min(1.75,params[0]*.34),y=.78-depth;box(-.75,y,0,.28,.16,.26,'#f4c46c');cylBetween(V(-.75,y,0),V(.45,y,0),.045,.045,'#d3e2e9',10);cylBetween(V(.45,y,0),V(.72,y+.22,0),.04,.04,'#94b6c8',10);
    for(let j=0;j<3;j++){let yy=.45-j*.48,sz=.06+j*.035;for(let k=0;k<3;k++)sphere(1.18+k*.16,yy-k*.07,.05,sz,j===0?'#72d7fa':j===1?'#43b7e5':'#258ac6',8,12);arrow(V(1.03,yy,.12),V(1.03+.25+j*.17,yy,.12),j===2?'#2a9dd7':'#6de0f4');}
    // analog pressure gauge
    cylBetween(V(-1.55,.85,0),V(-1.55,1.05,0),.31,.31,'#58758c',28);sphere(-1.55,1.08,0,.24,'#e5f1f5',14,22);line([V(-1.55,1.08,.24),V(-1.43,1.19,.24)],'#d75b55',2,.95);break;}
   case 'solar':{
    floor(5.4,4.3);sphere(0,0,0,.53,'#ffbd4f',24,42);sphere(0,0,0,.62,'#ff9b40',20,36);torusY(0,0,0,.66,.025,'#ffdf87',44,8,.72);
    const radii=[.85,1.32,1.88,2.43],sizes=[.10,.16,.19,.13],colors=['#b8a58d','#5fafe6','#d78463','#d9c59e'];for(let j=0;j<4;j++){let r=radii[j]*(.75+params[0]*.08),inc=(j%2?0.12:-.06);path(u=>V(r*Math.cos(u),inc*Math.sin(u),r*.72*Math.sin(u)),0,2*Math.PI,110,j%2?'#7cb5d8':'#a1aabe',1.05,.45);let a=t*(.50*Math.sqrt(params[1])/(j+1)/(r**1.5))*params[2],x=r*Math.cos(a),y=inc*Math.sin(a),z=r*.72*Math.sin(a);sphere(x,y,z,sizes[j],colors[j],16,26);if(j===2)torusY(x,y,z,.24,.025,'#d2b58b',30,7);if(j===1)sphere(x+.18,y,z,.045,'#dce3e9',9,13);}
    break;}
   case 'aero':{
    // Transparent closed-circuit wind tunnel: inlet bellmouth, honeycomb, contraction, test section and diffuser.
    floor(5.8,4.2);const frame='#789ab1';
    for(let x of [-2.7,2.7])for(let z of [-1.65,1.65])cylBetween(V(x,-.92,z),V(x,1.02,z),.045,.045,frame,12);
    for(let y of [-.92,1.02]){for(let z of [-1.65,1.65])cylBetween(V(-2.7,y,z),V(2.7,y,z),.035,.035,frame,10);for(let x of [-2.7,2.7])cylBetween(V(x,y,-1.65),V(x,y,1.65),.035,.035,frame,10);}
    // Side panels show the tunnel's transparent volume and its changing cross-section.
    const panel=(pts,color,alpha)=>addFace(pts,color,alpha);
    for(let side of [-1,1]){panel([V(-2.55,-.72,side*1.35),V(-1.45,-.42,side*.88),V(-1.45,.62,side*.88),V(-2.55,.86,side*1.35)],'#69b7d8',.10);panel([V(-1.45,-.42,side*.88),V(.95,-.42,side*.88),V(.95,.62,side*.88),V(-1.45,.62,side*.88)],'#79cde4',.07);panel([V(.95,-.42,side*.88),V(2.55,-.82,side*1.35),V(2.55,.86,side*1.35),V(.95,.62,side*.88)],'#69b7d8',.10);}
    // Inlet fan rotor with six blades, aligned to the airflow axis.
    cylBetween(V(-2.62,-.02,0),V(-2.32,-.02,0),.78,.78,'#66859b',32,.84);torusAxis(-2.29,-.02,0,1,0,0,.69,.05,'#d7e6ed',36,9);
    const fanPhase=t*(.55+params[0]*.075);for(let j=0;j<6;j++){let a=j*Math.PI/3+fanPhase;const P=(r,ang)=>V(-2.27,.68*r*Math.cos(ang),.68*r*Math.sin(ang));addFace([P(.12,a),P(.40,a+.16),P(1,a+.38),P(.78,a+.52)],j%2?'#9bc7df':'#e3b56c',.98);}
    cylBetween(V(-1.95,-.02,0),V(-1.75,-.02,0),.56,.56,'#9bb7c8',28,.32);for(let j=0;j<18;j++){let a=j*Math.PI*2/18;line([V(-1.73,-.48*Math.cos(a),-.48*Math.sin(a)),V(-1.73,.48*Math.cos(a),.48*Math.sin(a))],'#d6e7ef',.85,.72);}
    // Smooth contraction nozzle and test-section rails.
    for(let z of [-1,1]){path(u=>V(-1.72+u*.58,-.02+.48*Math.sin(u*Math.PI/2),z*(.48+.38*(1-u))),0,1,18,'#8eb2c7',2,.82);path(u=>V(-1.72+u*.58,-.02-.48*Math.sin(u*Math.PI/2),z*(.48+.38*(1-u))),0,1,18,'#8eb2c7',2,.82);}
    // wing airfoil surface with adjustable angle of attack
    const spanScale=Math.min(1.25,Math.sqrt(params[2]/16));airfoil(-1.0*spanScale,1.0*spanScale,1.6,params[1],'#d6392f');box(-.12,-.20,0,.17,.55,.18,'#8ca8ba');
    for(let z of [-1.1,-.55,0,.55,1.1])cylBetween(V(-.2,-.70,z),V(-.2,-.20,z),.025,.025,'#8ba8bb',8);
    q9Smoke(params,t,faces,{cylBetween,V});break;}
   case 'motor':{
    // cutaway brushed DC motor: stator shell, four pole shoes, rotating armature, windings and commutator
    floor(4.8,3.7);const mk=.0002*params[2],motorOmega=mk*params[0]<=params[1]?0:Math.min(14,(params[0]-params[1]/mk)/mk*.03),rot=t*motorOmega;latheY(0,0,0,[[0,-1.18],[.77,-1.18],[.91,-1.02],[.91,.96],[.79,1.13],[0,1.13]],'#526a7c',48,.25);torusY(0,-1.03,0,.86,.10,'#9db3c2',44,10);torusY(0,1.0,0,.86,.10,'#c0d0da',44,10);
    for(let j=0;j<4;j++){let a=j*Math.PI/2,x=.70*Math.cos(a),z=.70*Math.sin(a);box(x,0,z,.30,1.38,.30,j%2?'#347dc1':'#c44c4c');box(x*.91,0,z*.91,.19,1.08,.30,j%2?'#78c7f1':'#ee968b');}
    cylBetween(V(0,-.78,0),V(0,.78,0),.40,.40,'#91a8ba',36);const windingCount=Math.max(6,Math.min(18,Math.round(params[2]/28)));for(let j=0;j<windingCount;j++){let a=rot+j*2*Math.PI/windingCount,x=.46*Math.cos(a),z=.46*Math.sin(a);cylBetween(V(x,-.65,z),V(x,.65,z),.055,.055,j%2?'#d6934e':'#efc477',14);}
    cylBetween(V(0,-1.48,0),V(0,1.52,0),.095,.095,'#dce7ee',28);torusY(0,.83,0,.23,.055,'#d08b48',32,9);torusY(0,.58,0,.18,.035,'#e2a35a',28,8);
    for(let side of [-1,1]){box(side*.48,.84,0,.23,.27,.34,'#485d70');cylBetween(V(side*.40,.84,0),V(side*.24,.84,0),.075,.075,'#303e4d',16);}
    // Exposed output shaft, hub and five curved blades: fan RPM is exactly tied to rotor RPM.
    cylBetween(V(0,1.12,0),V(0,1.58,0),.085,.085,'#dce8f0',20);latheY(0,1.55,0,[[0,0],[.16,0],[.19,.08],[.14,.17],[0,.19]],'#9fb5c5',28,.98);
    const fanY=1.72; sphere(0,fanY,0,.17,'#e5edf3',14,22);torusY(0,fanY,0,.19,.035,'#d2a15d',28,7);
    for(let j=0;j<5;j++){const a=rot+j*2*Math.PI/5;const P=(r,ang,side=0)=>V(r*Math.cos(ang)-side*Math.sin(ang),fanY+.018*Math.sin(r*2),r*Math.sin(ang)+side*Math.cos(ang));addFace([P(.12,a,-.07),P(.42,a+.12,-.14),P(.92,a+.42,.02),P(.72,a+.55,.14)],j%2?'#55c9e8':'#f0b65f',.98);addFace([P(.12,a,.07),P(.72,a+.55,-.14),P(.92,a+.42,-.02),P(.42,a+.12,.14)],'#c4e6f3',.78);}
    box(-.52,-1.04,0,.56,.18,.64,'#788fa1');box(.52,-1.04,0,.56,.18,.64,'#788fa1');box(0,1.28,0,.55,.24,.46,'#50687c');break;}
  }
  // draw scene faces and lines in perspective
  const cp=Math.cos(pitch),sp=Math.sin(pitch),cy=Math.cos(yaw),sy=Math.sin(yaw),f=Math.min(W,H)*1.12*zoom,cam=9;
  const rocketRise=id==='rocket'?Math.min(400,q6Model(id,params,t).st.h):0;
  const rocketFollow=id==='rocket'?Math.max(0,.76*rocketRise-1.25):0;
  const transform=pt=>{let p=pt;if(id==='motor')p=V(-pt[1],pt[0],pt[2]);const ms=id==='motor'?1.34:id==='aero'?1.28:id==='rocket'?.76:1;let x=(p[0]*ms)*cy-(p[2]*ms)*sy,z=(p[0]*ms)*sy+(p[2]*ms)*cy,y=(p[1]*ms-rocketFollow)*cp-z*sp;z=(p[1]*ms-rocketFollow)*sp+z*cp;return {x,y,z:z+cam};};
  const proj=p=>{let q=transform(p);if(q.z<.25)return null;return {x:W/2+q.x*f/q.z,y:H*.49-q.y*f/q.z,z:q.z};};
  if(id==='optics')q9Beams(lines,{cylBetween,faces});return {faces,lines,proj,transform};
 }
 function colorFromHex(hex){let h=String(hex||'#ffffff').replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');let n=parseInt(h.slice(0,6),16);if(!Number.isFinite(n))n=0xffffff;return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];}
 function shadeColor(hex,n){const c=colorFromHex(hex),k=Math.max(.45,Math.min(1.18,n));return c.map(v=>Math.max(0,Math.min(1,v*k)));}
 const q11B=()=>({a:new Float32Array(1<<17),n:0,room(k){if(this.n+k>this.a.length){const b=new Float32Array(Math.max(this.a.length*2,this.n+k));b.set(this.a);this.a=b;}}});
 let q11=null;
 function drawWebGL(scene){
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);gl.useProgram(glProgram);
  const f=Math.min(W,H)*1.12*zoom;gl.uniform1f(glLocations.fx,2*f/W);gl.uniform1f(glLocations.fy,2*f/H);
  if(!q11)q11={op:q11B(),tr:q11B(),em:q11B(),sh:q11B(),sorted:q11B(),ln:q11B()};
  const {op,tr,em,sh,sorted,ln:lb}=q11;op.n=tr.n=em.n=sh.n=sorted.n=lb.n=0;
  const space=id==='orbit'||id==='solar',O=scene.transform([0,0,0]),X=scene.transform([1,0,0]),Y=scene.transform([0,1,0]),Z=scene.transform([0,0,1]);
  const ax=X.x-O.x,ay=X.y-O.y,az=X.z-O.z,bx=Y.x-O.x,by=Y.y-O.y,bz=Y.z-O.z,cx=Z.x-O.x,cy=Z.y-O.y,cz=Z.z-O.z;
  /* smooth normals: average neighbouring faces unless the edge is sharp */
  const acc=new Map(),info=new Array(scene.faces.length);
  for(let fi=0;fi<scene.faces.length;fi++){const p=scene.faces[fi].pts,a=p[0],b=p[1],c=p[2],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;nx/=l;ny/=l;nz/=l;const gs=new Array(p.length);
   for(let i=0;i<p.length;i++){const q=p[i],k=(Math.round(q[0]*400)+8192)*268435456+(Math.round(q[1]*400)+8192)*16384+(Math.round(q[2]*400)+8192);let list=acc.get(k);if(list===undefined)acc.set(k,list=[]);let g=null;for(let j=0;j<list.length;j++){const h=list[j],d=h.x*nx+h.y*ny+h.z*nz;if(d>.72||d<-.72){g=h;const s=d<0?-1:1;h.sx+=nx*s;h.sy+=ny*s;h.sz+=nz*s;break;}}if(g===null){g={x:nx,y:ny,z:nz,sx:nx,sy:ny,sz:nz};list.push(g);}gs[i]=g;}
   info[fi]={nx,ny,nz,gs};}
  const floorY=id==='rocket'||id==='projectile'?-1.3:-1.22,motor=id==='motor',trans=[];
  for(let fi=0;fi<scene.faces.length;fi++){const face=scene.faces[fi],p=face.pts,len=p.length,view=new Array(len);let skip=false,depth=0;for(let i=0;i<len;i++){const v=view[i]=scene.transform(p[i]);if(v.z<.18){skip=true;break;}depth+=v.z;}if(skip)continue;
   const {nx,ny,nz,gs}=info[fi],mat=face.mat||0,rgb=colorFromHex(face.color),al=face.alpha??1,B=mat===4?em:al<.96?tr:op,start=B.n;B.room((len-2)*42);const A=B.a;
   for(let k=1;k<len-1;k++)for(let t3=0;t3<3;t3++){const i=t3===0?0:k+t3-1,g=gs[i],s=g.sx*nx+g.sy*ny+g.sz*nz<0?-1:1,v=view[i],q=p[i];let x=g.sx*s,y=g.sy*s,z=g.sz*s;const rx=ax*x+bx*y+cx*z,ry=ay*x+by*y+cy*z,rz=az*x+bz*y+cz*z,l=Math.sqrt(rx*rx+ry*ry+rz*rz)||1;let n=B.n;
    A[n++]=v.x;A[n++]=v.y;A[n++]=v.z;A[n++]=rgb[0];A[n++]=rgb[1];A[n++]=rgb[2];A[n++]=al;A[n++]=rx/l;A[n++]=ry/l;A[n++]=rz/l;A[n++]=motor?-q[1]:q[0];A[n++]=motor?q[0]:q[1];A[n++]=q[2];A[n++]=mat;B.n=n;}
   if(B===tr)trans.push([depth/len,start,B.n]);
   if(!space&&mat===0&&al>.5){const s=new Array(len);let ok=true;for(let i=0;i<len;i++){const q=p[i],wx=motor?-q[1]:q[0],wy=motor?q[0]:q[1],k=Math.max(0,wy-floorY),px=wx+k*.35,pz=q[2]+k*.3,v=s[i]=scene.transform(motor?[floorY+.006,-px,pz]:[px,floorY+.006,pz]);if(v.z<.18)ok=false;}
    if(ok){sh.room((len-2)*42);const A2=sh.a;for(let k=1;k<len-1;k++)for(const v of [s[0],s[k],s[k+1]]){let n=sh.n;A2[n++]=v.x;A2[n++]=v.y;A2[n++]=v.z;A2[n++]=0;A2[n++]=0;A2[n++]=0;A2[n++]=.36;A2[n++]=0;A2[n++]=1;A2[n++]=0;A2[n++]=0;A2[n++]=0;A2[n++]=0;A2[n++]=5;sh.n=n;}}}}
  trans.sort((a,b)=>b[0]-a[0]);sorted.room(tr.n);for(const e of trans){sorted.a.set(tr.a.subarray(e[1],e[2]),sorted.n);sorted.n+=e[2]-e[1];}
  for(const ln of scene.lines){const rgb=colorFromHex(ln.color),al=ln.alpha??1;for(let i=1;i<ln.pts.length;i++){const a=scene.transform(ln.pts[i-1]),b=scene.transform(ln.pts[i]);if(a.z<.18||b.z<.18)continue;lb.room(28);for(const p of [a,b]){const A=lb.a;let n=lb.n;A[n++]=p.x;A[n++]=p.y;A[n++]=p.z;A[n++]=rgb[0];A[n++]=rgb[1];A[n++]=rgb[2];A[n++]=al;A[n++]=0;A[n++]=0;A[n++]=0;A[n++]=0;A[n++]=0;A[n++]=0;A[n++]=4;lb.n=n;}}}
  const attrs=[['pos',3,0],['color',4,12],['normal',3,28],['world',3,40],['mat',1,52]];
  const send=(B,mode)=>{if(!B.n)return;gl.bindBuffer(gl.ARRAY_BUFFER,glBuffer);gl.bufferData(gl.ARRAY_BUFFER,B.a.subarray(0,B.n),gl.STREAM_DRAW);for(const [k,c,o] of attrs){gl.enableVertexAttribArray(glLocations[k]);gl.vertexAttribPointer(glLocations[k],c,gl.FLOAT,false,56,o);}gl.drawArrays(mode,0,B.n/14);};
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);send(op,gl.TRIANGLES);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
  gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);send(sh,gl.TRIANGLES);gl.disable(gl.STENCIL_TEST);
  send(sorted,gl.TRIANGLES);send(lb,gl.LINES);
  gl.blendFunc(gl.SRC_ALPHA,gl.ONE);send(em,gl.TRIANGLES);
  gl.depthMask(true);gl.disable(gl.BLEND);
 }

 function draw(){if(disposed)return;const s=makeScene();if(gl&&glProgram){drawWebGL(s);return;}if(!ctx)return;ctx.clearRect(0,0,W,H);const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#16486a');bg.addColorStop(.48,'#0b2b48');bg.addColorStop(1,'#061426');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);const halo=ctx.createRadialGradient(W*.5,H*.43,5,W*.5,H*.43,Math.max(W,H)*.62);halo.addColorStop(0,'rgba(75,210,220,.15)');halo.addColorStop(1,'rgba(12,28,48,0)');ctx.fillStyle=halo;ctx.fillRect(0,0,W,H);ctx.save();ctx.globalAlpha=.16;ctx.strokeStyle='#78d9ed';ctx.lineWidth=.7;for(let i=-5;i<=5;i++){const a=s.proj(V(i*.42,-1.05,-2.5)),b=s.proj(V(i*.42,-1.05,2.5));if(a&&b){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}for(let j=0;j<7;j++){const z=-2.5+j*.8,a=s.proj(V(-2.2,-1.05,z)),b=s.proj(V(2.2,-1.05,z));if(a&&b){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}ctx.restore();
  const sorted=s.faces.map(face=>({face,pts:face.pts.map(s.proj)})).filter(o=>o.pts.every(Boolean)).sort((a,b)=>b.pts.reduce((v,p)=>v+p.z,0)-a.pts.reduce((v,p)=>v+p.z,0));
  for(const o of sorted){const ps=o.pts;ctx.beginPath();ctx.moveTo(ps[0].x,ps[0].y);for(let i=1;i<ps.length;i++)ctx.lineTo(ps[i].x,ps[i].y);ctx.closePath();ctx.globalAlpha=o.face.alpha;ctx.fillStyle=o.face.color;ctx.fill();ctx.strokeStyle='rgba(220,245,255,.28)';ctx.lineWidth=.75;ctx.stroke();}ctx.globalAlpha=1;
  for(const ln of s.lines){const pts=ln.pts.map(s.proj);ctx.beginPath();let open=false;for(const p of pts){if(!p){open=false;continue;}if(!open){ctx.moveTo(p.x,p.y);open=true;}else ctx.lineTo(p.x,p.y);}ctx.globalAlpha=ln.alpha;ctx.strokeStyle=ln.color;ctx.lineWidth=ln.width;ctx.lineCap='round';ctx.lineJoin='round';ctx.shadowColor=ln.color;ctx.shadowBlur=ln.width>2?7:0;ctx.stroke();ctx.shadowBlur=0;ctx.globalAlpha=1;}
  ctx.fillStyle='#cde7f6';ctx.font='11px QInter,Vazirmatn,sans-serif';ctx.textAlign='left';ctx.fillText('3D · PERSPECTIVE VIEW',13,21);ctx.fillStyle='#79adc9';ctx.textAlign='right';ctx.fillText('DRAG · ROTATE   /   PINCH · ZOOM',W-13,21);
 }
 function tick(ts){if(disposed||!playing||!canvas.isConnected)return;const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;t+=dt;const q11r=canvas.getBoundingClientRect();if(q11r.bottom>0&&q11r.top<innerHeight)draw();if(onFrame&&ts-lastUi>30){lastUi=ts;onFrame(t);}raf=requestAnimationFrame(tick);}
 const start=()=>{if(playing)return;playing=true;last=performance.now();raf=requestAnimationFrame(tick);};
 const pause=()=>{playing=false;cancelAnimationFrame(raf);draw();};
 const activePointers=new Map();let pinchDistance=0;const pointerDistance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 canvas.addEventListener('pointerdown',e=>{activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture?.(e.pointerId);if(activePointers.size===1)drag={x:e.clientX,y:e.clientY,yaw,pitch};else if(activePointers.size===2){const pts=[...activePointers.values()];pinchDistance=pointerDistance(pts[0],pts[1]);drag=null;}});
 canvas.addEventListener('pointermove',e=>{if(!activePointers.has(e.pointerId))return;activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(activePointers.size>=2){const pts=[...activePointers.values()].slice(0,2),d=pointerDistance(pts[0],pts[1]);if(pinchDistance>0)zoom=Math.max(.58,Math.min(2.05,zoom*d/pinchDistance));pinchDistance=d;draw();drag=null;return;}if(!drag)return;yaw=drag.yaw+(e.clientX-drag.x)*.009;pitch=Math.max(-1.15,Math.min(-.02,drag.pitch-(e.clientY-drag.y)*.007));draw();});
 const end=e=>{activePointers.delete(e.pointerId);if(activePointers.size===1){const q=[...activePointers.values()][0];drag={x:q.x,y:q.y,yaw,pitch};pinchDistance=0;}else{drag=null;pinchDistance=0;}};canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);canvas.addEventListener('lostpointercapture',end);
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.58,Math.min(2.05,zoom*(e.deltaY>0?.93:1.075)));draw();},{passive:false});
 const zoomIn=()=>{zoom=Math.min(2.05,zoom*1.14);draw();};const zoomOut=()=>{zoom=Math.max(.58,zoom/1.14);draw();};const resetView=()=>{yaw=-.38;pitch=-.3;zoom=Z0;draw();};
 const ro=window.ResizeObserver?new ResizeObserver(resize):null;if(ro)ro.observe(canvas);else window.addEventListener('resize',resize,{passive:true});resize();
 return {draw,start,pause,resetView,zoomIn,zoomOut,rotate(dx,dy){yaw+=dx;pitch=Math.max(-.82,Math.min(1.18,pitch+dy));draw();},isWebGL:!!(gl&&glProgram),get time(){return t;},rewind(){t=0;},setParams(v){params=v;draw();},setOnFrame(fn){onFrame=fn;},cleanup(){disposed=true;pause();if(ro)ro.disconnect();else window.removeEventListener('resize',resize);}};
}

/* typeset formulas */
const Fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`,Rt=a=>`<span class="rt">√<span>${a}</span></span>`,I=s=>`<i>${s}</i>`,Sb=(a,b)=>`<i>${a}</i><sub>${b}</sub>`;
const S=(s,fa,en)=>[s,fa,en];
const q7F={
buoyancy:[[`${Sb('F','b')} = ρ<sub>l</sub> · ${I('g')} · ${Sb('V','d')}`,`${I('W')} = ρ<sub>o</sub> · ${I('g')} · ${I('V')}`],[S('ρ<sub>l</sub>','چگالی مایع','liquid density'),S('ρ<sub>o</sub>','چگالی جسم','object density'),S(Sb('V','d'),'حجم جابه‌جاشده','displaced volume')]],
pendulum:[[`${Fr('d²θ','dt²')} = − ${Fr('g','L')} sin θ`,`${I('T')} = ${Fr('2π '+Rt(Fr('L','g')),'AGM(1, cos(θ₀/2))')}`],[S(I('L'),'طول نخ','string length'),S('θ₀','زاویه آغازین','starting angle'),S(I('T'),'دوره تناوب','period')]],
rocket:[[`${I('m')}(t) ${Fr('dv','dt')} = ${I('F')} − ${I('m')}(t)${I('g')} − ½ρ${Sb('C','d')}${I('A v')}²`,`${Fr('dm','dt')} = − ${Fr('F',Sb('v','e'))}`],[S(I('F'),'نیروی پیشران','thrust'),S(Sb('v','e'),'سرعت خروج گاز','exhaust speed')]],
ohm:[[`${I('I')} = ${Fr('ε','R + r')}`,`${I('V')} = ε − ${I('I r')}`,`${I('P')} = ${I('I')}²${I('R')}`],[S('ε','نیروی محرکه','EMF'),S(I('r'),'مقاومت داخلی','internal resistance')]],
optics:[[`θ<sub>i</sub> = θ<sub>r</sub>`],[S('θ<sub>i</sub>','زاویه تابش','incidence'),S('θ<sub>r</sub>','زاویه بازتاب','reflection')]],
energy:[[`${I('mgH')} = ${I('mgh')} + ½${I('mv')}² + ${Sb('E','loss')}`,`${Sb('E','loss')} = ${I('k')} · ${I('mg')}(${I('H − h')})`],[S(I('H'),'ارتفاع آغازین','start height'),S(I('k'),'ضریب اتلاف','loss fraction')]],
waves:[[`${I('y')} = ${I('A')} sin(${I('kx')} − ω${I('t')})`,`${I('v')} = ${I('f')} λ`,`${I('k')} = ${Fr('2π','λ')}`],[S(I('A'),'دامنه','amplitude'),S('λ','طول موج','wavelength'),S(I('f'),'بسامد','frequency')]],
incline:[[`${I('a')} = max(0, ${I('g')}(sin θ − μ cos θ))`],[S('θ','زاویه سطح','slope angle'),S('μ','ضریب اصطکاک','friction coefficient')]],
thermal:[[`${I('mc')} ${Fr('dT','dt')} = ${I('P')} − ${I('hA')}(${I('T')} − ${I('T')}₀)`],[S(I('c'),'گرمای ویژه','specific heat'),S(I('P'),'توان گرم‌کن','heater power'),S(I('hA'),'ضریب اتلاف گرما','heat-loss coefficient')]],
orbit:[[`${I('v')} = ${Rt(Fr('GM','r'))}`,`${I('T')} = 2π ${Rt(Fr('r³','GM'))}`],[S(I('r'),'شعاع مدار','orbit radius'),S(I('M'),'جرم سیاره','planet mass')]],
projectile:[[`${I('m')} ${Fr('d<b>v</b>','dt')} = ${I('m')}<b>g</b> − ${I('k')} |<b>v</b>| <b>v</b>`,`${Sb('R','vac')} = ${Fr('v₀² sin 2θ','g')}`],[S(I('k'),'ضریب مقاومت هوا','drag factor'),S('θ','زاویه پرتاب','launch angle')]],
collision:[[`${I('m')}₁${I('u')}₁ + ${I('m')}₂${I('u')}₂ = ${I('m')}₁${I('v')}₁ + ${I('m')}₂${I('v')}₂`,`${I('e')} = ${Fr('v₂ − v₁','u₁ − u₂')}`],[S(I('u'),'سرعت پیش از برخورد','velocity before'),S(I('v'),'سرعت پس از برخورد','velocity after'),S(I('e'),'ضریب بازگشت','restitution')]],
spring:[[`${I('m')}${I('ẍ')} + ${I('b')}${I('ẋ')} + ${I('k x')} = 0`,`${I('T')} = ${Fr('2π',Rt(Fr('k','m')+' − '+Fr('b²','4m²')))}`],[S(I('k'),'ثابت فنر','spring constant'),S(I('b'),'ضریب میرایی','damping')]],
magnetic:[[`${I('B')} = ${Fr('μ₀NI','2ℓ')} (cos α₁ + cos α₂)`],[S(I('N'),'تعداد دور','turns'),S('ℓ','طول سیم‌پیچ','coil length')]],
induction:[[`ε = − ${I('N')} ${Fr('dΦ','dt')}`,`Φ(${I('x')}) = ${Fr('Φ₀','(1 + (x/a)²)<sup>3/2</sup>')}`],[S('Φ','شار مغناطیسی','magnetic flux'),S(I('x'),'فاصله آهنربا','magnet position')]],
refraction:[[`${I('n')}₁ sin θ₁ = ${I('n')}₂ sin θ₂`,`sin θ<sub>c</sub> = ${Fr('n₂','n₁')}`],[S(I('n'),'ضریب شکست','refractive index'),S('θ<sub>c</sub>','زاویه بحرانی','critical angle')]],
pressure:[[`${I('P')} = ${I('P')}₀ + ρ${I('gh')}`,`${I('v')} = ${Rt('2gh')}`],[S(I('h'),'عمق','depth'),S('ρ','چگالی مایع','liquid density')]],
solar:[[`${I('T')}² = ${Fr('4π² r³','GM')}`,`${I('v')} = ${Rt(Fr('GM','r'))}`],[S(I('r'),'شعاع مدار','orbit radius'),S(I('M'),'جرم ستاره','star mass')]],
aero:[[`${I('L')} = ½ρ${I('v')}²${I('S')}${Sb('C','L')}`,`${I('D')} = ½ρ${I('v')}²${I('S')}${Sb('C','D')}`,`${Sb('C','D')} = ${Sb('C','D0')} + ${Fr(Sb('C','L')+'²','π e AR')}`],[S(I('S'),'مساحت بال','wing area'),S('AR','نسبت منظری','aspect ratio')]],
motor:[[`τ = ${I('k I')}`,`${I('V')} = ${I('IR')} + ${I('k')}ω`],[S('τ','گشتاور','torque'),S('ω','سرعت زاویه‌ای','angular speed'),S(I('k'),'ثابت موتور','motor constant')]]};
/* missions: n = numeric results, p = parameters */
const q7M={
buoyancy:['کاری کن ۵۰٪ جسم فرو برود.','Make exactly 50% of the object submerged.',(n)=>Math.abs(n[3]-50)<1],
pendulum:['دوره تناوب را ۲٫۵ ثانیه کن.','Set the period to 2.5 s.',(n)=>Math.abs(n[0]-2.5)<.03],
rocket:['موشک را به اوج بیش از ۵۰۰ متر برسان.','Reach an apogee above 500 m.',(n)=>n[6]>500],
ohm:['توان مقاومت را به بیشینه برسان (R = r).','Get maximum power transfer (R = r).',(n,p)=>Math.abs(p[1]-p[2])<.01],
optics:['زاویه بین دو پرتو را ۹۰ درجه کن.','Make the two rays 90° apart.',(n)=>n[2]===90],
energy:['انرژی پتانسیل آغازین را از ۵۰۰ ژول بیشتر کن.','Start with more than 500 J of potential energy.',(n,p)=>p[0]*p[1]*9.81>500],
waves:['موجی با سرعت ۶ متر بر ثانیه بساز.','Make a wave travelling at 6 m/s.',(n)=>Math.abs(n[0]-6)<.06],
incline:['در زاویه بالای ۲۵ درجه جسم را ساکن نگه دار.','Hold the block still above 25°.',(n,p)=>p[1]>25&&n[3]===0],
thermal:['دمای پایانی را بین ۷۹ و ۸۱ درجه بگذار.','Get a final temperature of 79–81 °C.',(n)=>n[1]>=79&&n[1]<=81],
orbit:['دوره گردش را بین ۱۰۰ و ۱۰۵ دقیقه کن.','Get a period of 100–105 min.',(n)=>n[1]>=100&&n[1]<=105],
projectile:['توپ را به برد ۳۰ متر برسان (±۰٫۵).','Land at 30 m range (±0.5).',(n)=>Math.abs(n[0]-30)<=.5],
collision:['برخوردی بساز که جسم اول کاملاً بایستد.','Make cart 1 stop completely.',(n,p)=>p[1]>p[3]&&Math.abs(n[0])<.05],
spring:['دوره نوسان را ۲ ثانیه کن.','Set the period to 2 s.',(n)=>Math.abs(n[0]-2)<.05],
magnetic:['میدان مرکز را از ۵ میلی‌تسلا بیشتر کن.','Exceed 5 mT at the centre.',(n)=>n[0]>5],
induction:['بیشینه ولتاژ را از ۵۰۰ ولت بیشتر کن.','Exceed a 500 V peak.',(n)=>n[1]>500],
refraction:['بازتاب کلی داخلی ایجاد کن.','Produce total internal reflection.',(n,p)=>p[1]/p[2]*Math.sin(p[0]*Math.PI/180)>1],
pressure:['فشار مطلق را از ۱۵۰ کیلوپاسکال بیشتر کن.','Exceed 150 kPa absolute pressure.',(n)=>n[1]>150],
solar:['مداری با دوره ۸ سال بساز.','Make an 8-year orbit.',(n)=>Math.abs(n[2]-8)<.3],
aero:['بال را وارد واماندگی کن.','Stall the wing.',(n,p)=>p[1]>14],
motor:['بازده را به بالای ۸۵٪ برسان.','Get efficiency above 85%.',(n)=>n[5]>85]};
/* quiz: first option is the correct one */
const Q=(fa,en,of,oe)=>({fa,en,of,oe}),N=(fa,en,o)=>({fa,en,of:o,oe:o});
const q7Q={
buoyancy:[Q('جسم کی شناور می‌ماند؟','When does an object float?',['چگالی آن کمتر از مایع باشد','جرم آن زیاد باشد','حجم آن کم باشد'],['Its density is below the liquid’s','Its mass is large','Its volume is small']),Q('نیروی شناوری با چه برابر است؟','Buoyant force equals…',['وزن مایع جابه‌جاشده','وزن ظرف','جرم جسم'],['the weight of displaced liquid','the weight of the container','the object’s mass']),Q('اگر چگالی جسم نصف مایع باشد، چقدر فرو می‌رود؟','Density half the liquid’s: how much is submerged?',['۵۰٪','۲۵٪','۱۰۰٪'],['50%','25%','100%'])],
pendulum:[Q('با ۴ برابر شدن طول، دوره چه می‌شود؟','Length ×4: the period…',['۲ برابر','۴ برابر','نصف'],['doubles','×4','halves']),Q('در زاویه کوچک، دوره به کدام بستگی ندارد؟','For small angles the period does not depend on…',['جرم گوی','طول نخ','گرانش'],['the bob mass','the length','gravity']),Q('سرعت گوی کجا بیشینه است؟','Where is the bob fastest?',['پایین‌ترین نقطه','دو انتها','همه‌جا یکسان'],['At the lowest point','At the ends','Same everywhere'])],
rocket:[Q('موشک کی از زمین بلند می‌شود؟','A rocket lifts off when…',['پیشران از وزن بیشتر باشد','جرم زیاد باشد','هوا نباشد'],['thrust exceeds weight','mass is large','there is no air']),Q('با سوختن سوخت (پیشران ثابت) شتاب…','As fuel burns at constant thrust, acceleration…',['زیاد می‌شود','کم می‌شود','ثابت است'],['increases','decreases','stays the same']),Q('کدام قانون پیشرانش را توضیح می‌دهد؟','Which law explains propulsion?',['سوم نیوتن','اهم','هوک'],['Newton’s third','Ohm’s','Hooke’s'])],
ohm:[N('ε=12V, R=5Ω, r=1Ω → I = ?','ε=12V, R=5Ω, r=1Ω → I = ?',['2 A','2.4 A','12 A']),Q('توان مقاومت کی بیشینه است؟','When is load power maximum?',['R = r','R = 0','R خیلی بزرگ'],['R = r','R = 0','R very large']),Q('با افزایش جریان، ولتاژ دو سر باتری…','More current makes terminal voltage…',['کم می‌شود','زیاد می‌شود','ثابت است'],['drop','rise','stay'])],
optics:[N('θᵢ = 30° → θᵣ = ?','θᵢ = 30° → θᵣ = ?',['30°','60°','90°']),Q('زاویه‌ها نسبت به چه سنجیده می‌شوند؟','Angles are measured from…',['خط عمود','سطح آینه','افق'],['the normal','the mirror surface','the horizon']),N('θᵢ = 40° ⇒ ∠ = ?','θᵢ = 40° ⇒ angle between rays?',['80°','40°','50°'])],
energy:[Q('بدون اتلاف، انرژی مکانیکی…','Without losses, mechanical energy…',['پایسته است','زیاد می‌شود','صفر می‌شود'],['is conserved','grows','vanishes']),Q('سرعت در پایین مسیر به کدام بستگی ندارد؟','Bottom speed (no loss) is independent of…',['جرم','ارتفاع','گرانش'],['mass','height','gravity']),Q('انرژی تلف‌شده بیشتر به چه تبدیل می‌شود؟','Lost energy mostly becomes…',['گرما','جرم','بار الکتریکی'],['heat','mass','charge'])],
waves:[N('f=2 Hz, λ=3 m → v = ?','f=2 Hz, λ=3 m → v = ?',['6 m/s','1.5 m/s','5 m/s']),Q('موج چه چیزی را منتقل می‌کند؟','A wave carries…',['انرژی','ماده','جرم'],['energy','matter','mass']),Q('دامنه بیشتر یعنی…','Larger amplitude means…',['انرژی بیشتر','سرعت بیشتر','بسامد بیشتر'],['more energy','more speed','higher frequency'])],
incline:[Q('بدون اصطکاک، شتاب برابر است با…','Frictionless acceleration is…',['g sin θ','g cos θ','g'],['g sin θ','g cos θ','g']),Q('جسم کی شروع به لغزش می‌کند؟','The block starts sliding when…',['tan θ > μ','θ > μ','m > μ'],['tan θ > μ','θ > μ','m > μ']),Q('با دو برابر شدن جرم، شتاب…','Doubling the mass, acceleration…',['تغییر نمی‌کند','دو برابر','نصف'],['is unchanged','doubles','halves'])],
thermal:[Q('با گرمای ویژه بیشتر، دما…','Higher specific heat makes temperature rise…',['کندتر بالا می‌رود','تندتر بالا می‌رود','فرقی ندارد'],['more slowly','faster','the same']),Q('واحد توان چیست؟','Unit of power?',['وات','ژول','کلوین'],['watt','joule','kelvin']),Q('اتلاف گرما کی بیشتر است؟','Heat loss is larger when…',['اختلاف دما با محیط زیاد باشد','زمان صفر باشد','گرم‌کن خاموش و سرد باشد'],['the temperature difference is large','time is zero','everything is at room temperature'])],
orbit:[Q('با افزایش ارتفاع، سرعت مداری…','Higher orbit means speed…',['کم می‌شود','زیاد می‌شود','ثابت است'],['decreases','increases','is constant']),Q('جرم ماهواره بر دوره اثر دارد؟','Does satellite mass change the period?',['خیر','بله، زیاد می‌کند','بله، کم می‌کند'],['No','Yes, longer','Yes, shorter']),Q('سرعت فرار چند برابر سرعت مداری است؟','Escape speed / orbital speed = ?',['√2','2','π'],['√2','2','π'])],
projectile:[Q('در خلأ بیشترین برد در چه زاویه‌ای است؟','Maximum range in vacuum is at…',['۴۵°','۳۰°','۹۰°'],['45°','30°','90°']),Q('سرعت افقی در خلأ…','Horizontal velocity in vacuum…',['ثابت است','کم می‌شود','زیاد می‌شود'],['is constant','decreases','increases']),Q('مقاومت هوا برد را…','Air drag makes the range…',['کم می‌کند','زیاد می‌کند','تغییر نمی‌دهد'],['shorter','longer','unchanged'])],
collision:[Q('در همه برخوردهای منزوی چه پایسته است؟','Conserved in every isolated collision?',['تکانه','انرژی جنبشی','سرعت'],['Momentum','Kinetic energy','Speed']),Q('برخورد کشسان یعنی…','An elastic collision has…',['e = 1','e = 0','e = 2'],['e = 1','e = 0','e = 2']),Q('در e = 0 دو جسم…','With e = 0 the carts…',['با هم حرکت می‌کنند','برمی‌گردند','می‌ایستند'],['move together','bounce apart','always stop'])],
spring:[Q('با سخت‌تر شدن فنر، دوره…','A stiffer spring has a period that is…',['کوتاه‌تر','بلندتر','ثابت'],['shorter','longer','unchanged']),Q('جهت نیروی فنر…','The spring force points…',['خلاف جابه‌جایی','هم‌جهت جابه‌جایی','همیشه پایین'],['against the displacement','along it','always down']),Q('میرایی چه می‌کند؟','Damping…',['دامنه را کم می‌کند','دامنه را زیاد می‌کند','جرم را کم می‌کند'],['shrinks the amplitude','grows it','reduces mass'])],
magnetic:[Q('با دو برابر شدن جریان، میدان…','Current ×2: the field…',['دو برابر','نصف','ثابت'],['doubles','halves','stays']),Q('میدان کجا قوی‌تر است؟','Where is the field stronger?',['مرکز سیم‌پیچ','سر سیم‌پیچ','دور از آن'],['At the centre','At the end','Far away']),Q('واحد میدان مغناطیسی؟','Unit of magnetic field?',['تسلا','وبر','هانری'],['tesla','weber','henry'])],
induction:[Q('اگر آهنربا ساکن باشد، ولتاژ…','Magnet at rest: the EMF is…',['صفر است','بیشینه است','منفی است'],['zero','maximum','negative']),Q('آهنربای تندتر ولتاژ را…','A faster magnet makes the EMF…',['بیشتر می‌کند','کمتر می‌کند','تغییر نمی‌دهد'],['larger','smaller','unchanged']),Q('جهت جریان القایی را کدام قانون می‌دهد؟','Direction of induced current follows…',['لنز','اهم','کپلر'],['Lenz’s law','Ohm’s law','Kepler’s law'])],
refraction:[Q('ورود به محیط غلیظ‌تر، پرتو…','Entering a denser medium, the ray bends…',['به عمود نزدیک می‌شود','از عمود دور می‌شود','مستقیم می‌ماند'],['toward the normal','away from it','not at all']),Q('بازتاب کلی کی ممکن است؟','Total internal reflection needs…',['n₁ > n₂','n₁ < n₂','n₁ = n₂'],['n₁ > n₂','n₁ < n₂','n₁ = n₂']),Q('ضریب شکست خلأ؟','Refractive index of vacuum?',['۱','۰','۱٫۵'],['1','0','1.5'])],
pressure:[Q('فشار مایع به کدام بستگی ندارد؟','Liquid pressure does not depend on…',['شکل ظرف','عمق','چگالی'],['container shape','depth','density']),Q('با دو برابر شدن عمق، فشار گیج…','Depth ×2: gauge pressure…',['دو برابر','چهار برابر','ثابت'],['doubles','×4','stays']),Q('سوراخ پایین‌تر آب را…','A lower hole shoots water…',['تندتر بیرون می‌دهد','کندتر','یکسان'],['faster','slower','equally'])],
solar:[Q('سیاره دورتر…','A farther planet…',['دوره بلندتری دارد','دوره کوتاه‌تری دارد','تندتر است'],['has a longer period','has a shorter period','moves faster']),Q('قانون سوم کپلر:','Kepler’s third law:',['T² ∝ r³','T ∝ r','T³ ∝ r²'],['T² ∝ r³','T ∝ r','T³ ∝ r²']),Q('شکل واقعی مدارها؟','Real orbit shape?',['بیضی','مربع','خط'],['Ellipse','Square','Line'])],
aero:[Q('سرعت ۲ برابر، نیروی برا…','Speed ×2: lift…',['۴ برابر','۲ برابر','ثابت'],['×4','×2','same']),Q('واماندگی یعنی…','Stall means…',['افت برا در زاویه زیاد','توقف تونل','صفر شدن پسا'],['lift drops at high angle','the tunnel stops','drag vanishes']),Q('نیروی پسا در چه جهتی است؟','Drag points…',['موازی جریان','عمود بر جریان','رو به بالا'],['along the flow','across the flow','upward'])],
motor:[Q('با بار بیشتر، جریان موتور…','More load makes the current…',['زیاد می‌شود','کم می‌شود','ثابت است'],['rise','fall','stay']),Q('با بار بیشتر، سرعت…','More load makes the speed…',['کم می‌شود','زیاد می‌شود','ثابت است'],['fall','rise','stay']),Q('موتور چه تبدیلی انجام می‌دهد؟','A motor converts…',['الکتریکی به مکانیکی','مکانیکی به الکتریکی','گرما به نور'],['electrical to mechanical','mechanical to electrical','heat to light'])]};
const q7Store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('q7-'+k)||'null');localStorage.setItem('q7-'+k,JSON.stringify(v))}catch(e){return null}};
const q7Done=q7Store('done')||{},q7Rows=q7Store('rows')||{},q7Ref={};
/* live quantity recorded over time */
const q7L={buoyancy:0,pendulum:2,rocket:3,ohm:0,optics:2,energy:1,incline:4,thermal:0,orbit:['مکان افقی ماهواره (km)','Satellite x position (km)'],projectile:['ارتفاع توپ (m)','Ball height (m)'],waves:['جابه‌جایی در x=0 (m)','Displacement at x=0 (m)'],collision:['سرعت جسم اول (m/s)','Cart 1 velocity (m/s)'],spring:1,magnetic:0,induction:0,refraction:0,pressure:0,solar:['مکان افقی سیاره (AU)','Planet x position (AU)'],aero:0,motor:['سرعت لحظه‌ای موتور (rpm)','Motor speed now (rpm)']};
/* draw lines into a canvas: no cursor lines, only the data itself */
function q7Plot(cv,en,o){const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;const k=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*k)||cv.height!==Math.round(h*k)){cv.width=Math.round(w*k);cv.height=Math.round(h*k);}const g=cv.getContext('2d');g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);
 const col=getComputedStyle(cv).color,{x0,x1,y0,y1}=o,l=54,r=14,t=30,b=38,X=x=>l+(x-x0)/(x1-x0||1)*(w-l-r),Y=y=>h-b-(y-y0)/(y1-y0||1)*(h-t-b),fmt=v=>Math.abs(v)>=100?v.toFixed(0):Math.abs(v)>=10?v.toFixed(1):v.toFixed(2);
 g.font='11px QInter,Vazirmatn,sans-serif';g.direction='ltr';g.lineWidth=1;g.strokeStyle=col;g.fillStyle=col;
 for(let i=0;i<=4;i++){const yv=y0+(y1-y0)*i/4,xv=x0+(x1-x0)*i/4;g.globalAlpha=.13;g.beginPath();g.moveTo(l,Y(yv));g.lineTo(w-r,Y(yv));g.moveTo(X(xv),t);g.lineTo(X(xv),h-b);g.stroke();g.globalAlpha=.75;g.textAlign='right';g.fillText(fmt(yv),l-6,Y(yv)+4);g.textAlign='center';g.fillText(fmt(xv),X(xv),h-b+15);}
 g.globalAlpha=1;g.direction=en?'ltr':'rtl';g.textAlign='center';g.fillText(o.xl,(l+w-r)/2,h-6);g.textAlign=en?'left':'right';g.fillText(o.yl,en?8:w-8,14);
 g.save();g.beginPath();g.rect(l,t-4,w-l-r,h-t-b+8);g.clip();
 o.lines.forEach(s=>{g.strokeStyle=s.c;g.lineWidth=s.w||2.8;g.lineJoin='round';g.shadowColor=s.c;g.shadowBlur=8;g.beginPath();let open=false,last=null,first=null;s.pts.forEach(q=>{if(!Number.isFinite(q[1])){open=false;return;}const px=X(q[0]),py=Y(q[1]);open?g.lineTo(px,py):g.moveTo(px,py);open=true;last=[px,py];first=first||[px,py];});g.stroke();g.shadowBlur=0;
  if(s.fill&&last){g.lineTo(last[0],Y(Math.max(y0,0)));g.lineTo(first[0],Y(Math.max(y0,0)));g.globalAlpha=.12;g.fillStyle=s.c;g.fill();g.globalAlpha=1;}if(s.head&&last){g.fillStyle=s.c;g.beginPath();g.arc(last[0],last[1],5,0,7);g.fill();}});
 if(o.dot){g.fillStyle='#fff';g.strokeStyle='#22c7c0';g.lineWidth=3;g.beginPath();g.arc(X(o.dot[0]),Y(o.dot[1]),5,0,7);g.fill();g.stroke();}g.restore();
 let lx=en?w-r:l;g.direction=en?'ltr':'rtl';o.lines.forEach(s=>{if(!s.n)return;g.fillStyle=s.c;g.textAlign=en?'right':'left';g.fillText('● '+s.n,lx,14);lx+=(en?-1:1)*(g.measureText(s.n).width+22);});}
const q6Raw=q6Model;let q6Memo={k:'',v:null};
q6Model=function(id,p,t){const k=id+'|'+p+'|'+t+'|'+lang;if(q6Memo.k!==k)q6Memo={k,v:q6Raw(id,p,t)};return q6Memo.v;};
window.q7Missions=q7M;window.__q6=(id,p,t)=>q6Raw(id,p,t||0).m.map(x=>x[2]);
renderLab=function(id){
 if(qLabCleanup){try{qLabCleanup();}catch(e){console.warn(e);}}
 qLabCleanup=null;qLabStart=null;qLabPause=null;
 const item=q6Configs[id];if(!item){showToast('این آزمایش در دسترس نیست.');go('labs');return;}
 currentLab=id;currentPage='lab';document.querySelectorAll('#nav button').forEach(b=>b.classList.remove('active'));
 const en=lang==='en',E=q6En[id],T=(fa,e)=>en?e:fa,name=en?E[0]:item.name,ms=q7M[id];
 $('pageTitle').textContent=name;$('pageSub').textContent=T('صحنه را با انگشت بچرخان، با دو انگشت بزرگ و کوچک کن و پارامترها را تغییر بده.','Drag the scene to turn it, pinch to zoom, and change the parameters.');
 const controls=item.controls.map((c,i)=>`<div class="control"><label for="q6p${i}"><span>${en?E[3][i]:c[0]}</span><output id="q6p${i}Val" dir="ltr"></output></label><input type="range" dir="ltr" id="q6p${i}" min="${c[1]}" max="${c[2]}" step="${c[4]}" value="${c[3]}"></div>`).join('');
 const sceneType=['rocket','projectile'].includes(id)?'sky':['orbit','solar'].includes(id)?'space':['optics','refraction','induction','magnetic'].includes(id)?'dark':'room';
 $('content').dataset.lab=id;
 $('content').innerHTML=`<section class="q7"><div class="q7-head"><div><h2>${name}</h2><p>${en?E[1]:item.desc}</p></div><button class="ghost" id="q7Back">${T('← همه آزمایش‌ها','← All experiments')}</button></div>
 <div class="q7-mission" id="q7Mission"><span class="ic">🎯</span><div><b>${T('مأموریت','Mission')}</b><p>${T(ms[0],ms[1])}</p></div><span class="state" id="q7State"></span></div>
 <div class="q7-stage q7-${sceneType}"><canvas id="q6scene" aria-label="${name}"></canvas><span class="sim-status" id="simStatus"></span></div>
 <div class="q7-bar"><button class="primary" id="q6Start">▶ ${T('اجرا','Run')}</button><button class="secondary" id="q6Pause">⏸ ${T('توقف','Pause')}</button><button class="secondary" id="resetBtn">↺ ${T('بازنشانی','Reset')}</button><button class="secondary" id="measureBtn">＋ ${T('ثبت اندازه‌گیری','Record')}</button></div>
 <div class="q7-grid"><div class="q7-card"><h3>${T('پارامترها','Parameters')}</h3>${controls}</div><div class="q7-card"><h3>${T('نتایج','Results')}</h3><div class="q6-metrics" id="q6Metrics"></div></div></div>
 <div class="q7-card"><h3>${T('نمودار زنده','Live chart')}</h3><canvas id="q7Live" class="q7-plot"></canvas></div>
 <div class="q7-card"><div class="q7-row"><h3>${T('رابطه بین کمیت‌ها و مقایسه','Relationship and comparison')}</h3><button class="secondary" id="q7Save">${T('ذخیره حالت الف','Save state A')}</button><button class="ghost" id="q7Clear" hidden>${T('حذف مقایسه','Clear')}</button></div><canvas id="q7Rel" class="q7-plot"></canvas><div id="q7Cmp"></div></div>
 <div class="q7-card"><div class="q7-row"><h3>${T('جدول اندازه‌گیری‌ها','Measurement table')}</h3><button class="ghost" id="q7Wipe">${T('پاک کردن جدول','Clear table')}</button></div><div class="q7-scroll" id="q7Table"></div></div>
 <div class="q7-card"><h3>${T('رابطه و توضیح علمی','Formulas and explanation')}</h3><div class="q7-eqs" dir="ltr">${q7F[id][0].map(x=>`<div class="q7-eq">${x}</div>`).join('')}</div><div class="q7-syms">${q7F[id][1].map(x=>`<div><bdi class="sym">${x[0]}</bdi><span>${x[en?2:1]}</span></div>`).join('')}</div><p class="q7-note" id="q6Science"></p></div>
 <div class="q7-card"><h3>${T('آزمون کوتاه','Quick quiz')}</h3><div id="q7Quiz"></div></div></section>`;
 const canvas=$('q6scene'),renderer=q6Renderer(canvas,id),live=$('q7Live'),rel=$('q7Rel'),WIN=8;
 let model,buf=[],lo=0,hi=1e-9,prevT=0,omega=null,rel0=null,relAnim=0,relShown=null;
 const nums=()=>model.m.map(x=>parseFloat(x[2]));
 const liveValue=(t,v)=>{const s=q7L[id];if(typeof s==='number')return nums()[s];
  if(id==='projectile')return model.st.y;if(id==='collision'){const u=v[1],d=Math.abs(model.st.x1-(model.st.x2-.8));return (t>0&&d<.02)||model.st.x1>model.st.x2-.79?nums()[0]:u;}
  if(id==='waves')return v[0]*Math.sin(-2*Math.PI*v[2]*t);
  if(id==='orbit'){const r=6371+v[0];return r*Math.cos(t*.6*Math.sqrt(v[2])*Math.pow((6871)/r,1.5));}
  if(id==='solar')return v[0]*Math.cos(t*1.5*v[2]*Math.sqrt(v[1]/v[0]**3));
  if(id==='motor'){const k=.0002*v[2],target=nums()[1]||0,dt=Math.max(0,t-prevT);if(omega===null)omega=0;omega+=(target-omega)*(1-Math.exp(-dt/Math.min(3,Math.max(.08,.002/(k*k)))));return omega;}};
 const liveLabel=()=>{const s=q7L[id];return typeof s==='number'?model.m[s][en?1:0]+' ('+model.m[s][2].replace(/^[-\d.]+\s*/,'')+')':s[en?1:0];};
 const drawLive=()=>{const t=renderer.time,x0=Math.max(0,t-WIN),pad=(hi-lo)*.12||1;q7Plot(live,en,{x0,x1:x0+WIN,y0:lo<0?lo-pad:0,y1:hi+pad,xl:T('زمان (s)','Time (s)'),yl:liveLabel(),lines:[{c:'#2fb8ff',pts:buf,fill:true,head:true,w:3}]});};
 const record=()=>{const t=renderer.time,y=liveValue(t,q6Read(id));prevT=t;if(Number.isFinite(y)){buf.push([t,y]);lo=Math.min(lo,y);hi=Math.max(hi,y);}while(buf.length&&buf[0][0]<t-WIN-.5)buf.shift();drawLive();};
 /* relationship chart: the curve itself glides to its new shape */
 const relData=()=>model.chart.lines.map((s,i)=>({c:s.c,n:s.n?s.n[en?1:0]:(q7Ref[id]?T('اکنون','Now'):undefined),pts:s.pts}));
 const paintRel=lines=>{const all=lines.concat(q7Ref[id]?q7Ref[id].lines:[]).flatMap(s=>s.pts).filter(q=>Number.isFinite(q[1]));if(!all.length)return;const xs=all.map(q=>q[0]),ys=all.map(q=>q[1]),y0=Math.min(0,...ys),y1=Math.max(...ys),mk=model.chart.mark;let dot=null;
  if(mk!==undefined&&lines[0]){const P=lines[0].pts;for(let i=1;i<P.length;i++)if(P[i-1][0]<=mk&&P[i][0]>=mk){const u=(mk-P[i-1][0])/(P[i][0]-P[i-1][0]||1),y=P[i-1][1]+(P[i][1]-P[i-1][1])*u;if(Number.isFinite(y))dot=[mk,y];break;}}
  const ref=q7Ref[id]?q7Ref[id].lines.map((s,i)=>({c:['#ff5dc8','#c78bff','#ff8a8a'][i%3],w:2,n:i?undefined:T('حالت الف','State A'),pts:s.pts})):[];
  q7Plot(rel,en,{x0:Math.min(...xs),x1:Math.max(...xs),y0,y1:y1+(y1-y0)*.08||1,xl:model.chart.x[en?1:0],yl:model.chart.y[en?1:0],lines:ref.concat(lines),dot});};
 const drawRel=animate=>{const to=relData(),from=relShown;cancelAnimationFrame(relAnim);if(!animate||!from||from.length!==to.length){relShown=to;paintRel(to);return;}const s=performance.now();const step=now=>{const u=Math.min(1,(now-s)/260),mix=to.map((l,i)=>({...l,pts:l.pts.map((q,j)=>{const a=from[i].pts[Math.round(j*(from[i].pts.length-1)/(l.pts.length-1||1))]||q;return [a[0]+(q[0]-a[0])*u,Number.isFinite(a[1])&&Number.isFinite(q[1])?a[1]+(q[1]-a[1])*u:q[1]];})}));relShown=mix;paintRel(mix);if(u<1)relAnim=requestAnimationFrame(step);};relAnim=requestAnimationFrame(step);};
 const cells=[];
 const showMetrics=()=>{const box=$('q6Metrics');if(!cells.length){box.innerHTML=model.m.map(x=>`<div class="q6-metric"><small>${x[en?1:0]}</small><b dir="ltr"></b></div>`).join('');cells.push(...box.querySelectorAll('b'));}model.m.forEach((x,i)=>{if(cells[i].textContent!==x[2])cells[i].textContent=x[2];});};
 const compare=()=>{const R=q7Ref[id];$('q7Clear').hidden=!R;$('q7Cmp').innerHTML=R?`<table class="q7-table"><tr><th></th><th>${T('حالت الف','State A')}</th><th>${T('اکنون','Now')}</th></tr>${model.m.map((x,i)=>`<tr><td>${x[en?1:0]}</td><td dir="ltr">${R.m[i]}</td><td dir="ltr">${x[2]}</td></tr>`).join('')}</table>`:'';};
 const mission=()=>{const ok=ms[2](nums(),q6Read(id));if(ok&&!q7Done[id]){q7Done[id]=1;q7Store('done',q7Done);showToast(T('🏆 مأموریت انجام شد!','🏆 Mission complete!'));}$('q7Mission').classList.toggle('done',!!q7Done[id]);$('q7State').textContent=q7Done[id]?T('✓ انجام شد','✓ Done'):T('در انتظار','Open');};
 const table=()=>{const rows=q7Rows[id]||[];$('q7Table').innerHTML=rows.length?`<table class="q7-table"><tr><th>#</th>${item.controls.map((c,i)=>`<th>${en?E[3][i]:c[0].split(' (')[0]}</th>`).join('')}${model.m.slice(0,4).map(x=>`<th class="res">${x[en?1:0]}</th>`).join('')}</tr>${rows.map((r,i)=>`<tr><td>${rows.length-i}</td>${r.p.map(v=>`<td dir="ltr">${v}</td>`).join('')}${r.m.slice(0,4).map(v=>`<td class="res" dir="ltr">${v}</td>`).join('')}</tr>`).join('')}</table>`:`<p class="q7-empty">${T('دکمه «ثبت اندازه‌گیری» را بزن تا اینجا ردیف اضافه شود.','Press “Record” to add a row here.')}</p>`;};
 const quiz=()=>{const box=$('q7Quiz');let score=0,left=3;box.innerHTML=q7Q[id].map((q,i)=>{const opts=(en?q.oe:q.of).map((o,j)=>[o,j]).sort(()=>Math.random()-.5);return `<div class="q7-q"><p>${i+1}. <bdi>${en?q.en:q.fa}</bdi></p><div>${opts.map(o=>`<button type="button" class="secondary" data-i="${o[1]}"><bdi>${o[0]}</bdi></button>`).join('')}</div></div>`;}).join('')+'<p class="q7-score" id="q7Score"></p><button type="button" class="ghost" id="q7Again"></button>';
  $('q7Again').textContent=T('دوباره','Try again');$('q7Again').onclick=quiz;
  box.querySelectorAll('.q7-q').forEach(q=>q.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(q.dataset.done)return;q.dataset.done=1;left--;if(b.dataset.i==='0'){score++;b.classList.add('ok');}else{b.classList.add('no');q.querySelector('[data-i="0"]').classList.add('ok');}if(!left)$('q7Score').textContent=T('امتیاز تو: '+score+' از ۳','Your score: '+score+' of 3');}));};
 const full=animate=>{model=q6Model(id,q6Read(id),renderer.time);showMetrics();drawRel(animate);compare();mission();$('q6Science').textContent=model.s[en?1:0];};
 const refresh=()=>{const v=q6Read(id);item.controls.forEach((c,i)=>{$('q6p'+i+'Val').textContent=v[i]+' '+(c[5]==='دور'?T('دور','turns'):c[5]==='× زمین'?T('× زمین','× Earth'):c[5]==='× خورشید'?T('× خورشید','× Sun'):c[5]);});for(const k in simCache)delete simCache[k];q6Memo.k='';renderer.setParams(v);full(true);record();};
 const status=(on,fa,e)=>qSetStatus(on,T(fa,e));
 const restart=()=>{buf=[];lo=0;hi=1e-9;prevT=0;omega=null;};
 item.controls.forEach((c,i)=>$('q6p'+i).addEventListener('input',refresh));
 $('q7Back').onclick=()=>go('labs');
 $('q6Start').onclick=()=>{renderer.start();status(true,'در حال اجرا','Running');};
 $('q6Pause').onclick=()=>{renderer.pause();status(false,'مکث شده','Paused');};
 $('resetBtn').onclick=()=>{item.controls.forEach((c,i)=>{$('q6p'+i).value=c[3];});renderer.pause();renderer.rewind();renderer.resetView();restart();refresh();status(false,'آماده اجرا','Ready');};
 $('measureBtn').onclick=()=>{full(false);const rows=q7Rows[id]=q7Rows[id]||[];rows.unshift({p:q6Read(id),m:model.m.map(x=>x[2])});rows.length=Math.min(rows.length,20);q7Store('rows',q7Rows);table();qMeasure(id,model.m.map(x=>x[en?1:0]+': '+x[2]).join('; '));};
 $('q7Wipe').onclick=()=>{delete q7Rows[id];q7Store('rows',q7Rows);table();};
 $('q7Save').onclick=()=>{q7Ref[id]={lines:relData().map(s=>({pts:s.pts})),m:model.m.map(x=>x[2])};full(false);};
 $('q7Clear').onclick=()=>{delete q7Ref[id];full(false);};
 refresh();table();q8Quiz(id);
 let slow=0;renderer.setOnFrame(()=>{model=q6Model(id,q6Read(id),renderer.time);record();const now=performance.now();if(now-slow>120){slow=now;showMetrics();}});
 status(false,'آماده اجرا','Ready');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('q6Start').click();
 const onSize=()=>{drawRel(false);drawLive();};window.addEventListener('resize',onSize);
 document.onvisibilitychange=()=>{if(document.hidden){renderer.pause();status(false,'مکث شده','Paused');}};
 qLabStart=()=>renderer.start();qLabPause=()=>renderer.pause();qLabCleanup=()=>{cancelAnimationFrame(relAnim);window.removeEventListener('resize',onSize);renderer.cleanup();};
 window.scrollTo(0,0);
};
/* catalogue: search, category filter, mission stars */
const q7Bind=bindLabTiles;
bindLabTiles=function(){q7Bind();const bar=document.querySelector('.q6-filterbar'),grid=document.querySelector('.q6-labgrid');if(!bar||!grid||bar.dataset.q7)return;bar.dataset.q7=1;const en=lang==='en',groups=[...new Set(labs.map(x=>x.group))],gEn={'مکانیک':'Mechanics','الکتریسیته':'Electricity','نور':'Optics','موج':'Waves','گرما':'Heat','فضا':'Space'};
 bar.innerHTML=`<input type="search" id="q7Search" placeholder="${en?'Search experiments…':'جستجوی آزمایش…'}">`+['',...groups].map((g,i)=>`<button type="button" class="q7-chip${i?'':' on'}" data-g="${g}">${g?(en?gEn[g]:g):(en?'All':'همه')}</button>`).join('')+`<span class="q7-count">🏆 ${Object.keys(q7Done).length}/20</span>`;
 const none=document.createElement('p');none.className='q7-empty';none.textContent=en?'No experiment matches.':'آزمایشی پیدا نشد.';none.hidden=true;grid.after(none);
 let group='';const norm=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/\u200c/g,' ');
 const apply=()=>{const q=norm($('q7Search').value.trim());let shown=0;grid.querySelectorAll('[data-lab]').forEach(c=>{const l=q6Configs[c.dataset.lab],E=q6En[l.id],ok=(!group||l.group===group)&&norm(l.name+' '+l.desc+' '+E[0]+' '+E[1]).includes(q);c.style.display=ok?'':'none';if(ok)shown++;});none.hidden=shown>0;};
 $('q7Search').oninput=apply;bar.querySelectorAll('.q7-chip').forEach(b=>b.onclick=()=>{group=b.dataset.g;bar.querySelectorAll('.q7-chip').forEach(x=>x.classList.toggle('on',x===b));apply();});
 grid.querySelectorAll('[data-lab]').forEach(c=>{if(q7Done[c.dataset.lab])c.classList.add('q7-won');});};

// Physics-themed 8-second intro: gyroscope, projectile trajectory, sine wave and magnetic field.
/* 8-second intro: pendulum wave → atom → title */
const splash=document.getElementById('splash');
if(splash){
 let en=false;try{en=(localStorage.getItem('quantum-lang')||qAutoLang())==='en';}catch(e){}
 splash.innerHTML=`<canvas id="q8sc" aria-hidden="true"></canvas><div class="q9-intro-logo">${qLogo(170)}</div><div class="q8-s"><h1 dir="ltr">QUANTUM</h1><p dir="ltr">VIRTUAL PHYSICS LABORATORY</p><p class="fa">${en?'See the laws of nature. Experience motion.':'قوانین طبیعت را ببین؛ حرکت را تجربه کن.'}</p><div class="q8-bar"><span></span></div><small dir="ltr">Created by Mohammad Taha Ramezani</small></div>`;
 const cv=splash.querySelector('canvas'),g=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches,t0=performance.now();
 const stars=Array.from({length:140},(_,i)=>[(Math.sin(i*12.9898)*43758.5453%1+1)%1,(Math.sin(i*78.233)*12543.1234%1+1)%1,.4+(i%5)*.3]);
 const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v);};
 const frame=now=>{if(!cv.isConnected)return;const t=still?6.5:(now-t0)/1000,w=cv.clientWidth,h=cv.clientHeight,k=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*k)||cv.height!==Math.round(h*k)){cv.width=Math.round(w*k);cv.height=Math.round(h*k);}g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);
  stars.forEach((s,i)=>{g.globalAlpha=.35+.35*Math.sin(t*2+i);g.fillStyle='#cfe4ff';g.fillRect(s[0]*w,s[1]*h,s[2],s[2]);});
  const cx=w/2,cy=h*.34,R=Math.min(w*.4,h*.2);
  /* pendulum wave: real periods, T_n = 24 s / (20 + n) */
  const a1=ease(t/.5)*(1-ease((t-2.8)/.9));if(a1>0){const n=15;for(let i=0;i<n;i++){const len=R*(1.55-i*.055),top=cy-R*.95,th=.62*Math.cos(2*Math.PI*(t+.0)*(20+i)/24),x=cx+Math.sin(th)*len,y=top+Math.cos(th)*len,hue=198+i*1.5;g.globalAlpha=a1*.28;g.strokeStyle='#bcd6ff';g.lineWidth=1;g.beginPath();g.moveTo(cx,top);g.lineTo(x,y);g.stroke();g.globalAlpha=a1;g.fillStyle=`hsl(${hue},95%,66%)`;g.shadowColor=g.fillStyle;g.shadowBlur=14;g.beginPath();g.arc(x,y,6,0,7);g.fill();g.shadowBlur=0;}}
  /* atom */
  const a2=0;if(a2>0){g.save();g.translate(cx,cy);g.globalCompositeOperation='lighter';const glow=g.createRadialGradient(0,0,2,0,0,R*.6);glow.addColorStop(0,'rgba(140,220,255,.9)');glow.addColorStop(1,'rgba(90,60,255,0)');g.globalAlpha=a2;g.fillStyle=glow;g.beginPath();g.arc(0,0,R*.6,0,7);g.fill();
   ['#7fe9ff','#7fe9ff','#7fe9ff'].forEach((col,j)=>{g.save();g.rotate(j*Math.PI/3+t*.12);g.strokeStyle=col;g.lineWidth=1.8;g.beginPath();g.ellipse(0,0,R*1.05,R*.38,0,0,Math.PI*2*ease((t-2.9-j*.25)/1.3));g.stroke();for(let q=0;q<22;q++){const u=t*(2.2+j*.5)+j*2-q*.06;g.globalAlpha=a2*(1-q/22);g.fillStyle=col;g.beginPath();g.arc(Math.cos(u)*R*1.05,Math.sin(u)*R*.38,Math.max(.5,6-q*.25),0,7);g.fill();}g.restore();});
   for(let i=0;i<9;i++){const u=i*2.4+t*1.5,r=i?9:0;g.globalAlpha=a2;g.fillStyle=i%2?'#ff8f6b':'#7fd8ff';g.beginPath();g.arc(Math.cos(u)*r,Math.sin(u)*r,7,0,7);g.fill();}g.restore();}
  /* floating laws */
  ['E = mc²','F = ma','λ = h / p','V = IR','T = 2π√(L/g)','E = hf','PV = nRT','v = fλ'].forEach((s,i)=>{const u=t*.22+i*Math.PI/4,a=ease((t-3.8-i*.18)/.8);if(!a)return;g.globalAlpha=a*(.45+.25*Math.sin(u*3));g.fillStyle='#d9e8ff';g.font='italic 15px "Cambria Math","Times New Roman",serif';g.textAlign='center';g.direction='ltr';g.fillText(s,cx+Math.cos(u)*Math.min(w*.4,R*1.6),cy+Math.sin(u)*R*1.45);});
  g.globalAlpha=1;if(!still)requestAnimationFrame(frame);};
 requestAnimationFrame(frame);
}


function qAutoLang(){try{return (navigator.languages||[navigator.language]).some(l=>/^fa/i.test(l))||Intl.DateTimeFormat().resolvedOptions().timeZone==='Asia/Tehran'?'fa':'en';}catch(e){return 'fa';}}
// The shell stays hidden for the full eight seconds; only transform/opacity-based motion is animated.
window.__QUANTUM_BOOT_START__=Date.now();
window.__QUANTUM_BOOT_FINISH__=function(){const elapsed=Date.now()-(window.__QUANTUM_BOOT_START__||Date.now());const wait=Math.max(0,8000-elapsed);setTimeout(()=>{document.body.classList.remove('q-booting');document.body.classList.add('q-boot-ready');const el=document.getElementById('splash');if(el){el.classList.add('is-leaving');setTimeout(()=>el.remove(),520);}},wait);};

(()=>{
const D={"فضای یادگیری": "Learning space", "داشبورد": "Dashboard", "آزمایشگاه‌ها": "Laboratories", "تکالیف من": "My assignments", "گزارش پیشرفت": "Progress report", "ارتباط با سازنده": "Contact the creator", "تنظیمات نمایش و حساب": "Display and account", "☼ پوسته روشن": "☼ Light theme", "اتصال حساب مدرسه": "Connect school account", "ورود نقش‌های ویژه": "Staff sign-in", "تجربه کن؛ کشف کن؛ یاد بگیر.": "Try it. Discover. Learn.", "فضای یادگیری و آزمایش علمی": "A space for learning and experimenting", "دانش‌آموز": "Student", "هویت مدرسه هنوز متصل نشده": "School identity not connected", "داشبورد کوانتوم": "QUANTUM Dashboard", "نمای کلی فضای یادگیری کوانتوم را ببین. از اینجا می‌توانی وارد آزمایش‌ها شوی، پدیده‌ها را بررسی کنی و یادگیری خودت را دنبال کنی.": "An overview of your learning space. Open experiments, explore phenomena and follow your progress.", "نیازمند اتصال مدرسه": "School connection needed", "این نسخه هنوز به نشست ورود مدرسه متصل نشده است. پس از اتصال SSO، نام، نام خانوادگی، پایه و کلاس دانش‌آموز به‌صورت خودکار نمایش داده می‌شود.": "This version is not yet connected to the school session. After SSO is set up, the student’s name, grade and class appear automatically.", "محتوای اختصاصی QUANTUM · طراحی و توسعهٔ ویژهٔ این مجموعه": "Original QUANTUM content · designed and built for this platform", "آزمایش‌ها و شبیه‌سازی‌های این بخش برای کوانتوم طراحی و پیاده‌سازی شده‌اند و از مجموعهٔ آمادهٔ آزمایش کپی نشده‌اند.": "The experiments and simulations here were designed and built for QUANTUM and are not copied from a ready-made collection.", "کپی، بازنشر یا استفاده خارج از سامانه بدون اجازهٔ کتبی سازنده و مسئول پروژه مجاز نیست.": "Copying, republishing or use outside the platform needs written permission from the creator and project owner.", "نسخهٔ آمادهٔ اجرا روی دستگاه": "Ready to run on this device", "از تماشا کردن عبور کن؛": "Go beyond watching;", "آزمایش کن.": "experiment.", "متغیرها را تغییر بده، پدیده‌ها را در صحنهٔ شبیه‌سازی ببین و نتیجه را با عدد، نمودار و اندازه‌گیری بررسی کن.": "Change variables, watch the simulation, and check the result with numbers, charts and measurements.", "ورود به آزمایشگاه‌ها": "Enter the laboratories", "آزمایش تعاملی": "interactive experiments", "فضا و تحلیل زمانی": "Space and time analysis", "✦ فضای یادگیری و کشف علمی": "✦ A space for scientific discovery", "حساب مدرسه و داده‌های رسمی پس از اتصال SSO فعال می‌شوند.": "School accounts and official data become available after SSO is connected.", "نمای کلی آزمایشگاه": "Laboratory overview", "آمار زیر مربوط به همین مرورگر و این دستگاه است.": "The figures below come from this browser on this device.", "آمادهٔ آزمایش": "Ready to experiment", "آزمایش‌های موجود": "Available experiments", "در این بستهٔ کوانتوم": "in this QUANTUM package", "زمان استفاده": "Time in use", "ثبت محلی روی همین دستگاه": "Stored on this device", "آزمایش‌های بازشده": "Experiments opened", "از آغاز استفادهٔ محلی": "Since local use began", "اندازه‌گیری‌های ثبت‌شده": "Saved measurements", "در همین مرورگر": "In this browser", "احراز هویت یکپارچه، اطلاعات کلاس و گزارش‌های رسمی پس از اتصال سرویس مدرسه نمایش داده می‌شوند.": "Single sign-on, class details and official reports appear once the school service is connected.", "در انتظار اتصال SSO": "Waiting for SSO", "شروع سریع آزمایش": "Quick start", "برای ورود، یکی از محیط‌های منتخب را انتخاب کن.": "Pick one of the featured experiments.", "مشاهدهٔ همهٔ 20 آزمایش ←": "See all 20 experiments →", "ورود به محیط آزمایش": "Open experiment", "هر نتیجه همراه با فرض‌های مدل و واحدهای اندازه‌گیری نمایش داده می‌شود.": "Every result is shown with the model’s assumptions and units.", "مدرسه غیردولتی آینده‌سازان": "Ayandesazan Private School", "ارائه‌شده در بستر آموزشی مدرسه غیردولتی آینده‌سازان": "Provided through the Ayandesazan Private School learning platform", "اتصال به سامانه مدرسه": "School system connection", "متوجه شدم": "Got it", "بستن": "Close", "ورود امن کادر مدرسه": "Secure staff sign-in", "برای ورود به هر پنل ویژه، هویت همان نقش باید توسط سامانه مدرسه تأیید شود.": "Each staff panel requires the school system to verify that role.", "دبیر": "Teacher", "آموزش و ارزشیابی": "Teaching and assessment", "مدیر": "Administrator", "مدیریت سامانه": "System management", "سازنده": "Creator", "محتوا و توسعه": "Content and development", "✦ مشاهدهٔ امکانات نقش انتخاب‌شده": "✦ Preview the selected role", "بررسی هویت و ورود": "Verify and sign in", "برای دیدن امکانات هر نقش، دکمهٔ پیش‌نمایش را بزن. ورود واقعی پس از اتصال سرویس احراز هویت مدرسه فعال می‌شود؛ رمز عبور در این فایل ذخیره نخواهد شد.": "Use preview to see each role. Real sign-in works once the school authentication service is connected; no password is stored in this file.", "بازگشت به فضای دانش‌آموز": "Back to student space", "منوی اصلی کوانتوم": "QUANTUM main menu", "لوگوی کوانتوم": "QUANTUM logo", "نشان کوانتوم": "QUANTUM emblem", "بخش‌های سامانه": "Sections", "هویت واقعی فقط پس از اتصال SSO مدرسه نمایش داده می‌شود": "Real identity appears only after school SSO is connected", "بستن فهرست بخش‌ها": "Close menu", "مالکیت محتوای اختصاصی کوانتوم": "QUANTUM content ownership", "نام کاربری کادر مدرسه": "School staff username", "رمز عبور": "Password", "در این بخش تکالیفی نمایش داده می‌شوند که دبیر از طریق سامانه مدرسه برایت ثبت کرده باشد. تا زمان اتصال سامانه، تکلیف ساختگی نمایش داده نمی‌شود.": "Assignments set by your teacher through the school system appear here. Until it is connected, no made-up assignment is shown.", "تکالیف و مأموریت‌های آزمایشگاهی": "Lab assignments and missions", "تکالیف ابلاغ‌شده از طرف دبیر، مهلت انجام، وضعیت تحویل و بازخورد در این قسمت نمایش داده می‌شود.": "Assignments, deadlines, submission status and teacher feedback appear here.", "↻ دریافت تکالیف": "↻ Get assignments", "در انتظار اتصال سامانهٔ تکالیف مدرسه": "Waiting for the school assignment system", "پس از معرفی API توسط مسئول فنی، تکالیف واقعی اینجا بارگذاری می‌شوند. تا آن زمان هیچ تکلیف یا نمرهٔ ساختگی نمایش داده نمی‌شود.": "Once the technical lead provides the API, real assignments load here. No made-up assignment or grade is shown before that.", "هنوز تکلیفی دریافت نشده": "No assignment received yet", "برای دریافت تکالیف، اتصال امن به سامانهٔ مدرسه لازم است.": "A secure connection to the school system is needed to receive assignments.", "در این بخش می‌توانی گزارش فعالیت و روند پیشرفتت را دنبال کنی. آمار واقعی پس از اتصال اطلاعات به سامانه مدرسه نمایش داده خواهد شد.": "Follow your activity and progress here. Official figures appear once the school system is connected.", "گزارش پیشرفت و خروجی‌ها": "Progress report and exports", "در هر دریافت، فقط ۳۰ رویداد آخر نمایش داده و صادر می‌شود؛ گزارش رسمی مدرسه پس از اتصال سرور فعال می‌شود.": "Each export includes only the last 30 events. Official school reports need the server.", "آزمایش‌های بازشده در این دستگاه": "Experiments opened on this device", "رویدادهای گزارش‌شده (حداکثر ۳۰)": "Reported events (max 30)", "زمان این نوبت استفاده": "Time in this session", "مرکز دریافت گزارش": "Report centre", "خروجی CSV و PDF فقط شامل ۳۰ رویداد آخر است. رکوردهای جدید جایگزین گزارش‌های قدیمی‌تر در خروجی می‌شوند.": "CSV and PDF exports include only the last 30 events. Newer records replace older ones.", "⇩ دریافت گزارش CSV": "⇩ Download CSV report", "▤ ساخت گزارش PDF": "▤ Create PDF report", "این خروجی‌ها گزارش محلی‌اند؛ برای گزارش رسمی مدرسه، نمره، رتبه‌بندی و مقایسهٔ کلاس باید داده‌ها از پایگاه دادهٔ مدرسه دریافت شوند.": "These are local reports. Official grades, rankings and class comparisons need the school database.", "۳۰ رویداد آخر": "Last 30 events", "زمان": "Time", "فعالیت": "Activity", "جزئیات": "Details", "هنوز رویدادی ثبت نشده است.": "No events yet.", "راه‌های ارتباطی رسمی برای پیشنهادها، گزارش خطا و پیگیری توسعهٔ کوانتوم.": "Official contact channels for suggestions, bug reports and development.", "برای پیشنهاد، گزارش خطا، همکاری یا پیگیری توسعهٔ کوانتوم از راه‌های ارتباطی زیر استفاده کن.": "For suggestions, bug reports or collaboration, use the channels below.", "EMAIL · ایمیل": "EMAIL", "ارتباط از طریق ایمیل": "Contact by email", "برای کپی، روی آدرس بزن.": "Tap the address to copy it.", "ارسال ایمیل ↗": "Send email ↗", "TELEGRAM · تلگرام": "TELEGRAM", "ارتباط در تلگرام": "Contact on Telegram", "برای کپی، روی آیدی بزن.": "Tap the ID to copy it.", "بازکردن تلگرام ↗": "Open Telegram ↗", "کپی ایمیل mahyarma18@gmail.com": "Copy email mahyarma18@gmail.com", "کپی آیدی تلگرام T_Ramezani2010": "Copy Telegram ID T_Ramezani2010", "آزمایشگاه‌های تعاملی": "Interactive laboratories", "آزمایش موردنظرت را انتخاب کن، متغیرهای علمی را تغییر بده و اثر آن‌ها را در محیط شبیه‌سازی مشاهده کن. هر آزمایش راهنمای علمی و ابزار اندازه‌گیری مخصوص خود را دارد.": "Choose an experiment, change its variables and watch the effect. Each one has its own explanation and measuring tool.", "۲۰ آزمایش با صحنه‌های سه‌بعدی تعاملی": "20 experiments with interactive 3D scenes", "صحنه‌ها با مش‌های سه‌بعدی، عمق‌سنجی، مواد شفاف و نورپردازی اجرا می‌شوند؛ دوربین را بچرخان، زوم کن و حرکت مدل را آغاز کن.": "Turn the camera with your finger, pinch to zoom and run the model.", "دسته‌بندی آزمایش‌ها": "Categories", "مکانیک": "Mechanics", "نور": "Optics", "موج": "Waves", "گرما": "Heat", "فضا": "Space", "موتور سه‌بعدی در صورت پشتیبانی دستگاه با WebGL اجرا می‌شود و در دستگاه‌های ناسازگار، نمایش پرسپکتیو جایگزین فعال خواهد شد. حرکت دوربین با کشیدن صحنه و زوم با دو انگشت یا دکمه‌ها انجام می‌شود.": "3D runs with WebGL where the device supports it, with a perspective fallback elsewhere. Drag to turn and pinch to zoom.", "پنل دبیر | پیش‌نمایش": "Teacher panel | Preview", "نمایش امکانات برنامه‌ریزی‌شدهٔ این نقش؛ این صفحه به‌تنهایی مجوز ورود یا اجرای عملیات ایجاد نمی‌کند.": "A preview of this role’s planned features; it grants no access and performs no actions.", "🎓 پنل دبیر": "🎓 Teacher panel", "محیط اختصاصی دبیر برای مدیریت آموزش، تکالیف، ارزشیابی و پیگیری فعالیت آزمایشگاهی کلاس‌های مجاز.": "The teacher’s space for lessons, assignments, assessment and following lab activity of permitted classes.", "پیش‌نمایش؛ اتصال مدرسه برقرار نیست": "Preview; school not connected", "نوع پنل": "Panel type", "دامنهٔ دسترسی": "Access scope", "دسترسی آموزشی": "Teaching access", "وضعیت فعلی": "Current status", "فقط مشاهدهٔ امکانات": "Viewing features only", "این بخش اکنون فقط برای آشنایی با امکانات قابل مشاهده است.": "This section currently only shows what is planned.", "پس از اتصال SSO، ورود هر فرد با هویت مدرسه بررسی می‌شود. برای فعال‌شدن عملیات، فهرست‌ها و گزارش‌های واقعی، API و مجوزهای سمت سرور همان بخش نیز باید توسط مسئول فنی متصل شوند. هیچ داده یا حساب آزمایشی در این پیش‌نمایش نمایش داده نمی‌شود.": "After SSO, each sign-in is checked against the school identity. Real actions, lists and reports also need server APIs and permissions. No sample data or accounts are shown here.", "امکانات این پنل": "Panel features", "قابلیت‌هایی که در محیط اختصاصی نقش قرار می‌گیرند.": "Capabilities of this role’s workspace.", "کلاس‌ها و گروه‌های آموزشی": "Classes and groups", "مشاهده کلاس‌های تخصیص‌یافته، فهرست دانش‌آموزان و اطلاعات آموزشی مجاز.": "Assigned classes, student lists and permitted learning information.", "پس از اتصال سرویس مربوط فعال می‌شود": "Active once the service is connected", "ساخت تکلیف، انتخاب آزمایش، تعیین مهلت و بررسی پاسخ‌های ثبت‌شده.": "Create assignments, choose the experiment, set deadlines and review answers.", "ارزشیابی و نمره‌دهی": "Assessment and grading", "بررسی نتایج، ثبت بازخورد و ارزیابی عملکرد بر اساس معیارهای آموزشی.": "Review results, give feedback and assess against learning criteria.", "پیشرفت آزمایش‌ها": "Experiment progress", "مشاهده تلاش‌ها، اندازه‌گیری‌ها و گزارش هر دانش‌آموز در آزمایش‌های مجاز.": "Attempts, measurements and reports of each student.", "حضور و فعالیت آنلاین": "Presence and online activity", "مشاهده وضعیت حضور و نشست‌های فعال، فقط در صورت ارائه سرویس معتبر مدرسه.": "Presence and active sessions, only with a trusted school service.", "گزارش کلاس": "Class report", "گزارش هفتگی و ماهانه از تکالیف، مشارکت و پیشرفت آموزشی کلاس‌ها.": "Weekly and monthly reports on assignments, participation and progress.", "بازگشت به انتخاب سه نقش": "Back to the three roles", "پنل مدیریت مدرسه | پیش‌نمایش": "School admin panel | Preview", "🛡️ پنل مدیریت مدرسه": "🛡️ School admin panel", "محیط نظارتی و مدیریتی مدرسه برای مدیریت کاربران، کلاس‌ها، سیاست‌های دسترسی و سلامت سامانه.": "Management of users, classes, access policy and system health.", "دسترسی مدیریتی": "Management access", "کاربران و کلاس‌ها": "Users and classes", "مدیریت حساب‌های مجاز، گروه‌بندی کلاس‌ها و انتساب دانش‌آموزان و دبیران.": "Manage accounts, class groups and student and teacher assignment.", "نقش‌ها و مجوزها": "Roles and permissions", "تخصیص و بازبینی دسترسی‌ها؛ مجوز نهایی باید در سرور مدرسه کنترل شود.": "Assign and review access; final permission is enforced on the school server.", "ساختار آموزشی": "School structure", "مدیریت پایه‌ها، کلاس‌ها، سال تحصیلی و ارتباط کاربران با ساختار مدرسه.": "Grades, classes, school years and users.", "گزارش‌های مدیریتی": "Management reports", "نمای کلی فعالیت آزمایشگاه، گزارش‌های دوره‌ای و خروجی‌های مدیریتی.": "Lab activity overview, periodic reports and exports.", "گزارش رویدادها و ممیزی": "Events and audit", "ردیابی ورودها و تغییرات حساس مدیریتی با ثبت رویداد قابل‌اعتماد سمت سرور.": "Track sign-ins and sensitive changes with server-side logs.", "وضعیت سرویس و کاربران آنلاین": "Service status and online users", "پایش سلامت API، اتصال پایگاه داده و نشست‌های فعال در صورت پشتیبانی زیرساخت.": "API health, database connection and active sessions, where supported.", "پنل سازندهٔ QUANTUM | پیش‌نمایش": "QUANTUM creator panel | Preview", "⚛️ پنل سازندهٔ QUANTUM": "⚛️ QUANTUM creator panel", "محیط تخصصی مدیریت محتوای علمی، کیفیت شبیه‌سازی‌ها، نسخه‌ها و کنترل فنی تجربهٔ آزمایشگاه.": "Manage scientific content, simulation quality, releases and technical checks.", "دسترسی فنی و محتوایی": "Technical and content access", "کتابخانهٔ آزمایش‌ها": "Experiment library", "مدیریت فهرست آزمایش‌ها، سناریوها، راهنماها و محتوای آموزشی هر آزمایش.": "Manage experiments, scenarios, guides and teaching content.", "بازبینی علمی و فرمول‌ها": "Science and formula review", "بررسی واحدها، فرض‌ها، بازهٔ پارامترها، صحت محاسبات و نمودارها.": "Check units, assumptions, ranges, calculations and charts.", "موتور شبیه‌سازی": "Simulation engine", "مدیریت اجزای تعاملی، مدل‌های دوبعدی و سه‌بعدی و رفتار کنترل‌ها.": "Manage interactive parts, models and controls.", "رابط کاربری و سازگاری": "Interface and compatibility", "کنترل کیفیت نمایش موبایل، چیدمان ابزارها، دسترس‌پذیری و پوسته‌ها.": "Mobile layout, tools, accessibility and themes.", "نسخه‌ها و انتشار محتوا": "Releases", "آماده‌سازی نسخه، ثبت تغییرات، بررسی نهایی و تحویل برای انتشار.": "Prepare versions, record changes and review before delivery.", "پایش فنی و خطایابی": "Monitoring and debugging", "بررسی خطاهای ثبت‌شده، سلامت فایل‌ها و گزارش مشکلات؛ بدون دسترسی به اسرار سرور.": "Review errors, file health and problem reports, without server secrets."};
const X={'دبیر':'Teacher','مدیر':'Administrator','سازنده':'Creator','☾ پوسته تیره':'☾ Dark theme','تکالیف من':'My assignments','گزارش پیشرفت':'Progress report','ارتباط با سازنده':'Contact the creator','آزمایشگاه‌های تعاملی':'Interactive laboratories','پوسته روشن':'Light theme','پوسته تیره':'Dark theme','رد کردن':'Skip'};
Object.assign(D,X);
const patterns=[[/^(\d+) ساعت و (\d+) دقیقه$/,'$1 h $2 min'],[/^(\d+) دقیقه و (\d+) ثانیه$/,'$1 min $2 s'],[/^ورود به آزمایش (.+)$/,(m,n)=>{const l=labs.find(x=>x.name===n);return 'Open '+(l?q6En[l.id][0]:n)}],[/^اندازه‌گیری ثبت شد: /,'Recorded: ']];
const norm=t=>t.replace(/\s+/g,' ').trim();
function one(t){const k=norm(t);if(!/[\u0600-\u06FF]/.test(k))return null;if(D[k])return D[k];for(const l of labs){const E=q6En[l.id];if(k===l.name)return E[0];if(k===l.desc)return E[1];if(k===l.level)return E[2];}for(const [re,to] of patterns)if(re.test(k))return k.replace(re,to);
 /* text with a leading icon */const m=k.match(/^([^\u0600-\u06FF]+)(.+)$/);if(m&&D[m[2]])return m[1]+D[m[2]];return null;}
const skip=e=>!e||e.closest('script,style,.q7,#langBtn');
function text(n){if(skip(n.parentElement))return;if(lang==='en'){const e=one(n.data);if(e!==null){n.__fa=n.data;n.__en=e;n.data=e;}}else if(n.__fa!==undefined&&n.data===n.__en){n.data=n.__fa;}}
const A=['placeholder','aria-label','title'];
function attrs(el){A.forEach(a=>{const v=el.getAttribute(a);el.__a=el.__a||{};if(lang==='en'){const e=v&&one(v);if(e){el.__a[a]=v;el.setAttribute(a,e);}}else if(el.__a[a]){el.setAttribute(a,el.__a[a]);delete el.__a[a];}});}
function apply(root){if(root.nodeType===3){text(root);return;}if(root.nodeType!==1)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))text(n);attrs(root);root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(attrs);}
new MutationObserver(ms=>{if(lang!=='en')return;ms.forEach(m=>{if(m.type==='characterData')text(m.target);else m.addedNodes.forEach(apply);});}).observe(document.body,{subtree:true,childList:true,characterData:true});
function setLang(v,redraw){lang=v;try{localStorage.setItem('quantum-lang',v)}catch(e){}const d=document.documentElement;d.lang=v;d.dir=v==='en'?'ltr':'rtl';
 const b=$('langBtn');b.innerHTML=v==='en'?'文 <span>فارسی</span>':'文 <span>English</span>';
 if(redraw){if(currentPage==='lab')renderLab(currentLab);else if(currentPage==='role'||currentPage==='rolePreview'){}else render();}apply(document.body);}
$('langBtn').onclick=()=>setLang(lang==='en'?'fa':'en',true);
let saved='fa';try{saved=localStorage.getItem('quantum-lang')||qAutoLang()}catch(e){}
setLang(saved,saved==='en');
addEventListener('resize',()=>{});
})();

/* ===== QUANTUM 8.0: question bank ===== */
const q8X={buoyancy:['جرم جسم','Its mass'],pendulum:['جرم نخ صفر','Zero string mass'],rocket:['بقای بار','Charge conservation'],ohm:['ε','ε'],optics:['0°','0°'],energy:['رنگ','Colour'],waves:['بار','Charge'],incline:['صفر','zero'],thermal:['نیوتن','newton'],orbit:['۱۰','10'],projectile:['۰°','0°'],collision:['دما','Temperature'],spring:['دوره‌ای ندارد','zero'],magnetic:['چهار برابر','×4'],induction:['دو برابر وزن آن','twice its weight'],refraction:['۲','2'],pressure:['رنگ مایع و ظرف','liquid colour'],solar:['مثلث','Triangle'],aero:['نصف','halves'],motor:['نور به گرما','light to heat']};
const q8Fourth={ /* fourth option for each concept question */
buoyancy:[['رنگ آن روشن باشد','It is brightly coloured'],['وزن هوای بالای ظرف','the weight of air above'],['۷۵٪','75%']],
pendulum:[['تغییر نمی‌کند','stays the same'],['دامنه کوچک','a small amplitude'],['بیرون از مسیر','Outside the path']],
rocket:[['رنگ موشک تیره باشد','it is painted dark'],['صفر می‌شود','becomes zero'],['کپلر','Kepler’s']],
ohm:[['0.5 A','0.5 A'],['r = 0 و R = 0','R = 2r'],['دو برابر می‌شود','double']],
optics:[['15°','15°'],['محور دستگاه','the device axis'],['160°','160°']],
energy:[['دو برابر می‌شود','doubles'],['شکل مسیر و جرم هیچ‌کدام','height and gravity'],['صوتِ ذخیره‌شده','stored sound']],
waves:[['0.67 m/s','0.67 m/s'],['هیچ چیز','nothing'],['طول موج کمتر','shorter wavelength']],
incline:[['g tan θ','g tan θ'],['θ < μ','θ < μ'],['چهار برابر','×4']],
thermal:[['اصلاً بالا نمی‌رود','not at all'],['نیوتن','newton'],['جرم نمونه صفر باشد','heating has just started']],
orbit:[['صفر می‌شود','becomes zero'],['فقط در شب','Only at night'],['۴','4']],
projectile:[['۶۰°','60°'],['صفر است','is zero'],['دو برابر می‌کند','doubled']],
collision:[['دما','Temperature'],['e = -1','e = -1'],['می‌چرخند','spin in place']],
spring:[['صفر','zero'],['افقی','always sideways'],['دوره را صفر می‌کند','removes mass']],
magnetic:[['چهار برابر','×4'],['همه‌جا برابر','Equal everywhere'],['اهم','ohm']],
induction:[['دو برابر','doubled'],['صفر می‌کند','zero'],['ارشمیدس','Archimedes’ law']],
refraction:[['بازمی‌گردد در همه زاویه‌ها','back at every angle'],['n = 0','n = 0'],['۲','2']],
pressure:[['گرانش','gravity'],['نصف','halves'],['بیرون نمی‌دهد','not at all']],
solar:[['ایستا است','does not move'],['T ∝ r²','T ∝ r²'],['مثلث','Triangle']],
aero:[['نصف','halves'],['خاموش شدن فن','the fan overheats'],['رو به جلو','forward']],
motor:[['صفر می‌شود','becomes zero'],['بی‌نهایت می‌شود','becomes infinite'],['نور به صدا','light to sound']]};
const q8Fix={ohm:{1:['R = 2r','R = 2r']},energy:{1:['ارتفاع و گرانش','height and gravity']}};
function q8Rand(seed){let s=seed%2147483647||1;return()=>(s=s*48271%2147483647)/2147483647;}
const q8Num=v=>{const a=Math.abs(v);return String(+v.toFixed(a>=100?0:a>=10?1:a>=1?2:3));};
/* [persian, english, value lists, answer, unit, typical mistakes] */
const q8T={
buoyancy:[['چگالی جسم {0} و مایع {1} kg/m³ است. چند درصد جسم فرو می‌رود؟','Object {0}, liquid {1} kg/m³. What percent is submerged?',[[200,300,400,500,600,700],[800,1000,1200]],(o,l)=>o/l*100,'%',[(o,l)=>100-o/l*100,(o,l)=>l/o*100]],['جسمی با حجم {0} لیتر کاملاً در مایع {1} kg/m³ است. نیروی شناوری؟ (g=10)','A {0} L body is fully submerged in {1} kg/m³. Buoyant force? (g=10)',[[1,2,3,4,5],[800,1000,1200]],(v,r)=>r*v/100,'N',[(v,r)=>r*v/1000,(v,r)=>r*v/10]]],
pendulum:[['دوره آونگ به طول {0} m روی سیاره‌ای با g={1} (زاویه کوچک)؟','Small-angle period: L={0} m, g={1} m/s²?',[[0.25,0.5,1,1.5,2,2.5,3],[1.6,3.7,9.8,24.8]],(L,g)=>2*Math.PI*Math.sqrt(L/g),'s',[(L,g)=>2*Math.PI*L/g,(L,g)=>Math.sqrt(L/g),(L,g)=>2*Math.PI*Math.sqrt(g/L)]]],
rocket:[['پیشران {0} N و جرم {1} kg است (g=10). شتاب آغازین؟','Thrust {0} N, mass {1} kg (g=10). Initial acceleration?',[[400,500,600,800,1000,1200],[10,20,25,40]],(F,m)=>F/m-10,'m/s²',[(F,m)=>F/m,(F,m)=>F/m+10,(F,m)=>(F-m)/m]]],
ohm:[['ولتاژ {0} V و مقاومت {1} Ω. جریان؟','{0} V across {1} Ω. Current?',[[3,6,9,12,24],[2,4,5,8,10,12]],(V,R)=>V/R,'A',[(V,R)=>V*R,(V,R)=>R/V,(V,R)=>V/R*2]]],
optics:[['پرتو با سطح آینه زاویه {0}° می‌سازد. زاویه بازتاب؟','A ray makes {0}° with the mirror surface. Angle of reflection?',[[10,15,20,25,30,35,40,50,55,60,65,70,75,80]],a=>90-a,'°',[a=>a,a=>180-a,a=>2*a]],['زاویه تابش {0}° است. زاویه بین پرتو تابش و بازتاب؟','Incidence {0}°. Angle between the two rays?',[[12,18,22,28,32,38,42,48,52,58,62,68]],a=>2*a,'°',[a=>a,a=>90-a,a=>180-a]]],
energy:[['انرژی پتانسیل جسم {0} kg در ارتفاع {1} m؟ (g=10)','Potential energy of {0} kg at {1} m? (g=10)',[[1,2,4,5,8],[2,3,5,10,15,20]],(m,h)=>m*10*h,'J',[(m,h)=>m*h,(m,h)=>.5*m*10*h,(m,h)=>m*10*h*h]]],
waves:[['موجی با بسامد {0} Hz و طول موج {1} m. سرعت؟','Frequency {0} Hz, wavelength {1} m. Speed?',[[2,3,4,5,8,10],[0.5,1.5,2.5,3,6]],(f,l)=>f*l,'m/s',[(f,l)=>f/l,(f,l)=>l/f,(f,l)=>f+l]]],
incline:[['جسم {0} kg روی سطح {1}° است (g=10). مؤلفه وزن در راستای سطح؟','{0} kg on a {1}° slope (g=10). Weight component along it?',[[1,2,4,5,8,10],[15,30,45,60]],(m,a)=>m*10*Math.sin(a*Math.PI/180),'N',[(m,a)=>m*10*Math.cos(a*Math.PI/180),(m,a)=>m*10,(m,a)=>m*Math.sin(a*Math.PI/180)]]],
thermal:[['برای گرم کردن {0} kg فلز (c=450) به اندازه {1} K چند کیلوژول لازم است؟','Heat to warm {0} kg of metal (c=450) by {1} K, in kJ?',[[0.5,1,2,3,4],[10,20,30,40,50,60]],(m,d)=>m*450*d/1000,'kJ',[(m,d)=>450*d/m/1000,(m,d)=>m*d/1000,(m,d)=>m*450*d/100]]],
orbit:[['ماهواره در ارتفاع {0} km است (GM=398600 km³/s², R=6371 km). سرعت؟','Altitude {0} km (GM=398600 km³/s², R=6371 km). Orbital speed?',[[200,300,400,500,600,800,1000,1200,1500,2000]],h=>Math.sqrt(398600/(6371+h)),'km/s',[h=>Math.sqrt(2*398600/(6371+h)),h=>Math.sqrt(398600/h),h=>398600/(6371+h)/10]],['اگر شعاع مدار {0} برابر شود، دوره چند برابر می‌شود؟','If orbit radius is multiplied by {0}, the period is multiplied by?',[[1.5,2,2.5,3,3.5,4,5,6,7,8,9,10]],k=>k**1.5,'×',[k=>k,k=>k*k,k=>Math.sqrt(k)]]],
projectile:[['توپی با {0} m/s و زاویه {1}° پرتاب می‌شود (g=10، بدون هوا). برد؟','Launch {0} m/s at {1}° (g=10, no drag). Range?',[[10,15,20,25,30],[15,30,45,60,75]],(v,a)=>v*v*Math.sin(2*a*Math.PI/180)/10,'m',[(v,a)=>v*v*Math.sin(a*Math.PI/180)/10,(v,a)=>v*v/20,(v,a)=>2*v*Math.sin(a*Math.PI/180)/10]]],
collision:[['گاری {0} kg با {1} m/s به گاری ساکن {2} kg می‌چسبد. سرعت مشترک؟','A {0} kg cart at {1} m/s sticks to a resting {2} kg cart. Final speed?',[[1,2,3],[4,6,8,12],[1,2,3,5]],(a,v,b)=>a*v/(a+b),'m/s',[(a,v,b)=>a*v/b,(a,v,b)=>v/2+b,(a,v,b)=>v]]],
spring:[['دوره نوسان جرم {0} kg روی فنر {1} N/m؟','Period of {0} kg on a {1} N/m spring?',[[0.5,1,2,3,4],[10,20,40,50,80,100]],(m,k)=>2*Math.PI*Math.sqrt(m/k),'s',[(m,k)=>2*Math.PI*Math.sqrt(k/m),(m,k)=>Math.sqrt(m/k),(m,k)=>2*Math.PI*m/k]]],
magnetic:[['سیم‌پیچی با {0} دور در متر و جریان {1} A. میدان درون آن؟','Solenoid: {0} turns/m, {1} A. Field inside?',[[200,500,800,1000,1500,2000],[0.5,1,2,3,5]],(n,i)=>4*Math.PI*1e-7*n*i*1000,'mT',[(n,i)=>4*Math.PI*1e-7*n/i*1000,(n,i)=>2*Math.PI*1e-7*n*i*1000,(n,i)=>4*Math.PI*1e-7*n*i*10000]]],
induction:[['پیچه {0} دوری؛ شار در {2} s به اندازه {1} mWb تغییر می‌کند. نیروی محرکه؟','{0} turns; flux changes {1} mWb in {2} s. Induced EMF?',[[100,200,500],[2,4,6,10],[0.1,0.2,0.5]],(N,f,t)=>N*f/1000/t,'V',[(N,f,t)=>f/1000/t,(N,f,t)=>N*f/1000*t,(N,f,t)=>N*f/t]]],
refraction:[['پرتو از هوا با زاویه {0}° وارد محیطی با n={1} می‌شود. زاویه شکست؟','Air to n={1} at {0}° incidence. Refraction angle?',[[15,20,30,40,45,60,70],[1.33,1.5,1.7,2.4]],(a,n)=>Math.asin(Math.sin(a*Math.PI/180)/n)*180/Math.PI,'°',[(a,n)=>a/n,(a,n)=>a,(a,n)=>Math.min(89,a*n)]]],
pressure:[['فشار گیج در عمق {0} m مایعی با {1} kg/m³؟ (g=10)','Gauge pressure {0} m deep in {1} kg/m³? (g=10)',[[0.5,1,2,3,4,5],[800,1000,1200,1400]],(h,r)=>r*10*h/1000,'kPa',[(h,r)=>r*h/1000,(h,r)=>r*10/h/1000,(h,r)=>101+r*10*h/1000]]],
solar:[['سیاره‌ای در {0} AU دور ستاره‌ای با جرم {1} خورشید. دوره (سال)؟','Planet at {0} AU, star of {1} solar masses. Period in years?',[[0.5,1.5,2,3,4,5,9],[0.5,1,2,4]],(a,M)=>Math.sqrt(a**3/M),'',[(a,M)=>a/M,(a,M)=>Math.sqrt(a**3*M),(a,M)=>a*a/M]]],
aero:[['بال S={1} m² و C_L={2} در سرعت {0} m/s (ρ=1.2). نیروی برا؟','Wing S={1} m², C_L={2}, {0} m/s (ρ=1.2). Lift?',[[10,20,30,40],[8,16,24],[0.5,1,1.2]],(v,S,c)=>.6*v*v*S*c,'N',[(v,S,c)=>1.2*v*v*S*c,(v,S,c)=>.6*v*S*c,(v,S,c)=>.6*v*v*S]]],
motor:[['موتوری با {0} V و {1} A، توان مکانیکی {2}٪ توان ورودی را می‌دهد. توان مکانیکی؟','A motor at {0} V, {1} A is {2}% efficient. Mechanical power?',[[6,9,12,24],[0.5,1,2,3],[60,75,80]],(V,I,e)=>V*I*e/100,'W',[(V,I,e)=>V*I,(V,I,e)=>V/I*e/100,(V,I,e)=>V*I*(100-e)/100]]]};
const q8Cache={};
function q8Bank(id){if(q8Cache[id])return q8Cache[id];
 const concept=q7Q[id].map((q,i)=>{const fx=(q8Fix[id]||{})[i];const of=[...q.of],oe=[...q.oe];const x=fx||q8Fourth[id][i];of.push(x[0]);oe.push(x[1]);return {fa:q.fa,en:q.en,of,oe};});
 const rnd=q8Rand(97+Object.keys(q8T).indexOf(id)*131),pools=q8T[id].map(([fa,en,lists,ans,unit,wrong])=>{
  const combos=lists.reduce((acc,l)=>acc.flatMap(a=>l.map(v=>[...a,v])),[[]]);for(let i=combos.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[combos[i],combos[j]]=[combos[j],combos[i]];}
  return combos.map(c=>{const a=ans(...c),fmt=v=>q8Num(v)+(unit?' '+unit:''),opts=[fmt(a)];for(const f of wrong.concat([()=>a*2,()=>a/2,()=>a*1.5,()=>a*3,()=>a*.75])){const v=f(...c);if(opts.length<4&&Number.isFinite(v)&&v>0&&!opts.includes(fmt(v)))opts.push(fmt(v));}
   const fill=s=>s.replace(/\{(\d)\}/g,(m,i)=>c[i]);return {fa:fill(fa),en:fill(en),of:opts,oe:opts,a};}).filter(q=>q.a>0&&q.of.length===4);});
 const nums=[];for(let i=0;nums.length<22&&i<200;i++)for(const p of pools)if(p[i]&&nums.length<22)nums.push(p[i]);
 const all=concept.concat(nums);for(let i=all.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[all[i],all[j]]=[all[j],all[i]];}
 return q8Cache[id]=all;}
window.q8Bank=q8Bank;
let q8Timer=0;
function q8Quiz(id){clearTimeout(q8Timer);const box=$('q7Quiz');if(!box)return;const en=lang==='en',T=(a,b)=>en?b:a,bank=q8Bank(id),store=q7Store('quiz')||{},st=store[id]||{set:0,right:0,seen:0},sets=Math.floor(bank.length/4),set=st.set%sets,qs=bank.slice(set*4,set*4+4);let left=4,score=0;
 box.innerHTML=`<div class="q8-qhead"><span>${T('دسته','Set')} <b>${set+1}</b> ${T('از','of')} ${sets}</span><span>${T('درست‌ها','Correct')}: <b id="q8Right">${st.right}</b> / <b id="q8Seen">${st.seen}</b></span></div><div class="q8-dots">${[0,1,2,3].map(()=>'<i></i>').join('')}</div>`+qs.map((q,i)=>{const o=(en?q.oe:q.of).map((t,j)=>[t,j]).sort(()=>Math.random()-.5);return `<div class="q7-q"><p><span class="q8-n">${i+1}</span><bdi>${en?q.en:q.fa}</bdi></p><div>${o.map((x,k)=>`<button type="button" data-i="${x[1]}"><em>${(en?['A','B','C','D']:['الف','ب','ج','د'])[k]}</em><bdi>${x[0]}</bdi></button>`).join('')}</div></div>`;}).join('')+'<div id="q8End" hidden><p class="q7-score"></p><button type="button" class="primary"></button></div>';
 const next=()=>{if(!box.isConnected)return;q8Quiz(id);$('q7Quiz').closest('.q7-card').scrollIntoView({behavior:'smooth'});};
 box.querySelectorAll('.q7-q').forEach((q,qi)=>q.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(q.dataset.done)return;q.dataset.done=1;left--;const ok=b.dataset.i==='0';if(ok)score++;b.classList.add(ok?'ok':'no');q.querySelector('[data-i="0"]').classList.add('ok');box.querySelectorAll('.q8-dots i')[qi].className=ok?'ok':'no';st.seen++;if(ok)st.right++;$('q8Right').textContent=st.right;$('q8Seen').textContent=st.seen;
  if(!left){st.set=set+1;const end=$('q8End');end.hidden=false;end.querySelector('p').textContent=T(`امتیاز این دسته: ${score} از ۴`,`This set: ${score} of 4`);const nb=end.querySelector('button');nb.textContent=T('۴ سوال بعدی ←','Next 4 questions →');nb.onclick=()=>{clearTimeout(q8Timer);next();};q8Timer=setTimeout(next,6000);}
  const s=q7Store('quiz')||{};s[id]=st;q7Store('quiz',s);}));}

/* ===== drawn icons and new pages ===== */
const q8I={buoyancy:'<path d="M8 14v24h32V14M8 24q4-4 8 0t8 0 8 0 8 0"/><rect x="18" y="17" width="12" height="12" rx="2"/>',pendulum:'<path d="M10 8h28M24 8l10 24"/><circle cx="35" cy="35" r="5"/><path d="M10 34q14 10 24 4" stroke-dasharray="2 4"/>',rocket:'<path d="M24 5c8 7 9 17 6 26H18c-3-9-2-19 6-26zM18 24l-7 10 8-1M30 24l7 10-8-1M21 36l3 8 3-8"/><circle cx="24" cy="18" r="3"/>',ohm:'<path d="M6 24h8l3-7 5 14 5-14 5 14 3-7h7M10 24v14h28V24"/>',optics:'<path d="M8 38h32M10 10l14 28 14-28"/><path d="M24 12v26" stroke-dasharray="3 3"/>',energy:'<path d="M6 10q10 28 36 28"/><circle cx="12" cy="15" r="5"/><path d="M32 8l-7 12h7l-4 10"/>',waves:'<path d="M5 24q5-18 10 0t10 0 10 0 9 0M5 36h38"/>',incline:'<path d="M6 38h36V14z"/><rect x="18" y="17" width="10" height="9" transform="rotate(-34 23 22)"/>',thermal:'<path d="M20 8a4 4 0 018 0v20a8 8 0 11-8 0zM24 18v18"/>',orbit:'<circle cx="24" cy="24" r="9"/><ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(-25 24 24)"/><circle cx="42" cy="15" r="2.5"/>',projectile:'<path d="M5 40h38M8 38Q24-4 40 38" stroke-dasharray="4 3"/><circle cx="24" cy="17" r="4"/>',collision:'<circle cx="13" cy="26" r="8"/><circle cx="35" cy="26" r="8"/><path d="M24 10v7M17 12l4 6M31 12l-4 6"/>',spring:'<path d="M10 6h28M24 6v4l-9 4 18 5-18 5 18 5-9 4v3"/><rect x="17" y="36" width="14" height="8" rx="2"/>',magnetic:'<path d="M11 8v18a13 13 0 0026 0V8h-8v18a5 5 0 01-10 0V8zM11 15h8M29 15h8"/>',induction:'<path d="M20 14v20M26 14v20M32 14v20M38 14v20"/><rect x="4" y="20" width="13" height="8" rx="1"/><path d="M6 40h34"/>',refraction:'<path d="M24 8L8 38h32zM3 28l13-4M32 23l13 2M32 27l13 8"/>',pressure:'<circle cx="24" cy="26" r="15"/><path d="M24 26l8-8M24 5v6M12 26h3M33 26h3"/>',solar:'<circle cx="24" cy="24" r="6"/><circle cx="24" cy="24" r="13"/><circle cx="24" cy="24" r="21"/><circle cx="37" cy="24" r="2.5"/><circle cx="9" cy="10" r="2.5"/>',aero:'<path d="M5 28q12-16 38-2-20 6-38 2zM4 12h22M10 18h26M8 38h32"/>',motor:'<circle cx="22" cy="24" r="14"/><circle cx="22" cy="24" r="4"/><path d="M22 10v10M22 28v10M8 24h10M26 24h10M36 24h8"/>'};
const q8Col={'مکانیک':['#6d5dfc','#31c6ff'],'الکتریسیته':['#ff8a3d','#ffd23f'],'نور':['#e8479b','#ff9ec4'],'موج':['#00b894','#5cf0d0'],'گرما':['#ff4d6d','#ff9a5a'],'فضا':['#4b2ed1','#b36bff']};
const q8Svg=id=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${q8I[id]}</svg>`;
/* ===== QUANTUM 9.0: one animated emblem everywhere ===== */
function qLogo(size,cls){const src=document.querySelector('#quantumSidebar .brandmark svg');qLogo.n=(qLogo.n||0)+1;const svg=(qLogo.src||(qLogo.src=src.outerHTML)).replace(/qAxis(Cyan|Gold|Core)/g,'qAxis$1'+qLogo.n),k=size/50;
 return `<span class="q9-box ${cls||''}" style="width:${size}px;height:${size}px"><span style="transform:scale(${k})"><span class="brandmark">${svg}</span></span></span>`;}
/* stand-alone copy of the same emblem (tab icon and printed report) */
function qMarkFile(size){const svg=document.querySelector('#quantumSidebar .brandmark svg').innerHTML;return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100"><rect width="100" height="100" rx="30" fill="#1677bc"/>${svg}</svg>`;}
window.qMarkFile=qMarkFile;
const qName=()=>{const i=window.__QUANTUM_IDENTITY__;return (i&&i.fullName)||(lang==='en'?'Student':'دانش‌آموز');};
const fav=document.createElement('link');fav.rel='icon';fav.href='data:image/svg+xml,'+encodeURIComponent(qMarkFile(64));document.head.appendChild(fav);
const q9Origin=qOriginNotice;qOriginNotice=function(){return q9Origin().replace('<span class="q-origin-mark">Q</span>',`<span class="q-origin-mark">${qLogo(28)}</span>`);};
const q9Profile=qProfile;qProfile=function(){q9Profile();document.querySelectorAll('.q9-name').forEach(e=>e.textContent=qName());};
/* greeting that follows the 8-second intro */
new MutationObserver((m,o)=>{if(!document.body.classList.contains('q-boot-ready'))return;o.disconnect();setTimeout(()=>{const en=lang==='en',d=document.createElement('div');d.className='q9-greet';d.setAttribute('role','status');d.innerHTML=`<div>${qLogo(110)}${q11Greet(en)}</div>`;document.body.appendChild(d);const close=()=>{d.classList.add('bye');setTimeout(()=>d.remove(),500);};d.onclick=close;setTimeout(close,2800);},400);}).observe(document.body,{attributes:true,attributeFilter:['class']});

/* ===== quiz: answers are kept, next four after a waiting time ===== */
const Q9_WAIT=6*60*60*1000;let q9Tick=0;
q8Quiz=function(id){clearInterval(q9Tick);const box=$('q7Quiz');if(!box)return;const en=lang==='en',T=(a,b)=>en?b:a,bank=q8Bank(id),sets=Math.floor(bank.length/4),all=q7Store('quiz9')||{},st=all[id]||{set:0,ans:{},right:0,seen:0,until:0};
 const save=()=>{const a=q7Store('quiz9')||{};a[id]=st;q7Store('quiz9',a);};
 if(st.until&&Date.now()>=st.until){st.set++;st.ans={};st.until=0;save();}
 const set=st.set%sets,qs=bank.slice(set*4,set*4+4),base=Object.keys(q8T).indexOf(id)*1000+st.set*10;
 box.innerHTML=`<div class="q8-qhead"><span>${T('دسته','Set')} <b>${set+1}</b> ${T('از','of')} ${sets}</span><span>${T('درست‌ها','Correct')}: <b id="q8Right"></b> / <b id="q8Seen"></b></span></div><div class="q8-dots"><i></i><i></i><i></i><i></i></div>`+qs.map((q,i)=>{const r=q8Rand(base+i+7),o=(en?q.oe:q.of).map((t,j)=>[t,j,r()]).sort((a,b)=>a[2]-b[2]);return `<div class="q7-q"><p><span class="q8-n">${i+1}</span><bdi>${en?q.en:q.fa}</bdi></p><div>${o.map((x,k)=>`<button type="button" data-i="${x[1]}"><em>${(en?['A','B','C','D']:['الف','ب','ج','د'])[k]}</em><bdi>${x[0]}</bdi><s></s></button>`).join('')}</div></div>`;}).join('')+'<div id="q9Wait" hidden></div>';
 const paint=()=>{$('q8Right').textContent=st.right;$('q8Seen').textContent=st.seen;box.querySelectorAll('.q7-q').forEach((q,i)=>{const a=st.ans[i];if(a===undefined)return;q.querySelectorAll('button').forEach(b=>{const j=+b.dataset.i;b.disabled=true;if(j===0){b.classList.add('ok');b.querySelector('s').textContent='✓';}else if(j===a){b.classList.add('no');b.querySelector('s').textContent='✗';}});box.querySelectorAll('.q8-dots i')[i].className=a===0?'ok':'no';});};
 const wait=()=>{if(!st.until)return;const w=$('q9Wait');w.hidden=false;const score=Object.values(st.ans).filter(a=>a===0).length;const tick=()=>{if(!w.isConnected){clearInterval(q9Tick);return;}const left=st.until-Date.now();if(left<=0){q8Quiz(id);return;}const s=Math.ceil(left/1000),f=n=>String(n).padStart(2,'0');w.innerHTML=`<p class="q7-score">${T(`امتیاز این دسته: ${score} از ۴`,`This set: ${score} of 4`)}</p><p>${T('۴ سوال بعدی تا:','Next 4 questions in:')}</p><div class="q9-clock" dir="ltr">${f(s/3600|0)}:${f((s%3600)/60|0)}:${f(s%60)}</div>`;};clearInterval(q9Tick);q9Tick=setInterval(tick,1000);tick();};
 box.querySelectorAll('.q7-q').forEach((q,i)=>q.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(st.ans[i]!==undefined)return;st.ans[i]=+b.dataset.i;st.seen++;if(st.ans[i]===0)st.right++;q12Add('quiz',id,st.ans[i]===0?'1':'0');if(Object.keys(st.ans).length===4)st.until=Date.now()+Q9_WAIT;save();paint();wait();}));
 paint();wait();};

/* ===== detailed apparatus ===== */
function q9Scene(id,params,t,S,faces,h){const {addFace,box,sphere,cylBetween,torusAxis,line,V}=h,D=Math.PI/180;
 const glow=fn=>{const n=faces.length;fn();for(let i=n;i<faces.length;i++)faces[i].mat=4;};
 const tube=(pts,r,c,a=1,n=8)=>{for(let i=1;i<pts.length;i++)cylBetween(pts[i-1],pts[i],r,r,c,n,a);};
 const beam=(pts,c,r=.012)=>glow(()=>{tube(pts,r,c,.95,6);tube(pts,r*3.2,c,.16,8);});
 if(id==='refraction'){const n1=params[1],n2=params[2],A=[0,.85],B=[-.95,-.8],C=[.95,-.8],P=[A,B,C],Z=.55;
  for(let i=0;i<3;i++){const a=P[i],b=P[(i+1)%3];addFace([V(a[0],a[1],-Z),V(b[0],b[1],-Z),V(b[0],b[1],Z),V(a[0],a[1],Z)],'#bfe9ff',.16);for(const z of [-Z,Z])cylBetween(V(a[0],a[1],z),V(b[0],b[1],z),.016,.016,'#e8fbff',8,.8);cylBetween(V(a[0],a[1],-Z),V(a[0],a[1],Z),.016,.016,'#e8fbff',8,.8);}
  for(const z of [-Z,Z])addFace([V(...A,z),V(...B,z),V(...C,z)],'#9fd8ff',.13);
  box(0,-.93,0,2.3,.2,1.4,'#20263c');
  const unit=(x,y)=>{const l=Math.hypot(x,y);return [x/l,y/l];};
  const hit=[(A[0]+B[0])/2,(A[1]+B[1])/2],inN=unit(B[1]-A[1],A[0]-B[0]);const nin=inN[0]>0?inN:[-inN[0],-inN[1]];
  const th=params[0]*D,dir=[Math.cos(th)*nin[0]-Math.sin(th)*nin[1],Math.sin(th)*nin[0]+Math.cos(th)*nin[1]];
  const src=[hit[0]-dir[0]*2,hit[1]-dir[1]*2];beam([V(...src,0),V(...hit,0)],'#ffffff',.02);
  cylBetween(V(src[0]-dir[0]*.55,src[1]-dir[1]*.55,0),V(...src,0),.17,.14,'#39415c',24);torusAxis(src[0],src[1],0,dir[0],dir[1],0,.13,.035,'#c9a45c',24,8);
  const refr=(d,n,eta)=>{const c=-(d[0]*n[0]+d[1]*n[1]),k=1-eta*eta*(1-c*c);return k<0?null:[eta*d[0]+(eta*c-Math.sqrt(k))*n[0],eta*d[1]+(eta*c-Math.sqrt(k))*n[1]];};
  const cols=['#ff3b4e','#ff9326','#ffe63b','#3dff8f','#2fc8ff','#4f6bff','#b14bff'];
  cols.forEach((col,i)=>{const n=n2+(i-3)*.022,first=refr(dir,[-nin[0],-nin[1]],n1/n);if(!first)return;let p=hit,d=first,pts=[V(...hit,0)];
   for(let bounce=0;bounce<4;bounce++){let best=null;for(let e=0;e<3;e++){const a=P[e],b=P[(e+1)%3],ex=b[0]-a[0],ey=b[1]-a[1],den=d[0]*ey-d[1]*ex;if(Math.abs(den)<1e-9)continue;const s=((a[0]-p[0])*ey-(a[1]-p[1])*ex)/den,u=((a[0]-p[0])*d[1]-(a[1]-p[1])*d[0])/den;if(s>1e-5&&u>=0&&u<=1&&(!best||s<best.s))best={s,ex,ey,a};}
    if(!best)break;p=[p[0]+d[0]*best.s,p[1]+d[1]*best.s];pts.push(V(...p,0));let out=unit(best.ey,-best.ex);if(d[0]*out[0]+d[1]*out[1]<0)out=[-out[0],-out[1]];
    const inward=[-out[0],-out[1]],x=refr(d,inward,n/n1);if(x){let len=2.6;if(x[1]<-.01)len=Math.min(len,(p[1]+1.0)/-x[1]);if(x[0]>.01)len=Math.min(len,(2.0-p[0])/x[0]);const q=[p[0]+x[0]*len,p[1]+x[1]*len];pts.push(V(...q,0));glow(()=>sphere(...q,0,.045,col,6,10));break;}
    d=[d[0]-2*(d[0]*out[0]+d[1]*out[1])*out[0],d[1]-2*(d[0]*out[0]+d[1]*out[1])*out[1]];}
   beam(pts,col,.014);});
  /* white screen that catches the spectrum */ box(2.05,-.25,0,.08,1.5,1.3,'#eef1f6');box(2.05,-1.02,0,.3,.06,1,'#39415c');
  return true;}
 if(id==='ohm'){const E=params[0],R=params[1],r=params[2],I=E/(R+r),U=I*R,P=U*I;
  box(0,-.98,0,4.3,.2,2.2,'#1f6b4f');for(let x=-1.9;x<=1.9;x+=.2)for(let z=-.9;z<=.9;z+=.3)box(x,-.875,z,.035,.008,.035,'#0c3327');
  /* battery */ cylBetween(V(-1.7,-.68,-.25),V(-1.7,-.68,.55),.2,.2,'#22262f',30);cylBetween(V(-1.7,-.68,-.25),V(-1.7,-.68,.1),.204,.204,'#f0a028',30);cylBetween(V(-1.7,-.68,-.36),V(-1.7,-.68,-.25),.07,.07,'#d9dee6',20);
  /* resistor with its real colour code */ const code=['#111318','#8a4b22','#d72f2f','#f07c1f','#f4d03f','#2e9e4f','#2b62d9','#8a3fc7','#8d939c','#f4f4f4'],v=Math.round(R),d1=v>=100?1:v>=10?v/10|0:v,d2=v>=100?0:v>=10?v%10:0,mult=v>=100?1:v>=10?0:-1;
  cylBetween(V(-.55,-.55,-.6),V(.35,-.55,-.6),.15,.15,'#d9b98a',30);[code[d1],code[d2],mult<0?'#c9a227':code[mult],'#c9a227'].forEach((c,i)=>{const x=-.42+i*.17+(i===3?.08:0);cylBetween(V(x,-.55,-.6),V(x+.07,-.55,-.6),.158,.158,c,30);});
  /* lamp */ cylBetween(V(1.65,-.88,.2),V(1.65,-.6,.2),.2,.2,'#aab4c2',28);for(let k=0;k<4;k++)torusAxis(1.65,-.82+k*.06,.2,0,1,0,.2,.018,'#7f8a99',24,6);
  const lit=Math.min(1,Math.sqrt(P/40));sphere(1.65,-.22,.2,.4,'#dff3ff',18,28);for(let i=faces.length-18*28*2;i<faces.length;i++)faces[i].alpha=.2;
  glow(()=>{const fil=[];for(let i=0;i<=30;i++){const u=i/30;fil.push(V(1.5+.3*u,-.22+.07*Math.sin(u*Math.PI*10),.2));}tube(fil,.014,lit>.05?'#fff0a0':'#8a6a50',1,6);sphere(1.65,-.22,.2,.12+lit*.16,'#ffd54a',10,16);sphere(1.65,-.22,.2,.42+lit*.35,'#ffb52e',10,16);});
  for(let i=faces.length-10*16*4;i<faces.length;i++)faces[i].alpha=i<faces.length-10*16*2?lit*.6:lit*.14;
  cylBetween(V(1.58,-.6,.2),V(1.56,-.24,.2),.012,.012,'#9aa3ad',6);cylBetween(V(1.72,-.6,.2),V(1.76,-.24,.2),.012,.012,'#9aa3ad',6);
  /* analogue meters with working needles */ const meter=(x,val,max,col)=>{box(x,-.34,.35,.9,1.0,.3,col);box(x,-.26,.195,.76,.7,.02,'#f7f4e8');for(let i=0;i<=10;i++){const a=(150-i*12)*D;cylBetween(V(x+Math.cos(a)*.27,-.52+Math.sin(a)*.27,.17),V(x+Math.cos(a)*.33,-.52+Math.sin(a)*.33,.17),.006,.006,'#1b1f27',5);}const a=(150-Math.min(1,val/max)*120)*D;cylBetween(V(x,-.52,.155),V(x+Math.cos(a)*.34,-.52+Math.sin(a)*.34,.155),.014,.004,'#e02d2d',8);cylBetween(V(x,-.52,.18),V(x,-.52,.13),.045,.045,'#20242c',16);for(const dx of [-.22,.22])cylBetween(V(x+dx,-.74,.2),V(x+dx,-.74,.1),.055,.055,dx<0?'#20242c':'#d33b3b',16);};
  const nice=v=>[1,2,5,10,15,30].find(m=>v<=m)||30;meter(-.65,I,nice(I),'#2457c5');meter(.55,U,30,'#b83a3a');
  const red=[V(-1.7,-.68,-.36),V(-1.45,-.82,-.6),V(-.55,-.55,-.6)],red2=[V(.35,-.55,-.6),V(1.2,-.82,-.55),V(1.65,-.84,.02)],blk=[V(1.65,-.86,.4),V(1.3,-.83,.82),V(.2,-.83,.85),V(-1.2,-.83,.85),V(-1.7,-.68,.55)];
  tube(red,.032,'#e23b3b');tube(red2,.032,'#e23b3b');tube(blk,.032,'#14161c');
  const path=red.concat(red2,blk);glow(()=>{for(let k=0;k<16;k++){const u=((((t*I*.12+k/16)%1)+1)%1||0)*(path.length-1),i=Math.floor(u),f=u-i,a=path[i],b=path[i+1]||a;sphere(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f+.05,a[2]+(b[2]-a[2])*f,.03,'#7ff3ff',5,8);}});
  return true;}
 return false;}
function q9Beams(lines,h){const {cylBetween}=h,out=h.faces;for(const l of lines){const n=out.length;for(let i=1;i<l.pts.length;i++){cylBetween(l.pts[i-1],l.pts[i],.016,.016,l.color,6,.95);cylBetween(l.pts[i-1],l.pts[i],.055,.055,l.color,8,.15);}for(let i=n;i<out.length;i++)out[i].mat=4;}}
/* smoke wind tunnel */
function q9Smoke(params,t,faces,h){const {cylBetween,V}=h,D=Math.PI/180,speed=params[0],ang=params[1],aoa=ang*D,stall=ang>14,n0=faces.length;
 for(const z of [-.55,.35])for(let k=-4;k<=4;k++){const y0=k*.13+.03;let prev=null;for(let i=0;i<=34;i++){const x=-2.2+i*.135,line=-Math.tan(aoa)*Math.max(-.85,Math.min(.85,x)),near=Math.exp(-x*x*1.7),d=y0-line*near,side=(y0>=line*near?1:-1),bump=side*.2*near*Math.exp(-Math.abs(d)*2.6);
   let y=y0+bump+(line*.55)*near*Math.exp(-Math.abs(d)*1.6)-(x>.6?Math.sin(aoa)*.35*Math.exp(-Math.abs(y0)*1.8)*Math.min(1,(x-.6)):0);
   if(stall&&side>0&&x>-.45&&Math.abs(y0)<.4)y+=Math.sin(x*13-t*speed*.7+k)*.09*Math.min(1,x+.45)*(ang-14)/3;
   const p=V(x,y,z);if(prev){const puff=.5+.5*Math.sin(x*7-t*speed*.6+k*2);cylBetween(prev,p,.008+puff*.009,.008+puff*.009,stall&&side>0&&x>0&&Math.abs(y0)<.4?'#ffb27a':'#eaf8ff',5,.16+puff*.3);}prev=p;}}
 const q=.6125*speed*speed,AR=6,cl=ang<=14?2*Math.PI*(ang+2)*D*AR/(AR+2):2*Math.PI*16*D*.75-(ang-14)**2*.035,L=q*params[2]*cl,Dr=q*params[2]*(.012+cl*cl/(Math.PI*.85*AR));
 const force=(to,c)=>{cylBetween(V(0,.05,-1),to,.06,.06,c,14);const d=[to[0],to[1]-.05,to[2]+1],l=Math.hypot(...d)||1;cylBetween(to,V(to[0]+d[0]/l*.2,to[1]+d[1]/l*.2,to[2]+d[2]/l*.2),.15,0,c,18);};
 for(let i=n0;i<faces.length;i++)faces[i].mat=4;
 force(V(0,.35+Math.min(.9,L/22000),-1),'#10c869');force(V(.4+Math.min(1,Dr/2500),.05,-1),'#f0531c');}

/* ===== 9.2: keep the reader's place (memory only: a fresh start begins at the top) ===== */
const q10={pos:{},last:null,from:'labs',card:null};
const q10Jump=y=>window.scrollTo({top:y,behavior:'instant'});
const q10Full=on=>{document.querySelectorAll('.q10-full').forEach(e=>e.classList.remove('q10-full'));if(on)on.classList.add('q10-full');document.documentElement.classList.toggle('q10-lock',!!on);};
const q10Remember=()=>{if(currentPage==='lab')return;const s=$('q7Search'),c=document.querySelector('.q7-chip.on');q10.pos[currentPage]={y:window.scrollY,q:s?s.value:'',g:c?c.dataset.g:''};};
const q10Open=openLab;openLab=function(id){if(currentPage!=='lab'){q10Remember();q10.from=currentPage;try{history.pushState({q10:1},'');}catch(e){}}q10.last=q10.card=id;q10Open(id);
 const back=$('q7Back');if(back){back.textContent=lang==='en'?'← Back':'بازگشت →';back.onclick=()=>{if(history.state&&history.state.q10)history.back();else go(q10.from);};}
 const st=document.querySelector('.q7-stage');if(st){const b=document.createElement('button');b.type='button';b.className='q10-fs';b.setAttribute('aria-label',lang==='en'?'Full screen':'تمام صفحه');b.textContent='⛶';b.onclick=()=>{const on=!st.classList.contains('q10-full');q10Full(on?st:null);b.textContent=on?'✕':'⛶';};st.appendChild(b);}
 q10Jump(0);};
const q10Go=go;go=function(p){const leaving=currentPage;q10Full(null);if(p!==leaving)q10Remember();q10Go(p);if(p===leaving||p==='lab')return;const m=q10.pos[p];
 if(m){const s=$('q7Search');if(s){const chip=[...document.querySelectorAll('.q7-chip')].find(c=>c.dataset.g===m.g);if(chip)chip.click();s.value=m.q;s.dispatchEvent(new Event('input'));}}
 const y=m?m.y:0;q10Jump(y);requestAnimationFrame(()=>{q10Jump(y);requestAnimationFrame(()=>q10Jump(y));});
 if(leaving==='lab'&&q10.card){const c=document.querySelector(`[data-lab="${q10.card}"].lab-selectable`);if(c){c.classList.remove('selected');c.classList.add('q10-back');setTimeout(()=>c.classList.remove('q10-back'),2200);}}};
try{history.scrollRestoration='manual';}catch(e){}
window.addEventListener('popstate',()=>{if(currentPage==='lab')go(q10.from);});

/* "continue where you were" on the dashboard */
const q10Home={base:homePage};/* side drag handle + back-to-top, for the page and for the menu */
function q10Scroller(menu){const side=$('quantumSidebar'),thumb=document.createElement('button'),top=document.createElement('button');
 thumb.type=top.type='button';thumb.className='q10-thumb';top.className='q10-top';thumb.textContent='↕';top.textContent='↑';document.body.append(thumb,top);
 const el=()=>menu?side:document.scrollingElement,view=()=>menu?side.getBoundingClientRect():{top:0,left:0,right:document.documentElement.clientWidth,height:window.innerHeight,bottom:window.innerHeight,width:document.documentElement.clientWidth};
 const menuOpen=()=>{if(innerWidth>700)return false;const r=side.getBoundingClientRect();return !document.querySelector('.shell').classList.contains('sidebar-collapsed')&&r.left<innerWidth-40;};
 let drag=false;
 const update=()=>{const e=el(),r=view(),max=e.scrollHeight-e.clientHeight,usable=(menu?menuOpen():!menuOpen())&&!document.body.classList.contains('q-booting')&&!document.querySelector('.q10-full,.q9-greet,.modal:not(.hidden),.role-modal:not(.hidden)');
  const long=usable&&max>e.clientHeight*(menu?.25:.8);thumb.classList.toggle('on',long);top.classList.toggle('on',usable&&max>120&&e.scrollTop>max*.5);
  const h=r.height-190;
  thumb.style.top=(r.top+80+Math.max(0,h)*(max>0?e.scrollTop/max:0))+'px';thumb.style.left=(r.right-35)+'px';
  top.style.top=(r.bottom-74)+'px';top.style.left=(r.left+14)+'px';};
 const move=y=>{const e=el(),r=view(),h=Math.max(1,r.height-190),f=Math.max(0,Math.min(1,(y-r.top-80-26)/h));e.scrollTo({top:f*(e.scrollHeight-e.clientHeight),behavior:'instant'});};
 thumb.onpointerdown=ev=>{drag=true;thumb.setPointerCapture(ev.pointerId);ev.preventDefault();};thumb.onpointermove=ev=>{if(drag)move(ev.clientY);};thumb.onpointerup=thumb.onpointercancel=()=>{drag=false;};
 top.onclick=()=>el().scrollTo({top:0,behavior:'smooth'});
 (menu?side:window).addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);setInterval(update,350);}
q10Scroller(false);q10Scroller(true);

/* English printed report */
const q10Report=exportQuantumPDF;exportQuantumPDF=function(){if(lang!=='en')return q10Report();const w=window.open('','_blank');if(!w){showToast('The report window was blocked. Please allow pop-ups.');return;}
 const id=window.__QUANTUM_IDENTITY__||{},sec=Math.floor((Date.now()-(window.__QUANTUM_BOOT_START__||Date.now()))/1000),rows=qRecentReportEvents().map(e=>`<tr><td>${qEscape(new Date(e.at).toLocaleString('en-GB'))}</td><td>${qEscape(String(e.type).replace(/_/g,' '))}</td><td>${qEscape(q6En[e.detail]?q6En[e.detail][0]:/[\u0600-\u06ff]/.test(e.detail)?'-':e.detail)}</td></tr>`).join('');
 w.document.write(`<!doctype html><html lang="en" dir="ltr"><meta charset="utf-8"><title>QUANTUM report</title><style>body{font-family:Arial,sans-serif;color:#17283b;padding:28px;line-height:1.7}header{border-bottom:3px solid #1b6f9c;padding-bottom:12px}table{width:100%;border-collapse:collapse;font-size:13px}td,th{border:1px solid #ccd9e5;padding:7px;text-align:left}button{margin-top:18px;padding:10px 18px}@media print{button{display:none}}</style><header>${qMarkFile(56)}<h1>QUANTUM Laboratory Activity Report</h1><div>${new Date().toLocaleString('en-GB')}</div><div>Student: ${qEscape(id.fullName||'Not connected')} | Grade: ${qEscape(id.grade||'-')} | Class: ${qEscape(id.className||'-')}</div></header><p>Session time: ${sec/60|0} min ${sec%60} s &nbsp; | &nbsp; Experiments opened: ${qActivity.labs} &nbsp; | &nbsp; Measurements: ${qActivity.measures}</p><h2>Recent activity</h2><table><tr><th>Time</th><th>Activity</th><th>Detail</th></tr>${rows||'<tr><td colspan="3">No activity recorded.</td></tr>'}</table><button onclick="print()">Print / save as PDF</button></html>`);w.document.close();};

/* ===== 9.3 ===== */
/* time of use: only while the app is actually on screen */
let q11Acc=0,q11Last=Date.now();
qUpdateSessionClock=function(){const now=Date.now();if(!document.hidden)q11Acc+=Math.min(now-q11Last,1500);q11Last=now;qActivity.seconds=Math.floor(q11Acc/1000);const el=$('sessionTime');if(el)el.textContent=qFmt(qActivity.seconds);return qActivity.seconds;};
qStartUsageSession=function(){q11Acc=0;q11Last=Date.now();qUpdateSessionClock();qSave();};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)q11Last=Date.now();else qUpdateSessionClock();});
/* welcome card: name first, greeting under it, emblem beside, white light */
const q11Greet=en=>`<h2 class="q11-name"><bdi class="q9-name">${qEscape(qName())}</bdi></h2><p class="q11-hello">${en?'Welcome to <span dir="ltr" class="q11-word">QUANTUM</span>':'به <span dir="ltr" class="q11-word">QUANTUM</span> خوش آمدید'}</p>`;
homePage=function(){const en=lang==='en',l=q10.last&&q6Configs[q10.last];
 return `<section class="q11-card"><i class="q11-beam"></i><i class="q11-stars"></i><div class="q11-main"><div class="q11-emblem"><i></i><i></i>${qLogo(84)}</div><div class="q11-text">${q11Greet(en)}<small>${en?'Experiment · Measure · Discover':'آزمایش کن · اندازه بگیر · کشف کن'}</small></div></div><div class="q11-actions"><button type="button" class="q11-go" onclick="go('labs')">${en?'Start experimenting →':'شروع آزمایش ←'}</button>${l?`<button type="button" class="q11-go alt" onclick="openLab('${q10.last}')">${en?'Continue: '+q6En[q10.last][0]:'ادامه: '+l.name}</button>`:''}</div></section>`+q10Home.base();};
/* light on touch: a soft ripple on every button and card */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('button,.labtile');if(!b||b.disabled||b.classList.contains('q10-thumb'))return;const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='q11-ripple';s.setAttribute('aria-hidden','true');s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';if(getComputedStyle(b).position==='static')b.style.position='relative';b.classList.add('q11-clip');b.appendChild(s);setTimeout(()=>{s.remove();if(!b.querySelector('.q11-ripple'))b.classList.remove('q11-clip');},650);},{passive:true});

/* ===== administrative report of the last 30 days ===== */
const Q12='q12log',Q12_SPAN=30*86400000;
const q12Load=()=>{let d=null;try{d=JSON.parse(localStorage.getItem(Q12));}catch(e){}if(!d){d={s:[],e:[]};/* bring over what earlier versions recorded */
 for(const e of qActivity.events){const lab=String(e.detail).split(/[ |]/)[0],t=Date.parse(e.at);if(t&&q6Configs[lab])d.e.push({t,k:e.type==='open_lab'?'open':'measure',lab,d:''});}}
 const min=Date.now()-Q12_SPAN;d.s=d.s.filter(x=>x.b>=min);d.e=d.e.filter(x=>x.t>=min).slice(-4000);return d;};
let q12=q12Load(),q12Ses=null,q12Tick=Date.now();
const q12Save=()=>{try{localStorage.setItem(Q12,JSON.stringify(q12));}catch(e){}};
function q12Beat(){const now=Date.now(),step=Math.min(now-q12Tick,5000);q12Tick=now;if(document.hidden)return;
 if(!q12Ses||now-q12Ses.x>5*60000){q12Ses={b:now,x:now,ms:0,labs:{}};q12.s.push(q12Ses);}else{q12Ses.ms+=step;if(currentPage==='lab'&&currentLab)q12Ses.labs[currentLab]=(q12Ses.labs[currentLab]||0)+step;}q12Ses.x=now;q12Save();}
const q12Add=(k,lab,d)=>{if(!q6Configs[lab])return;q12.e.push({t:Date.now(),k,lab,d:String(d||'').slice(0,160)});q12Save();};
const q12Event=qEvent;qEvent=function(type,detail){q12Event(type,detail);const m=String(detail).split(' | ');if(type==='open_lab')q12Add('open',m[0]);else if(type==='measure')q12Add('measure',m[0].split(' ')[0],m.slice(1).join(' | '));};
setInterval(q12Beat,5000);q12Beat();
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(q12Ses){q12Ses.x=Date.now();q12Save();}}else{q12Tick=Date.now();q12Beat();}});
window.addEventListener('pagehide',()=>{if(q12Ses){q12Ses.x=Date.now();q12Save();}});

function q12Data(){q12Beat();const min=Date.now()-Q12_SPAN,key=t=>{const d=new Date(t);return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();},days=new Map(),labsMap={};
 const day=t=>{const k=key(t);if(!days.has(k))days.set(k,{k,t,in:t,out:t,ms:0,visits:0,labs:new Set(),measures:0,right:0,asked:0});return days.get(k);};
 const lab=id=>labsMap[id]||(labsMap[id]={id,opens:0,ms:0,measures:0,right:0,asked:0,mission:!!q7Done[id],last:'',days:new Set()});
 for(const s of q12.s.filter(s=>s.b>=min)){const d=day(s.b);d.visits++;d.ms+=s.ms;d.in=Math.min(d.in,s.b);d.out=Math.max(d.out,s.x);for(const [id,ms] of Object.entries(s.labs)){if(!q6Configs[id])continue;d.labs.add(id);const l=lab(id);l.ms+=ms;l.days.add(d.k);}}
 for(const e of q12.e.filter(e=>e.t>=min)){const d=day(e.t),l=lab(e.lab);d.labs.add(e.lab);l.days.add(d.k);d.in=Math.min(d.in,e.t);d.out=Math.max(d.out,e.t);
  if(e.k==='open')l.opens++;else if(e.k==='measure'){l.measures++;d.measures++;if(e.d)l.last=e.d;}else if(e.k==='quiz'){const ok=e.d==='1'?1:0;l.asked++;d.asked++;l.right+=ok;d.right+=ok;}}
 /* score out of 20: quiz 10, measurements 4, mission 4, time 2 */
 const list=Object.values(labsMap).map(l=>{const q=l.asked?10*l.right/l.asked*Math.min(1,l.asked/4):0,score=Math.round((q+Math.min(4,l.measures)+(l.mission?4:0)+Math.min(2,l.ms/90000))*2)/2;return {...l,score};}).sort((a,b)=>b.score-a.score);
 return {days:[...days.values()].sort((a,b)=>a.k-b.k),labs:list};}

exportQuantumPDF=function(){const en=lang==='en',T=(a,b)=>en?b:a,loc=en?'en-GB':'fa-IR-u-ca-persian',data=q12Data(),who=window.__QUANTUM_IDENTITY__||{};
 const num=(v,d=1)=>Number(v).toLocaleString(en?'en-GB':'fa-IR',{maximumFractionDigits:d,useGrouping:false}),date=t=>new Date(t).toLocaleDateString(loc,{year:'numeric',month:'2-digit',day:'2-digit'}),week=t=>new Date(t).toLocaleDateString(loc,{weekday:'long'}),hm=t=>new Date(t).toLocaleTimeString(en?'en-GB':'fa-IR',{hour:'2-digit',minute:'2-digit',hour12:false});
 const dur=ms=>{const m=Math.round(ms/60000),h=m/60|0;return ms<60000?T('کمتر از ۱ دقیقه','< 1 min'):h?T(`${num(h)} ساعت و ${num(m%60)} دقیقه`,`${h} h ${m%60} min`):T(`${num(m)} دقیقه`,`${m} min`);};
 const name=id=>en?q6En[id][0]:q6Configs[id].name,grade=s=>s>=17?T('عالی','Excellent'):s>=14?T('خوب','Good'):s>=10?T('متوسط','Fair'):T('نیازمند تلاش','Needs work');
 const advice=l=>{const a=[];if(!l.asked)a.push(T('سوال‌های آزمون پاسخ داده شود','answer the quiz'));else if(l.right/l.asked<.75)a.push(T('مفاهیم و فرمول مرور شود','review the concepts and formula'));else if(l.asked<4)a.push(T('آزمون کامل شود','finish the quiz set'));if(l.measures<4)a.push(T(`${num(4-l.measures)} اندازه‌گیری دیگر ثبت شود`,`record ${4-l.measures} more measurements`));if(!l.mission)a.push(T('مأموریت انجام شود','complete the mission'));if(l.ms<180000)a.push(T('زمان بیشتری آزمایش شود','spend more time experimenting'));return a.length?a.slice(0,3).join(T('؛ ','; ')):T('کار کامل و دقیق؛ همین روند ادامه یابد.','Complete and accurate work. Keep it up.');};
 const L=data.labs,D=data.days,total=D.reduce((s,d)=>s+d.ms,0),asked=L.reduce((s,l)=>s+l.asked,0),right=L.reduce((s,l)=>s+l.right,0),meas=L.reduce((s,l)=>s+l.measures,0),avg=L.length?L.reduce((s,l)=>s+l.score,0)/L.length:0;
 const notes=[];if(!L.length)notes.push(T('در ۳۰ روز گذشته آزمایشی ثبت نشده است.','No experiment was recorded in the last 30 days.'));else{
  notes.push(avg>=17?T('عملکرد کلی دانش‌آموز در این دوره بسیار خوب بوده و آزمایش‌ها با دقت و کامل انجام شده‌اند.','Overall performance in this period was excellent: experiments were carried out fully and carefully.'):avg>=14?T('عملکرد کلی خوب است. با تکمیل مأموریت‌ها و آزمون‌ها می‌توان به سطح عالی رسید.','Overall performance is good. Completing missions and quizzes would raise it to excellent.'):avg>=10?T('عملکرد کلی متوسط است. توصیه می‌شود هر آزمایش تا پایان آزمون و مأموریت ادامه داده شود.','Overall performance is fair. Each experiment should be taken through its quiz and mission.'):T('فعالیت ثبت‌شده هنوز ناقص است. پیشنهاد می‌شود هر هفته دست‌کم دو آزمایش به‌طور کامل انجام شود.','The recorded work is still incomplete. Try to finish at least two experiments each week.'));
  notes.push(T(`بهترین نتیجه: «${name(L[0].id)}» با نمرهٔ ${num(L[0].score)} از ۲۰.`,`Strongest result: ${name(L[0].id)}, ${L[0].score} out of 20.`));
  if(L.length>1){const w=L[L.length-1];notes.push(T(`نیازمند توجه بیشتر: «${name(w.id)}» با نمرهٔ ${num(w.score)}؛ ${advice(w)}.`,`Needs attention: ${name(w.id)} (${w.score}): ${advice(w)}.`));}
  if(asked)notes.push(T(`دقت پاسخ‌ها: ${num(100*right/asked,0)}٪ (${num(right)} درست از ${num(asked)}).`,`Quiz accuracy: ${Math.round(100*right/asked)}% (${right} of ${asked}).`));
  notes.push(D.length>=8?T('حضور در آزمایشگاه منظم بوده است.','Attendance in the laboratory was regular.'):T('تعداد روزهای فعالیت کم است؛ تمرین منظم‌تر توصیه می‌شود.','Few active days; more regular practice is recommended.'));}
 const table=(head,rows,empty)=>`<table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')||`<tr><td colspan="${head.length}">${empty}</td></tr>`}</tbody></table>`;
 const dayRows=D.map((d,i)=>{const ids=[...d.labs];return `<tr><td>${num(i+1)}</td><td><span class="n">${week(d.t)} ${date(d.t)}</span></td><td class="n">${hm(d.in)}</td><td class="n">${hm(d.out)}</td><td>${dur(d.ms)}<small> (${num(d.visits)} ${T('نوبت','×')})</small></td><td class="w">${ids.slice(0,3).map(name).join(T('، ',', '))||'—'}${ids.length>3?T(` و ${num(ids.length-3)} مورد دیگر`,` +${ids.length-3} more`):''}</td><td>${num(d.measures)}</td><td>${d.asked?`${num(d.right)}/${num(d.asked)}`:'—'}</td></tr>`;});
 const labRows=L.map((l,i)=>`<tr><td>${num(i+1)}</td><td class="w"><b>${name(l.id)}</b>${l.last?`<br><small><bdi>${qEscape(l.last.slice(0,42))}</bdi></small>`:''}</td><td>${dur(l.ms)}</td><td>${num(l.measures)}</td><td>${l.asked?`${num(l.right)}/${num(l.asked)}`:'—'}</td><td>${l.mission?'✓':'—'}</td><td><b>${num(l.score)}</b> <small>${grade(l.score)}</small></td><td class="w"><small>${advice(l)}</small></td></tr>`);
 const mark=qMarkFile(62).replace(/qAxis(Cyan|Gold|Core)/g,'q12$1');
 document.getElementById('q12report')?.remove();const box=document.createElement('div');box.id='q12report';box.dir=en?'ltr':'rtl';
 box.innerHTML=`<div class="q12-bar"><button type="button" data-a="print">${T('ذخیرهٔ PDF / چاپ','Save PDF / Print')}</button><button type="button" data-a="close">${T('بستن','Close')}</button></div><article class="q12-paper">
 <header>${mark}<h1 dir="ltr">QUANTUM</h1><div class="sub" dir="ltr">VIRTUAL PHYSICS LABORATORY</div><h2>${T('کارنامهٔ فعالیت آزمایشگاه مجازی فیزیک','Virtual Physics Laboratory Activity Report')}</h2><p>${T('این گزارش، فعالیت ثبت‌شدهٔ دانش‌آموز در ۳۰ روز گذشته و ارزیابی هر آزمایش را نشان می‌دهد.','This report shows the recorded activity of the last 30 days and an assessment of each experiment.')}</p></header>
 <div class="meta"><span>${T('نام و نام خانوادگی','Student')}: <b>${qEscape(who.fullName||T('هویت مدرسه متصل نیست','Not connected'))}</b></span><span>${T('پایه','Grade')}: <b>${qEscape(who.grade||'........')}</b></span><span>${T('کلاس','Class')}: <b>${qEscape(who.className||'........')}</b></span><span>${T('تاریخ صدور','Issued')}: <b>${date(Date.now())} - ${hm(Date.now())}</b></span><span>${T('بازهٔ گزارش','Period')}: <b>${date(Date.now()-Q12_SPAN)} ${T('تا','to')} ${date(Date.now())}</b></span></div>
 <div class="sum">${[[T('روزهای فعال','Active days'),num(D.length)],[T('زمان استفاده','Time used'),dur(total)],[T('آزمایش‌ها','Experiments'),num(L.length)],[T('اندازه‌گیری','Measurements'),num(meas)],[T('میانگین نمره از ۲۰','Average out of 20'),L.length?num(avg):'—']].map(x=>`<div><small>${x[0]}</small><b>${x[1]}</b></div>`).join('')}</div>
 <h3>${T('۱. حضور روزانه','1. Daily attendance')}</h3>${table([T('ردیف','#'),T('تاریخ','Date'),T('ورود','In'),T('آخرین فعالیت','Last active'),T('مدت','Duration'),T('آزمایش‌ها','Experiments'),T('اندازه‌گیری','Meas.'),T('آزمون','Quiz')],dayRows,T('فعالیتی ثبت نشده است.','No activity recorded.'))}
 <h3>${T('۲. ارزیابی آزمایش‌ها','2. Experiment assessment')}</h3>${table([T('ردیف','#'),T('آزمایش','Experiment'),T('زمان','Time'),T('اندازه‌گیری','Meas.'),T('آزمون','Quiz'),T('مأموریت','Mission'),T('نمره','Score'),T('توضیح','Comment')],labRows,T('آزمایشی ثبت نشده است.','No experiment recorded.'))}
 <h3>${T('۳. توضیحات','3. Remarks')}</h3><ul>${notes.map(n=>`<li>${n}</li>`).join('')}</ul>
 <p class="rule">${T('روش نمره‌دهی: آزمون ۱۰ نمره (بر اساس درصد پاسخ درست، با دست‌کم ۴ سوال)، اندازه‌گیری ۴ نمره، مأموریت ۴ نمره و زمان آزمایش (تا ۳ دقیقه) ۲ نمره. این گزارش خودکار و بر پایهٔ داده‌های ذخیره‌شده در همین دستگاه است و نمرهٔ رسمی مدرسه نیست.','Scoring: quiz 10 points (share of correct answers, at least 4 questions), measurements 4, mission 4, time on the experiment (up to 3 minutes) 2. This report is generated automatically from data stored on this device and is not an official school grade.')}</p>
 <div class="sign"><span>${T('امضای دبیر فیزیک','Physics teacher')}</span><span>${T('امضای ولی','Parent / guardian')}</span></div><footer dir="ltr">QUANTUM · Created by Mohammad Taha Ramezani</footer></article>`;
 document.body.appendChild(box);document.documentElement.classList.add('q12-open');
 box.querySelector('[data-a=print]').onclick=()=>{try{window.print();}catch(e){showToast(T('برای ذخیرهٔ PDF برنامه را در Chrome باز کن.','Open the app in Chrome to save a PDF.'));}};
 box.querySelector('[data-a=close]').onclick=()=>{box.remove();document.documentElement.classList.remove('q12-open');};};

// Refresh any view that has already rendered and expose the updated experiment count in the UI.
if(window.QUANTUM)window.QUANTUM.version='7.0-solid-3d-physics-labs';render();
})();
