/* Associations et clubs – AnnoeullinInTheAir « Ma ville ».
   Données : onglet « Associations » du tableau de la mairie (Grist), via api.metropoleintheair.com/maville/<ville>/services. 5 langues.
   La rubrique ne s'affiche que si la mairie a publié au moins une fiche (Publier = Oui). */
(function(){
var API='https://api.metropoleintheair.com/maville/'+((window.CFG&&CFG.key)||'annoeullin')+'/services';
var LGS=['fr','en','nl','de','es'];
function lg(){var l=String(document.documentElement.lang||'fr').slice(0,2);return LGS.indexOf(l)<0?'fr':l}
function ix(){return LGS.indexOf(lg())}
var T={
 titre:['Associations et clubs','Clubs and associations','Verenigingen en clubs','Vereine und Clubs','Asociaciones y clubes'],
 intro:['Les clubs et associations de la commune. Fiches tenues à jour par la mairie.','The town\'s clubs and associations. Kept up to date by the town hall.','De clubs en verenigingen van de gemeente. Bijgehouden door het gemeentehuis.','Die Vereine und Clubs der Gemeinde. Vom Rathaus gepflegt.','Los clubes y asociaciones del municipio. Fichas actualizadas por el ayuntamiento.'],
 tous:['Toutes','All','Alle','Alle','Todas'],
 cherche:['Rechercher un club, une activité…','Search a club, an activity…','Zoek een club, een activiteit…','Verein, Aktivität suchen…','Buscar un club, una actividad…'],
 rien:['Aucune fiche ne correspond.','No match.','Geen resultaat.','Kein Treffer.','Ningún resultado.'],
 site:['Site','Website','Website','Website','Web'],
 yaller:['Y aller','Directions','Route','Route','Cómo llegar']
};
var ACT={'Sport':['⚽','Sport','Sport','Sport','Sport','Deporte'],'Culture':['🎭','Culture','Culture','Cultuur','Kultur','Cultura'],'Musique':['🎵','Musique','Music','Muziek','Musik','Música'],
 'Loisirs':['🎲','Loisirs','Leisure','Vrije tijd','Freizeit','Ocio'],'Solidarité':['🤝','Solidarité','Solidarity','Solidariteit','Solidarität','Solidaridad'],'Jeunesse':['🧒','Jeunesse','Youth','Jeugd','Jugend','Juventud'],
 'Seniors':['🧓','Seniors','Seniors','Senioren','Senioren','Mayores'],'Environnement':['🌳','Environnement','Environment','Milieu','Umwelt','Medio ambiente'],'Mémoire':['🎖️','Mémoire et anciens combattants','Remembrance and veterans','Herdenking en veteranen','Gedenken und Veteranen','Memoria y veteranos'],
 'Autre':['📌','Autres','Other','Overige','Sonstige','Otras']};
function t(k){var v=T[k];return v[ix()]||v[0]}
function act(a){var x=ACT[a]||ACT.Autre;return [x[0],x[1+ix()]||x[1]]}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function tx(o){if(!o)return '';if(typeof o==='string')return o;return o[lg()]||o.fr||''}
function norm(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/œ/g,'oe')}
var CSS='#assos .body{padding:0 14px 14px}#assos .asC{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}#assos .asC button{border:1px solid var(--line,#ddd);background:#fff;border-radius:18px;padding:6px 10px;font:500 13px Inter,sans-serif;cursor:pointer;color:var(--ink,#222)}#assos .asC button.on{background:var(--navy,#1f2a5a);color:#fff;border-color:transparent}#assos input{width:100%;box-sizing:border-box;padding:10px;border:1px solid var(--line,#ddd);border-radius:10px;font-size:15px}#assos .asF{border:1px solid var(--line,#eee);border-radius:12px;padding:10px 12px;margin:8px 0;background:#fff}#assos .asF b{display:block}#assos .asF small{display:block;color:var(--muted,#666);margin-top:3px;font-size:13px}#assos .asF p{margin:6px 0 0;font-size:14px;line-height:1.4}#assos .asF a{display:inline-block;margin:6px 10px 0 0;font-size:14px;font-weight:600;color:var(--navy,#1f2a5a);text-decoration:none}#assos .n{font-size:13px;color:var(--muted,#666)}';
var L=null,CAT='',Q='';
function cartes(box){var v=box.querySelector('.asL'),n=norm(Q);var l=L.filter(function(a){return(!CAT||a.activite===CAT)&&(!n||norm([a.nom,a.activite,tx(a.desc),a.lieu].join(' ')).indexOf(n)>=0)});
 v.innerHTML=l.length?l.map(function(a){var c=act(a.activite),adr=[a.lieu,a.adresse].filter(Boolean).join(', ');
  return '<div class="asF"><b>'+c[0]+' '+esc(a.nom)+'</b><small>'+esc(c[1])+(adr?' · 📍 '+esc(adr):'')+'</small>'+(tx(a.desc)?'<p>'+esc(tx(a.desc))+'</p>':'')+(tx(a.horaires)?'<small>🕒 '+esc(tx(a.horaires))+'</small>':'')+(a.contact?'<small>👤 '+esc(a.contact)+'</small>':'')+
   (a.adresse?'<a href="https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(a.adresse)+'" target="_blank" rel="noopener">🧭 '+t('yaller')+'</a>':'')+
   (a.tel?'<a href="tel:'+esc(a.tel.replace(/\s/g,''))+'">📞 '+esc(a.tel)+'</a>':'')+(a.email?'<a href="mailto:'+esc(a.email)+'">✉️ '+esc(a.email)+'</a>':'')+
   (/^https?:\/\//.test(a.site)?'<a href="'+esc(a.site)+'" target="_blank" rel="noopener">🌐 '+t('site')+'</a>':'')+'</div>'}).join(''):'<p class="n">'+t('rien')+'</p>'}
function chips(box){var n={};L.forEach(function(a){n[a.activite]=(n[a.activite]||0)+1});var c=box.querySelector('.asC');
 c.innerHTML='<button type="button" data-c="" class="'+(CAT?'':'on')+'">'+t('tous')+' '+L.length+'</button>'+Object.keys(ACT).filter(function(k){return n[k]}).map(function(k){var x=act(k);return '<button type="button" data-c="'+esc(k)+'" class="'+(CAT===k?'on':'')+'">'+x[0]+' '+esc(x[1])+' '+n[k]+'</button>'}).join('');
 c.querySelectorAll('button').forEach(function(b){b.onclick=function(){CAT=b.dataset.c;chips(box);cartes(box)}})}
function monter(){if(document.getElementById('assos')||!L||!L.length)return;var ref=document.getElementById('maville');if(!ref)return;
 var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 var d=document.createElement('details');d.className='sec';d.id='assos';
 d.innerHTML='<summary><span class="ic">🤝</span><span class="h">'+t('titre')+'</span><span class="c">'+L.length+'</span></summary><div class="body"><p class="n">'+t('intro')+'</p><input type="search" aria-label="'+esc(t('cherche'))+'" placeholder="'+esc(t('cherche'))+'"><div class="asC"></div><div class="asL" aria-live="polite"></div></div>';
 ref.insertAdjacentElement('afterend',d);d.querySelector('input').oninput=function(e){Q=e.target.value.trim();cartes(d)};chips(d);cartes(d)}
fetch(API).then(function(r){return r.ok?r.json():null}).then(function(j){L=(j&&j.assos)||[];if(!L.length)return;monter();if(!document.getElementById('assos'))new MutationObserver(function(m,o){monter();if(document.getElementById('assos'))o.disconnect()}).observe(document.documentElement,{childList:true,subtree:true})}).catch(function(){});
new MutationObserver(function(){var d=document.getElementById('assos');if(!d||!L||!L.length)return;var o=d.open;d.remove();monter();var n=document.getElementById('assos');if(n)n.open=o}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
