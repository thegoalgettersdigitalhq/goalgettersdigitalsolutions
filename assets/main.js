const $=s=>document.querySelector(s), nav=$("#nav"), menu=$("#menu");
menu.onclick=()=>menu.setAttribute("aria-expanded",nav.classList.toggle("open"));
const service=new URLSearchParams(location.search).get("service"); if(service&&$("#service")) $("#service").value=service;
const form=$("#enquiry");
if(form&&!form.getAttribute("action")) form.onsubmit=e=>{e.preventDefault();
  const body=[...new FormData(form)].map(([k,v])=>k+": "+v).join("\n");
  location.href="mailto:"+form.dataset.email+"?subject=Website enquiry&body="+encodeURIComponent(body);};
const search=$("#search"); let cat="All";
function filter(){let n=0;document.querySelectorAll(".post").forEach(p=>{p.hidden=!((cat==="All"||p.dataset.cat===cat)&&p.textContent.toLowerCase().includes(search.value.toLowerCase()));if(!p.hidden)n++});$("#none").hidden=n>0}
if(search){search.oninput=filter;document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{cat=b.dataset.filter;filter()})}
