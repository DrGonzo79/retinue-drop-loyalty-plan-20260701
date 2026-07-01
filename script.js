const counters=[['repeatRevenue',84200,'currency'],['vipConversion',41,'percent']];
const ease=t=>1-Math.pow(1-t,3);
function animate(){counters.forEach(([id,target,type])=>{const el=document.getElementById(id);if(!el)return;let start;function step(ts){start??=ts;const p=Math.min(1,(ts-start)/900);const v=Math.round(target*ease(p));el.textContent=type==='currency'?`$${(v/1000).toFixed(1)}K`:`${v}%`;if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)})}
const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){animate();io.disconnect()}},{threshold:.35});
io.observe(document.querySelector('.kpis'));
