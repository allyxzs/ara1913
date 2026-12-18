// Trilingual page (EN default, PT/ES selector, localStorage).
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Spice Blend Builder · ara1913</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#f472b633,transparent),#0b0f17;color:#e8edf5;min-height:100vh}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px) 6px}
h1{font-size:clamp(26px,4.4vw,42px);margin:0;letter-spacing:-.02em}h1 .num{color:#f472b6}
.sub{color:#9fb0c7;margin:6px 0 0;font-size:clamp(14px,2vw,17px)}
.langs{display:flex;gap:6px;background:#141d2d;border:1px solid #26344c;border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#9fb0c7;padding:7px 15px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#f472b6;color:#0b0f17}
main{padding:18px clamp(16px,4vw,44px) 34px;max-width:1180px;margin:0 auto}
.card{background:linear-gradient(160deg,#16202f,#101826);border:1px solid #26344c;border-radius:22px;padding:22px;box-shadow:0 18px 44px #0008;backdrop-filter:blur(6px)}
.hero{text-align:center}.hero svg{max-width:100%;height:auto}.hero p{color:#f472b6;font-weight:700;margin:8px 0 0}
.form{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:4px}
label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:700;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em}
input,select{background:#0d1420;border:1px solid #2b3c58;color:#e8edf5;border-radius:13px;padding:12px 13px;font-size:16px;width:100%}
.actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:18px}
button.go{background:#f472b6;color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:800;cursor:pointer}
button.ghost{background:transparent;color:#f472b6;border:1.5px solid #f472b6;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer}
.note{margin-top:16px;background:#f472b614;border:1px solid #f472b655;border-radius:14px;padding:12px 15px;color:#d7e1ef;font-size:14px}
h2{margin:0 0 14px;font-size:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px}
.stat{background:#0d1420;border:1px solid #26344c;border-radius:16px;padding:14px}.stat b{display:block;font-size:26px;color:#f472b6;word-break:break-word}
.stat span{font-size:12px;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.warn{grid-column:1/-1;background:#2a1a12;border:1px solid #b4530955;border-radius:14px;padding:12px 15px;color:#fcd9b8}
footer{padding:0 clamp(16px,4vw,44px) 26px;color:#7286a0;font-size:13px;text-align:center}
.wrap{display:grid;grid-template-columns:minmax(240px,4fr) minmax(300px,8fr);gap:22px}@media(max-width:760px){.wrap{grid-template-columns:1fr}}.hero svg{width:100%;height:auto}
</style></head><body>
<header><div><h1><span class="num">ara1913</span> <span id="t-title"></span></h1><p class="sub" id="t-subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main><div class="wrap">
<section class="card hero"><svg viewBox="0 0 320 200" width="320" height="200" role="img" aria-label="hero"><rect x="34" y="22" width="54" height="46" rx="10" fill="#1b2637" stroke="#f472b6" stroke-width="3"/><circle cx="61" cy="40" r="9" fill="#f472b6"/><rect x="47" y="56" width="28" height="5" rx="2.5" fill="#f472b6" opacity="0.55"/><rect x="102" y="22" width="54" height="46" rx="10" fill="#1b2637" stroke="#f59e0b" stroke-width="3"/><circle cx="129" cy="40" r="9" fill="#f59e0b"/><rect x="115" y="56" width="28" height="5" rx="2.5" fill="#f59e0b" opacity="0.55"/><rect x="170" y="22" width="54" height="46" rx="10" fill="#1b2637" stroke="#4ade80" stroke-width="3"/><circle cx="197" cy="40" r="9" fill="#4ade80"/><rect x="183" y="56" width="28" height="5" rx="2.5" fill="#4ade80" opacity="0.55"/><rect x="238" y="22" width="54" height="46" rx="10" fill="#1b2637" stroke="#38bdf8" stroke-width="3"/><circle cx="265" cy="40" r="9" fill="#38bdf8"/><rect x="251" y="56" width="28" height="5" rx="2.5" fill="#38bdf8" opacity="0.55"/><rect x="34" y="80" width="54" height="46" rx="10" fill="#1b2637" stroke="#e879f9" stroke-width="3"/><circle cx="61" cy="98" r="9" fill="#e879f9"/><rect x="47" y="114" width="28" height="5" rx="2.5" fill="#e879f9" opacity="0.55"/><rect x="102" y="80" width="54" height="46" rx="10" fill="#1b2637" stroke="#facc15" stroke-width="3"/><circle cx="129" cy="98" r="9" fill="#facc15"/><rect x="115" y="114" width="28" height="5" rx="2.5" fill="#facc15" opacity="0.55"/><rect x="170" y="80" width="54" height="46" rx="10" fill="#1b2637" stroke="#f472b6" stroke-width="3"/><circle cx="197" cy="98" r="9" fill="#f472b6"/><rect x="183" y="114" width="28" height="5" rx="2.5" fill="#f472b6" opacity="0.55"/><rect x="238" y="80" width="54" height="46" rx="10" fill="#1b2637" stroke="#f59e0b" stroke-width="3"/><circle cx="265" cy="98" r="9" fill="#f59e0b"/><rect x="251" y="114" width="28" height="5" rx="2.5" fill="#f59e0b" opacity="0.55"/><rect x="34" y="138" width="54" height="46" rx="10" fill="#1b2637" stroke="#4ade80" stroke-width="3"/><circle cx="61" cy="156" r="9" fill="#4ade80"/><rect x="47" y="172" width="28" height="5" rx="2.5" fill="#4ade80" opacity="0.55"/><rect x="102" y="138" width="54" height="46" rx="10" fill="#1b2637" stroke="#38bdf8" stroke-width="3"/><circle cx="129" cy="156" r="9" fill="#38bdf8"/><rect x="115" y="172" width="28" height="5" rx="2.5" fill="#38bdf8" opacity="0.55"/><rect x="170" y="138" width="54" height="46" rx="10" fill="#1b2637" stroke="#e879f9" stroke-width="3"/><circle cx="197" cy="156" r="9" fill="#e879f9"/><rect x="183" y="172" width="28" height="5" rx="2.5" fill="#e879f9" opacity="0.55"/><rect x="238" y="138" width="54" height="46" rx="10" fill="#1b2637" stroke="#facc15" stroke-width="3"/><circle cx="265" cy="156" r="9" fill="#facc15"/><rect x="251" y="172" width="28" height="5" rx="2.5" fill="#facc15" opacity="0.55"/></svg><p id="t-hero"></p><div class="note" id="t-note"></div></section>
<section class="card"><form class="form" id="form"></form>
<div class="actions"><button class="go" id="run"></button><button class="ghost" id="demo"></button></div></section>
</div>
<section class="card" style="margin-top:22px"><h2 id="t-result"></h2><div class="grid" id="out"></div></section>
</main><footer id="t-footer"></footer>
<script>
var I18N={"en": {"title": "Spice Blend Builder", "subtitle": "Blends by cuisine, heat and aroma in balance", "hero": "The tin grid, one cuisine per row", "run": "Build blend", "demo": "Load demo", "result": "Jar recipe", "note": "Chili heat varies: taste, adjust, label the jar with the date.", "footer": "Local and private · 127.0.0.1 only · zero dependencies", "f_blend": "Blend", "f_total_g": "Jar size (g)", "f_heat": "Heat (1-5)", "opt_garam_masala": "Garam masala", "opt_ras_el_hanout": "Ras el hanout", "opt_cajun": "Cajun", "opt_shichimi": "Shichimi", "opt_berbere": "Berbere", "opt_zaatar": "Za'atar", "r_ingredients": "Ingredients (g)", "r_heat_score": "Heat score", "r_aroma_score": "Aroma score", "r_tsp_per_dish": "Tsp per dish", "r_storage_months": "Best within (months)", "r_warnings": "Warnings", "w_very_hot": "Very hot: start with half the suggested amount.", "w_no_heat": "This blend has no hot ingredient; heat level ignored.", "w_toast": "Toast whole spices briefly before grinding for more aroma."}, "pt": {"title": "Spice Blend Builder", "subtitle": "Misturas por cozinha, picância e aroma em equilíbrio", "hero": "A grade de latinhas, uma cozinha por fileira", "run": "Montar mistura", "demo": "Carregar demo", "result": "Receita do pote", "note": "A picância varia: prove, ajuste e rotule o pote com a data.", "footer": "Local e privado · só 127.0.0.1 · zero dependências", "f_blend": "Mistura", "f_total_g": "Tamanho do pote (g)", "f_heat": "Picância (1–5)", "opt_garam_masala": "Garam masala", "opt_ras_el_hanout": "Ras el hanout", "opt_cajun": "Cajun", "opt_shichimi": "Shichimi", "opt_berbere": "Berbere", "opt_zaatar": "Zaatar", "r_ingredients": "Ingredientes (g)", "r_heat_score": "Pontuação de picância", "r_aroma_score": "Pontuação de aroma", "r_tsp_per_dish": "Colheres de chá por prato", "r_storage_months": "Melhor em até (meses)", "r_warnings": "Alertas", "w_very_hot": "Muito picante: comece com metade da quantidade sugerida.", "w_no_heat": "Esta mistura não tem ingrediente picante; nível ignorado.", "w_toast": "Toste especiarias inteiras antes de moer para mais aroma."}, "es": {"title": "Spice Blend Builder", "subtitle": "Mezclas por cocina, picante y aroma en equilibrio", "hero": "La rejilla de latitas, una cocina por fila", "run": "Crear mezcla", "demo": "Cargar demo", "result": "Receta del frasco", "note": "El picante varía: prueba, ajusta y etiqueta el frasco con la fecha.", "footer": "Local y privado · solo 127.0.0.1 · cero dependencias", "f_blend": "Mezcla", "f_total_g": "Tamaño del frasco (g)", "f_heat": "Picante (1–5)", "opt_garam_masala": "Garam masala", "opt_ras_el_hanout": "Ras el hanout", "opt_cajun": "Cajún", "opt_shichimi": "Shichimi", "opt_berbere": "Berbere", "opt_zaatar": "Zaatar", "r_ingredients": "Ingredientes (g)", "r_heat_score": "Puntuación de picante", "r_aroma_score": "Puntuación de aroma", "r_tsp_per_dish": "Cucharaditas por plato", "r_storage_months": "Mejor en (meses)", "r_warnings": "Avisos", "w_very_hot": "Muy picante: empieza con la mitad de la cantidad sugerida.", "w_no_heat": "Esta mezcla no tiene ingrediente picante; nivel ignorado.", "w_toast": "Tuesta las especias enteras antes de moler para más aroma."}};
var FIELDS=[{"id": "blend", "type": "select", "options": ["garam_masala", "ras_el_hanout", "cajun", "shichimi", "berbere", "zaatar"], "default": "garam_masala"}, {"id": "total_g", "type": "number", "options": null, "default": 60}, {"id": "heat", "type": "number", "options": null, "default": 3}];
var lang=localStorage.getItem("ara1913-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function buildForm(){
  var f=document.getElementById("form");f.innerHTML="";
  FIELDS.forEach(function(fd){
    var lab=document.createElement("label");lab.textContent=t("f_"+fd.id);
    var inp;
    if(fd.type==="select"){inp=document.createElement("select");
      fd.options.forEach(function(o){var op=document.createElement("option");op.value=o;op.textContent=t("opt_"+o);inp.appendChild(op);});
    }else{inp=document.createElement("input");inp.type="number";inp.step="any";}
    inp.id="in-"+fd.id;inp.value=fd.default;lab.appendChild(inp);f.appendChild(lab);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  ["title","subtitle","hero","note","result","footer"].forEach(function(k){
    document.getElementById("t-"+k).textContent=t(k);});
  document.getElementById("run").textContent=t("run");
  document.getElementById("demo").textContent=t("demo");
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on",b.dataset.lang===lang);});
  var vals={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);if(el)vals[fd.id]=el.value;});
  buildForm();
  FIELDS.forEach(function(fd){if(vals[fd.id]!==undefined)document.getElementById("in-"+fd.id).value=vals[fd.id];});
}
function fmt(v){
  if(Array.isArray(v))return v.map(function(x){return t("w_"+x)!==("w_"+x)?t("w_"+x):x;}).join(" ");
  if(v&&typeof v==="object")return Object.keys(v).map(function(k){return k.replace(/_/g," ")+": "+v[k];}).join(" · ");
  return String(v);
}
function render(data){
  var out=document.getElementById("out");out.innerHTML="";
  Object.keys(data).forEach(function(k){
    if(k==="warnings"&&(!data[k]||!data[k].length))return;
    var d=document.createElement("div");
    if(k==="warnings"){d.className="warn";d.textContent=t("r_warnings")+": "+fmt(data[k]);}
    else{d.className="stat";var b=document.createElement("b");b.textContent=fmt(data[k]);
      var s=document.createElement("span");s.textContent=t("r_"+k)!==("r_"+k)?t("r_"+k):k.replace(/_/g," ");
      d.appendChild(b);d.appendChild(s);}
    out.appendChild(d);
  });
}
function payload(){
  var p={};FIELDS.forEach(function(fd){var v=document.getElementById("in-"+fd.id).value;
    p[fd.id]=fd.type==="select"?v:Number(v);});return p;
}
document.getElementById("run").addEventListener("click",function(){
  fetch("/api/blend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
    .then(function(r){return r.json();}).then(render);
});
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(render);
});
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click",function(){lang=b.dataset.lang;
    localStorage.setItem("ara1913-lang",lang);applyLang();});
});
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(render);
</script></body></html>
`;
