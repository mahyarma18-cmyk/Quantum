/* QUANTUM v3.4: accessible responsive navigation drawer */
(() => {
  const shell=document.querySelector('.shell');
  const side=document.getElementById('quantumSidebar');
  const toggle=document.getElementById('sidebarToggle');
  const backdrop=document.getElementById('sidebarBackdrop');
  const nav=document.getElementById('nav');
  if(!shell||!side||!toggle||!backdrop)return;
  const mobile=()=>window.matchMedia('(max-width:700px)').matches;
  const setCollapsed=(collapsed,focusMenu=false)=>{
    shell.classList.toggle('sidebar-collapsed',collapsed);
    toggle.setAttribute('aria-expanded',String(!collapsed));
    toggle.setAttribute('aria-label',collapsed?'باز کردن فهرست بخش‌ها':'بستن فهرست بخش‌ها');
    toggle.textContent=collapsed?'☰':'✕';
    const showBackdrop=mobile()&&!collapsed;
    backdrop.classList.toggle('visible',showBackdrop);
    backdrop.setAttribute('aria-hidden',String(!showBackdrop));
    document.body.classList.toggle('q-menu-open',showBackdrop);
    if(showBackdrop&&focusMenu){const first=side.querySelector('button:not([disabled])');if(first)first.focus({preventScroll:true});}
  };
  setCollapsed(mobile());
  toggle.addEventListener('click',()=>setCollapsed(!shell.classList.contains('sidebar-collapsed'),true));
  backdrop.addEventListener('click',()=>setCollapsed(true));
  side.addEventListener('click',event=>{
    if(mobile()&&event.target.closest('button')){
      const button=event.target.closest('button');
      if(button!==toggle)setCollapsed(true);
    }
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&mobile()&&!shell.classList.contains('sidebar-collapsed')){setCollapsed(true);toggle.focus({preventScroll:true});}});
  let wasMobile=mobile();
  window.addEventListener('resize',()=>{
    const nowMobile=mobile();
    if(nowMobile!==wasMobile){setCollapsed(nowMobile);wasMobile=nowMobile;}
    else if(!nowMobile){setCollapsed(false);}
  },{passive:true});
})();
