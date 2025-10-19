const qs  = (s, el=document)=>el.querySelector(s);
const qsa = (s, el=document)=>[...el.querySelectorAll(s)];
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


//====================================== Interactions ==================================================================
/* parallax graph paper — uses unit fallbacks (0px) to satisfy strict linters */
const bg = qs(".bg");
document.addEventListener("pointermove",(e)=>{
    if (reduce) return;
    const {innerWidth:w, innerHeight:h} = window;
    const ox = (e.clientX / w - .5) * 16;
    const oy = (e.clientY / h - .5) * 16;
    bg.style.setProperty("--mx", `${-ox}px`);
    bg.style.setProperty("--my", `${-oy}px`);
});

/* tiny tilt — feels 8-bit when subtle */
const card = qs(".card");
let raf=0;
function onMove(e){
    if (reduce) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width - .5;
    const y = (e.clientY - r.top)/r.height - .5;
    const rx = (y*3).toFixed(2), ry = (-x*3).toFixed(2);
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(()=> card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`);
}
function reset(){ card.style.transform = "rotateX(0deg) rotateY(0deg)"; }
card.addEventListener("mousemove", onMove);
card.addEventListener("mouseleave", reset);

/* pixel ripple — sets --rx/--ry with fallbacks */
qsa(".btn").forEach(btn=>{
    btn.addEventListener("click",(e)=>{
        const rect = btn.getBoundingClientRect();
        const rx = ((e.clientX - rect.left)/rect.width)*100;
        const ry = ((e.clientY - rect.top)/rect.height)*100;
        btn.style.setProperty("--rx", `${rx}%`);
        btn.style.setProperty("--ry", `${ry}%`);
        btn.classList.add("is-rippling");
        setTimeout(()=>btn.classList.remove("is-rippling"), 160);
    });
});

/* ensure alt if missing */
const img = qs(".avatar");
if (img && !img.getAttribute("alt")) img.setAttribute("alt", "Profile picture");

// ====================================== Dark-mode switch with persistence ============================================
const THEME_KEY = "intro-theme";              // localStorage key
const mq = window.matchMedia("(prefers-color-scheme: dark)");

// Safe localStorage helpers (private; gracefully degrade if blocked)
function _safeGetItem(key) {
    try {
        return localStorage.getItem(key);
    } catch (err) {
        // localStorage may be disabled (privacy mode) — fall back to null
        return null;
    }
}
function _safeSetItem(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (err) {
        // ignore write failures
    }
}

function setTheme(theme, {remember=true} = {}) {
    document.documentElement.setAttribute("data-theme", theme);
    // get the current toggle button at the time of update (may be null if not in DOM yet)
    const btn = document.getElementById("theme-toggle");
    if (btn) {
        btn.innerHTML = theme === "dark"
            ? '<i class="fa-regular fa-sun" aria-hidden="true"></i>'
            : '<i class="fa-regular fa-moon" aria-hidden="true"></i>';
        btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
        btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
    if (remember) _safeSetItem(THEME_KEY, theme);
}

function getInitialTheme() {
    const saved = _safeGetItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return mq.matches ? "dark" : "light";
}

// initialize
setTheme(getInitialTheme(), {remember:false});

// Ensure the toggle button is wired even if the script ran before the DOM element existed
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            setTheme(current === 'dark' ? 'light' : 'dark');
        });
        // update the button visuals to match the already-initialized theme
        setTheme(document.documentElement.getAttribute('data-theme'), {remember:false});
    }
});

// OPTIONAL: follow system if user never chose manually
// (i.e., no saved key yet). If you want to *always* follow system
// after manual picks, remove the if-condition.
mq.addEventListener?.("change", e => {
    if (!_safeGetItem(THEME_KEY)) {
        setTheme(e.matches ? "dark" : "light", {remember:false});
    }
});
