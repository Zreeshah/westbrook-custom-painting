/* Shared script: one file for all 5 pages. Elements that live on another page
   resolve to a no-op stand-in instead of null, so a missing element can't
   stop the rest of the script (header, reveals, counters) from running. */
var __el0 = new Proxy(function(){}, {
  get: function(t, k){
    if (k === Symbol.toPrimitive) { return function(){ return ""; }; }
    return __el0;
  },
  set: function(){ return true; },
  apply: function(){ return __el0; }
});

// Header state + mobile menu
var header = (document.getElementById('siteHeader')||__el0);
function onScroll(){ header.classList.toggle('scrolled', window.scrollY > 40); }
window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
var menuBtn = (document.getElementById('menuBtn')||__el0), nav = (document.getElementById('mainNav')||__el0);
menuBtn.addEventListener('click', function(){
  var open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
nav.addEventListener('click', function(e){ if(e.target.tagName === 'A'){ nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded','false'); } });

// Marquee: duplicate track content for a seamless loop
var track = (document.getElementById('marqueeTrack')||__el0);
track.innerHTML += track.innerHTML;

// Scroll reveals
var revealEls = document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
  revealEls.forEach(function(el){ io.observe(el); });
} else { revealEls.forEach(function(el){ el.classList.add('in'); }); }

// Count-up stats
function animateCount(el){
  var target = parseFloat(el.getAttribute('data-count'));
  var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
  var start = null, dur = 1400;
  function step(ts){
    if(!start) start = ts;
    var p = Math.min((ts - start) / dur, 1);
    var eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (target * eased).toFixed(decimals);
    if(p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
var counters = document.querySelectorAll('.count');
if('IntersectionObserver' in window){
  var cio = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ animateCount(en.target); cio.unobserve(en.target); } });
  }, {threshold:.5});
  counters.forEach(function(el){ cio.observe(el); });
} else { counters.forEach(animateCount); }

// Spotlight cards: pointer-following highlight
document.querySelectorAll('.svc').forEach(function(card){
  card.addEventListener('pointermove', function(e){
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});

// FAQ accordion
document.querySelectorAll('.faq button').forEach(function(btn){
  btn.addEventListener('click', function(){
    var item = btn.parentElement, ans = item.querySelector('.ans');
    var open = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    ans.style.maxHeight = open ? ans.scrollHeight + 'px' : '0px';
  });
});

// Estimate form (demo: confirms inline, no data leaves the page)
(document.getElementById('estimateForm')||__el0).addEventListener('submit', function(e){
  e.preventDefault();
  var name = (document.getElementById('fName')||__el0), phone = (document.getElementById('fPhone')||__el0);
  var ok = true;
  [name, phone].forEach(function(f){
    if(!f.value.trim()){ f.style.borderColor = 'var(--terra)'; ok = false; }
    else { f.style.borderColor = ''; }
  });
  if(!ok){ (name.value.trim() ? phone : name).focus(); return; }
  (document.getElementById('estimateForm')||__el0).style.display = 'none';
  (document.getElementById('formOk')||__el0).style.display = 'block';
  (document.getElementById('formOk')||__el0).scrollIntoView({behavior:'smooth', block:'center'});
});
