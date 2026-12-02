/* TCM.ch shared DE header — nav routing + burger drawer. Loaded on every DE page. */

"use strict";

function nav(page, id){
  var direct={home:'/',beschwerden:'/beschwerden',therapien:'/therapien',standorte:'/standorte',wissen:'/wissen',kkhub:'/krankenkassen',krankenkassen:'/krankenkassen',kontakt:'/kontakt'};
  var sub={therapie:'/therapien/',symptom:'/beschwerden/',standort:'/standorte/',wissen:'/wissen/'};
  var url = (id && sub[page]) ? sub[page]+id : (direct[page] || '/'+page);
  if(url.indexOf('/')===0 && !url.endsWith('/')) url += '/'; // canonical trailing-slash form
  window.location.href = url;
}

function drawerOpen(){
var _d=document.getElementById('siteDrawer'); if(_d){_d.classList.add('open');_d.inert=false;}
document.body.classList.add('drawer-open');
if(window.__tcmNavShow) window.__tcmNavShow();
var _o=document.getElementById('drawerOverlay'); if(_o) _o.classList.add('open');
window.__drawerScrollY=window.scrollY||window.pageYOffset||0;
document.body.style.position='fixed';
document.body.style.top='-'+window.__drawerScrollY+'px';
document.body.style.left='0';
document.body.style.right='0';
document.body.style.width='100%';
document.body.style.overflow='hidden';
var btn=document.getElementById('navMenuBtn');
if(btn) btn.setAttribute('aria-expanded','true');
// Fokus in den Drawer (nur falls er nach der Animation noch offen ist)
setTimeout(function(){
var first=document.querySelector('#siteDrawer.open .drw-close');
if(first) first.focus();
},340);
}

function drawerClose(){
var _d=document.getElementById('siteDrawer'); if(_d){_d.classList.remove('open');_d.inert=true;}
document.body.classList.remove('drawer-open');
var _o=document.getElementById('drawerOverlay'); if(_o) _o.classList.remove('open');
document.body.style.position='';
document.body.style.top='';
document.body.style.left='';
document.body.style.right='';
document.body.style.width='';
document.body.style.overflow='';
if(window.__tcmNavSync) window.__tcmNavSync();
if(typeof window.__drawerScrollY==='number'){window.scrollTo({top:window.__drawerScrollY,left:0,behavior:'instant'});window.__drawerScrollY=null;}
var btn=document.getElementById('navMenuBtn');
if(btn) btn.setAttribute('aria-expanded','false');
}

/* Fokus zurueck auf den Menue-Button - nur fuer echte Schliess-Aktionen
   (Escape, X-Button, Overlay), nie nach einer Link-Navigation. */
function drawerRestoreFocus(){
var b=document.getElementById('navMenuBtn');
if(b&&b.getClientRects().length) b.focus();
}

/* S1 Navigations-A11y: geschlossene Panels inert, Fokus-Rueckgabe, Fokus-Falle (Tab-Wrap). */
(function(){
var d=document.getElementById('siteDrawer');
if(d&&!d.classList.contains('open')) d.inert=true;
var mp=document.getElementById('navMorePanel');
if(mp&&!mp.classList.contains('open')) mp.inert=true;
document.addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('#siteDrawer .drw-close, #drawerOverlay')) drawerRestoreFocus();
});
document.addEventListener('keydown',function(e){
  if(e.key!=='Tab') return;
  var dr=document.getElementById('siteDrawer');
  if(!dr||!dr.classList.contains('open')) return;
  var f=[].filter.call(dr.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,summary,[tabindex]:not([tabindex="-1"])'),function(el){
    return el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden';
  });
  if(!f.length) return;
  var first=f[0], last=f[f.length-1], a=document.activeElement;
  if(!dr.contains(a)){e.preventDefault();first.focus();}
  else if(e.shiftKey&&a===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&a===last){e.preventDefault();first.focus();}
});
})();

function drawerToggle(btn){
var section=btn.closest('.drw-section');
var body=btn.nextElementSibling;
var isOpen=btn.classList.contains('open');
var drawerBody=document.querySelector('.drw-body');
// Close all others
document.querySelectorAll('#siteDrawer .drw-acc-btn.open').forEach(function(b){
b.classList.remove('open');
b.setAttribute('aria-expanded','false');
b.nextElementSibling.classList.remove('open');
b.closest('.drw-section').classList.remove('is-open');
});
if(!isOpen){
btn.classList.add('open');
btn.setAttribute('aria-expanded','true');
body.classList.add('open');
section.classList.add('is-open');
drawerBody.classList.add('has-open');
} else {
drawerBody.classList.remove('has-open');
}
}

function drawerNav(page,id){
drawerClose();
// small delay so drawer animates out first
setTimeout(function(){
if(typeof nav==='function'){
if(id) nav(page,id);
else nav(page);
}
},80);
}

function openDrawer(page, id)   { nav(page, id); }

function closeDrawer()          { history.back(); }


/* "Mehr"-Dropdown (Desktop): Toggle mit aria-expanded, schliesst bei Escape und Klick ausserhalb. */
function navMoreToggle(){
  var btn=document.getElementById('navMoreBtn');
  var panel=document.getElementById('navMorePanel');
  if(!btn||!panel) return;
  var open=btn.getAttribute('aria-expanded')==='true';
  btn.setAttribute('aria-expanded', open?'false':'true');
  panel.classList.toggle('open', !open);
  panel.inert=open;
}
(function(){
  function closeMore(){
    var btn=document.getElementById('navMoreBtn');
    var panel=document.getElementById('navMorePanel');
    if(btn&&btn.getAttribute('aria-expanded')==='true'){btn.setAttribute('aria-expanded','false');panel.classList.remove('open');panel.inert=true;}
  }
  document.addEventListener('click',function(e){
    var li=e.target.closest&&e.target.closest('.nav-more-li');
    if(!li) closeMore();
  });
  // Tastatur: Fokus verlässt das Menü → schliessen (kein Fokus-Trap); Escape → schliessen + Fokus zurück auf den Button.
  document.addEventListener('focusin',function(e){
    if(!(e.target.closest&&e.target.closest('.nav-more-li'))) closeMore();
  });
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape') return;
    var inMore=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#navMorePanel');
    closeMore();
    if(inMore){var b=document.getElementById('navMoreBtn'); if(b) b.focus();}
    var d=document.getElementById('siteDrawer');
    if(d&&d.classList.contains('open')&&typeof drawerClose==='function'){drawerClose();drawerRestoreFocus();}
  });
})();

/* Audience-Switch (Patient:innen | Therapeut:innen).
   EIN Zustand: audience = 'patient' | 'therapist'. Optik (Indikator, aktive
   Labels) und Hero-Panels leiten sich beide daraus ab. Auf der Startseite
   (Hero-Panels vorhanden) schaltet der Klick in-page ohne Reload und die
   Controls bekommen Tab-Semantik; auf allen anderen Seiten bleiben die
   Optionen normale Links (/ bzw. /fachpersonen/). */
(function(){
  var pPanel=document.querySelector('[data-audience-panel="patient"]');
  var tPanel=document.querySelector('[data-audience-panel="therapist"]');
  var interactive=!!(pPanel&&tPanel);
  var groups=document.querySelectorAll('.nav-audience,.drw-aud');
  if(!groups.length) return;

  function setAudience(aud){
    groups.forEach(function(g){
      g.setAttribute('data-audience',aud);
      g.querySelectorAll('[data-aud]').forEach(function(o){
        var active=o.getAttribute('data-aud')===aud;
        if(interactive){o.setAttribute('aria-selected',active?'true':'false');o.setAttribute('tabindex',active?'0':'-1');}
        if(active) o.setAttribute('aria-current','true'); else o.removeAttribute('aria-current');
      });
    });
    if(interactive){
      // hidden-Attribut + inline display MIT priority 'important':
      // home.css setzt #home-content .hero-bg{display:block !important}
      // (DE-Home-Hero-Block), das schlägt sowohl [hidden] als auch normale
      // Inline-Styles. Inline-!important gewinnt zuverlässig.
      pPanel.hidden = aud!=='patient';
      tPanel.hidden = aud!=='therapist';
      if(aud==='patient') pPanel.style.removeProperty('display'); else pPanel.style.setProperty('display','none','important');
      if(aud==='therapist') tPanel.style.removeProperty('display'); else tPanel.style.setProperty('display','none','important');
    }
  }

  if(interactive){
    groups.forEach(function(g){g.setAttribute('role','tablist');});
    document.querySelectorAll('.nav-audience [data-aud],.drw-aud [data-aud]').forEach(function(o){o.setAttribute('role','tab');});
    pPanel.setAttribute('role','tabpanel');
    tPanel.setAttribute('role','tabpanel');
  }

  document.addEventListener('click',function(e){
    var opt=e.target.closest&&e.target.closest('.nav-aud-opt,.drw-aud-opt');
    if(!opt||!interactive) return; // Subseiten: normaler Link
    e.preventDefault();
    setAudience(opt.getAttribute('data-aud'));
    if(opt.classList.contains('drw-aud-opt')&&typeof drawerClose==='function') drawerClose();
  });
  document.addEventListener('keydown',function(e){
    if(!interactive) return;
    var opt=e.target.closest&&e.target.closest('.nav-aud-opt,.drw-aud-opt');
    if(!opt) return;
    if(e.key===' '){e.preventDefault();opt.click();}
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      var aud=e.key==='ArrowLeft'?'patient':'therapist';
      setAudience(aud);
      var next=opt.parentElement.querySelector('[data-aud="'+aud+'"]');
      if(next) next.focus();
    }
  });

  setAudience('patient'); // Default, hält Optik und Panels konsistent
})();

/* Shared appointment navigation: native contact link is the fail-safe.
   Prefer the current page's visible, status-aware booking form or card.
   Never submit a form or change its selected location/appointment type. */
(function(){
  function visible(el){
    return el && !el.closest('[hidden], [inert], dialog:not([open])') &&
      el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
  }
  function localTarget(){
    var selectors = [
      '#anfrage-box', '#home-contact-form', '#zh-funnel [data-kf]', '#zh-funnel',
      '#offer-form', '#formular [data-kf]', '#formular',
      '#kontakt [data-kf]', '#termin [data-kf]', '[data-kf]',
      '.inline-form-card', '#kontakt', '#termin-formular', '#termin'
    ];
    for(var i=0;i<selectors.length;i++){
      var nodes=document.querySelectorAll(selectors[i]);
      for(var j=0;j<nodes.length;j++){
        var node=nodes[j];
        if(visible(node) && !node.closest('#mainNav, #siteDrawer, dialog')) return node;
      }
    }
    return null;
  }
  document.addEventListener('click',function(e){
    var link=e.target.closest && e.target.closest('[data-nav-appointment]');
    if(!link || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if(link.closest('#siteDrawer.open')) drawerClose();
    var target=localTarget();
    if(!target) return; // native /kontakt/#formular navigation
    try{
      if(typeof window.kfGoto==='function' && window.kfGoto(target)){
        e.preventDefault();
        return;
      }
    }catch(err){ /* retain the ordinary scroll fallback */ }
    try{
      var nav=document.getElementById('mainNav');
      var offset=nav ? nav.getBoundingClientRect().height + 12 : 80;
      var y=Math.max(0,window.scrollY+target.getBoundingClientRect().top-offset);
      window.scrollTo({top:y,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      e.preventDefault();
    }catch(err){ /* native link remains available */ }
  });
})();
/* Mobile audit B2: flag wide tables that actually overflow so CSS can show a
   horizontal-scroll hint (fade + chevron). Toggles on load and resize. */
(function(){
  function update(){
    document.querySelectorAll('.kk-table-wrap, .table-wrap').forEach(function(w){
      w.classList.toggle('is-scrollx', w.scrollWidth - w.clientWidth > 2);
    });
  }
  if (document.readyState !== 'loading') update();
  else document.addEventListener('DOMContentLoaded', update);
  window.addEventListener('load', update);
  window.addEventListener('resize', update);
})();

/* Shared mobile auto-hide (all German pages).
 * Scroll DOWN: slide header + promotion offscreen together for reading room.
 * Scroll UP: reveal both. At top, focus, drawer, dialog: always visible.
 * No layout shifts: fixed elements retain their original document spacer.
 */
(function(){
  var bar=document.getElementById('mainNav');
  if(!bar)return;
  var mq=window.matchMedia('(max-width:900px)');
  var previous=window.scrollY||0,delta=0,ticking=false;
  var hidden=false;
  function show(){
    hidden=false;
    bar.classList.remove('nav-hidden');
    document.body.classList.remove('tcm-nav-scrolled-away');
    delta=0;
  }
  function hide(){
    if(hidden||!mq.matches||document.hidden||locked())return;
    hidden=true;
    bar.classList.add('nav-hidden');
    document.body.classList.add('tcm-nav-scrolled-away');
    delta=0;
  }
  function locked(){
    return document.body.classList.contains('drawer-open')
      || !!document.querySelector('dialog[open],#siteDrawer.open,#navMorePanel.open')
      || !!(document.activeElement&&bar.contains(document.activeElement))
      || !!document.querySelector('input:focus,textarea:focus,select:focus')
      || document.documentElement.classList.contains('search-open');
  }
  function update(){
    ticking=false;
    var y=Math.max(0,window.scrollY||0);
    var change=y-previous;
    previous=y;
    if(!mq.matches||y<100||locked()){show();return;}
    // Ignore tiny movements and mobile scroll bounce; accumulate a deliberate
    // direction before switching to avoid flicker on short touch movements.
    if(Math.abs(change)>90){delta=0;return;}
    if(Math.sign(change)!==Math.sign(delta))delta=change;
    else delta+=change;
    if(change>0&&delta>22&&y>150)hide();
    else if(change<0&&delta< -14)show();
  }
  function onScroll(){
    if(ticking)return;
    ticking=true;
    requestAnimationFrame(update);
  }
  function reset(){previous=Math.max(0,window.scrollY||0);show();}
  reset();
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('pageshow',reset);
  window.addEventListener('resize',function(){if(!mq.matches)reset();else previous=window.scrollY||0;},{passive:true});
  window.addEventListener('focusin',function(){if(locked())show();});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)reset();});
  window.__tcmNavShow=show;
  window.__tcmNavSync=function(){reset();};
})();

/* Lightweight visual treatment for primary appointment enquiry CTAs.
   No handler, href, or analytics changes. The time label describes form effort,
   not response time; validate the claim against real user completion times. */
(function(){
  function enhance(root){
    var nodes=root.querySelectorAll ? root.querySelectorAll('a,button') : [];
    for(var i=0;i<nodes.length;i++){
      var el=nodes[i];
      // Keep the compact header and drawer booking CTAs free of extra time badges.
      if(el.dataset.tcmQuickCta==='1'||el.id==='navCtaBtn'||el.classList.contains('drw-cta-primary'))continue;
      var label=(el.textContent||'').replace(/\s+/g,' ').trim();
      if(label!=='Termin anfragen' && label!=='Termin anfragen ⚡️')continue;
      // Primary CTAs use the dark SoftRiver brand colour, not a bright RGB blue.
      // Match their semantic button styles instead of guessing the RGB value.
      if(!el.matches('.sr-btn--solid,.btn-primary,.hf-appointment-cta,.drw-cta-primary,.nav-cta,.cta-primary,[class*="primary"],[class*="booking-cta"]'))continue;
      var style=getComputedStyle(el);
      if(style.display==='none'||style.visibility==='hidden')continue;
      if(label==='Termin anfragen')el.appendChild(document.createTextNode(' ⚡️'));
      var badge=document.createElement('span');
      badge.className='tcm-cta-time-badge';
      badge.textContent='<30 Sek.';
      badge.setAttribute('aria-label','unter 30 Sekunden');
      el.appendChild(badge);
      el.dataset.tcmQuickCta='1';
      el.classList.add('tcm-cta-quick');
      // Mobile fixed bottom action bar: remove redundant location icon and
      // keep the label and time badge together on one line.
      var parent=el.parentElement,sticky=false;
      for(var depth=0;parent&&depth<5;depth++,parent=parent.parentElement){
        var position=getComputedStyle(parent).position;
        if(position==='fixed'&&parent.getBoundingClientRect().bottom>=innerHeight-90){sticky=true;break;}
      }
      if(sticky){
        el.classList.add('tcm-cta-quick-sticky');
        var icons=el.querySelectorAll('svg');
        for(var k=0;k<icons.length;k++){
          // The location-pin graphic is decorative; never remove the CTA text.
          var icon=icons[k];
          var path=icon.querySelector('path');
          var d=path&&path.getAttribute('d')||'';
          if(d.indexOf('M20')>=0||icon.getAttribute('data-icon')==='map-pin')icon.remove();
        }
      }
    }
  }
  function init(){
    enhance(document);
    new MutationObserver(function(records){
      for(var i=0;i<records.length;i++){
        var added=records[i].addedNodes;
        for(var j=0;j<added.length;j++){
          if(added[j].nodeType===1)enhance(added[j].parentElement||added[j]);
        }
      }
    }).observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
