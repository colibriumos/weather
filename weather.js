// What every page of this app shares: the place, and one way to read its weather.
// The only site this app reaches is the one app.json lists.
import { access, bar } from "/desktop.js";

export const place = { name: "Lisbon", latitude: 38.72, longitude: -9.14 };
const address = "https://api.open-meteo.com/v1/forecast"
  + `?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,wind_speed_10m`;

/** The weather now: { degrees, unit, wind, time }. The item in the bar is set to match. */
export async function reading() {
  const reply = await fetch(address);
  if (!reply.ok) throw new Error(`The weather service answered ${reply.status}.`);
  const { current, current_units: units } = await reply.json();
  const now = {
    degrees: Math.round(current.temperature_2m),
    unit: units.temperature_2m,
    wind: `${current.wind_speed_10m} ${units.wind_speed_10m}`,
    time: current.time.replace("T", " "),
  };
  // If the person turned the item off, the app goes on without it.
  if (await access.state("bar.item") !== "denied") bar.set(`${now.degrees}°`).catch(() => {});
  return now;
}

/** Fills the parts of a page that show the weather, or says what went wrong. */
export async function show(get) {
  const trouble = get("trouble");
  trouble.hidden = true;
  get("place").textContent = place.name;
  try {
    const now = await reading();
    get("degrees").textContent = now.degrees;
    get("unit").textContent = now.unit;
    get("wind").textContent = now.wind;
    get("time").textContent = now.time;
  } catch (error) {
    // The desktop says why it stopped a request. This line says what the app could not do.
    trouble.firstElementChild.textContent = error instanceof TypeError
      ? "The weather could not be reached." : error.message;
    trouble.hidden = false;
  }
}
