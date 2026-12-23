'use strict';
const $=id=>document.getElementById(id);const Q_THEME_KEY='quantum-theme-v3';let currentPage='home',currentLab='buoyancy',theme='dark',lang='fa';try{const savedTheme=localStorage.getItem(Q_THEME_KEY);if(savedTheme==='light'||savedTheme==='dark')theme=savedTheme}catch{}
const labs=[{id:'buoyancy',icon:'🌊',name:'شناوری و ارشمیدس',desc:'شناوری، وزن ظاهری، چگالی و حجم جابه‌جاشده',level:'مکانیک سیالات'},{id:'pendulum',icon:'〰️',name:'آونگ و نوسان',desc:'اثر طول آونگ و گرانش بر دوره تناوب',level:'حرکت نوسانی'},{id:'rocket',icon:'🚀',name:'پرتاب عمودی آموزشی',desc:'مدل ساده‌شده صعود عمودی و تغییر سرعت و ارتفاع',level:'حرکت و گرانش'},{id:'ohm',icon:'🔋',name:'مدار و قانون اهم',desc:'رابطه ولتاژ، مقاومت و جریان در مدار ساده',level:'الکتریسیته'},{id:'optics',icon:'🔍',name:'بازتاب نور',desc:'بررسی زاویه تابش و بازتاب در آینه تخت',level:'نورشناسی'},{id:'energy',icon:'⚡',name:'کار و انرژی',desc:'تبدیل انرژی پتانسیل و جنبشی روی مسیر',level:'انرژی'}];

// Session telemetry is local-only until the school backend is connected.
const QSTORE='quantum-local-activity-v3';
let qActivity=(()=>{const base={seconds:0,labs:0,events:[],measures:0,lastDate:''};try{const saved=JSON.parse(localStorage.getItem(QSTORE)||'{}');return {...base,...saved,seconds:Number.isFinite(+saved.seconds)?Math.max(0,+saved.seconds):0,labs:Number.isFinite(+saved.labs)?Math.max(0,+saved.labs):0,measures:Number.isFinite(+saved.measures)?Math.max(0,+saved.measures):0,events:Array.isArray(saved.events)?saved.events:[]};}catch{return base;}})();
let qSessionStart=Date.now(), qCurrentRole='student', qSpecialRole='teacher', qAuthEndpoint='';
// Usage is measured from the current Quantum login/session only, never accumulated from prior visits.
qActivity.seconds=0;
function qSave(){try{localStorage.setItem(QSTORE,JSON.stringify(qActivity))}catch(e){console.warn('Local activity storage is unavailable:',e)}}

function qRecentReportEvents(){return qActivity.events.slice(-30).reverse()}
function exportQuantumCSV(){
  const reportEvents=qRecentReportEvents();
  const rows=[['زمان','نوع فعالیت','جزئیات'],...reportEvents.map(e=>[e.at,e.type,e.detail])];
  if(rows.length===1){showToast('هنوز رویدادی برای خروجی گرفتن ثبت نشده است.');return}
  const csv='\uFEFF'+rows.map(row=>row.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');
  const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='QUANTUM-activity-'+new Date().toISOString().slice(0,10)+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  showToast('گزارش CSV فعالیت‌های ثبت‌شده در این دستگاه آماده شد.');
}
function exportQuantumPDF(){
  const now=new Date().toLocaleString('fa-IR');
  const identity=window.__QUANTUM_IDENTITY__||{};
  qUpdateSessionClock();
  const events=qRecentReportEvents().map(e=>`<tr><td>${qEscape(new Date(e.at).toLocaleString('fa-IR'))}</td><td>${qEscape(e.type)}</td><td>${qEscape(e.detail)}</td></tr>`).join('');
  const w=window.open('','_blank');
  if(!w){showToast('پنجرهٔ گزارش مسدود شد؛ اجازهٔ بازشدن پنجره را بده.');return}
  w.document.write(`<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><title>گزارش QUANTUM</title><style>body{font-family:Tahoma,Arial,sans-serif;color:#17283b;padding:28px;line-height:1.9}h1{color:#087f91}header{border-bottom:3px solid #13a6b0;padding-bottom:12px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:20px 0}.stats div{border:1px solid #ccd9e5;border-radius:10px;padding:12px}table{width:100%;border-collapse:collapse;font-size:12px}td,th{border:1px solid #ccd9e5;padding:7px;text-align:right}th{background:#eaf4f7}.foot{margin-top:25px;color:#647b8c;font-size:11px}@media print{button{display:none}}
/* QUANTUM 3.7 — vivid laboratory surfaces, stronger hierarchy, and top-to-bottom entry */
.labtile{isolation:isolate;border-color:color-mix(in srgb,var(--tile-accent,var(--blue)) 32%,var(--line));background:linear-gradient(145deg,var(--panel),color-mix(in srgb,var(--panel2) 82%,var(--tile-accent,var(--blue)) 18%));box-shadow:0 14px 34px #020c1b25}
.labtile:before{content:"";position:absolute;z-index:-1;inset:auto -42px -76px auto;width:210px;height:210px;border-radius:50%;background:radial-gradient(circle,var(--tile-glow,#52a8ff35),transparent 68%);pointer-events:none;transition:transform .35s ease,opacity .35s ease}
.labtile:after{content:"";position:absolute;z-index:-1;top:0;right:0;width:4px;height:100%;border-radius:0 18px 18px 0;background:linear-gradient(180deg,var(--tile-accent,var(--blue)),transparent 82%);opacity:.85}
.labtile:hover:before{transform:scale(1.22);opacity:1}
.labtile:nth-child(1){--tile-accent:#44c9ff;--tile-glow:#44c9ff55}
.labtile:nth-child(2){--tile-accent:#b78aff;--tile-glow:#b78aff55}
.labtile:nth-child(3){--tile-accent:#ffb85c;--tile-glow:#ffb85c55}
.labtile:nth-child(4){--tile-accent:#5ee0bf;--tile-glow:#5ee0bf55}
.labtile:nth-child(5){--tile-accent:#ff8fa8;--tile-glow:#ff8fa855}
.labtile:nth-child(6){--tile-accent:#75a7ff;--tile-glow:#75a7ff55}
.labtile:nth-child(7){--tile-accent:#53d7d0;--tile-glow:#53d7d055}
.labtile:nth-child(8){--tile-accent:#f6b96a;--tile-glow:#f6b96a55}
.labtile:nth-child(9){--tile-accent:#ff8c70;--tile-glow:#ff8c7055}
.labtile:nth-child(10){--tile-accent:#9aabff;--tile-glow:#9aabff55}
.labtile .emoji{border:1px solid color-mix(in srgb,var(--tile-accent,var(--blue)) 48%,transparent);background:linear-gradient(145deg,color-mix(in srgb,var(--tile-accent,var(--blue)) 25%,var(--panel2)),var(--panel3));color:var(--txt);box-shadow:0 8px 22px var(--tile-glow,#52a8ff22),inset 0 1px 0 #ffffff20}
.labtile h3{font-size:clamp(16px,1.45vw,19px);font-weight:850;letter-spacing:-.15px}
.labtile p{font-size:13px;line-height:2.05}
.labtile .tag{font-size:10px;font-weight:750;color:var(--tile-accent,var(--cyan));border-color:color-mix(in srgb,var(--tile-accent,var(--cyan)) 40%,var(--line));background:color-mix(in srgb,var(--tile-accent,var(--cyan)) 9%,transparent)}
.labtile .tile-hint{font-size:12px;font-weight:700}
#content[data-lab="buoyancy"]{--lab-accent:#45c9f4;--lab-glow:#45c9f433}
#content[data-lab="pendulum"]{--lab-accent:#b78aff;--lab-glow:#b78aff33}
#content[data-lab="rocket"]{--lab-accent:#ffb45e;--lab-glow:#ffb45e33}
#content[data-lab="ohm"]{--lab-accent:#59dfbd;--lab-glow:#59dfbd33}
#content[data-lab="optics"]{--lab-accent:#ff8fa8;--lab-glow:#ff8fa833}
#content[data-lab="energy"]{--lab-accent:#78aaff;--lab-glow:#78aaff33}
#content[data-lab="waves"]{--lab-accent:#52d6ce;--lab-glow:#52d6ce33}
#content[data-lab="incline"]{--lab-accent:#f6b96a;--lab-glow:#f6b96a33}
#content[data-lab="thermal"]{--lab-accent:#ff8b70;--lab-glow:#ff8b7033}
#content[data-lab="orbit"]{--lab-accent:#a7a9ff;--lab-glow:#a7a9ff33}
#content[data-lab] .workbench{border:1px solid color-mix(in srgb,var(--lab-accent) 42%,var(--line));border-radius:24px;background:linear-gradient(145deg,var(--panel),color-mix(in srgb,var(--panel2) 94%,var(--lab-accent) 6%));box-shadow:0 22px 55px #0003,0 0 34px var(--lab-glow);overflow:hidden}
#content[data-lab] .workhead{background:linear-gradient(110deg,color-mix(in srgb,var(--lab-accent) 15%,var(--panel)),var(--panel2));border-bottom:1px solid color-mix(in srgb,var(--lab-accent) 35%,var(--line));padding:20px 22px}
#content[data-lab] .workhead h2{font-size:clamp(19px,2vw,23px);font-weight:900;line-height:1.7;border-right:4px solid var(--lab-accent);padding-right:12px}
#content[data-lab] .workhead p{font-size:13px;line-height:2;color:var(--muted)}
#content[data-lab] .sim-status{font-size:11px;font-weight:800;border-color:color-mix(in srgb,var(--lab-accent) 40%,var(--line));background:color-mix(in srgb,var(--lab-accent) 9%,var(--panel2));color:var(--txt)}
#content[data-lab] .ghost{font-size:12px;font-weight:800}
#content[data-lab] .scene{padding:19px}
#content[data-lab] .scene canvas{border:1px solid color-mix(in srgb,var(--lab-accent) 38%,var(--line));border-radius:18px;box-shadow:inset 0 0 35px var(--lab-glow),0 12px 26px #0002;background:radial-gradient(ellipse at 50% 20%,color-mix(in srgb,var(--lab-accent) 24%,#14304d),#09182c 76%)}
#content[data-lab] .webgl-scene{background:radial-gradient(ellipse at 50% 20%,#245a78,#081a2f 76%)}
#content[data-lab] .controlside{background:linear-gradient(165deg,color-mix(in srgb,var(--lab-accent) 7%,var(--panel2)),var(--panel));padding:21px;border-right:1px solid color-mix(in srgb,var(--lab-accent) 26%,var(--line))}
#content[data-lab] .controlside h3{font-size:16px;font-weight:900;margin-bottom:16px;display:flex;align-items:center;gap:9px}
#content[data-lab] .controlside h3:before{content:"";width:9px;height:9px;border-radius:3px;background:var(--lab-accent);box-shadow:0 0 14px var(--lab-accent)}
#content[data-lab] .control label{font-size:12px;line-height:1.9;font-weight:700;color:var(--txt)}
#content[data-lab] .control output{color:var(--lab-accent);font-size:13px;font-weight:900;font-variant-numeric:tabular-nums}
#content[data-lab] input[type=range]{accent-color:var(--lab-accent);height:8px}
#content[data-lab] .metric{background:linear-gradient(145deg,color-mix(in srgb,var(--lab-accent) 9%,var(--panel3)),var(--panel2));border-color:color-mix(in srgb,var(--lab-accent) 28%,var(--line));box-shadow:inset 0 1px 0 #ffffff12}
#content[data-lab] .metric small{font-size:11px;font-weight:750;color:var(--muted)}
#content[data-lab] .metric b{font-size:17px;font-weight:900;color:var(--lab-accent);font-variant-numeric:tabular-nums}
#content[data-lab] .formula{border:1px solid color-mix(in srgb,var(--lab-accent) 36%,var(--line));background:linear-gradient(135deg,color-mix(in srgb,var(--lab-accent) 13%,var(--panel3)),var(--panel2));color:var(--lab-accent);font-size:15px;font-weight:900;padding:14px;box-shadow:inset 0 1px 0 #ffffff12}
#content[data-lab] .toolbar{gap:9px;margin-top:17px}
#content[data-lab] .toolbar button{border-radius:13px;font-size:12px;font-weight:850;min-height:46px}
#content[data-lab] .toolbar .primary{box-shadow:0 8px 22px var(--lab-glow)}
#content[data-lab] .chartbox{height:170px;margin-top:16px}
#content[data-lab] .chartbox canvas{border:1px solid color-mix(in srgb,var(--lab-accent) 28%,var(--line));border-radius:14px;background:linear-gradient(180deg,var(--panel2),color-mix(in srgb,var(--lab-accent) 5%,var(--panel2)))}
#content[data-lab] .scientific{margin-top:0;padding:18px 21px;border:1px solid color-mix(in srgb,var(--lab-accent) 28%,var(--line));border-top:0;border-radius:0 0 18px 18px;background:linear-gradient(110deg,color-mix(in srgb,var(--lab-accent) 8%,var(--panel)),var(--panel2));font-size:12px;line-height:2.2;color:var(--muted)}
#content[data-lab] .scientific b{color:var(--txt);font-size:13px}
#content[data-lab] .scientific .muted{color:var(--muted)}
@keyframes qRevealDown{0%{clip-path:inset(0 0 100% 0 round 22px);opacity:.45;transform:translateY(-7px)}100%{clip-path:inset(0 0 0 0 round 22px);opacity:1;transform:translateY(0)}}
#content[data-lab] .workbench.q-reveal-down{transform-origin:top center;animation:qRevealDown .68s cubic-bezier(.2,.78,.2,1) both}
@media(max-width:700px){
 #content[data-lab] .workhead{padding:15px 15px;gap:9px}
 #content[data-lab] .workhead h2{font-size:18px}
 #content[data-lab] .workhead p{font-size:12px}
 #content[data-lab] .scene{padding:12px}
 #content[data-lab] .controlside{padding:15px;border-right:0;border-top:1px solid color-mix(in srgb,var(--lab-accent) 28%,var(--line))}
 #content[data-lab] .metric b{font-size:15px}
 #content[data-lab] .chartbox{height:145px}
 #content[data-lab] .scientific{padding:14px 15px;font-size:11px}
 .labtile p{font-size:12px}
}
@media(prefers-reduced-motion:reduce){#content[data-lab] .workbench.q-reveal-down{animation:none!important}}
</style><header>${window.qMarkFile?window.qMarkFile(64):''}<h1>گزارش فعالیت آزمایشگاه QUANTUM</h1><div>تاریخ تهیه: ${qEscape(now)}</div><div>کاربر: ${qEscape(identity.fullName||identity.displayName||'هویت مدرسه متصل نیست')}</div><div>کلاس: ${qEscape(identity.className||'—')} | پایه: ${qEscape(identity.grade||'—')}</div></header><div class="stats"><div>زمان استفاده: <b>${qEscape(qFmt(qActivity.seconds))}</b></div><div>آزمایش‌های بازشده: <b>${qActivity.labs}</b></div><div>اندازه‌گیری‌ها: <b>${qActivity.measures}</b></div></div><h2>رویدادهای اخیر</h2><table><thead><tr><th>زمان</th><th>نوع فعالیت</th><th>جزئیات</th></tr></thead><tbody>${events||'<tr><td colspan="3">رویدادی ثبت نشده است.</td></tr>'}</tbody></table><p class="foot">این گزارش از داده‌های محلی همین مرورگر ساخته شده و جایگزین گزارش رسمی سامانهٔ مدرسه نیست. Created by Mohammad Taha Ramezani · QUANTUM</p><script>window.onload=()=>setTimeout(()=>window.print(),300)<\/script></html>`);
  w.document.close();
  showToast('گزارش آماده شد؛ در پنجرهٔ چاپ گزینهٔ ذخیره به‌صورت PDF را انتخاب کن.');
}

function qEvent(type,detail){qActivity.events.push({at:new Date().toISOString(),type,detail});if(qActivity.events.length>250)qActivity.events=qActivity.events.slice(-250);qSave()}
function qUpdateSessionClock(){qActivity.seconds=Math.max(0,Math.floor((Date.now()-qSessionStart)/1000));const el=$('sessionTime');if(el)el.textContent=qFmt(qActivity.seconds);return qActivity.seconds}
function qStartUsageSession(){qSessionStart=Date.now();qActivity.seconds=0;qSave();qUpdateSessionClock()}
setInterval(()=>{qUpdateSessionClock();qSave()},1000);
function qFmt(s){let h=Math.floor(s/3600),m=Math.floor((s%3600)/60),sec=s%60;return h?`${h} ساعت و ${m} دقیقه`:`${m} دقیقه و ${sec} ثانیه`}
function qProfile(){const studentId=window.__QUANTUM_IDENTITY__,staffId=window.__QUANTUM_SPECIAL_IDENTITY__,id=qCurrentRole==='student'?studentId:staffId;const roleLabel={teacher:'دبیر',admin:'مدیر',creator:'سازنده'}[qCurrentRole]||'دانش‌آموز';if(id){$('profileName').textContent=id.fullName||id.displayName||'کاربر تأییدشده';$('profileMeta').textContent=[id.grade,id.className,roleLabel].filter(Boolean).join(' · ')}else{$('profileName').textContent='دانش‌آموز';$('profileMeta').textContent='هویت مدرسه هنوز متصل نشده'}$('profileChip').title=id?'اطلاعات هویتی تأییدشده از سرویس مدرسه':'هویت واقعی فقط پس از اتصال SSO مدرسه نمایش داده می‌شود';qUpdateNotice()}
function qOpenRole(){ $('roleModal').classList.remove('hidden');$('rolePassword').value='';$('roleUsername').value='';$('roleAuthHint').textContent=qAuthEndpoint?'اطلاعات ورود فقط به سرویس احراز هویت مدرسه ارسال می‌شود.':'اتصال احراز هویت هنوز پیکربندی نشده است؛ رمز عبور را وارد نکنید. ابتدا مدرسه باید endpoint امن را متصل کند.'}
document.querySelectorAll('.role-choice').forEach(b=>b.onclick=()=>{document.querySelectorAll('.role-choice').forEach(x=>x.classList.toggle('active',x===b));qSpecialRole=b.dataset.role});
$('roleBtn').onclick=qOpenRole;$('roleModalClose').onclick=()=>$('roleModal').classList.add('hidden');
$('rolePreviewBtn').onclick=()=>{ $('roleModal').classList.add('hidden'); qRenderRolePreview(qSpecialRole); };
$('roleStudentBtn').onclick=()=>{$('roleModal').classList.add('hidden');qCurrentRole='student';delete window.__QUANTUM_SPECIAL_IDENTITY__;currentPage='home';render();qProfile()};
$('roleAuthForm').onsubmit=async e=>{e.preventDefault();if(!qAuthEndpoint){$('roleAuthHint').textContent='ورود انجام نشد: سرویس احراز هویت مدرسه هنوز متصل نشده است. هیچ رمز یا حساب آزمایشی پذیرفته نمی‌شود.';return}
 const btn=$('roleAuthForm').querySelector('button[type=submit]');btn.disabled=true;btn.textContent='در حال بررسی...';
 try{const res=await fetch(qAuthEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify({username:$('roleUsername').value,password:$('rolePassword').value,requestedRole:qSpecialRole})});if(!res.ok)throw new Error('احراز هویت ناموفق بود');const data=await res.json();if(data.role!==qSpecialRole||!data.authorized)throw new Error('مجوز این نقش تأیید نشد');qCurrentRole=qSpecialRole;$('roleModal').classList.add('hidden');renderRolePanel(data)}catch(err){$('roleAuthHint').textContent=err.message||'خطا در اتصال به سرویس مدرسه'}finally{$('rolePassword').value='';btn.disabled=false;btn.textContent='بررسی هویت و ورود'}};
function qEscape(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const QROLE_PREVIEWS={
 teacher:{title:'پنل دبیر',label:'TEACHER WORKSPACE',lead:'محیط اختصاصی دبیر برای مدیریت آموزش، تکالیف، ارزشیابی و پیگیری فعالیت آزمایشگاهی کلاس‌های مجاز.',access:'دسترسی آموزشی',icon:'🎓',items:[
  ['📚','کلاس‌ها و گروه‌های آموزشی','مشاهده کلاس‌های تخصیص‌یافته، فهرست دانش‌آموزان و اطلاعات آموزشی مجاز.'],
  ['📝','تکالیف و مأموریت‌های آزمایشگاهی','ساخت تکلیف، انتخاب آزمایش، تعیین مهلت و بررسی پاسخ‌های ثبت‌شده.'],
  ['📊','ارزشیابی و نمره‌دهی','بررسی نتایج، ثبت بازخورد و ارزیابی عملکرد بر اساس معیارهای آموزشی.'],
  ['🧪','پیشرفت آزمایش‌ها','مشاهده تلاش‌ها، اندازه‌گیری‌ها و گزارش هر دانش‌آموز در آزمایش‌های مجاز.'],
  ['🟢','حضور و فعالیت آنلاین','مشاهده وضعیت حضور و نشست‌های فعال، فقط در صورت ارائه سرویس معتبر مدرسه.'],
  ['📈','گزارش کلاس','گزارش هفتگی و ماهانه از تکالیف، مشارکت و پیشرفت آموزشی کلاس‌ها.']
 ]},
 admin:{title:'پنل مدیریت مدرسه',label:'SCHOOL ADMINISTRATION',lead:'محیط نظارتی و مدیریتی مدرسه برای مدیریت کاربران، کلاس‌ها، سیاست‌های دسترسی و سلامت سامانه.',access:'دسترسی مدیریتی',icon:'🛡️',items:[
  ['👥','کاربران و کلاس‌ها','مدیریت حساب‌های مجاز، گروه‌بندی کلاس‌ها و انتساب دانش‌آموزان و دبیران.'],
  ['🛡️','نقش‌ها و مجوزها','تخصیص و بازبینی دسترسی‌ها؛ مجوز نهایی باید در سرور مدرسه کنترل شود.'],
  ['🏫','ساختار آموزشی','مدیریت پایه‌ها، کلاس‌ها، سال تحصیلی و ارتباط کاربران با ساختار مدرسه.'],
  ['📑','گزارش‌های مدیریتی','نمای کلی فعالیت آزمایشگاه، گزارش‌های دوره‌ای و خروجی‌های مدیریتی.'],
  ['🧾','گزارش رویدادها و ممیزی','ردیابی ورودها و تغییرات حساس مدیریتی با ثبت رویداد قابل‌اعتماد سمت سرور.'],
  ['📡','وضعیت سرویس و کاربران آنلاین','پایش سلامت API، اتصال پایگاه داده و نشست‌های فعال در صورت پشتیبانی زیرساخت.']
 ]},
 creator:{title:'پنل سازندهٔ QUANTUM',label:'CREATOR & CONTENT ENGINEERING',lead:'محیط تخصصی مدیریت محتوای علمی، کیفیت شبیه‌سازی‌ها، نسخه‌ها و کنترل فنی تجربهٔ آزمایشگاه.',access:'دسترسی فنی و محتوایی',icon:'⚛️',items:[
  ['⚛️','کتابخانهٔ آزمایش‌ها','مدیریت فهرست آزمایش‌ها، سناریوها، راهنماها و محتوای آموزشی هر آزمایش.'],
  ['🧪','بازبینی علمی و فرمول‌ها','بررسی واحدها، فرض‌ها، بازهٔ پارامترها، صحت محاسبات و نمودارها.'],
  ['🧩','موتور شبیه‌سازی','مدیریت اجزای تعاملی، مدل‌های دوبعدی و سه‌بعدی و رفتار کنترل‌ها.'],
  ['📱','رابط کاربری و سازگاری','کنترل کیفیت نمایش موبایل، چیدمان ابزارها، دسترس‌پذیری و پوسته‌ها.'],
  ['🗂️','نسخه‌ها و انتشار محتوا','آماده‌سازی نسخه، ثبت تغییرات، بررسی نهایی و تحویل برای انتشار.'],
  ['🛠️','پایش فنی و خطایابی','بررسی خطاهای ثبت‌شده، سلامت فایل‌ها و گزارش مشکلات؛ بدون دسترسی به اسرار سرور.']
 ]}
};
function qRenderRolePreview(role){
 const spec=QROLE_PREVIEWS[role];
 if(!spec){showToast('نقش انتخاب‌شده معتبر نیست.');return}
 qSpecialRole=role;
 const roleName={teacher:'دبیر',admin:'مدیر',creator:'سازنده'}[role];
 const cards=spec.items.map(([icon,title,desc])=>`<article class="role-feature role-preview-card"><div class="role-feature-top"><span class="role-feature-icon" aria-hidden="true">${icon}</span><h3>${title}</h3></div><p>${desc}</p><span class="feature-source">پس از اتصال سرویس مربوط فعال می‌شود</span></article>`).join('');
 currentPage='rolePreview';
 $('pageTitle').textContent=spec.title+' | پیش‌نمایش';
 $('pageSub').textContent='نمایش امکانات برنامه‌ریزی‌شدهٔ این نقش؛ این صفحه به‌تنهایی مجوز ورود یا اجرای عملیات ایجاد نمی‌کند.';
 $('content').innerHTML=`<section class="role-preview-hero ${role}"><header class="role-preview-head"><div><div class="eyebrow">${spec.label} · PREVIEW MODE</div><h2>${spec.icon} ${spec.title}</h2><p>${spec.lead}</p></div><span class="role-status-pill"><i></i> پیش‌نمایش؛ اتصال مدرسه برقرار نیست</span></header><div class="role-preview-body"><div class="role-access-strip"><div class="role-access-item"><small>نوع پنل</small><b>${roleName}</b></div><div class="role-access-item"><small>دامنهٔ دسترسی</small><b>${spec.access}</b></div><div class="role-access-item"><small>وضعیت فعلی</small><b>فقط مشاهدهٔ امکانات</b></div></div><div class="role-preview-note"><span aria-hidden="true">🔒</span><div><b>این بخش اکنون فقط برای آشنایی با امکانات قابل مشاهده است.</b><p>پس از اتصال SSO، ورود هر فرد با هویت مدرسه بررسی می‌شود. برای فعال‌شدن عملیات، فهرست‌ها و گزارش‌های واقعی، API و مجوزهای سمت سرور همان بخش نیز باید توسط مسئول فنی متصل شوند. هیچ داده یا حساب آزمایشی در این پیش‌نمایش نمایش داده نمی‌شود.</p></div></div><div class="section"><div><h2>امکانات این پنل</h2><p>قابلیت‌هایی که در محیط اختصاصی نقش قرار می‌گیرند.</p></div></div><div class="role-feature-grid">${cards}</div><div class="role-preview-actions"><button class="primary" id="previewBackToRoles">بازگشت به انتخاب سه نقش</button><button class="secondary" id="previewBackStudent">بازگشت به فضای دانش‌آموز</button></div></div></section>`;
 $('previewBackToRoles').onclick=()=>qOpenRole();
 $('previewBackStudent').onclick=()=>{qCurrentRole='student';delete window.__QUANTUM_SPECIAL_IDENTITY__;currentPage='home';render();qProfile()};
}

function renderRolePanel(data){
 const spec=QROLE_PREVIEWS[qCurrentRole];
 if(!spec){showToast('نقش معتبر نیست.');return}
 const displayName=qEscape(data.displayName||'کاربر تأییدشده');
 window.__QUANTUM_SPECIAL_IDENTITY__={fullName:String(data.displayName||'کاربر تأییدشده'),role:qCurrentRole};
 qProfile();
 const roleName={teacher:'دبیر',admin:'مدیر',creator:'سازنده'}[qCurrentRole];
 const cards=spec.items.map(([icon,title,desc])=>`<article class="role-feature"><div class="role-feature-top"><span class="role-feature-icon" aria-hidden="true">${icon}</span><h3>${title}</h3></div><p>${desc}</p><span class="feature-source">نیازمند اتصال API مجاز مدرسه</span></article>`).join('');
 currentPage='role';
 $('pageTitle').textContent=spec.title;
 $('pageSub').textContent=spec.lead;
 $('content').innerHTML=`<section class="role-console ${qCurrentRole}"><header class="role-console-head"><div><div class="eyebrow">${spec.label}</div><h2>${spec.title}</h2><p>خوش آمدی، ${displayName}. هویت و نقش «${roleName}» توسط سرویس احراز هویت تأیید شده است.</p></div><div class="role-console-actions"><button class="secondary" id="roleBackStudent">بازگشت به فضای دانش‌آموز</button></div></header><div class="role-console-body"><div class="role-access-strip"><div class="role-access-item"><small>کاربر واردشده</small><b>${displayName}</b></div><div class="role-access-item"><small>نقش تأییدشده</small><b>${roleName}</b></div><div class="role-access-item"><small>دامنهٔ دسترسی</small><b>${spec.access}</b></div></div><div class="section"><div><h2>ابزارها و اختیارات این پنل</h2><p>هر قابلیت فقط با مجوز معتبر و دادهٔ واقعی مدرسه فعال می‌شود.</p></div></div><div class="role-feature-grid">${cards}</div><div class="note" style="margin-top:16px"><b>مرز اتصال:</b> ورود موفق از طریق SSO هویت و نقش را تأیید می‌کند؛ اما SSO به‌تنهایی همهٔ امکانات را فعال نمی‌کند. برای هر بخش باید API و مجوز سمت سرور مدرسه نیز متصل باشد تا فهرست‌ها، آمار، عملیات، گزارش‌ها و وضعیت آنلاین واقعی نمایش داده شوند. هیچ دانش‌آموز، گزارش یا وضعیت آنلاین ساختگی نمایش داده نمی‌شود.</div></div></section>`;
 $('roleBackStudent').onclick=()=>{qCurrentRole='student';delete window.__QUANTUM_SPECIAL_IDENTITY__;currentPage='home';render();qProfile()};
}
const daily=['هر اندازه‌گیری، یک قدم به کشف حقیقت نزدیک‌تر است.','کنجکاوی، آغاز هر کشف بزرگ علمی است.','اشتباه در آزمایش پایان راه نیست؛ فرصتی برای یادگیری است.','جهان را فقط تماشا نکن؛ آن را اندازه بگیر و بفهم.','سؤال خوب، نیمی از مسیر یک کشف علمی است.','علم از جایی آغاز می‌شود که مشاهده را جدی بگیری.','امروز چیزی را آزمایش کن که دیروز فقط درباره‌اش خوانده‌ای.'];
function showToast(t){$('toast').textContent=t;$('toast').classList.remove('hidden');setTimeout(()=>$('toast').classList.add('hidden'),2500)}
function modal(title,text){$('modalTitle').textContent=title;$('modalText').textContent=text;$('modal').classList.remove('hidden')}$('modalClose').onclick=$('modalOk').onclick=()=>$('modal').classList.add('hidden');
function applyTheme(){document.documentElement.dataset.theme=theme;$('themeBtn').textContent=theme==='dark'?'☼ پوسته روشن':'☾ پوسته تیره';try{localStorage.setItem(Q_THEME_KEY,theme)}catch{}const meta=document.querySelector('meta[name=theme-color]');if(meta)meta.content=theme==='dark'?'#060e1d':'#f1f6fc'}$('themeBtn').onclick=()=>{theme=theme==='dark'?'light':'dark';applyTheme();if(currentPage==='lab')renderLab(currentLab);else render()};applyTheme();
$('langBtn').onclick=()=>showToast('نسخه فارسی فعال است؛ بسته ترجمه انگلیسی باید در مرحله بعد تکمیل شود.');
$('identityBtn').onclick=()=>modal('اتصال حساب مدرسه','این نسخه هنوز به SSO مدرسه متصل نیست. تیم فنی مدرسه باید آداپتور ورود یکپارچه را متصل کند. هیچ نام کاربری یا رمز عبوری در این فایل ذخیره نمی‌شود.');
function render(){qProfile();document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===currentPage));const titles={home:'داشبورد کوانتوم',labs:'آزمایشگاه‌های تعاملی',tasks:'تکالیف من',progress:'گزارش پیشرفت',contact:'ارتباط با سازنده'};const subs={home:'نمای کلی فضای یادگیری کوانتوم را ببین. از اینجا می‌توانی وارد آزمایش‌ها شوی، پدیده‌ها را بررسی کنی و یادگیری خودت را دنبال کنی.',labs:'آزمایش موردنظرت را انتخاب کن، متغیرهای علمی را تغییر بده و اثر آن‌ها را در محیط شبیه‌سازی مشاهده کن. هر آزمایش راهنمای علمی و ابزار اندازه‌گیری مخصوص خود را دارد.',tasks:'در این بخش تکالیفی نمایش داده می‌شوند که دبیر از طریق سامانه مدرسه برایت ثبت کرده باشد. تا زمان اتصال سامانه، تکلیف ساختگی نمایش داده نمی‌شود.',progress:'در این بخش می‌توانی گزارش فعالیت و روند پیشرفتت را دنبال کنی. آمار واقعی پس از اتصال اطلاعات به سامانه مدرسه نمایش داده خواهد شد.',contact:'راه‌های ارتباطی رسمی برای پیشنهادها، گزارش خطا و پیگیری توسعهٔ کوانتوم.'};$('pageTitle').textContent=titles[currentPage];$('pageSub').textContent=subs[currentPage];let html='';if(currentPage==='home')html=homePage();if(currentPage==='labs')html=labsPage();if(currentPage==='tasks')html=tasksPage();if(currentPage==='progress')html=progressPage();if(currentPage==='contact')html=contactPage();$('content').removeAttribute('data-lab');$('content').innerHTML=html;const contentRoot=$('content');contentRoot.classList.remove('q-page-enter');void contentRoot.offsetWidth;contentRoot.classList.add('q-page-enter');bindLabTiles();if(currentPage==='tasks'){const rb=$('refreshTasksBtn');if(rb)rb.onclick=qLoadTasks;}}

// QUANTUM 3.5 — visible integration status, school task API contract and useful local exports.
function qApiBase(){return (window.QUANTUM_CONFIG&&window.QUANTUM_CONFIG.apiBase)||''}
function qNotice(message,kind='info'){
 const el=$('globalNotice'); if(!el)return;
 el.className='global-notice '+kind; el.innerHTML='<div class="notice-icon">'+(kind==='warning'?'⚠':kind==='success'?'✓':'ℹ')+'</div><div><b>'+qEscape(kind==='warning'?'نیازمند اتصال مدرسه':kind==='success'?'وضعیت اتصال':'اطلاعیهٔ کوانتوم')+'</b><p>'+qEscape(message)+'</p></div>';
}
function qUpdateNotice(){
 const id=window.__QUANTUM_IDENTITY__;
 if(id && (id.fullName||id.displayName)){
   qNotice('هویت شما از نشست مدرسه دریافت شده است. اطلاعات نمایشی از حساب مدرسه می‌آید.','success');
 } else {
   qNotice('این نسخه هنوز به نشست ورود مدرسه متصل نشده است. پس از اتصال SSO، نام، نام خانوادگی، پایه و کلاس دانش‌آموز به‌صورت خودکار نمایش داده می‌شود.','warning');
 }
}
async function qFetchSchool(path, options={}){
 const base=qApiBase();
 if(!base) throw new Error('اتصال API مدرسه هنوز در تنظیمات QUANTUM قرار نگرفته است.');
 const url=base.replace(/\/$/,'')+'/'+String(path).replace(/^\//,'');
 const response=await fetch(url,{credentials:'include',headers:{'Accept':'application/json','Content-Type':'application/json',...(options.headers||{})},...options});
 if(!response.ok) throw new Error('دریافت اطلاعات از مدرسه ناموفق بود ('+response.status+').');
 return response.status===204?null:response.json();
}
function tasksPage(){
 return `<section class="task-hero"><div><span class="eyebrow">SCHOOL ASSIGNMENTS</span><h2>تکالیف و مأموریت‌های آزمایشگاهی</h2><p>تکالیف ابلاغ‌شده از طرف دبیر، مهلت انجام، وضعیت تحویل و بازخورد در این قسمت نمایش داده می‌شود.</p></div><button class="primary" id="refreshTasksBtn">↻ دریافت تکالیف</button></section>
 <div id="taskConnection" class="global-notice warning"><div class="notice-icon">⚠</div><div><b>در انتظار اتصال سامانهٔ تکالیف مدرسه</b><p>پس از معرفی API توسط مسئول فنی، تکالیف واقعی اینجا بارگذاری می‌شوند. تا آن زمان هیچ تکلیف یا نمرهٔ ساختگی نمایش داده نمی‌شود.</p></div></div>
 <section class="task-grid" id="taskList"><article class="task-empty"><div class="task-empty-icon">📝</div><h3>هنوز تکلیفی دریافت نشده</h3><p>برای دریافت تکالیف، اتصال امن به سامانهٔ مدرسه لازم است.</p></article></section>`;
}
async function qLoadTasks(){
 const box=$('taskList'), status=$('taskConnection'), btn=$('refreshTasksBtn');
 if(!box)return;
 if(btn){btn.disabled=true;btn.textContent='در حال دریافت…'}
 try{
   const data=await qFetchSchool('/quantum/v1/student/assignments');
   const items=Array.isArray(data)?data:(data&&data.items)||[];
   status.className='global-notice success';status.innerHTML='<div class="notice-icon">✓</div><div><b>اتصال تکالیف برقرار است</b><p>'+items.length+' تکلیف از سامانهٔ مدرسه دریافت شد.</p></div>';
   box.innerHTML=items.length?items.map(a=>`<article class="task-card"><div class="task-card-top"><span class="task-state ${qEscape(a.status||'assigned')}">${qEscape(a.statusLabel||a.status||'ابلاغ‌شده')}</span><small>${qEscape(a.dueAt||'بدون مهلت ثبت‌شده')}</small></div><h3>${qEscape(a.title||'تکلیف آزمایشگاهی')}</h3><p>${qEscape(a.description||'')}</p><div class="task-meta"><span>آزمایش: ${qEscape(a.labName||'تعیین‌نشده')}</span><span>دبیر: ${qEscape(a.teacherName||'—')}</span></div><button class="secondary" data-task-open="${qEscape(a.id)}">مشاهده و انجام</button></article>`).join(''):'<article class="task-empty"><h3>تکلیف فعالی وجود ندارد</h3><p>در حال حاضر تکلیفی برای حساب شما ثبت نشده است.</p></article>';
   box.querySelectorAll('[data-task-open]').forEach(b=>b.onclick=()=>showToast('مسیر انجام تکلیف باید با صفحهٔ تکلیف سامانهٔ مدرسه تکمیل شود.'));
 }catch(err){status.className='global-notice warning';status.innerHTML='<div class="notice-icon">⚠</div><div><b>اتصال تکالیف برقرار نشد</b><p>'+qEscape(err.message)+'</p></div>'}
 finally{if(btn){btn.disabled=false;btn.textContent='↻ دریافت تکالیف'}}
}
function progressPage(){
 const recent=qRecentReportEvents();
 const recentRows=recent.map(e=>`<tr><td>${qEscape(new Date(e.at).toLocaleString('fa-IR'))}</td><td>${qEscape(e.type)}</td><td>${qEscape(e.detail)}</td></tr>`).join('');
 return `<section class="task-hero"><div><span class="eyebrow">LEARNING ANALYTICS</span><h2>گزارش پیشرفت و خروجی‌ها</h2><p>در هر دریافت، فقط ۳۰ رویداد آخر نمایش داده و صادر می‌شود؛ گزارش رسمی مدرسه پس از اتصال سرور فعال می‌شود.</p></div></section>
 <div class="report-grid"><article class="report-card"><small>آزمایش‌های بازشده در این دستگاه</small><strong>${qActivity.labs}</strong></article><article class="report-card"><small>اندازه‌گیری‌های ثبت‌شده</small><strong>${qActivity.measures}</strong></article><article class="report-card"><small>رویدادهای گزارش‌شده (حداکثر ۳۰)</small><strong>${recent.length}</strong></article><article class="report-card"><small>زمان این نوبت استفاده</small><strong>${qFmt(qActivity.seconds)}</strong></article></div>
 <section class="export-panel"><h3>مرکز دریافت گزارش</h3><p>خروجی CSV و PDF فقط شامل ۳۰ رویداد آخر است. رکوردهای جدید جایگزین گزارش‌های قدیمی‌تر در خروجی می‌شوند.</p><div class="actions"><button class="primary" onclick="exportQuantumCSV()">⇩ دریافت گزارش CSV</button><button class="secondary" onclick="exportQuantumPDF()">▤ ساخت گزارش PDF</button></div><div class="note">این خروجی‌ها گزارش محلی‌اند؛ برای گزارش رسمی مدرسه، نمره، رتبه‌بندی و مقایسهٔ کلاس باید داده‌ها از پایگاه دادهٔ مدرسه دریافت شوند.</div></section>
 <section class="export-panel q-recent-report"><h3>۳۰ رویداد آخر</h3><div class="q-report-table-wrap"><table><thead><tr><th>زمان</th><th>فعالیت</th><th>جزئیات</th></tr></thead><tbody>${recentRows||'<tr><td colspan="3">هنوز رویدادی ثبت نشده است.</td></tr>'}</tbody></table></div></section>`;
}

function contactPage(){return `
<section class="q-contact-hero"><div class="q-contact-orbit">✦</div><div class="eyebrow">QUANTUM · CREATOR CONNECTION</div><h2>ارتباط با سازنده</h2><p>برای پیشنهاد، گزارش خطا، همکاری یا پیگیری توسعهٔ کوانتوم از راه‌های ارتباطی زیر استفاده کن.</p></section>
<section class="q-contact-grid">
 <article class="q-contact-card q-contact-email"><div class="q-contact-icon">✉</div><div class="q-contact-label">EMAIL · ایمیل</div><h3>ارتباط از طریق ایمیل</h3><button class="q-contact-value q-contact-copy-value" type="button" onclick="qCopyContact('email')" dir="ltr" aria-label="کپی ایمیل mahyarma18@gmail.com">mahyarma18@gmail.com</button><small class="q-copy-hint">برای کپی، روی آدرس بزن.</small><small class="q-copy-status" id="copyStatus-email" aria-live="polite"></small><a class="q-contact-open" href="mailto:mahyarma18@gmail.com">ارسال ایمیل ↗</a></article>
 <article class="q-contact-card q-contact-telegram"><div class="q-contact-icon">➤</div><div class="q-contact-label">TELEGRAM · تلگرام</div><h3>ارتباط در تلگرام</h3><button class="q-contact-value q-contact-copy-value" type="button" onclick="qCopyContact('telegram')" dir="ltr" aria-label="کپی آیدی تلگرام T_Ramezani2010">@T_Ramezani2010</button><small class="q-copy-hint">برای کپی، روی آیدی بزن.</small><small class="q-copy-status" id="copyStatus-telegram" aria-live="polite"></small><a class="q-contact-open" href="https://t.me/T_Ramezani2010" target="_blank" rel="noopener noreferrer">بازکردن تلگرام ↗</a></article>
</section>
<div class="q-contact-footnote">QUANTUM · Created by Mohammad Taha Ramezani</div>`}
async function qCopyContact(kind){
 const value=kind==='email'?'mahyarma18@gmail.com':kind==='telegram'?'@T_Ramezani2010':'';
 if(!value)return;
 let copied=false;
 try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(value);copied=true}}catch(err){copied=false}
 if(!copied){try{const field=document.createElement('textarea');field.value=value;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();copied=document.execCommand('copy');field.remove()}catch(err){copied=false}}
 const status=$('copyStatus-'+kind);
 if(copied){if(status){status.textContent='✓ کپی شد';status.classList.add('copied')}showToast('کپی شد');}
 else{if(status){status.textContent='کپی خودکار در این مرورگر فعال نیست؛ متن را انتخاب و کپی کن.';status.classList.remove('copied')}showToast('کپی خودکار انجام نشد. متن را دستی کپی کن.')}
}

function homePage(){return `
<section class="q-dashboard-hero">
 <div class="q-hero-orbit q-orbit-one"></div><div class="q-hero-orbit q-orbit-two"></div>
 <div class="q-hero-copy">
  <div class="q-hero-kicker"><span class="q-kicker-dot"></span> QUANTUM · SCIENCE CONTROL CENTER <span class="q-local-pill">نسخهٔ آمادهٔ اجرا روی دستگاه</span></div>
  <h2>از تماشا کردن عبور کن؛ <span>آزمایش کن.</span></h2>
  <p>متغیرها را تغییر بده، پدیده‌ها را در صحنهٔ شبیه‌سازی ببین و نتیجه را با عدد، نمودار و اندازه‌گیری بررسی کن.</p>
  <div class="q-hero-actions"><button class="primary" onclick="go('labs')">ورود به آزمایشگاه‌ها <span>←</span></button><div class="q-hero-fact"><b>${labs.length}</b><small>آزمایش تعاملی</small></div><div class="q-hero-fact"><b>3D + TIME</b><small>فضا و تحلیل زمانی</small></div></div>
 </div>
 <div class="q-hero-visual q-physics-gyro" aria-hidden="true"><div class="q-gyro-axis"></div><div class="q-gyro-ring gyro-x"></div><div class="q-gyro-ring gyro-y"></div><div class="q-gyro-ring gyro-z"></div><div class="q-gyro-hub"><span class="q-hub-wordmark">QUANTUM</span></div><i class="q-gyro-particle p1"></i><i class="q-gyro-particle p2"></i><span class="q-orbit-label label-a">PHYSICS</span><span class="q-orbit-label label-b">MOTION</span><span class="q-orbit-label label-c">ENERGY</span></div>
 <div class="q-hero-bottom"><span>✦ فضای یادگیری و کشف علمی</span><span>حساب مدرسه و داده‌های رسمی پس از اتصال SSO فعال می‌شوند.</span></div>
</section>
<div class="q-dashboard-title"><div><span class="eyebrow">YOUR LAB OVERVIEW</span><h2>نمای کلی آزمایشگاه</h2><p>آمار زیر مربوط به همین مرورگر و این دستگاه است.</p></div><span class="q-status-chip"><i></i> آمادهٔ آزمایش</span></div>
<div class="q-dashboard-stats">
 <div class="q-stat-card stat-primary"><div class="q-stat-icon">⚛</div><small>آزمایش‌های موجود</small><strong>${labs.length}</strong><em>در این بستهٔ کوانتوم</em></div>
 <div class="q-stat-card"><div class="q-stat-icon">◷</div><small>زمان استفاده</small><strong id="sessionTime">۰ دقیقه</strong><em>ثبت محلی روی همین دستگاه</em></div>
 <div class="q-stat-card"><div class="q-stat-icon">◎</div><small>آزمایش‌های بازشده</small><strong>${qActivity.labs}</strong><em>از آغاز استفادهٔ محلی</em></div>
 <div class="q-stat-card"><div class="q-stat-icon">▤</div><small>اندازه‌گیری‌های ثبت‌شده</small><strong>${qActivity.measures}</strong><em>در همین مرورگر</em></div>
</div>
<div class="q-connection-strip"><div class="q-connection-icon">⌁</div><div><b>اتصال حساب مدرسه</b><p>احراز هویت یکپارچه، اطلاعات کلاس و گزارش‌های رسمی پس از اتصال سرویس مدرسه نمایش داده می‌شوند.</p></div><span class="q-connection-state">در انتظار اتصال SSO</span></div>
<div class="q-section-head"><div><span class="eyebrow">PICK YOUR EXPERIMENT</span><h2>شروع سریع آزمایش</h2><p>برای ورود، یکی از محیط‌های منتخب را انتخاب کن.</p></div><button class="secondary" onclick="go('labs')">مشاهدهٔ همهٔ ${labs.length} آزمایش ←</button></div>
<div class="labgrid q-featured-labs">${labs.slice(0,4).map(tile).join('')}</div>
<div class="q-dashboard-foot"><span>هر نتیجه همراه با فرض‌های مدل و واحدهای اندازه‌گیری نمایش داده می‌شود.</span><span>Created for QUANTUM Virtual Laboratory</span></div>
`}

const labEnglishNames={buoyancy:'BUOYANCY & ARCHIMEDES',pendulum:'PENDULUM & OSCILLATION',rocket:'VERTICAL ROCKET MOTION',ohm:'ELECTRIC CIRCUIT & OHM’S LAW',optics:'REFLECTION OF LIGHT',energy:'WORK & ENERGY'};
function tile(l){return `<article class="labtile lab-selectable" role="button" tabindex="0" data-lab="${l.id}" aria-label="ورود به آزمایش ${l.name}"><div class="labtile-icon-stage"><div class="labtile-icon-orbit orbit-a"></div><div class="labtile-icon-orbit orbit-b"></div><div class="emoji">${l.icon}</div></div><div class="labtile-titleblock"><h3>${l.name}</h3><div class="labtile-en" dir="ltr">${labEnglishNames[l.id]||'PHYSICS EXPERIMENT'}</div></div><p>${l.desc}</p><span class="tag">${l.level}</span><div class="tile-hint">برای ورود، آزمایش را انتخاب کن <span>←</span></div></article>`}
function bindLabTiles(){document.querySelectorAll('.lab-selectable').forEach(card=>{const enter=()=>{if(card.classList.contains('selected'))return;card.classList.add('selected');card.setAttribute('aria-pressed','true');const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;setTimeout(()=>openLab(card.dataset.lab),reduced?0:1000)};card.addEventListener('click',enter);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enter()}})})}
function labsPage(){return `<div class="note">${labs.length} آزمایش تعاملی در این بسته قرار دارند. شناوری با صحنه سه‌بعدی WebGL اجرا می‌شود و سایر آزمایش‌ها با مدل‌ها و نمودارهای دوبعدی و تحلیل زمانی کار می‌کنند. ارتقای واقعی هر مدل به تحلیل چندمتغیره نیازمند بازبینی علمی و پیاده‌سازی جداگانه است.</div><div class="labgrid">${labs.map(tile).join('')}</div>`}
function emptyIntegration(title,text){return `<div class="card"><h2>${title}</h2><div class="empty">${text}</div></div>`}
function go(p){if(currentPage==='lab'&&p!=='lab'&&qLabCleanup){try{qLabCleanup()}catch(e){console.warn('Lab cleanup:',e)}qLabCleanup=null;qLabStart=null;qLabPause=null;}currentPage=p;render()}document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>go(b.dataset.page));
function openLab(id){currentLab=id;qActivity.labs++;qEvent('open_lab',id);renderLab(id)}
function renderLab(id){currentPage='lab';document.querySelectorAll('#nav button').forEach(b=>b.classList.remove('active'));let title=labs.find(x=>x.id===id).name;$('pageTitle').textContent=title;$('pageSub').textContent='محیط آزمایش · پارامترها را تغییر بده و نتیجه را مشاهده کن.';let views={buoyancy:buoyancyUI(),pendulum:pendulumUI(),rocket:rocketUI(),ohm:ohmUI(),optics:opticsUI(),energy:energyUI()};$('content').innerHTML=views[id];if(id==='buoyancy')initBuoyancy();if(id==='pendulum')initPendulum();if(id==='rocket')initRocket();if(id==='ohm')initOhm();if(id==='optics')initOptics();if(id==='energy')initEnergy();}
function labFrame(title,desc,canvas,controls,formula,metrics){return `<section class="workbench"><div class="workhead"><div><h2>${title}</h2><p>${desc}</p></div><button class="ghost" onclick="go('labs')">← بازگشت به آزمایشگاه‌ها</button></div><div class="workbody"><div class="scene">${currentLab==="buoyancy" ? '<canvas id="scene3d" class="webgl-scene" aria-label="محیط سه‌بعدی شناوری؛ با ماوس بچرخانید"></canvas><div class="scene-tip">برای چرخاندن مدل، آن را با انگشت بکشید؛ برای بزرگ‌نمایی از دکمه‌های نزدیک‌تر و دورتر استفاده کنید.</div>' : '<canvas id="scene" width="900" height="540" aria-label="صحنه شبیه‌سازی"></canvas>'}<div class="toolbar"><button class="primary" id="resetBtn">بازنشانی آزمایش</button><button class="secondary" id="measureBtn">ثبت اندازه‌گیری</button><button class="secondary" id="exportCsvBtn" onclick="exportQuantumCSV()">خروجی CSV</button><button class="secondary" id="exportPdfBtn" onclick="exportQuantumPDF()">گزارش PDF</button>${currentLab==='rocket'?'<button class="secondary" id="startRocket">شروع صعود</button><button class="secondary" id="pauseRocket">مکث</button>':''}</div><div class="chartbox"><canvas id="chart" width="900" height="240"></canvas></div></div><aside class="controlside"><h3>کنترل آزمایش</h3>${controls}<div class="metrics" id="metrics">${metrics}</div><div class="formula" id="formula">${formula}</div><div class="q-dimension-note"><div class="q-dimension-heading"><span>DIMENSIONAL ANALYSIS</span><b>تحلیل چندمتغیرهٔ آزمایش</b></div><div class="q-dimension-grid"><div><small>محور ۱–۳</small><strong>فضای سه‌بعدی / مدل دیداری</strong></div><div><small>محور ۴</small><strong>زمان و تغییرات پدیده</strong></div><div><small>محور ۵</small><strong>کمیت وابسته و اندازه‌گیری</strong></div></div><p>این برچسب‌ها چارچوب تحلیل را معرفی می‌کنند؛ تعداد ابعاد فیزیکی واقعی هر شبیه‌سازی به متغیرها و معادلات همان آزمایش وابسته است.</p></div></aside></div></section>`}
function range(id,label,min,max,val,step,unit){return `<div class="control"><label for="${id}"><span>${label}</span><output id="${id}Val">${val} ${unit}</output></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-unit="${unit}"></div>`}
function metric(id,label,val){return `<div class="metric"><small>${label}</small><b id="${id}">${val}</b></div>`}
function bindRange(ids,fn){ids.forEach(id=>$(id).addEventListener('input',()=>{let el=$(id);$(id+'Val').textContent=el.value+' '+el.dataset.unit;fn()}))}
function fitCanvas(c){let r=c.getBoundingClientRect(),d=window.devicePixelRatio||1;c.width=Math.max(1,Math.round(r.width*d));c.height=Math.max(1,Math.round(r.height*d));let x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return {x,w:r.width,h:r.height}}
function drawChart(points,label,color='#55d8ce'){let c=$('chart');if(!c)return;let {x,w,h}=fitCanvas(c);x.clearRect(0,0,w,h);x.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--line');for(let i=1;i<4;i++){x.beginPath();x.moveTo(20,h*i/4);x.lineTo(w-10,h*i/4);x.stroke()}if(points.length<2)return;let max=Math.max(1,...points.map(p=>p.y)),min=Math.min(0,...points.map(p=>p.y));x.beginPath();points.forEach((p,i)=>{let px=22+i*(w-42)/(points.length-1),py=h-18-(p.y-min)/(max-min||1)*(h-35);i?x.lineTo(px,py):x.moveTo(px,py)});x.strokeStyle=color;x.lineWidth=2.5;x.stroke();x.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--muted');x.font='11px QInter,Vazirmatn,sans-serif';x.fillText(label,22,15)}
function drawEnergyChart(progress,total){
 const c=$('chart');if(!c)return;const {x,w,h}=fitCanvas(c);x.clearRect(0,0,w,h);const muted=getComputedStyle(document.documentElement).getPropertyValue('--muted').trim()||'#91a9c5',line=getComputedStyle(document.documentElement).getPropertyValue('--line').trim()||'#24415f';
 x.strokeStyle=line;x.lineWidth=1;for(let i=1;i<=4;i++){const y=18+(h-42)*i/4;x.beginPath();x.moveTo(28,y);x.lineTo(w-12,y);x.stroke()}
 const left=32,right=w-18,top=27,bottom=h-25,max=Math.max(total,1)*1.1;const px=i=>left+(right-left)*i/10,py=v=>bottom-(v/max)*(bottom-top);
 function trace(fn,color,width,dash=[]){x.beginPath();for(let i=0;i<=10;i++){const xx=px(i),yy=py(fn(i/10));i?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.strokeStyle=color;x.lineWidth=width;x.setLineDash(dash);x.stroke();x.setLineDash([])}
 trace(t=>total*(1-t),'#f4b85e',2.8);trace(t=>total*t,'#4ccfca',2.8);trace(()=>total,'#e7edf5',1.6,[5,4]);
 const currentX=left+(right-left)*progress;const currentPE=total*(1-progress),currentKE=total*progress;x.fillStyle='#f4b85e';x.beginPath();x.arc(currentX,py(currentPE),4,0,Math.PI*2);x.fill();x.fillStyle='#4ccfca';x.beginPath();x.arc(currentX,py(currentKE),4,0,Math.PI*2);x.fill();
 x.font='10px QInter,Vazirmatn,sans-serif';x.textAlign='center';x.fillStyle=muted;x.fillText('پتانسیل',w*.26,13);x.fillStyle='#4ccfca';x.fillText('جنبشی',w*.50,13);x.fillStyle=muted;x.fillText('کل (ثابت)',w*.76,13);x.fillStyle=muted;x.fillText('شروع مسیر',left,bottom+15);x.fillText('پایان مسیر',right,bottom+15);
}

// Buoyancy: Archimedes model, fully and partially submerged rectangular block.
function buoyancyUI(){
 const controls=`<div class="q-control-group"><span class="q-control-index">01</span><b>ویژگی‌های مایع</b></div>${range('fluid','چگالی مایع',500,1400,1000,10,'kg/m³')}<div class="q-control-group"><span class="q-control-index">02</span><b>ویژگی‌های جسم</b></div>${range('density','چگالی جسم',200,1800,700,10,'kg/m³')}${range('volume','حجم جسم',0.2,2,1,0.1,'L')}<div class="q-control-group"><span class="q-control-index">03</span><b>شرایط محیط</b></div>${range('gravity','شتاب گرانش',1,15,9.81,0.01,'m/s²')}`;
 const metrics=metric('buoy','نیروی شناوری','—')+metric('weight','وزن جسم','—')+metric('apparent','وزن ظاهری W−Fᵦ','—')+metric('displaced','حجم جابه‌جا‌شده','—')+metric('fraction','درصد فرورفتگی','—')+metric('bodyMass','جرم جسم','—')+metric('densityRatio','نسبت چگالی جسم به مایع','—')+metric('stateMetric','وضعیت جسم','—');
 return labFrame('شناوری پیشرفته | اصل ارشمیدس','چگالی مایع، چگالی جسم، حجم و گرانش را تغییر بده؛ سطح مایع، میزان فرورفتگی و نیروهای وارد بر جسم را در مدل سه‌بعدی بررسی کن.',null,controls,'Fᵦ = ρمایع × g × Vجابه‌جا‌شده',metrics)+`<div class="scientific q-buoyancy-science" id="science"><b>مدل علمی:</b> نیروی شناوری برابر وزن مایع جابه‌جا‌شده است. در شناوری آزاد، نسبت حجم فرورفته به حجم کل برابر نسبت چگالی جسم به چگالی مایع است؛ جسم چگال‌تر از مایع کاملاً زیر سطح می‌رود.</div>`;
}

function initBuoyancy(){
 const canvas=$('scene3d');
 if(!canvas){return}
 let gl=null;
 try{gl=canvas.getContext('webgl',{antialias:true,alpha:false,powerPreference:'high-performance'});}catch(e){gl=null}
 if(!gl){
  const ctx=canvas.getContext('2d');
  if(!ctx){$('science').innerHTML='<b>نمای گرافیکی در این مرورگر فعال نشد.</b>';return}
  const tip=canvas.parentElement?.parentElement?.querySelector('.scene-tip');if(tip)tip.textContent='نمای جایگزین دوبعدی فعال است؛ درصد فرورفتگی و تمام نیروها با همان مدل فیزیکی محاسبه می‌شوند.';
  const corner=canvas.parentElement?.querySelector('.scene-corner-label');if(corner)corner.textContent='2D PHYSICS VIEW';
  let last=null;
  function chart(Fb,W){const c=$('chart');if(!c)return;const {x,w,h}=fitCanvas(c);x.clearRect(0,0,w,h);const muted=getComputedStyle(document.documentElement).getPropertyValue('--muted').trim()||'#91a9c5';x.font='11px QInter,Vazirmatn,sans-serif';x.textAlign='center';x.fillStyle=muted;x.fillText('مقایسهٔ نیروها (N)',w/2,15);const max=Math.max(Fb,W,.1)*1.18,base=h-28,bh=h-62,bw=Math.min(86,w*.16);[{x:w*.35,v:Fb,c:'#39cbbd',t:'شناوری'},{x:w*.68,v:W,c:'#f5b85f',t:'وزن'}].forEach(o=>{const height=o.v/max*bh;x.fillStyle=o.c;x.shadowColor=o.c+'55';x.shadowBlur=12;x.fillRect(o.x-bw/2,base-height,bw,height);x.shadowBlur=0;x.fillStyle=muted;x.fillText(o.v.toFixed(2)+' N',o.x,base-height-7);x.fillText(o.t,o.x,h-9)})}
  function draw(rho,rhoB,V,fraction,Fb,W){const {x,w,h}=fitCanvas(canvas);x.clearRect(0,0,w,h);const bg=x.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#102f4b');bg.addColorStop(1,'#061629');x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle='#7ad8f322';x.lineWidth=1;for(let gx=25;gx<w;gx+=42){x.beginPath();x.moveTo(gx,0);x.lineTo(gx,h);x.stroke()}for(let gy=25;gy<h;gy+=42){x.beginPath();x.moveTo(0,gy);x.lineTo(w,gy);x.stroke()}
   const left=w*.19,right=w*.81,top=h*.15,bottom=h*.84,width=right-left,depth=bottom-top,waterY=top+depth*.30,cx=w*.50,halfH=Math.min(depth*.30,h*.14)*Math.cbrt(V/.001),halfW=halfH*.85,cy=waterY-halfH+2*halfH*fraction;
   // Water tank and translucent front glass.
   x.fillStyle='#8acde01a';x.fillRect(left,top,width,depth);x.fillStyle='#a8e8ff';x.lineWidth=4;x.strokeRect(left,top,width,depth);
   const water=x.createLinearGradient(0,waterY,0,bottom);water.addColorStop(0,'#27b9e68c');water.addColorStop(1,'#0754a5c9');x.fillStyle=water;x.fillRect(left+3,waterY,width-6,bottom-waterY-3);
   x.strokeStyle='#8cecff';x.lineWidth=2;x.beginPath();x.moveTo(left+5,waterY);for(let i=0;i<=24;i++){const px=left+5+(width-10)*i/24;x.lineTo(px,waterY+Math.sin(i*.9)*2.2)}x.stroke();
   x.fillStyle='#d5f3ff';x.font='12px QInter,Vazirmatn,sans-serif';x.textAlign='right';x.fillText('سطح آزاد مایع',right-8,waterY-10);
   // Body is placed so its immersed height exactly matches the calculated fraction.
   const body=x.createLinearGradient(cx-halfW,cy-halfH,cx+halfW,cy+halfH);body.addColorStop(0,rhoB<rho?'#ffe3a0':'#ffc4a9');body.addColorStop(.5,rhoB<rho?'#f1a94e':'#ee7656');body.addColorStop(1,rhoB<rho?'#9d5d29':'#963f35');x.shadowColor='#0009';x.shadowBlur=18;x.fillStyle=body;x.fillRect(cx-halfW,cy-halfH,halfW*2,halfH*2);x.shadowBlur=0;x.strokeStyle='#fff4d1';x.lineWidth=2;x.strokeRect(cx-halfW,cy-halfH,halfW*2,halfH*2);
   // Force vectors: buoyancy upward and weight downward.
   function arrow(px,y1,y2,color){x.strokeStyle=color;x.fillStyle=color;x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(px,y1);x.lineTo(px,y2);x.stroke();const d=Math.sign(y2-y1);x.beginPath();x.moveTo(px,y2);x.lineTo(px-7,y2-d*11);x.lineTo(px+7,y2-d*11);x.closePath();x.fill()}
   arrow(cx-halfW-25,cy-halfH+18,Math.max(top+12,cy-halfH-52),'#43e2c8');arrow(cx+halfW+25,cy+halfH-18,Math.min(bottom-8,cy+halfH+52),'#ffc16a');
   x.textAlign='left';x.fillStyle='#a9f6e8';x.font='bold 11px QInter,Vazirmatn,sans-serif';x.fillText('Fᵦ ↑',cx-halfW-43,Math.max(top+10,cy-halfH-58));x.fillStyle='#ffd18f';x.fillText('W ↓',cx+halfW+8,Math.min(bottom-4,cy+halfH+68));
   x.fillStyle='#d9efff';x.font='13px QInter,Vazirmatn,sans-serif';x.textAlign='center';x.fillText('مدل شناوری و اصل ارشمیدس',cx,h-15);
  }
  function vals(){const rho=+$('fluid').value,rhoB=+$('density').value,Vl=+$('volume').value,V=Vl/1000,g=+$('gravity').value,sub=Math.min(1,rhoB/rho),disp=V*sub,Fb=rho*g*disp,W=rhoB*V*g,apparent=Math.max(0,W-Fb),mass=rhoB*V,ratio=rhoB/rho;const state=rhoB<rho?'شناور روی سطح':(rhoB===rho?'شناوری خنثی':'در حال فرورفتن');$('buoy').textContent=Fb.toFixed(3)+' N';$('weight').textContent=W.toFixed(3)+' N';$('apparent').textContent=apparent.toFixed(3)+' N';$('displaced').textContent=(disp*1000).toFixed(3)+' L';$('fraction').textContent=(sub*100).toFixed(1)+'٪';$('bodyMass').textContent=mass.toFixed(3)+' kg';$('densityRatio').textContent=ratio.toFixed(3)+'×';$('stateMetric').textContent=state;$('formula').textContent=`Fᵦ = ${rho} × ${g.toFixed(2)} × ${disp.toFixed(4)} = ${Fb.toFixed(3)} N`;$('science').innerHTML=`<b>نتیجهٔ آزمایش:</b> جسم ${state} است. ${rhoB<rho?`حدود ${(sub*100).toFixed(1)}٪ از حجم آن زیر سطح مایع قرار می‌گیرد و نیروی شناوری با وزن جسم برابر می‌شود.`:(rhoB===rho?'جسم کاملاً در مایع قرار می‌گیرد و در مدل ایده‌آل، نیروی شناوری و وزن آن برابرند.':`جسم کاملاً زیر سطح قرار می‌گیرد؛ نیروی خالص رو به پایین ${apparent.toFixed(3)} نیوتن است.`)}<br><span class="muted">فرض‌ها: جسم مکعبی و صلب، مایع ساکن و یکنواخت، گرانش ثابت. حجم جابه‌جا‌شده از بخش فرورفتهٔ جسم محاسبه می‌شود؛ ابعاد نمایشی برای چیدمان صفحه مقیاس شده‌اند.</span>`;last={rho,rhoB,V,g,sub,disp,Fb,W,apparent,mass,ratio,state};draw(rho,rhoB,V,sub,Fb,W);chart(Fb,W)}
  ['fluid','density','volume','gravity'].forEach(id=>$(id).addEventListener('input',()=>{$(id+'Val').textContent=$(id).value+' '+$(id).dataset.unit;vals()}));
  $('resetBtn').onclick=()=>{qResetRanges([['fluid',1000],['density',700],['volume',1],['gravity',9.81]]);vals();showToast('شرایط آزمایش به حالت آغازین برگشت.')};
  const zoomIn=()=>{zoom=Math.max(2.8,zoom-.45);draw()};const zoomOut=()=>{zoom=Math.min(7,zoom+.45);draw()};$('cameraZoomInBtn')?.addEventListener('click',zoomIn);$('cameraZoomOutBtn')?.addEventListener('click',zoomOut);
  $('measureBtn').onclick=()=>{if(!last)return;const d=last;qMeasure('buoyancy',`ρمایع=${d.rho} kg/m³؛ ρجسم=${d.rhoB} kg/m³؛ Fb=${d.Fb.toFixed(3)} N؛ W=${d.W.toFixed(3)} N؛ Vجابجا=${(d.disp*1000).toFixed(3)} L؛ فرورفتگی=${(d.sub*100).toFixed(1)}٪؛ g=${d.g.toFixed(2)} m/s²`)};
  const resize=()=>vals();window.addEventListener('resize',resize,{passive:true});vals();qLabCleanup=()=>window.removeEventListener('resize',resize);return;
 }
 const vs=`attribute vec3 p; uniform mat4 m; void main(){gl_Position=m*vec4(p,1.0);}`;
 const fs=`precision mediump float; uniform vec4 color; void main(){float shade=0.88+0.12*(gl_FragCoord.y/720.0);gl_FragColor=vec4(color.rgb*shade,color.a);}`;
 function makeShader(type,source){const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){const msg=gl.getShaderInfoLog(shader);gl.deleteShader(shader);throw new Error(msg||'Shader compile error')}return shader}
 let program;
 try{program=gl.createProgram();gl.attachShader(program,makeShader(gl.VERTEX_SHADER,vs));gl.attachShader(program,makeShader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program)||'Program link error');}
 catch(err){$('science').innerHTML='<b>راه‌اندازی موتور سه‌بعدی ناموفق بود.</b><br><span class="muted">'+String(err.message||err)+'</span>';return}
 gl.useProgram(program);
 const pos=gl.getAttribLocation(program,'p'),matLoc=gl.getUniformLocation(program,'m'),colLoc=gl.getUniformLocation(program,'color');
 const cube=[
 -1,-1,-1,1,-1,-1,1,1,-1,-1,-1,-1,1,1,-1,-1,1,-1,
 -1,-1,1,1,1,1,1,-1,1,-1,-1,1,-1,1,1,1,1,1,
 -1,-1,-1,-1,1,-1,-1,1,1,-1,-1,-1,-1,1,1,-1,-1,1,
 1,-1,-1,1,-1,1,1,1,1,1,-1,-1,1,1,1,1,1,-1,
 -1,-1,-1,-1,-1,1,1,-1,1,-1,-1,-1,1,-1,1,1,-1,-1,
 -1,1,-1,1,1,1,-1,1,1,-1,1,-1,1,1,-1,1,1,1
 ];
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(cube),gl.STATIC_DRAW);gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,0,0);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 let rotX=-.31,rotY=.64,zoom=4.35,drag=null,lastValues=null;
 const identity=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
 function multiply(a,b){const out=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)out[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return out}
 function perspective(fov,aspect,near,far){const f=1/Math.tan(fov/2);return[f/aspect,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,(2*far*near)/(near-far),0]}
 function translate(x,y,z){const m=identity();m[12]=x;m[13]=y;m[14]=z;return m}
 function scale(x,y,z){const m=identity();m[0]=x;m[5]=y;m[10]=z;return m}
 function rotateX(a){const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]}
 function rotateY(a){const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]}
 function drawBox(x,y,z,sx,sy,sz,color){const model=multiply(translate(x,y,z),scale(sx,sy,sz)),view=multiply(rotateX(rotX),rotateY(rotY)),proj=perspective(.80,canvas.width/canvas.height,.1,30),matrix=multiply(proj,multiply(translate(0,0,-zoom),multiply(view,model)));gl.uniformMatrix4fv(matLoc,false,new Float32Array(matrix));gl.uniform4fv(colLoc,new Float32Array(color));gl.drawArrays(gl.TRIANGLES,0,36)}
 function drawArrow(x,startY,endY,color){const dir=Math.sign(endY-startY)||1,len=Math.abs(endY-startY);if(len<.025)return;drawBox(x,(startY+endY)/2,0,.018,len/2,.018,color);drawBox(x,endY-dir*.035,0,.065,.018,.035,color)}
 function draw(){
  const dpr=Math.min(2,window.devicePixelRatio||1),rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;canvas.width=Math.max(1,Math.round(rect.width*dpr));canvas.height=Math.max(1,Math.round(rect.height*dpr));gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(.018,.052,.095,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.depthMask(true);
  const rho=+$('fluid').value,rhoB=+$('density').value,V=+$('volume').value/1000,g=+$('gravity').value;
  const fraction=Math.min(1,rhoB/rho),displaced=V*fraction,Fb=rho*g*displaced,W=rhoB*V*g,half=.24*Math.cbrt(V/.001),centerY=.12+half-2*half*fraction,maxForce=Math.max(Fb,W,.01);
  // Opaque rear panel and deep tank floor.
  drawBox(0,-.08,-.89,1.22,.62,.045,[.065,.14,.23,1]);
  drawBox(0,-.72,0,1.24,.07,.94,[.38,.55,.68,1]);
  // Water volume is blended without writing depth, so the specimen remains visible inside it.
  gl.depthMask(false);drawBox(0,-.29,0,1.12,.41,.82,[.035,.40,.69,.48]);drawBox(0,.115,0,1.10,.008,.80,[.16,.78,.94,.72]);gl.depthMask(true);
  // Specimen size follows the cube-root relation; immersion depth follows rho_object/rho_fluid.
  const bodyColor=rhoB<rho?[.98,.69,.30,1]:(rhoB===rho?[.27,.88,.79,1]:[.98,.43,.31,1]);
  drawBox(0,centerY,0,half,half,half,bodyColor);
  // Force indicators: buoyancy acts upward and weight acts downward.
  const upLen=.12+.13*Fb/maxForce,downLen=.12+.13*W/maxForce;
  drawArrow(-.66,centerY+half,centerY+half+upLen,[.28,.93,.82,1]);
  drawArrow(.66,centerY-half,centerY-half-downLen,[1,.73,.34,1]);
  // Glass side/front walls and upper rim are translucent and drawn last.
  gl.depthMask(false);
  drawBox(-1.17,-.10,0,.035,.62,.88,[.47,.78,.91,.19]);drawBox(1.17,-.10,0,.035,.62,.88,[.47,.78,.91,.19]);drawBox(0,-.10,.90,1.17,.62,.03,[.56,.82,.96,.12]);
  drawBox(0,.53,0,1.21,.025,.91,[.62,.86,.98,.28]);
  gl.depthMask(true);
 }
 function drawForceChart(Fb,W){
  const c=$('chart');if(!c)return;const {x,w,h}=fitCanvas(c);x.clearRect(0,0,w,h);const line=getComputedStyle(document.documentElement).getPropertyValue('--line').trim()||'#24415f',muted=getComputedStyle(document.documentElement).getPropertyValue('--muted').trim()||'#91a9c5';
  x.strokeStyle=line;x.lineWidth=1;for(let i=1;i<=3;i++){const y=h*.18+i*h*.19;x.beginPath();x.moveTo(30,y);x.lineTo(w-18,y);x.stroke()}
  const max=Math.max(Fb,W,.1)*1.18,base=h-28,barMax=h-62,barW=Math.min(86,w*.16),items=[{x:w*.35,v:Fb,c:'#39cbbd',label:'شناوری'},{x:w*.68,v:W,c:'#f5b85f',label:'وزن'}];
  x.font='11px QInter,Vazirmatn,sans-serif';x.textAlign='center';x.fillStyle=muted;x.fillText('مقایسهٔ اندازهٔ دو نیرو (N)',w/2,15);
  items.forEach(item=>{const bh=item.v/max*barMax;x.fillStyle=item.c;x.shadowColor=item.c+'55';x.shadowBlur=12;x.fillRect(item.x-barW/2,base-bh,barW,bh);x.shadowBlur=0;x.fillStyle=muted;x.fillText(item.v.toFixed(2)+' N',item.x,base-bh-7);x.fillText(item.label,item.x,h-9)});
 }
 function vals(){
  const rho=+$('fluid').value,rhoB=+$('density').value,Vl=+$('volume').value,V=Vl/1000,g=+$('gravity').value,sub=Math.min(1,rhoB/rho),disp=V*sub,Fb=rho*g*disp,W=rhoB*V*g,apparent=Math.max(0,W-Fb),mass=rhoB*V,ratio=rhoB/rho;
  $('buoy').textContent=Fb.toFixed(3)+' N';$('weight').textContent=W.toFixed(3)+' N';$('apparent').textContent=apparent.toFixed(3)+' N';$('displaced').textContent=(disp*1000).toFixed(3)+' L';$('fraction').textContent=(sub*100).toFixed(1)+'٪';$('bodyMass').textContent=mass.toFixed(3)+' kg';$('densityRatio').textContent=ratio.toFixed(3)+'×';
  const state=rhoB<rho?'شناور روی سطح':(rhoB===rho?'شناوری خنثی':'در حال فرورفتن');$('stateMetric').textContent=state;
  $('formula').textContent=`Fᵦ = ${rho} × ${g.toFixed(2)} × ${disp.toFixed(4)} = ${Fb.toFixed(3)} N`;
  $('science').innerHTML=`<b>نتیجهٔ آزمایش:</b> جسم ${state} است. ${rhoB<rho?`حدود ${(sub*100).toFixed(1)}٪ از حجم آن زیر سطح مایع قرار می‌گیرد و نیروی شناوری با وزن جسم برابر می‌شود.`:(rhoB===rho?'جسم کاملاً در مایع قرار می‌گیرد و در مدل ایده‌آل، نیروی شناوری و وزن آن برابرند.':`جسم کاملاً زیر سطح قرار می‌گیرد؛ نیروی خالص رو به پایین ${(apparent).toFixed(3)} نیوتن است.`)}<br><span class="muted">فرض‌ها: جسم مکعبی و صلب، مایع ساکن و یکنواخت، فشار محیطی یکسان در سطح آزاد و گرانش ثابت. حجم جابه‌جا‌شده از بخش فرورفتهٔ جسم محاسبه می‌شود. ابعاد گرافیکی صحنه برای نمایش تنظیم شده‌اند؛ نیروها و درصد فرورفتگی از مدل فیزیکی محاسبه می‌شوند.</span>`;
  lastValues={rho,rhoB,V,g,sub,disp,Fb,W,apparent,mass,ratio,state};draw();drawForceChart(Fb,W);
 }
 ['fluid','density','volume','gravity'].forEach(id=>$(id).addEventListener('input',()=>{$(id+'Val').textContent=$(id).value+' '+$(id).dataset.unit;vals()}));
 $('resetBtn').onclick=()=>{qResetRanges([['fluid',1000],['density',700],['volume',1],['gravity',9.81]]);vals();showToast('شرایط آزمایش به حالت آغازین برگشت.')};
 $('cameraResetBtn')?.addEventListener('click',()=>{rotX=-.31;rotY=.64;zoom=4.35;draw();showToast('زاویهٔ دوربین بازنشانی شد.')});
 $('measureBtn').onclick=()=>{if(!lastValues)return;const d=lastValues;qMeasure('buoyancy',`ρمایع=${d.rho} kg/m³؛ ρجسم=${d.rhoB} kg/m³؛ Fb=${d.Fb.toFixed(3)} N؛ W=${d.W.toFixed(3)} N؛ Vجابجا=${(d.disp*1000).toFixed(3)} L؛ فرورفتگی=${(d.sub*100).toFixed(1)}٪؛ g=${d.g.toFixed(2)} m/s²`)};
 const pointerDown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture?.(e.pointerId)};
 const pointerMove=e=>{if(!drag)return;rotY+=(e.clientX-drag[0])*.009;rotX=Math.max(-1.18,Math.min(1.18,rotX+(e.clientY-drag[1])*.009));drag=[e.clientX,e.clientY];draw()};
 const pointerUp=()=>{drag=null};
 const wheel=e=>{e.preventDefault();zoom=Math.max(2.8,Math.min(7,zoom+e.deltaY*.006));draw()};
 canvas.addEventListener('pointerdown',pointerDown);canvas.addEventListener('pointermove',pointerMove);canvas.addEventListener('pointerup',pointerUp);canvas.addEventListener('pointercancel',pointerUp);canvas.addEventListener('wheel',wheel,{passive:false});canvas.style.touchAction='none';
 const resize=()=>draw();window.addEventListener('resize',resize,{passive:true});
 vals();qLabCleanup=()=>{canvas.removeEventListener('pointerdown',pointerDown);canvas.removeEventListener('pointermove',pointerMove);canvas.removeEventListener('pointerup',pointerUp);canvas.removeEventListener('pointercancel',pointerUp);canvas.removeEventListener('wheel',wheel);$('cameraZoomInBtn')?.removeEventListener('click',zoomIn);$('cameraZoomOutBtn')?.removeEventListener('click',zoomOut);window.removeEventListener('resize',resize);try{gl.getExtension('WEBGL_lose_context')?.loseContext()}catch(e){}};
}

// Pendulum: small-angle approximation// Pendulum: small-angle approximation T=2pi sqrt(L/g), canvas phase snapshot.
function pendulumUI(){return labFrame('آونگ ساده','بررسی تأثیر طول نخ و شتاب گرانش بر دوره تناوب',null,range('length','طول نخ',0.2,2,1,0.05,'m')+range('gravity','شتاب گرانش',1,20,9.81,0.01,'m/s²')+range('angle','زاویه اولیه',2,30,15,1,'°'),'T = 2π √(L / g)',metric('period','دوره تناوب','—')+metric('frequency','بسامد','—')+metric('omega','سرعت زاویه‌ای','—')+metric('maxspeed','سرعت بیشینه','—'))+`<div class="scientific" id="science"><b>مدل آونگ:</b> برای زاویه‌های کوچک، دوره تناوب تقریباً مستقل از جرم و دامنه است.</div>`}
function initPendulum(){let a=0,run=true,last=performance.now();function calc(){let L=+$('length').value,g=+$('gravity').value,ang=+$('angle').value*Math.PI/180,T=2*Math.PI*Math.sqrt(L/g),f=1/T,om=2*Math.PI/T,v=Math.sqrt(g/L)*L*ang;$('period').textContent=T.toFixed(3)+' s';$('frequency').textContent=f.toFixed(3)+' Hz';$('omega').textContent=om.toFixed(3)+' rad/s';$('maxspeed').textContent=v.toFixed(3)+' m/s';let c=$('scene'),{x,w,h}=fitCanvas(c);x.clearRect(0,0,w,h);let px=w/2,py=65,len=Math.min(h*.68,L*150),theta=ang*Math.sin(a),bx=px+len*Math.sin(theta),by=py+len*Math.cos(theta);x.strokeStyle='#7898b8';x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(px-72,py);x.lineTo(px+72,py);x.stroke();x.strokeStyle='#e6f4ff';x.lineWidth=3;x.beginPath();x.moveTo(px,py);x.lineTo(bx,by);x.stroke();x.strokeStyle='#58d8e8';x.setLineDash([5,6]);x.lineWidth=1.5;x.beginPath();x.arc(px,py,len,-Math.PI/2-ang,-Math.PI/2+ang);x.stroke();x.setLineDash([]);let bob=x.createRadialGradient(bx-7,by-8,2,bx,by,22);bob.addColorStop(0,'#fff6c9');bob.addColorStop(.35,'#ffc45d');bob.addColorStop(1,'#e56b39');x.fillStyle=bob;x.shadowColor='#ffad4d';x.shadowBlur=22;x.beginPath();x.arc(bx,by,21,0,Math.PI*2);x.fill();x.shadowBlur=0;x.fillStyle='#55d8ce';x.font='13px QInter,Vazirmatn,sans-serif';x.textAlign='center';x.fillText('آونگ',px,by+45);drawChart(Array.from({length:10},(_,i)=>({y:2*Math.PI*Math.sqrt((0.2+i*0.2)/g)})), 'دوره تناوب بر حسب طول نخ (s)');$('science').innerHTML=`<b>نتیجه:</b> دوره تناوب نظری ${T.toFixed(3)} ثانیه است. با افزایش طول نخ، دوره بیشتر می‌شود؛ با افزایش g، دوره کمتر می‌شود. <br><span class="muted">تقریب زاویه کوچک است؛ برای زاویه‌های بزرگ، خطای تقریب افزایش می‌یابد.</span>`}let id=setInterval(()=>{if(!$('scene')){clearInterval(id);return}a+=.045;calc()},40);bindRange(['length','gravity','angle'],calc);$('resetBtn').onclick=()=>{[['length',1],['gravity',9.81],['angle',15]].forEach(([id,v])=>{$(id).value=v;$(id+'Val').textContent=v+' '+$(id).dataset.unit});a=0;calc()};$('measureBtn').onclick=()=>{qActivity.measures++;qEvent('measure','pendulum '+$('period').textContent);showToast('اندازه‌گیری ثبت شد: '+$('period').textContent)};calc()}
// Vertical educational rocket ascent, intentionally simplified; no target, impact, or weapon trajectory.
function rocketUI(){return labFrame('پرتاب عمودی آموزشی','مدل مفهومی صعود عمودی؛ بدون هدف‌گیری یا محاسبات مسیر بالستیک',null,range('thrust','رانش متوسط',12000,30000,22000,500,'N')+range('mass','جرم آغازین',700,1600,1000,10,'kg')+range('duration','مدت رانش',8,25,15,1,'s')+range('rocketg','شتاب گرانش',9,9.81,9.81,0.01,'m/s²'),'a = (F رانش − mg) / m',metric('alt','ارتفاع','۰ m')+metric('vel','سرعت','۰ m/s')+metric('acc','شتاب','۰ m/s²')+metric('elapsed','زمان','۰ s'))+`<div class="scientific" id="science"><b>مدل ساده‌شده:</b> جرم ثابت، رانش ثابت در بازه روشن بودن موتور و بدون مقاومت هوا. این مدل برای آموزش مفاهیم نیرو و شتاب است و پیش‌بینی پرواز واقعی نیست.</div>`}
function initRocket(){let t=0,v=0,y=0,playing=false,raf=0,last=0,history=[];function calc(){let F=+$('thrust').value,m=+$('mass').value,d=+$('duration').value,g=+$('rocketg').value,a=t<d?F/m-g:-g;let c=$('scene'),{x,w,h}=fitCanvas(c);x.clearRect(0,0,w,h);for(let i=0;i<28;i++){let sx=(i*73%Math.max(1,w)),sy=(i*47%Math.max(1,h*.72));x.fillStyle=i%3?'#a9dcff66':'#ffe6a866';x.beginPath();x.arc(sx,sy,i%4===0?2:1,0,Math.PI*2);x.fill()}for(let i=0;i<12;i++){x.strokeStyle='#ffffff12';x.beginPath();x.moveTo(i*w/11,0);x.lineTo(i*w/11,h);x.stroke()}let ground=h-48,scale=Math.max(.012,Math.min(.045,(h-100)/Math.max(100,y+100))),ry=ground-y*scale;let terrain=x.createLinearGradient(0,ground,0,h);terrain.addColorStop(0,'#2aa889');terrain.addColorStop(1,'#14506a');x.fillStyle=terrain;x.fillRect(0,ground,w,h-ground);x.fillStyle='#526f89';x.fillRect(w*.5-25,ground-7,50,7);x.fillStyle='#d9e9f4';x.fillRect(w*.5-7,ry-48,14,43);x.fillStyle='#4fb9ec';x.beginPath();x.moveTo(w*.5-7,ry-48);x.lineTo(w*.5,ry-68);x.lineTo(w*.5+7,ry-48);x.fill();x.fillStyle='#ef7868';x.beginPath();x.moveTo(w*.5-7,ry-15);x.lineTo(w*.5-15,ry-3);x.lineTo(w*.5-7,ry-5);x.fill();x.beginPath();x.moveTo(w*.5+7,ry-15);x.lineTo(w*.5+15,ry-3);x.lineTo(w*.5+7,ry-5);x.fill();if(t<d){let flame=x.createLinearGradient(0,ry,0,ry+34);flame.addColorStop(0,'#fff3a1');flame.addColorStop(.45,'#ff9b43');flame.addColorStop(1,'#f04c43');x.fillStyle=flame;x.beginPath();x.moveTo(w*.5-5,ry-5);x.lineTo(w*.5,ry+25+Math.random()*6);x.lineTo(w*.5+5,ry-5);x.fill()}x.fillStyle='#d8f4ff';x.font='12px QInter,Vazirmatn,sans-serif';x.textAlign='right';x.fillText('نمای مفهومی صعود عمودی',w-15,25);$('alt').textContent=y.toFixed(1)+' m';$('vel').textContent=v.toFixed(1)+' m/s';$('acc').textContent=a.toFixed(2)+' m/s²';$('elapsed').textContent=t.toFixed(1)+' s';drawChart(history.slice(-50),'ارتفاع در زمان');$('science').innerHTML=`<b>وضعیت:</b> ${t<d?'موتور روشن و رانش فعال':'مرحله پس از پایان رانش'}. شتاب مدل‌شده ${a.toFixed(2)} m/s². <br><span class="muted">فرض‌ها: حرکت یک‌بعدی عمودی، جرم ثابت، گرانش ثابت و صرف‌نظر از مقاومت هوا. برای آموزش قانون دوم نیوتن است، نه طراحی یا ارزیابی وسیله پرتاب واقعی.</span>`}function step(ts){if(!playing)return;let dt=Math.min(.04,(ts-last)/1000||.02);last=ts;let F=+$('thrust').value,m=+$('mass').value,d=+$('duration').value,g=+$('rocketg').value,a=t<d?F/m-g:-g;const nextV=v+a*dt;const nextY=y+(v+nextV)*.5*dt;v=nextV;if(nextY<=0&&v<0&&t>0){y=0;v=0;t+=dt;history.push({y});playing=false;calc();qSetStatus(false,'مدل به سطح بازگشت');return}y=Math.max(0,nextY);t+=dt;history.push({y});if(history.length>80)history.shift();calc();raf=requestAnimationFrame(step)}function start(){if(playing)return;playing=true;last=performance.now();qSetStatus(true,'صعود در حال اجرا');raf=requestAnimationFrame(step)}$('resetBtn').onclick=()=>{playing=false;cancelAnimationFrame(raf);t=0;v=0;y=0;history=[];calc()};$('measureBtn').onclick=()=>{qActivity.measures++;qEvent('measure','rocket '+$('alt').textContent);showToast('اندازه‌گیری ثبت شد: '+$('alt').textContent)};bindRange(['thrust','mass','duration','rocketg'],calc);$('startRocket').onclick=start;$('pauseRocket').onclick=()=>{playing=false;cancelAnimationFrame(raf);qSetStatus(false,'مکث شده')};qLabCleanup=()=>{playing=false;cancelAnimationFrame(raf)};qLabStart=start;qLabPause=()=>{playing=false;cancelAnimationFrame(raf);qSetStatus(false,'مکث شده')};calc()}
function rocketExtra(){return ''}
// Ohm's law: V=IR, series circuit.
function ohmUI(){return labFrame('مدار الکتریکی و قانون اهم','مدار ساده شامل منبع ولتاژ و یک مقاومت',null,range('voltage','ولتاژ منبع',1,24,12,0.5,'V')+range('resistance','مقاومت',10,200,60,1,'Ω'),'I = V / R',metric('current','شدت جریان','—')+metric('power','توان مصرفی','—')+metric('drop','افت ولتاژ','—')+metric('energy','انرژی در ۱۰ ثانیه','—'))+`<div class="scientific" id="science"><b>قانون اهم:</b> در رسانای اهمی و دمای ثابت، جریان با ولتاژ نسبت مستقیم و با مقاومت نسبت وارون دارد.</div>`}
function initOhm(){function calc(){let V=+$('voltage').value,R=+$('resistance').value,I=V/R,P=V*I,E=P*10;$('current').textContent=I.toFixed(3)+' A';$('power').textContent=P.toFixed(2)+' W';$('drop').textContent=V.toFixed(2)+' V';$('energy').textContent=E.toFixed(1)+' J';let c=$('scene'),{x,w,h}=fitCanvas(c);x.clearRect(0,0,w,h);x.strokeStyle='#e8a65a';x.lineWidth=5;x.shadowColor='#ffb85b';x.shadowBlur=10;x.beginPath();x.moveTo(w*.2,h*.5);x.lineTo(w*.36,h*.5);x.lineTo(w*.39,h*.43);x.lineTo(w*.43,h*.57);x.lineTo(w*.47,h*.43);x.lineTo(w*.51,h*.57);x.lineTo(w*.55,h*.5);x.lineTo(w*.8,h*.5);x.lineTo(w*.8,h*.32);x.lineTo(w*.2,h*.32);x.lineTo(w*.2,h*.5);x.stroke();x.shadowBlur=0;x.fillStyle='#e8edf5';x.fillRect(w*.15,h*.42,w*.1,h*.16);x.fillStyle='#ef6b61';x.fillRect(w*.15,h*.42,w*.035,h*.16);x.fillStyle='#52c7df';x.fillRect(w*.215,h*.42,w*.035,h*.16);x.fillStyle='#dff7ff';x.font='14px QInter,Vazirmatn,sans-serif';x.textAlign='center';x.fillText('منبع '+V+' ولت',w*.2,h*.25);x.fillText(R+' Ω',w*.47,h*.68);x.fillText('جریان '+I.toFixed(2)+' آمپر',w*.68,h*.25);drawChart(Array.from({length:11},(_,i)=>({y:V*(i/10)/R})),'جریان نسبت به ولتاژ (A)');$('science').innerHTML=`<b>نتیجه:</b> جریان ${I.toFixed(3)} آمپر و توان ${P.toFixed(2)} وات است. در این مدل، مقاومت اهمی و دما ثابت فرض شده‌اند.`}bindRange(['voltage','resistance'],calc);$('resetBtn').onclick=()=>{[['voltage',12],['resistance',60]].forEach(([id,v])=>{$(id).value=v;$(id+'Val').textContent=v+' '+$(id).dataset.unit});calc()};$('measureBtn').onclick=()=>{qActivity.measures++;qEvent('measure','ohm '+$('current').textContent);showToast('اندازه‌گیری ثبت شد: '+$('current').textContent)};calc()}
function opticsUI(){return labFrame('بازتاب نور در آینه تخت','تغییر زاویه تابش و مشاهده پرتو بازتابیده',null,range('incidence','زاویه تابش',5,85,35,1,'°')+range('mirror','چرخش آینه',-25,25,0,1,'°'),'θᵢ = θᵣ',metric('thetaI','زاویه تابش','—')+metric('thetaR','زاویه بازتاب','—')+metric('normal','جهت خط عمود','—')+metric('deviation','زاویه انحراف پرتو','—'))+`<div class="scientific" id="science"><b>قانون بازتاب:</b> زاویه تابش و بازتاب نسبت به خط عمود بر سطح آینه اندازه‌گیری می‌شوند و با هم برابرند.</div>`}
function initOptics(){function calc(){let a=+$('incidence').value*Math.PI/180,m=+$('mirror').value*Math.PI/180,deg=180/Math.PI;$('thetaI').textContent=(a*deg).toFixed(1)+'°';$('thetaR').textContent=(a*deg).toFixed(1)+'°';$('normal').textContent=((((90+m*deg)%180)+180)%180).toFixed(1)+'°';$('deviation').textContent=(180-2*a*deg).toFixed(1)+'°';let c=$('scene'),{x,w,h}=fitCanvas(c),cx=w*.5,cy=h*.55;x.clearRect(0,0,w,h);let mirrorAngle=m;x.save();x.translate(cx,cy);x.rotate(mirrorAngle);let mirrorGrad=x.createLinearGradient(-w*.36,0,w*.36,0);mirrorGrad.addColorStop(0,'#58c8ff');mirrorGrad.addColorStop(.5,'#ffffff');mirrorGrad.addColorStop(1,'#8b7dff');x.strokeStyle=mirrorGrad;x.lineWidth=10;x.shadowColor='#65d8ff';x.shadowBlur=18;x.beginPath();x.moveTo(-w*.36,0);x.lineTo(w*.36,0);x.stroke();x.shadowBlur=0;x.restore();let normalAng=-Math.PI/2+m,rayAng=normalAng+a;function ray(angle,color){x.strokeStyle=color;x.lineWidth=4;x.shadowColor=color;x.shadowBlur=13;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(angle)*w*.36,cy+Math.sin(angle)*w*.36);x.stroke();x.shadowBlur=0}ray(normalAng,'#ffca78');ray(normalAng+a,'#53aaff');ray(normalAng-a,'#51e0d0');x.fillStyle='#dff7ff';x.font='13px QInter,Vazirmatn,sans-serif';x.textAlign='center';x.fillText('آینه تخت',cx,cy+35);x.fillText('تابش',cx+Math.cos(normalAng+a)*w*.25,cy+Math.sin(normalAng+a)*w*.25-10);x.fillText('بازتاب',cx+Math.cos(normalAng-a)*w*.25,cy+Math.sin(normalAng-a)*w*.25-10);drawChart(Array.from({length:11},(_,i)=>({y:(i+1)*90/11})), 'برابری زاویه تابش و بازتاب (°)');$('science').innerHTML=`<b>نتیجه:</b> زاویه تابش ${$('thetaI').textContent} و زاویه بازتاب ${$('thetaR').textContent} است؛ هر دو نسبت به خط عمود سنجیده می‌شوند.`}bindRange(['incidence','mirror'],calc);$('resetBtn').onclick=()=>{[['incidence',35],['mirror',0]].forEach(([id,v])=>{$(id).value=v;$(id+'Val').textContent=v+' '+$(id).dataset.unit});calc()};$('measureBtn').onclick=()=>{qActivity.measures++;qEvent('measure','optics '+$('thetaR').textContent);showToast('اندازه‌گیری ثبت شد: '+$('thetaR').textContent)};calc()}
function energyUI(){return labFrame('تبدیل انرژی مکانیکی','حرکت جسم روی مسیر بدون اصطکاک و پایستگی انرژی',null,range('height','ارتفاع آغازین',1,20,10,0.5,'m')+range('emass','جرم جسم',0.5,10,2,0.1,'kg')+range('position','موقعیت روی مسیر',0,100,35,1,'%'),'E = mgh + ½mv²',metric('potential','انرژی پتانسیل','—')+metric('kinetic','انرژی جنبشی','—')+metric('total','انرژی مکانیکی','—')+metric('speed','سرعت','—'))+`<div class="scientific" id="science"><b>پایستگی انرژی:</b> در نبود اصطکاک و نیروهای اتلافی، مجموع انرژی جنبشی و پتانسیل ثابت می‌ماند.</div>`}
function initEnergy(){function calc(){let h0=+$('height').value,m=+$('emass').value,p=+$('position').value/100,g=9.81,h=h0*(1-p),Ep=m*g*h,Et=m*g*h0,Ek=Et-Ep,v=Math.sqrt(Math.max(0,2*Ek/m));$('potential').textContent=Ep.toFixed(2)+' J';$('kinetic').textContent=Ek.toFixed(2)+' J';$('total').textContent=Et.toFixed(2)+' J';$('speed').textContent=v.toFixed(2)+' m/s';let c=$('scene'),{x,w, h:ch}=fitCanvas(c);x.clearRect(0,0,w,ch);let track=x.createLinearGradient(w*.12,ch*.2,w*.85,ch*.82);track.addColorStop(0,'#5ad6e8');track.addColorStop(.5,'#9b8cff');track.addColorStop(1,'#ffad55');x.strokeStyle=track;x.lineWidth=13;x.lineCap='round';x.shadowColor='#59c9ee';x.shadowBlur=16;x.beginPath();x.moveTo(w*.12,ch*.2);x.lineTo(w*.85,ch*.82);x.stroke();x.shadowBlur=0;let bx=w*(.12+.73*p),by=ch*(.2+.62*p)-15;let ball=x.createRadialGradient(bx-7,by-8,2,bx,by,19);ball.addColorStop(0,'#fff4bf');ball.addColorStop(.45,'#ffbf57');ball.addColorStop(1,'#ef6a49');x.fillStyle=ball;x.shadowColor='#ffb64f';x.shadowBlur=18;x.beginPath();x.arc(bx,by,18,0,Math.PI*2);x.fill();x.shadowBlur=0;x.fillStyle='#dff7ff';x.font='13px QInter,Vazirmatn,sans-serif';x.textAlign='center';x.fillText('مسیر بدون اصطکاک',w*.5,ch*.95);drawEnergyChart(p,Et);$('science').innerHTML=`<b>نتیجه:</b> انرژی کل ${Et.toFixed(2)} ژول ثابت است. با پایین آمدن جسم، انرژی پتانسیل به جنبشی تبدیل می‌شود. <br><span class="muted">فرض: جسم از سکون شروع می‌کند و اصطکاک ناچیز است.</span>`}bindRange(['height','emass','position'],calc);$('resetBtn').onclick=()=>{[['height',10],['emass',2],['position',35]].forEach(([id,v])=>{$(id).value=v;$(id+'Val').textContent=v+' '+$(id).dataset.unit});calc()};$('measureBtn').onclick=()=>{qActivity.measures++;qEvent('measure','energy '+$('total').textContent);showToast('اندازه‌گیری ثبت شد: '+$('total').textContent)};calc()}

// QUANTUM 3.5: responsive interface and differentiated role workspaces.
let qLabCleanup=null, qLabStart=null, qLabPause=null;
labs.push(
 {id:'waves',icon:'〰️',name:'موج‌های مکانیکی',desc:'رابطه دامنه، طول موج، بسامد و سرعت انتشار موج',level:'موج و ارتعاش'},
 {id:'incline',icon:'📐',name:'سطح شیب‌دار و اصطکاک',desc:'بررسی مؤلفه وزن، نیروی عمودی و حرکت روی سطح شیب‌دار',level:'دینامیک'},
 {id:'thermal',icon:'🌡️',name:'گرمایش ماده',desc:'تغییر دمای نمونه با توان گرم‌کن، جرم و زمان',level:'گرما و ترمودینامیک'},
 {id:'orbit',icon:'🪐',name:'مدار گرانشی ماهواره',desc:'بررسی سرعت مداری و دوره گردش در ارتفاع‌های مختلف',level:'گرانش و نجوم'}
);

function openLab(id){currentLab=id;qActivity.labs++;qEvent('open_lab',id);renderLab(id)}
function renderLab(id){
  if(qLabCleanup){try{qLabCleanup()}catch(e){console.warn('Lab cleanup:',e)}}
  qLabCleanup=null;qLabStart=null;qLabPause=null;
  const item=labs.find(x=>x.id===id);if(!item){showToast('این آزمایش در دسترس نیست.');go('labs');return}
  currentLab=id;currentPage='lab';
  const root=$('content');root.dataset.lab=id;
  document.querySelectorAll('#nav button').forEach(b=>b.classList.remove('active'));
  $('pageTitle').textContent=item.name;
  $('pageSub').textContent='محیط آزمایش · متغیرها را تغییر بده، شبیه‌سازی را اجرا کن و نتیجه را اندازه‌گیری کن.';
  const views={buoyancy:buoyancyUI,pendulum:pendulumUI,rocket:rocketUI,ohm:ohmUI,optics:opticsUI,energy:energyUI,waves:wavesUI,incline:inclineUI,thermal:thermalUI,orbit:orbitUI};
  root.innerHTML=views[id]();
  const inits={buoyancy:initBuoyancy,pendulum:initPendulum,rocket:initRocket,ohm:initOhm,optics:initOptics,energy:initEnergy,waves:initWaves,incline:initIncline,thermal:initThermal,orbit:initOrbit};
  inits[id]();
  const workbench=root.querySelector('.workbench');
  if(workbench){workbench.classList.add('q-reveal-down');}
  window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  const previousCleanup=qLabCleanup;
  const redrawOnResize=()=>{const firstRange=root.querySelector('input[type=range]');if(firstRange)firstRange.dispatchEvent(new Event('input',{bubbles:true}));};
  window.addEventListener('resize',redrawOnResize,{passive:true});
  qLabCleanup=()=>{window.removeEventListener('resize',redrawOnResize);if(previousCleanup)previousCleanup();};
}
function labFrame(title,desc,canvas,controls,formula,metrics){
 const animated=['pendulum','rocket','waves','incline','thermal','orbit'].includes(currentLab);
 const runControls=currentLab==='rocket'?'<button class="secondary" id="startRocket">▶ شروع صعود</button><button class="secondary" id="pauseRocket">Ⅱ مکث</button>':(animated?'<button class="secondary" id="startLab" onclick="qStartCurrent()">▶ شروع شبیه‌سازی</button><button class="secondary" id="pauseLab" onclick="qPauseCurrent()">Ⅱ مکث</button>':'');
 const scene=currentLab==='buoyancy'
  ? '<div class="scene-stage q-buoyancy-stage"><canvas id="scene3d" class="webgl-scene" aria-label="مدل سه‌بعدی شناوری؛ با لمس یا کشیدن صحنه، دوربین را بچرخان"></canvas><div class="scene-corner-label">3D PHYSICS MODEL</div><div class="scene-legend"><span><i class="legend-water"></i> مایع</span><span><i class="legend-body"></i> جسم</span><span><i class="legend-up"></i> نیروی شناوری</span><span><i class="legend-down"></i> وزن جسم</span></div></div><div class="scene-tip">برای چرخاندن مدل، صحنه را بکش؛ با چرخ ماوس بزرگ‌نمایی کن. در موبایل با لمس و کشیدن کار می‌کند.</div>'
  : '<div class="scene-stage"><canvas id="scene" width="900" height="540" aria-label="صحنهٔ شبیه‌سازی"></canvas></div>';
 return `<section class="workbench"><div class="workhead"><div><div class="q-work-eyebrow">QUANTUM EXPERIMENT / ${String(currentLab).toUpperCase()}</div><h2>${title}</h2><p>${desc}</p></div><div class="actions"><span class="sim-status" id="simStatus">آماده اجرا</span><button class="ghost" onclick="go('labs')">← بازگشت به آزمایشگاه‌ها</button></div></div><div class="workbody"><div class="scene">${scene}<div class="toolbar">${runControls}${currentLab==='buoyancy'?'<button class="secondary" id="cameraZoomInBtn">＋ نزدیک‌تر</button><button class="secondary" id="cameraZoomOutBtn">− دورتر</button>':''}<button class="primary" id="resetBtn">↺ بازنشانی</button><button class="secondary" id="measureBtn">◎ ثبت اندازه‌گیری</button><button class="secondary" id="exportCsvBtn" onclick="exportQuantumCSV()">⇩ خروجی CSV</button><button class="secondary" id="exportPdfBtn" onclick="exportQuantumPDF()">گزارش PDF</button></div><div class="chartbox"><canvas id="chart" width="900" height="240"></canvas></div></div><aside class="controlside"><div class="q-control-head"><span>LIVE PARAMETERS</span><h3>کنترل و تنظیم متغیرها</h3><p>با تغییر هر مقدار، نتیجه و نمودار فوراً به‌روزرسانی می‌شوند.</p></div>${controls}<div class="metrics" id="metrics">${metrics}</div><div class="formula" id="formula">${formula}</div></aside></div></section>`;
}

function qStartCurrent(){if(qLabStart)qLabStart()}
function qPauseCurrent(){if(qLabPause)qLabPause()}
function qSetStatus(running,label){const el=$('simStatus');if(el){el.classList.toggle('running',!!running);el.textContent=label||(running?'در حال اجرا':'متوقف')}}
function qMeasure(lab,detail){qActivity.measures++;qEvent('measure',lab+' | '+detail);showToast('اندازه‌گیری ثبت شد: '+detail)}
function qResetRanges(values){values.forEach(([id,v])=>{const el=$(id);if(!el)return;el.value=v;const out=$(id+'Val');if(out)out.textContent=v+' '+el.dataset.unit})}

// 7 — Transverse mechanical wave. y(x,t)=A sin(2π(x/λ-ft)); v=fλ.
function wavesUI(){return labFrame('موج مکانیکی روی طناب','دامنه، طول موج و بسامد را تغییر بده و انتشار موج عرضی را در زمان مشاهده کن.',null,
 range('waveAmp','دامنه',0.1,1,0.5,0.05,'m')+range('waveLen','طول موج',1,4,2,0.1,'m')+range('waveFreq','بسامد',0.2,2,1,0.05,'Hz'),
 'y = A sin[2π(x/λ − ft)]',metric('waveSpeed','سرعت موج','—')+metric('wavePeriod','دوره تناوب','—')+metric('waveAmpMetric','دامنه','—')+metric('waveLengthMetric','طول موج','—'))+`<div class="scientific" id="science"><b>مدل موج:</b> موج عرضی سینوسی روی طناب با دامنه و بسامد ثابت منتشر می‌شود.</div>`}
function initWaves(){let t=0,raf=0,last=0,playing=false;
 function calc(){const A=+$('waveAmp').value,L=+$('waveLen').value,f=+$('waveFreq').value,v=L*f,T=1/f;
  $('waveSpeed').textContent=v.toFixed(2)+' m/s';$('wavePeriod').textContent=T.toFixed(2)+' s';$('waveAmpMetric').textContent=A.toFixed(2)+' m';$('waveLengthMetric').textContent=L.toFixed(2)+' m';
  const c=$('scene'),{x,w,h}=fitCanvas(c),mid=h*.51,scale=Math.min(h*.31,100);x.clearRect(0,0,w,h);
  x.strokeStyle='#ffffff25';x.lineWidth=1;for(let i=0;i<5;i++){let yy=mid+(i-2)*scale*.5;x.beginPath();x.moveTo(20,yy);x.lineTo(w-20,yy);x.stroke()}
  x.strokeStyle='#ffca78';x.lineWidth=2;x.beginPath();x.moveTo(20,mid);x.lineTo(w-20,mid);x.stroke();
  x.strokeStyle='#55d8ce';x.lineWidth=3;x.beginPath();for(let i=0;i<=320;i++){let px=20+(w-40)*i/320,xx=(px-20)/(w-40)*L*3,yy=mid-scale*A*Math.sin(2*Math.PI*(xx/L-f*t));i?x.lineTo(px,yy):x.moveTo(px,yy)}x.stroke();
  x.fillStyle='#e7f5ff';x.font='13px QInter,Vazirmatn,sans-serif';x.textAlign='right';x.fillText('انتشار موج عرضی',w-20,25);
  drawChart(Array.from({length:35},(_,i)=>({y:1+A*Math.sin(2*Math.PI*(i/34*3-f*t))})),'نمای موج (جابجایی نسبی)');
  $('science').innerHTML=`<b>نتیجه:</b> سرعت انتشار موج ${v.toFixed(2)} متر بر ثانیه و دوره تناوب ${T.toFixed(2)} ثانیه است. با ثابت بودن طول موج، دو برابر شدن بسامد، سرعت مدل را دو برابر می‌کند. <br><span class="muted">فرض‌ها: محیط یکنواخت و بدون میرایی؛ موج سینوسی ایده‌آل است.</span>`;
 }
 function step(ts){if(!playing)return;const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;t+=dt;calc();raf=requestAnimationFrame(step)}
 qLabStart=()=>{if(playing)return;playing=true;last=performance.now();qSetStatus(true,'در حال انتشار موج');raf=requestAnimationFrame(step)};
 qLabPause=()=>{playing=false;cancelAnimationFrame(raf);qSetStatus(false,'مکث شده')};
 bindRange(['waveAmp','waveLen','waveFreq'],calc);
 $('resetBtn').onclick=()=>{qLabPause();t=0;qResetRanges([['waveAmp',0.5],['waveLen',2],['waveFreq',1]]);calc();qSetStatus(false,'آماده اجرا')};
 $('measureBtn').onclick=()=>qMeasure('waves',`v=${$('waveSpeed').textContent}; T=${$('wavePeriod').textContent}; λ=${$('waveLengthMetric').textContent}`);
 qLabCleanup=()=>{playing=false;cancelAnimationFrame(raf)};calc();
}

// 8 — Inclined plane with kinetic friction. a=g(sinθ−μk cosθ), clamped at zero.
function inclineUI(){return labFrame('سطح شیب‌دار و اصطکاک','جرم، زاویه سطح و ضرایب اصطکاک ایستایی و جنبشی را تغییر بده؛ نیروها و حرکت جسم را بررسی کن.',null,
 range('inclineMass','جرم جسم',0.5,5,2,0.1,'kg')+range('inclineAngle','زاویه سطح',5,45,25,1,'°')+range('staticFriction','ضریب اصطکاک ایستایی',0,0.9,0.4,0.01,'μs')+range('kineticFriction','ضریب اصطکاک جنبشی',0,0.8,0.2,0.01,'μk'),
 'a = (mg sin θ − f) / m',metric('parallelForce','مؤلفه وزن موازی','—')+metric('normalForce','نیروی عمودی','—')+metric('frictionForce','نیروی اصطکاک','—')+metric('inclineAcc','شتاب روی سطح','—')+metric('inclineSpeed','سرعت جسم','—'))+`<div class="scientific" id="science"><b>مدل سطح شیب‌دار:</b> اصطکاک ایستایی تا حد μsN مانع شروع لغزش می‌شود؛ پس از شروع حرکت، اصطکاک جنبشی μkN در خلاف جهت حرکت وارد می‌شود. در این مدل μs باید دست‌کم به اندازه μk باشد.</div>`}
function initIncline(){let t=0,s=0,v=0,playing=false,raf=0,last=0;
 function vals(){
  const m=+$('inclineMass').value,deg=+$('inclineAngle').value*Math.PI/180,muS=+$('staticFriction').value;
  let muK=+$('kineticFriction').value;
  if(muK>muS){muK=muS;$('kineticFriction').value=muK;$('kineticFrictionVal').textContent=muK.toFixed(2)+' '+$('kineticFriction').dataset.unit;}
  const g=9.81,parallel=m*g*Math.sin(deg),normal=m*g*Math.cos(deg),atRest=v<1e-4;
  const held=atRest && parallel<=muS*normal;
  const fric=held?parallel:muK*normal;
  const a=held?0:(parallel-fric)/m;
  $('parallelForce').textContent=parallel.toFixed(2)+' N';$('normalForce').textContent=normal.toFixed(2)+' N';$('frictionForce').textContent=fric.toFixed(2)+' N';$('inclineAcc').textContent=a.toFixed(2)+' m/s²';$('inclineSpeed').textContent=v.toFixed(2)+' m/s';
  const c=$('scene'),{x,w,h}=fitCanvas(c);x.clearRect(0,0,w,h);const left=w*.16,base=h*.78,run=w*.68,rise=run*Math.tan(deg);const scale=Math.min(1,(h*.55)/Math.max(1,rise));const dx=run*scale,dy=rise*scale,topX=left,topY=base-dy;
  const ramp=x.createLinearGradient(left,topY,left+dx,base);ramp.addColorStop(0,'#315e83');ramp.addColorStop(1,'#132e49');x.fillStyle=ramp;x.beginPath();x.moveTo(left,base);x.lineTo(left+dx,base);x.lineTo(topX,topY);x.closePath();x.fill();x.strokeStyle='#a9d8f3';x.lineWidth=7;x.beginPath();x.moveTo(left,base);x.lineTo(left+dx,base);x.lineTo(topX,topY);x.stroke();
  const pos=Math.min(0.94,s/8),bx=topX+dx*pos,by=topY+dy*pos;x.save();x.translate(bx,by-17);x.rotate(deg);const block=x.createLinearGradient(-18,-16,18,16);block.addColorStop(0,'#fff0b9');block.addColorStop(.5,'#ffc36c');block.addColorStop(1,'#d97a32');x.fillStyle=block;x.shadowColor='#ffbb5b88';x.shadowBlur=14;x.fillRect(-18,-16,36,32);x.restore();
  const cx=bx,cy=by-17;x.strokeStyle='#52a8ff';x.lineWidth=3;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(deg)*70,cy+Math.sin(deg)*70);x.stroke();x.fillStyle='#eaf6ff';x.font='13px QInter,Vazirmatn,sans-serif';x.textAlign='right';x.fillText('حرکت روی سطح شیب‌دار',w-18,25);
  drawChart([{y:parallel},{y:fric},{y:parallel-fric}],'وزن موازی، اصطکاک و نیروی خالص');
  const state=held?'اصطکاک ایستایی جسم را در حالت سکون نگه داشته است.':a<0?'اصطکاک جنبشی سرعت جسم را کاهش می‌دهد.':'جسم در جهت پایین سطح شتاب می‌گیرد.';
  $('science').innerHTML=`<b>نتیجه:</b> مؤلفه وزن موازی سطح ${parallel.toFixed(2)} N، نیروی اصطکاک ${fric.toFixed(2)} N و شتاب ${a.toFixed(2)} m/s² است. ${state}<br><span class="muted">فرض‌ها: سطح صلب، g=9.81 m/s²، نبود مقاومت هوا و μs ≥ μk. پس از توقف، اصطکاک ایستایی دوباره بررسی می‌شود.</span>`;
  return {a,held};
 }
 function step(ts){if(!playing)return;const dt=Math.min(.04,(ts-last)/1000||.016);last=ts;const {a}=vals();const nextV=Math.max(0,v+a*dt);s+=(v+nextV)*.5*dt;v=nextV;t+=dt;if(s>=8){s=8;v=0;playing=false;qSetStatus(false,'جسم به انتهای سطح رسید')}vals();if(playing)raf=requestAnimationFrame(step)}
 qLabStart=()=>{const {a,held}=vals();if(held&&v<1e-4){showToast('اصطکاک ایستایی در این زاویه مانع شروع لغزش می‌شود. زاویه را بیشتر یا μs را کمتر کن.');return}if(playing)return;playing=true;last=performance.now();qSetStatus(true,'حرکت جسم روی سطح');raf=requestAnimationFrame(step)};
 qLabPause=()=>{playing=false;cancelAnimationFrame(raf);qSetStatus(false,'مکث شده')};
 bindRange(['inclineMass','inclineAngle','staticFriction','kineticFriction'],vals);
 $('resetBtn').onclick=()=>{qLabPause();t=0;s=0;v=0;qResetRanges([['inclineMass',2],['inclineAngle',25],['staticFriction',0.4],['kineticFriction',0.2]]);vals();qSetStatus(false,'آماده اجرا')};
 $('measureBtn').onclick=()=>qMeasure('incline',`a=${$('inclineAcc').textContent}; v=${$('inclineSpeed').textContent}; f=${$('frictionForce').textContent}; s=${s.toFixed(2)} m`);
 qLabCleanup=()=>{playing=false;cancelAnimationFrame(raf)};vals();
}

// 9 — Constant-power heating of a solid sample: Q=Pt and ΔT=Q/(mc).
function thermalUI(){return labFrame('گرمایش نمونهٔ فلزی','توان گرم‌کن، جرم نمونه و زمان را تغییر بده؛ دمای نمونه و انرژی دریافتی را در طول زمان دنبال کن.',null,
 range('sampleMass','جرم نمونه',0.2,2,0.5,0.1,'kg')+range('heaterPower','توان گرم‌کن',50,300,150,5,'W')+range('heatDuration','مدت گرمایش',10,120,60,5,'s')+range('initialTemp','دمای آغازین',250,350,293,1,'K'),
 'Q = Pt   ؛   ΔT = Q / (mc)',metric('sampleTemp','دمای نمونه','—')+metric('heatEnergy','انرژی دریافتی','—')+metric('tempRise','افزایش دما','—')+metric('heatElapsed','زمان سپری‌شده','—'))+`<div class="scientific" id="science"><b>مدل گرمایش:</b> ظرفیت گرمایی ویژه نمونه در این مدل ثابت و برابر ۴۵۰ ژول بر کیلوگرم کلوین در نظر گرفته می‌شود.</div>`}
function initThermal(){let t=0,playing=false,raf=0,last=0;const cp=450;
 function vals(){const m=+$('sampleMass').value,P=+$('heaterPower').value,dur=+$('heatDuration').value,T0=+$('initialTemp').value,Q=P*t,T=T0+Q/(m*cp),dt=T-T0;
  $('sampleTemp').textContent=T.toFixed(1)+' K';$('heatEnergy').textContent=Q.toFixed(0)+' J';$('tempRise').textContent=dt.toFixed(1)+' K';$('heatElapsed').textContent=t.toFixed(1)+' s';
  const c=$('scene'),{x,w,h}=fitCanvas(c);x.clearRect(0,0,w,h);const cx=w*.5,cy=h*.48,rad=Math.min(w,h)*.22;
  const grad=x.createRadialGradient(cx-rad*.35,cy-rad*.35,5,cx,cy,rad*1.35);grad.addColorStop(0,'#fff0bf');grad.addColorStop(.38,'#ffb65c');grad.addColorStop(1,'#a64232');x.fillStyle=grad;x.beginPath();x.arc(cx,cy,rad,0,Math.PI*2);x.fill();
  const particles=38;for(let i=0;i<particles;i++){const ang=i*2.399+t*(.4+dt*.004)*(i%2?1:-1),rr=rad*(.12+.72*((i*17%37)/37));x.fillStyle='#fff7dd';x.beginPath();x.arc(cx+Math.cos(ang)*rr,cy+Math.sin(ang)*rr,2.4+(dt/35),0,Math.PI*2);x.fill()}
  x.strokeStyle='#ffca78';x.lineWidth=5;x.beginPath();x.moveTo(cx-rad*.6,cy+rad*1.2);x.lineTo(cx+rad*.6,cy+rad*1.2);x.stroke();x.fillStyle='#eaf6ff';x.font='13px QInter,Vazirmatn,sans-serif';x.textAlign='center';x.fillText('نمونهٔ فلزی در حال دریافت گرما',cx,cy+rad*1.65);
  drawChart([{y:T0},{y:T}], 'دمای نمونه (K)');$('science').innerHTML=`<b>نتیجه:</b> پس از ${t.toFixed(1)} ثانیه، نمونه ${Q.toFixed(0)} ژول انرژی گرفته و دمایش به ${T.toFixed(1)} K رسیده است. <br><span class="muted">فرض‌ها: توان ثابت، ظرفیت گرمایی ویژه c=450 J/(kg·K)، نبود اتلاف گرما و نبود تغییر فاز. این مدل ساده‌سازی‌شده است.</span>`;
 }
 function step(ts){if(!playing)return;const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;t=Math.min(+$('heatDuration').value,t+dt);vals();if(t>=+$('heatDuration').value){playing=false;qSetStatus(false,'زمان گرمایش کامل شد');return}raf=requestAnimationFrame(step)}
 qLabStart=()=>{if(playing)return;if(t>=+$('heatDuration').value)t=0;playing=true;last=performance.now();qSetStatus(true,'در حال گرم‌شدن');raf=requestAnimationFrame(step)};
 qLabPause=()=>{playing=false;cancelAnimationFrame(raf);qSetStatus(false,'مکث شده')};
 bindRange(['sampleMass','heaterPower','heatDuration','initialTemp'],vals);
 $('resetBtn').onclick=()=>{qLabPause();t=0;qResetRanges([['sampleMass',0.5],['heaterPower',150],['heatDuration',60],['initialTemp',293]]);vals();qSetStatus(false,'آماده اجرا')};
 $('measureBtn').onclick=()=>qMeasure('thermal',`T=${$('sampleTemp').textContent}; Q=${$('heatEnergy').textContent}; t=${$('heatElapsed').textContent}`);
 qLabCleanup=()=>{playing=false;cancelAnimationFrame(raf)};vals();
}

// 10 — Circular orbit around Earth; v=sqrt(GM/r), T=2πsqrt(r³/GM).
function orbitUI(){return labFrame('مدار دایره‌ای ماهواره پیرامون زمین','ارتفاع مداری را تغییر بده و سرعت، دوره و شتاب مرکزگرا را در مدل گرانش نیوتنی بررسی کن.',null,
 range('orbitAltitude','ارتفاع از سطح زمین',200,2000,500,25,'km'),
 'v = √(GM/r)   ؛   T = 2π√(r³/GM)',metric('orbitalSpeed','سرعت مداری','—')+metric('orbitalPeriod','دوره گردش','—')+metric('orbitalAccel','شتاب مرکزگرا','—')+metric('orbitRadius','شعاع مدار','—'))+`<div class="scientific" id="science"><b>مدل مدار:</b> مدار دایره‌ای و زمین کروی با پارامتر گرانشی ثابت فرض می‌شود.</div>`}
function initOrbit(){let theta=0,playing=false,raf=0,last=0;const G=6.67430e-11,M=5.972e24,Re=6371000;
 function vals(){const h=+$('orbitAltitude').value*1000,r=Re+h,v=Math.sqrt(G*M/r),T=2*Math.PI*Math.sqrt(r*r*r/(G*M)),a=v*v/r,periodMin=T/60;
  $('orbitalSpeed').textContent=(v/1000).toFixed(2)+' km/s';$('orbitalPeriod').textContent=periodMin.toFixed(1)+' min';$('orbitalAccel').textContent=a.toFixed(2)+' m/s²';$('orbitRadius').textContent=(r/1000).toFixed(0)+' km';
  const c=$('scene'),{x,w,h:ch}=fitCanvas(c),cx=w*.5,cy=ch*.52,earth=Math.min(ch*.22,w*.18),orbit=earth*1.65;x.clearRect(0,0,w,ch);
  x.strokeStyle='#53d8ce88';x.lineWidth=2;x.beginPath();x.arc(cx,cy,orbit,0,Math.PI*2);x.stroke();
  const eg=x.createRadialGradient(cx-earth*.35,cy-earth*.35,3,cx,cy,earth);eg.addColorStop(0,'#9be5ff');eg.addColorStop(.5,'#287ec0');eg.addColorStop(1,'#123c71');x.fillStyle=eg;x.beginPath();x.arc(cx,cy,earth,0,Math.PI*2);x.fill();
  x.strokeStyle='#72b5de';x.lineWidth=1.5;x.beginPath();x.ellipse(cx,cy,earth*.98,earth*.38,-.3,0,Math.PI*2);x.stroke();
  const sx=cx+Math.cos(theta)*orbit,sy=cy+Math.sin(theta)*orbit;x.strokeStyle='#ffca78';x.lineWidth=2;x.beginPath();x.moveTo(cx,cy);x.lineTo(sx,sy);x.stroke();x.fillStyle='#ffca78';x.beginPath();x.arc(sx,sy,8,0,Math.PI*2);x.fill();
  x.fillStyle='#eaf6ff';x.font='13px QInter,Vazirmatn,sans-serif';x.textAlign='center';x.fillText('زمین و مدار ماهواره',cx,ch-18);
  drawChart(Array.from({length:10},(_,i)=>({y:Math.sqrt(G*M/(Re+(200+i*200)*1000))/1000})), 'سرعت مداری بر حسب ارتفاع (km/s)');
  $('science').innerHTML=`<b>نتیجه:</b> در ارتفاع ${$('orbitAltitude').value} کیلومتر، سرعت مداری مدل ${ (v/1000).toFixed(2)} کیلومتر بر ثانیه و دوره گردش ${periodMin.toFixed(1)} دقیقه است. با افزایش شعاع مدار، سرعت مداری کاهش و دوره گردش افزایش می‌یابد. <br><span class="muted">فرض‌ها: مدار دایره‌ای، تنها گرانش زمین، بدون جو و بدون اثر ماه یا خورشید. انیمیشن برای نمایش دیداری با ضریب ۳۰۰ برابر سریع شده؛ مقادیر سرعت و دوره، مقدار فیزیکی مدل هستند.</span>`;
  return {T};
 }
 function step(ts){if(!playing)return;const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;const {T}=vals();theta+=dt*300*2*Math.PI/T;raf=requestAnimationFrame(step)}
 qLabStart=()=>{if(playing)return;playing=true;last=performance.now();qSetStatus(true,'ماهواره در مدار');raf=requestAnimationFrame(step)};
 qLabPause=()=>{playing=false;cancelAnimationFrame(raf);qSetStatus(false,'مکث شده')};bindRange(['orbitAltitude'],vals);
 $('resetBtn').onclick=()=>{qLabPause();theta=0;qResetRanges([['orbitAltitude',500]]);vals();qSetStatus(false,'آماده اجرا')};
 $('measureBtn').onclick=()=>qMeasure('orbit',`v=${$('orbitalSpeed').textContent}; T=${$('orbitalPeriod').textContent}; altitude=${$('orbitAltitude').value} km`);
 qLabCleanup=()=>{playing=false;cancelAnimationFrame(raf)};vals();
}

// Replace the original pendulum timer with a cancellable animation loop.
function initPendulum(){let theta=+$('angle').value*Math.PI/180,omega=0,playing=false,raf=0,last=0;
 function getPeriod(L,g,theta0){const q=theta0*theta0,correction=1+q/16+11*q*q/3072+173*q*q*q/737280;return 2*Math.PI*Math.sqrt(L/g)*correction;}
 function calc(){
  const L=+$('length').value,g=+$('gravity').value,theta0=+$('angle').value*Math.PI/180,T=getPeriod(L,g,theta0),f=1/T,om=2*Math.PI/T,vmax=Math.sqrt(2*g*L*(1-Math.cos(theta0)));
  $('period').textContent=T.toFixed(3)+' s';$('frequency').textContent=f.toFixed(3)+' Hz';$('omega').textContent=om.toFixed(3)+' rad/s';$('maxspeed').textContent=vmax.toFixed(3)+' m/s';
  const c=$('scene'),{x,w,h}=fitCanvas(c),px=w/2,py=65,len=Math.min(h*.68,L*150),bx=px+len*Math.sin(theta),by=py+len*Math.cos(theta);
  x.clearRect(0,0,w,h);const glow=x.createRadialGradient(px,py+len*.55,3,px,py+len*.55,Math.max(20,len*.48));glow.addColorStop(0,'#54d9e055');glow.addColorStop(1,'#54d9e000');x.fillStyle=glow;x.fillRect(0,0,w,h);
  x.strokeStyle='#9ab3cd';x.lineWidth=7;x.beginPath();x.moveTo(px-70,py);x.lineTo(px+70,py);x.stroke();x.strokeStyle='#e3edf8';x.lineWidth=3;x.beginPath();x.moveTo(px,py);x.lineTo(bx,by);x.stroke();const bob=x.createRadialGradient(bx-7,by-8,2,bx,by,22);bob.addColorStop(0,'#fff4cc');bob.addColorStop(.55,'#ffca78');bob.addColorStop(1,'#bb713d');x.fillStyle=bob;x.shadowColor='#ffc56b88';x.shadowBlur=16;x.beginPath();x.arc(bx,by,20,0,Math.PI*2);x.fill();x.shadowBlur=0;
  x.fillStyle='#55d8ce';x.font='13px QInter,Vazirmatn,sans-serif';x.textAlign='center';x.fillText('آونگ ساده',px,by+45);drawChart(Array.from({length:10},(_,i)=>({y:getPeriod(.2+i*.2,g,theta0)})),'دوره با تغییر طول نخ (s)');
  $('science').innerHTML=`<b>نتیجه:</b> دورهٔ تناوب با اصلاح دامنه ${T.toFixed(3)} ثانیه و سرعت بیشینه ${vmax.toFixed(3)} متر بر ثانیه است. حرکت با معادلهٔ غیرخطی θ̈ = −(g/L) sin θ محاسبه می‌شود.<br><span class="muted">برای دوره از بسط تصحیح دامنه تا جملهٔ θ₀⁶ استفاده شده است؛ در زاویه‌های بزرگ‌تر از بازهٔ این آزمایش، به مدل دقیق‌تری نیاز است.</span>`;
 }
 function resetToStart(){theta=+$('angle').value*Math.PI/180;omega=0;}
 function step(ts){if(!playing)return;const frameDt=Math.min(.05,(ts-last)/1000||.016);last=ts;const L=+$('length').value,g=+$('gravity').value,steps=Math.max(1,Math.ceil(frameDt/.008)),dt=frameDt/steps;for(let i=0;i<steps;i++){omega+=-(g/L)*Math.sin(theta)*dt;theta+=omega*dt;}calc();raf=requestAnimationFrame(step)}
 qLabStart=()=>{if(playing)return;playing=true;last=performance.now();qSetStatus(true,'آونگ در حال نوسان');raf=requestAnimationFrame(step)};
 qLabPause=()=>{playing=false;cancelAnimationFrame(raf);qSetStatus(false,'مکث شده')};
 ['length','gravity','angle'].forEach(id=>$(id).addEventListener('input',()=>{const el=$(id);$(id+'Val').textContent=el.value+' '+el.dataset.unit;resetToStart();calc()}));
 $('resetBtn').onclick=()=>{qLabPause();qResetRanges([['length',1],['gravity',9.81],['angle',15]]);resetToStart();calc();qSetStatus(false,'آماده اجرا')};
 $('measureBtn').onclick=()=>qMeasure('pendulum','T='+$('period').textContent+'; vmax='+$('maxspeed').textContent);
 qLabCleanup=()=>{playing=false;cancelAnimationFrame(raf)};resetToStart();calc();
}

// Ensure the rocket's running animation is stopped when the user changes laboratory.

// Adapter contract: school backend may inject a verified identity object; never accept role from client-side selector.
window.QUANTUM={version:'content-v5.3',configureAuth(endpoint){qAuthEndpoint=String(endpoint||'');},configureApi(baseUrl){window.QUANTUM_CONFIG={...(window.QUANTUM_CONFIG||{}),apiBase:String(baseUrl||'').replace(/\/$/,'')};},setSchoolIdentity(identity){if(!identity||typeof identity.fullName!=='string')throw new Error('Invalid trusted identity');window.__QUANTUM_IDENTITY__={fullName:identity.fullName,grade:identity.grade||'',className:identity.className||'',role:identity.role||'student'};qStartUsageSession();qProfile();showToast('اطلاعات هویتی از آداپتور دریافت شد.');},startUsageSession(){qStartUsageSession();},getIdentity(){return window.__QUANTUM_IDENTITY__||null;},openLab};
try{render();qProfile();}finally{window.__QUANTUM_BOOT_FINISH__?.();}
