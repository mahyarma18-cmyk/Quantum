/* Guard running animations when a mobile browser backgrounds the tab. */
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&typeof qLabPause==='function')qLabPause();
});
