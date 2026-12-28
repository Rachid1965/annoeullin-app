/* Info trafic ilévia (perturbations en temps réel) – AnnoeullinInTheAir « Ma ville ».
   Source : ilévia – Métropole européenne de Lille, données ouvertes (data.lillemetropole.fr, mise à jour en continu).
   S'affiche en haut du volet « Bus » : lignes qui passent à moins de 8 km d'Annœullin, puis métro et tram, puis le reste du réseau. */
(function(){
var SRC='https://data.lillemetropole.fr/geoserver/ogc/features/v1/collections/dsp_ilevia:perturbations/items?f=application/json&limit=300';
var HUB='https://app.metropoleintheair.com/data/transport/'+((window.CFG&&CFG.key)||'annoeullin');
var HOME=(window.CFG&&CFG.home)||[50.5313,2.9340];
var LGS=['fr','en','nl','de','es'];
function lg(){var l=String(document.documentElement.lang||'fr').slice(0,2);return LGS.indexOf(l)<0?'fr':l}
function ix(){return LGS.indexOf(lg())}
var T={
 titre:['Info trafic ilévia','ilévia service updates','Verkeersinfo ilévia','Verkehrsinfo ilévia','Información de tráfico ilévia'],
 rien:['Aucune perturbation annoncée sur les lignes autour d\'Annœullin.','No disruption announced on the lines around Annœullin.','Geen storing gemeld op de lijnen rond Annœullin.','Keine Störung auf den Linien rund um Annœullin gemeldet.','No hay incidencias anunciadas en las líneas cerca de Annœullin.'],
 pres:['Lignes autour d\'Annœullin','Lines around Annœullin','Lijnen rond Annœullin','Linien rund um Annœullin','Líneas cerca de Annœullin'],
 metro:['Métro et tram','Metro and tram','Metro en tram','U-Bahn und Straßenbahn','Metro y tranvía'],
 autres:['Autres lignes du réseau','Other lines','Andere lijnen','Andere Linien','Otras líneas'],
 fr:['','Message from ilévia, in French.','Bericht van ilévia, in het Frans.','Meldung von ilévia, auf Französisch.','Mensaje de ilévia, en francés.'],
 src:['Source : ilévia – Métropole européenne de Lille (données ouvertes), mis à jour en continu.','Source: ilévia – Lille European Metropolis (open data), updated continuously.','Bron: ilévia – Métropole européenne de Lille (open data), doorlopend bijgewerkt.','Quelle: ilévia – Métropole européenne de Lille (offene Daten), laufend aktualisiert.','Fuente: ilévia – Métropole européenne de Lille (datos abiertos), actualizado continuamente.'],
 maj:['Mis à jour','Updated','Bijgewerkt','Aktualisiert','Actualizado'],
 ligne:['Ligne','Line','Lijn','Linie','Línea']
};
function t(k){var v=T[k];return v[ix()]||v[0]}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var CSS='#mvPert{margin:6px 0 12px;border:1px solid var(--line,#ddd);border-radius:12px;background:#fff}#mvPert>summary{list-style:none;cursor:pointer;padding:10px 12px;font-weight:700;display:flex;gap:8px;align-items:center}#mvPert>summary::-webkit-details-marker{display:none}#mvPert .nb{margin-left:auto;background:#c62828;color:#fff;border-radius:10px;padding:1px 8px;font-size:12px}#mvPert .nb.z{background:#2e7d32}#mvPert .in{padding:0 12px 10px}#mvPert h5{margin:10px 0 4px;font-size:13px;text-transform:uppercase;letter-spacing:.03em;color:var(--muted,#666)}#mvPert .it{border-top:1px solid var(--line,#eee);padding:8px 0;font-size:14px;line-height:1.4}#mvPert .it p{margin:4px 0 0;white-space:pre-line}#mvPert .ty{font-size:12px;color:var(--muted,#666)}#mvPert .ln{display:inline-block;min-width:26px;text-align:center;border-radius:6px;padding:1px 6px;font-weight:700;font-size:13px;margin-right:4px}#mvPert .n{font-size:12px;color:var(--muted,#666);margin-top:8px}#mvPert details.o>summary{cursor:pointer;font-size:14px;margin-top:8px}';
var DATA=null,ROUTES={},NEAR={},T0=0,LIGNES_OK=false;
function loadLignes(){if(LIGNES_OK)return Promise.resolve();return Promise.all([fetch(HUB+'/stops.json').then(function(r){return r.json()}),fetch(HUB+'/routes.json').then(function(r){return r.json()})]).then(function(a){
 a[0].forEach(function(s){var d=Math.sqrt(Math.pow((s[2]-HOME[0])*110.5,2)+Math.pow((s[3]-HOME[1])*70.8,2));if(d<=8)s[4].forEach(function(r){NEAR[r]=1})});ROUTES=a[1]||{};LIGNES_OK=true}).catch(function(){LIGNES_OK=true})}
function load(){return fetch(SRC,{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.features){DATA=j.features.map(function(f){return f.properties||{}});T0=Date.now()}}).catch(function(){})}
function ligneDe(c){var m=/LineRef::([^:]+)/.exec(String(c||''));return m?m[1]:''}
function groupe(l){if(NEAR[l])return 0;if(/^(ME|M)\d|^T$|^TRAM|^R$|^TR/i.test(l))return 1;return 2}
function badge(l){var x=ROUTES[l]||[l,'#1f4fa8','#fff'];return '<span class="ln" style="background:'+esc(x[1])+';color:'+esc(x[2])+'">'+esc(l==='ME1'?'M1':l==='ME2'?'M2':x[0])+'</span>'}
var TA=document.createElement('textarea');function propre(s){TA.innerHTML=String(s||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/(p|div|li)>/gi,'\n').replace(/<[^>]*>/g,'');return TA.value.replace(/\u200b/g,'\n').replace(/[ \t]+\n/g,'\n').replace(/\n{2,}/g,'\n').trim()}
function render(box){
 if(!DATA){box.style.display='none';return}box.style.display='';
 var par={},G=[[],[],[]];DATA.forEach(function(p){var l=ligneDe(p.cible)||'?',k=propre(p.message);var e=par[k];if(!e){e=par[k]={l:[],ty:p.type_perturbation||'',m:propre(p.message),fin:p.heure_fin_prevue,g:2};}if(e.l.indexOf(l)<0)e.l.push(l);e.g=Math.min(e.g,groupe(l))});
 Object.keys(par).forEach(function(k){G[par[k].g].push(par[k])});
 var it=function(e){return '<div class="it">'+e.l.map(badge).join('')+(e.ty?' <span class="ty">'+esc(e.ty)+'</span>':'')+'<p>'+esc(e.m)+'</p></div>'};
 var nb=G[0].length,ouvert=box.open;
 var h='<summary><span>⚠️ '+t('titre')+'</span><span class="nb'+(nb?'':' z')+'">'+(nb?nb:'✓')+'</span></summary><div class="in">'+
  '<h5>'+t('pres')+'</h5>'+(nb?G[0].map(it).join(''):'<div class="it">'+t('rien')+'</div>')+
  (G[1].length?'<h5>'+t('metro')+'</h5>'+G[1].map(it).join(''):'')+
  (G[2].length?'<details class="o"><summary>'+t('autres')+' ('+G[2].length+')</summary>'+G[2].map(it).join('')+'</details>':'')+
  (ix()?'<div class="n">'+t('fr')+'</div>':'')+'<div class="n">'+t('src')+' '+t('maj')+' : '+new Date(T0).toLocaleTimeString(lg(),{hour:'2-digit',minute:'2-digit'})+'</div></div>';
 box.innerHTML=h;box.open=ouvert||nb>0;
}
function monter(){var p=document.getElementById('mvP_bus');if(!p||document.getElementById('mvPert'))return;var h=p.querySelector('h3');if(!h)return;
 if(!document.getElementById('mvPertCss')){var st=document.createElement('style');st.id='mvPertCss';st.textContent=CSS;document.head.appendChild(st)}
 var d=document.createElement('details');d.id='mvPert';d.style.display='none';h.insertAdjacentElement('afterend',d);
 var go=function(){if(DATA&&Date.now()-T0<120000){render(d);return}Promise.all([loadLignes(),load()]).then(function(){render(d)})};go();}
setInterval(function(){var d=document.getElementById('mvPert');if(d&&document.visibilityState==='visible'&&Date.now()-T0>180000)load().then(function(){render(d)})},60000);
new MutationObserver(monter).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState!=='loading')monter();else document.addEventListener('DOMContentLoaded',monter);
})();
