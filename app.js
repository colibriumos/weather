import { show } from "./weather.js";

const get = id => document.getElementById(id);
get("again").addEventListener("click", () => show(get));
// A popup that was closed stays loaded for a while. Shown again, it reads again.
document.addEventListener("visibilitychange", () => { if (!document.hidden) show(get); });
show(get);
