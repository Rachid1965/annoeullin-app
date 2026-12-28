/* Démarches en ligne, rendez-vous et salles (sans compte) – AnnoeullinInTheAir « Ma ville ».
   Données : tableau de la mairie (Grist), via api.metropoleintheair.com/maville/<ville>/services. 5 langues. */
(function(){
var API='https://api.metropoleintheair.com/maville/'+((window.CFG&&CFG.key)||'annoeullin')+'/services';
var LGS=['fr','en','nl','de','es'];
function lg(){var l=String(document.documentElement.lang||'fr').slice(0,2);return LGS.indexOf(l)<0?'fr':l}
function ix(){return LGS.indexOf(lg())}
var T={
 enligne:['En ligne, sans créer de compte','Online, no account needed','Online, zonder account','Online, ohne Konto','En línea, sin crear cuenta'],
 form:['Formulaires','Forms','Formulieren','Formulare','Formularios'],
 rdv:['Rendez-vous','Appointments','Afspraken','Termine','Citas'],
 salle:['Salles','Rooms','Zalen','Säle','Salas'],
 mes:['Mes démarches','My requests','Mijn aanvragen','Meine Anfragen','Mis trámites'],
 choisir:['Choisissez','Choose','Kies','Wählen Sie','Elija'],
 email:['Votre e-mail','Your e-mail','Uw e-mail','Ihre E-Mail','Su correo'],
 emailsuivi:['Votre e-mail (pour être prévenu de la réponse)','Your e-mail (to be told of the answer)','Uw e-mail (om het antwoord te krijgen)','Ihre E-Mail (für die Antwort)','Su correo (para recibir la respuesta)'],
 nom:['Nom et prénom','Full name','Naam en voornaam','Name und Vorname','Nombre y apellidos'],
 tel:['Téléphone','Phone','Telefoon','Telefon','Teléfono'],
 motif:['Motif (facultatif)','Reason (optional)','Reden (optioneel)','Anlass (optional)','Motivo (opcional)'],
 objet:['Objet de la réservation','Purpose of the booking','Doel van de reservering','Zweck der Buchung','Motivo de la reserva'],
 asso:['Association (facultatif)','Association (optional)','Vereniging (optioneel)','Verein (optional)','Asociación (opcional)'],
 envoyer:['Envoyer','Send','Versturen','Senden','Enviar'],
 reserver:['Réserver ce créneau','Book this slot','Dit tijdslot reserveren','Diesen Termin buchen','Reservar esta hora'],
 demander:['Demander la salle','Request the room','Zaal aanvragen','Saal anfragen','Solicitar la sala'],
 date:['Date','Date','Datum','Datum','Fecha'],
 periode:['Moment','Time','Moment','Zeit','Momento'],
 oblig:['* obligatoire','* required','* verplicht','* Pflichtfeld','* obligatorio'],
 ok:['Bien envoyé. Votre numéro :','Sent. Your number:','Verzonden. Uw nummer:','Gesendet. Ihre Nummer:','Enviado. Su número:'],
 okrdv:['Rendez-vous confirmé. Un e-mail de confirmation vous est envoyé. Numéro :','Appointment confirmed. A confirmation e-mail is on its way. Number:','Afspraak bevestigd. U krijgt een bevestigingsmail. Nummer:','Termin bestätigt. Sie erhalten eine Bestätigung per E-Mail. Nummer:','Cita confirmada. Recibirá un correo de confirmación. Número:'],
 err:["L'envoi n'a pas marché. Vérifiez les champs et réessayez.",'Sending failed. Check the fields and try again.','Verzenden mislukt. Controleer de velden.','Senden fehlgeschlagen. Bitte Felder prüfen.','No se pudo enviar. Revise los campos.'],
 pris:['Ce créneau vient d\u2019être pris ou la salle est déjà demandée. Choisissez-en un autre.','This slot was just taken or the room is already requested. Please pick another.','Dit tijdslot is net bezet of de zaal is al aangevraagd. Kies een ander.','Dieser Termin ist schon vergeben oder der Saal bereits angefragt.','Esta hora ya está ocupada o la sala ya está solicitada.'],
 aucun:['Rien de proposé pour le moment.','Nothing available for now.','Momenteel niets beschikbaar.','Derzeit nichts verfügbar.','Nada disponible por ahora.'],
 auccr:['Aucun créneau libre dans les 45 prochains jours.','No free slot in the next 45 days.','Geen vrij tijdslot in de komende 45 dagen.','Kein freier Termin in den nächsten 45 Tagen.','Ninguna hora libre en los próximos 45 días.'],
 occupe:['Déjà demandée ce jour-là','Already requested that day','Die dag al aangevraagd','An diesem Tag bereits angefragt','Ya solicitada ese día'],
 capa:['personnes','people','personen','Personen','personas'],
 mesv:['Vous n\u2019avez pas encore de démarche sur ce téléphone.','No request on this phone yet.','Nog geen aanvraag op deze telefoon.','Noch keine Anfrage auf diesem Telefon.','Aún no hay trámites en este teléfono.'],
 note:['Vos données restent en France et servent uniquement à traiter votre demande. Elles sont effacées au bout d\u2019un an.','Your data stays in France and is only used for your request. It is deleted after one year.','Uw gegevens blijven in Frankrijk en dienen alleen voor uw aanvraag. Ze worden na een jaar gewist.','Ihre Daten bleiben in Frankreich und dienen nur Ihrer Anfrage. Sie werden nach einem Jahr gelöscht.','Sus datos permanecen en Francia y solo sirven para su solicitud. Se borran al cabo de un año.'],
 per:{'Matin':['Matin','Morning','Ochtend','Vormittag','Mañana'],'Après-midi':['Après-midi','Afternoon','Middag','Nachmittag','Tarde'],'Soirée':['Soirée','Evening','Avond','Abend','Noche'],'Journée':['Journée entière','Whole day','Hele dag','Ganzer Tag','Día completo']},
 st:{'Reçue':['Reçue','Received','Ontvangen','Eingegangen','Recibida'],'En cours':['En cours','In progress','In behandeling','In Bearbeitung','En curso'],'Traitée':['Traitée','Done','Afgehandeld','Erledigt','Tramitada'],'Refusée':['Refusée','Refused','Geweigerd','Abgelehnt','Rechazada'],'Confirmé':['Confirmé','Confirmed','Bevestigd','Bestätigt','Confirmada'],'Annulé':['Annulé','Cancelled','Geannuleerd','Storniert','Anulada'],'Honoré':['Honoré','Attended','Bijgewoond','Wahrgenommen','Realizada'],'Absent':['Absent','Missed','Afwezig','Nicht erschienen','Ausente'],'Demandée':['Demandée','Requested','Aangevraagd','Angefragt','Solicitada'],'Acceptée':['Acceptée','Accepted','Aanvaard','Angenommen','Aceptada'],'Annulée':['Annulée','Cancelled','Geannuleerd','Storniert','Anulada'],'inconnu':['Introuvable','Not found','Niet gevonden','Nicht gefunden','No encontrada']}
};
function t(k){var v=T[k];return v?v[ix()]:k}
function tt(o){return o&&typeof o==='object'?(o[lg()]||o.fr||''):String(o||'')}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function jour(d){var x=new Date(d+'T12:00:00');return x.toLocaleDateString(lg(),{weekday:'long',day:'numeric',month:'long'})}
function mes(){try{return JSON.parse(localStorage.getItem('svc_mes')||'[]')}catch(e){return[]}}
function garde(o){var l=mes();l.unshift(o);try{localStorage.setItem('svc_mes',JSON.stringify(l.slice(0,30)))}catch(e){}}
function post(o){return fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)}).then(function(r){return r.json()})}
var CAT=null,onglet='form',box=null;
var css='#svc{margin:4px 0 14px;padding:12px;border:1px solid var(--line,#e5d8c0);border-radius:14px;background:#fff}#svc h4{margin:0 0 8px;font-size:15px}'+
 '#svc .st{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}#svc .st button{font:inherit;font-size:13.5px;padding:7px 11px;border-radius:16px;border:1px solid var(--navy,#a3121f);background:#fff;color:var(--navy,#a3121f);cursor:pointer}'+
 '#svc .st button[aria-pressed=true]{background:var(--navy,#a3121f);color:#fff}#svc label{display:block;font-size:14px;font-weight:600;margin:9px 0 3px}'+
 '#svc input,#svc select,#svc textarea{width:100%;box-sizing:border-box;padding:10px;border:1px solid var(--line,#d9cca8);border-radius:10px;font-size:15px;background:#fff;color:var(--ink,#222)}#svc textarea{min-height:80px}'+
 '#svc .go{margin-top:12px;width:100%;padding:12px;border:0;border-radius:22px;background:var(--navy,#a3121f);color:#fff;font:600 15px Inter,sans-serif;cursor:pointer}'+
 '#svc .cr{display:flex;flex-wrap:wrap;gap:6px}#svc .cr button{padding:7px 10px;border-radius:10px;border:1px solid var(--line,#d9cca8);background:#fff;cursor:pointer;font:inherit}#svc .cr button[aria-pressed=true]{background:var(--navy,#a3121f);color:#fff}'+
 '#svc .ok{background:#eef7ea;border-radius:10px;padding:10px;margin-top:10px}#svc .ko{background:#fdeaea;border-radius:10px;padding:10px;margin-top:10px}#svc .n{font-size:12.5px;color:var(--muted,#777);margin-top:8px}'+
 '#svc .it{border-bottom:1px solid #eee;padding:8px 0}#svc .it b{display:block}';
function monter(){var p=document.getElementById('mvP_dem');if(!p||document.getElementById('svc'))return;
 if(!document.getElementById('svcCss')){var s=document.createElement('style');s.id='svcCss';s.textContent=css;document.head.appendChild(s)}
 box=document.createElement('div');box.id='svc';var h=p.querySelector('h3');(h?h:p.firstChild).insertAdjacentElement('afterend',box);rendre()}
function rendre(){if(!box)return;
 box.innerHTML='<h4>💻 '+t('enligne')+'</h4><div class="st" role="group">'+['form','rdv','salle','mes'].map(function(k){return '<button type="button" data-k="'+k+'" aria-pressed="'+(onglet===k)+'">'+{form:'📝 ',rdv:'📅 ',salle:'🏠 ',mes:'🔎 '}[k]+t(k)+'</button>'}).join('')+'</div><div id="svcB" aria-live="polite">…</div>';
 box.querySelectorAll('.st button').forEach(function(b){b.onclick=function(){onglet=b.dataset.k;rendre()}});
 if(onglet==='mes')return suivi();
 (CAT?Promise.resolve(CAT):fetch(API,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){CAT=j;return j})).then(function(){({form:formulaires,rdv:rendezvous,salle:salles})[onglet]()}).catch(function(){B().innerHTML='<div class="ko">'+t('err')+'</div>'})}
function B(){return document.getElementById('svcB')}
function sel(id,l,lab){return '<label for="'+id+'">'+lab+'</label><select id="'+id+'"><option value="">—</option>'+l.map(function(x){return '<option value="'+esc(x[0])+'">'+esc(x[1])+'</option>'}).join('')+'</select>'}
function champ(id,lab,type,obl){var a=' id="'+id+'"'+(obl?' required aria-required="true"':'');return '<label for="'+id+'">'+esc(lab)+(obl?' *':'')+'</label>'+(type==='long'?'<textarea'+a+'></textarea>':'<input'+a+' type="'+({date:'date',email:'email',tel:'tel',nombre:'number'}[type]||'text')+'"'+(type==='email'?' autocomplete="email"':type==='tel'?' autocomplete="tel"':'')+'>')}
function val(id){var e=document.getElementById(id);return e?e.value.trim():''}
function fin(r,k,lib){var b=document.getElementById('svcR');if(r&&r.success){garde({n:r.numero,j:r.jeton,l:lib,d:new Date().toISOString().slice(0,10)});b.className='ok';b.innerHTML=(k==='rdv'?t('okrdv'):t('ok'))+' <b>'+esc(r.numero)+'</b>';var f=B().querySelector('.go');if(f)f.disabled=true}else{b.className='ko';b.textContent=r&&r.erreur==='pris'?t('pris'):t('err')}}
function formulaires(){var l=CAT.demarches||[];if(!l.length){B().innerHTML='<p class="n">'+t('aucun')+'</p>';return}
 B().innerHTML=sel('svcD',l.map(function(d){return[d.id,tt(d.nom)]}),t('choisir'))+'<div id="svcF"></div>';
 document.getElementById('svcD').onchange=function(){var d=l.filter(function(x){return String(x.id)===this.value},this)[0],f=document.getElementById('svcF');if(!d){f.innerHTML='';return}
  f.innerHTML=(tt(d.desc)?'<p class="n">'+esc(tt(d.desc))+'</p>':'')+d.champs.map(function(c,k){return champ('svcC'+k,tt(c.tr)||c.lib,c.type,c.obl)}).join('')+champ('svcE',t('emailsuivi'),'email',false)+'<p class="n">'+t('oblig')+'</p><button type="button" class="go">'+t('envoyer')+'</button><div id="svcR"></div><p class="n">'+t('note')+'</p>';
  f.querySelector('.go').onclick=function(){var v={},manque=false;d.champs.forEach(function(c,k){v[c.lib]=val('svcC'+k);if(c.obl&&!v[c.lib])manque=true});if(manque){var r=document.getElementById('svcR');r.className='ko';r.textContent=t('err');return}
   post({type:'demande',id:d.id,valeurs:v,email:val('svcE'),langue:lg()}).then(function(r){fin(r,'dem',tt(d.nom))}).catch(function(){fin(null)})}}}
function rendezvous(){var l=CAT.rdv||[];if(!l.length){B().innerHTML='<p class="n">'+t('aucun')+'</p>';return}
 B().innerHTML=sel('svcS',l.map(function(s){return[s.service,tt(s.tr)||s.service]}),t('choisir'))+'<div id="svcC"></div>';
 document.getElementById('svcS').onchange=function(){var s=this.value,c=document.getElementById('svcC');if(!s){c.innerHTML='';return}c.innerHTML='…';
  fetch(API+'/creneaux?service='+encodeURIComponent(s),{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){var cr=j.creneaux||[];if(!cr.length){c.innerHTML='<p class="n">'+t('auccr')+'</p>';return}
   var jours=[];cr.forEach(function(x){if(jours.indexOf(x.d)<0)jours.push(x.d)});
   c.innerHTML=sel('svcJ',jours.map(function(d){return[d,jour(d)]}),t('date'))+'<div class="cr" id="svcH" style="margin-top:8px"></div><div id="svcI"></div>';var choix=null;
   document.getElementById('svcJ').onchange=function(){var d=this.value;choix=null;document.getElementById('svcI').innerHTML='';document.getElementById('svcH').innerHTML=cr.filter(function(x){return x.d===d}).map(function(x){return '<button type="button" aria-pressed="false" data-h="'+x.h+'">'+x.h.replace(':',' h ')+'</button>'}).join('');
    document.querySelectorAll('#svcH button').forEach(function(b){b.onclick=function(){document.querySelectorAll('#svcH button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});choix=cr.filter(function(x){return x.d===d&&x.h===b.dataset.h})[0];
     var i=document.getElementById('svcI');i.innerHTML=(choix.lieu?'<p class="n">📍 '+esc(choix.lieu)+'</p>':'')+champ('svcN',t('nom'),'texte',true)+champ('svcE',t('email'),'email',true)+champ('svcT',t('tel'),'tel',false)+champ('svcM',t('motif'),'long',false)+'<p class="n">'+t('oblig')+'</p><button type="button" class="go">'+t('reserver')+'</button><div id="svcR"></div><p class="n">'+t('note')+'</p>';
     i.querySelector('.go').onclick=function(){if(!val('svcN')||!val('svcE')){fin(null);return}post({type:'rdv',service:s,d:choix.d,h:choix.h,nom:val('svcN'),email:val('svcE'),tel:val('svcT'),motif:val('svcM'),langue:lg()}).then(function(r){fin(r,'rdv',s+' – '+jour(choix.d)+' '+choix.h)}).catch(function(){fin(null)})}}})}}).catch(function(){c.innerHTML='<div class="ko">'+t('err')+'</div>'})}}
function salles(){var l=CAT.salles||[];if(!l.length){B().innerHTML='<p class="n">'+t('aucun')+'</p>';return}
 B().innerHTML=sel('svcX',l.map(function(s){return[s.id,tt(s.nom)]}),t('choisir'))+'<div id="svcY"></div>';
 document.getElementById('svcX').onchange=function(){var s=l.filter(function(x){return String(x.id)===this.value},this)[0],y=document.getElementById('svcY');if(!s){y.innerHTML='';return}
  var auj=new Date().toISOString().slice(0,10);
  y.innerHTML='<p class="n">'+esc(tt(s.desc))+(s.capacite?' · '+esc(s.capacite)+' '+t('capa'):'')+(s.tarif?' · '+esc(s.tarif):'')+'</p><label for="svcDt">'+t('date')+' *</label><input type="date" id="svcDt" min="'+auj+'" required>'+sel('svcP',(CAT.periodes||[]).map(function(p){return[p,(T.per[p]||[p])[ix()]]}),t('periode')+' *')+'<div id="svcO" class="n"></div>'+champ('svcN',t('nom'),'texte',true)+champ('svcE',t('email'),'email',true)+champ('svcT',t('tel'),'tel',false)+champ('svcA',t('asso'),'texte',false)+champ('svcM',t('objet'),'long',false)+'<p class="n">'+t('oblig')+'</p><button type="button" class="go">'+t('demander')+'</button><div id="svcR"></div><p class="n">'+t('note')+'</p>';
  var occ=[];fetch(API+'/salle?id='+s.id,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){occ=j.occupe||[]}).catch(function(){});
  document.getElementById('svcDt').onchange=function(){var d=this.value,o=occ.filter(function(x){return x.d===d});document.getElementById('svcO').textContent=o.length?t('occupe')+' : '+o.map(function(x){return (T.per[x.p]||[x.p])[ix()]}).join(', '):''};
  y.querySelector('.go').onclick=function(){if(!val('svcDt')||!val('svcP')||!val('svcN')||!val('svcE')){fin(null);return}post({type:'salle',id:s.id,d:val('svcDt'),p:val('svcP'),nom:val('svcN'),email:val('svcE'),tel:val('svcT'),asso:val('svcA'),objet:val('svcM'),langue:lg()}).then(function(r){fin(r,'salle',tt(s.nom)+' – '+val('svcDt'))}).catch(function(){fin(null)})}}}
function suivi(){var l=mes();if(!l.length){B().innerHTML='<p class="n">'+t('mesv')+'</p>';return}
 post({type:'suivi',items:l.map(function(x){return{n:x.n,j:x.j}})}).then(function(r){var m={};(r.items||[]).forEach(function(x){m[x.n]=x});
  B().innerHTML=l.map(function(x){var s=m[x.n]||{};return '<div class="it"><b>'+esc(x.n)+' · '+esc((T.st[s.statut]||[s.statut||'…'])[ix()])+'</b>'+esc(x.l||'')+(s.d?' · '+esc(jour(s.d))+(s.h?' '+esc(s.h):''):'')+(s.comm&&tt(s.comm)?'<div class="n">💬 '+esc(tt(s.comm))+'</div>':'')+'</div>'}).join('')}).catch(function(){B().innerHTML='<div class="ko">'+t('err')+'</div>'})}
new MutationObserver(function(){var p=document.getElementById('mvP_dem');if(p&&!document.getElementById('svc')){box=null;monter()}}).observe(document.body,{childList:true,subtree:true});
monter();
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.langs button');if(b)setTimeout(function(){CAT=null;rendre()},50)});
})();
