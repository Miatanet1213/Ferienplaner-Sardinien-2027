(function(){
const T={morgen:["🌅","Morgen auf Sardinien","#f0b98f"],mittag:["☀️","Mittag auf Sardinien","#0f6fc0"],abend:["🌇","Abend auf Sardinien","#3b2466"],nacht:["🌙","Nacht auf Sardinien","#03060f"]};
let fixed=null;try{const q=new URLSearchParams(location.search).get("zeit");if(T[q])fixed=q}catch(e){}
function now(){const p=new Intl.DateTimeFormat("de-CH",{timeZone:"Europe/Zurich",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date());const g=t=>+p.find(x=>x.type==t).value;return[g("hour"),g("minute")]}
function tod(h){return h>=6&&h<11?"morgen":h>=11&&h<17?"mittag":h>=17&&h<21?"abend":"nacht"}
function apply(){const [hh,mm]=now();const k=fixed||tod(hh);document.documentElement.dataset.tod=k;const t=T[k];
 const el=document.getElementById("tod");if(el)el.textContent=`${t[0]} ${t[1]}${fixed?"":" · "+String(hh).padStart(2,"0")+":"+String(mm).padStart(2,"0")}`;
 const m=document.getElementById("tc");if(m)m.content=t[2];
 document.querySelectorAll(".todsw button").forEach(b=>b.classList.toggle("on",(b.dataset.k||"")==(fixed||"")))}
window.setTod=k=>{fixed=k||null;apply()};
apply();setInterval(apply,60000);
// sanftes Einblenden beim Scrollen; schon gezeigte Elemente erscheinen nach Neuzeichnen sofort
const seen=new Set();const key=e=>e.id||e.querySelector("h2,h3,h4")?.textContent||"";
const io="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");seen.add(key(e.target));io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px",threshold:.08}):null;
function scan(){document.querySelectorAll(".rv:not(.in):not([data-o])").forEach(e=>{if(!io||seen.has(key(e))){e.classList.add("now","in");requestAnimationFrame(()=>e.classList.remove("now"));return}e.dataset.o=1;io.observe(e)})}
new MutationObserver(()=>scan()).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener("DOMContentLoaded",scan);
})();
