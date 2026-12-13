/**
 * Runs before first paint (inline at the top of the site layout):
 * - flags <html> with `mk-site` (native smooth anchor scrolling on the site only) and `mk-js` so reveal start states apply (and drops it again if the reveal
 *   observer has not booted within 4s, so content can never stay hidden);
 * - on the first visit of a session, and only on the home page without reduced motion, adds
 *   `mk-intro` (the CSS overlay, gone within 0.6s) and `mk-intro-d` (shifts the hero reveal
 *   to land just as the overlay lifts). Repeat visits in the session skip the intro entirely.
 * Content is always in the HTML.
 */
export const INTRO_SCRIPT = `(function(){try{var d=document.documentElement;d.classList.add("mk-js","mk-site");setTimeout(function(){if(!window.__mkReveal)d.classList.remove("mk-js")},4000);var p=location.pathname.replace(/\\/$/,"");var b=${JSON.stringify(
  process.env.NEXT_PUBLIC_BASE_PATH || "",
)};if(p!==b&&p!==b+"/index.html")return;if(sessionStorage.getItem("twai-intro"))return;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;sessionStorage.setItem("twai-intro","1");d.classList.add("mk-intro","mk-intro-d");d.setAttribute("data-intro-at",String(Date.now()));}catch(e){}})();`;

/**
 * One shared IntersectionObserver for every `[data-reveal]` element: sets `data-in` once it
 * enters (or is already above the fold), then stops watching it. A MutationObserver picks up
 * elements added later (client navigation, swapped panels). Idempotent; runs inline at the end
 * of the site layout so reveals do not wait for hydration, and again from RevealObserver after
 * a client-side navigation into the site.
 */
export const REVEAL_SCRIPT = `(function(){if(window.__mkReveal)return;var d=document.documentElement;if(!("IntersectionObserver" in window)||!window.MutationObserver){d.classList.remove("mk-js");return}window.__mkReveal=1;d.classList.add("mk-js");var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){var e=es[i];if(e.isIntersecting||e.boundingClientRect.bottom<0){e.target.setAttribute("data-in","");io.unobserve(e.target)}}},{rootMargin:"0px 0px -8% 0px"});var scan=function(r){var l=r.querySelectorAll("[data-reveal]:not([data-in])");for(var i=0;i<l.length;i++)io.observe(l[i])};scan(document);new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++){var n=a[j];if(n.nodeType!==1)continue;if(n.hasAttribute("data-reveal")&&!n.hasAttribute("data-in"))io.observe(n);scan(n)}}}).observe(document.body,{childList:true,subtree:true})})();`;
