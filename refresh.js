// The desktop loads this page every 15 minutes, unseen, so the item in the
// bar stays fresh while the app is closed. It reads the weather, which sets
// the item, and is done.
import { closeWindow } from "/desktop.js";
import { reading } from "./weather.js";

await reading().catch(() => {});
closeWindow();
