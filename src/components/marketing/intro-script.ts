/**
 * Runs before first paint (inline in the site layout): on the first visit of a session, and only
 * on the home page without reduced motion, flags <html> so the CSS intro plays. Content is
 * always in the HTML; the overlay is pure CSS and gone within 1.4s.
 */
export const INTRO_SCRIPT = `(function(){try{var d=document.documentElement;var p=location.pathname.replace(/\\/$/,"");var b=${JSON.stringify(
  process.env.NEXT_PUBLIC_BASE_PATH || "",
)};if(p!==b&&p!==b+"/index.html")return;if(sessionStorage.getItem("twai-intro"))return;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;sessionStorage.setItem("twai-intro","1");d.classList.add("mk-intro");d.setAttribute("data-intro-at",String(Date.now()));}catch(e){}})();`;

