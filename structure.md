# Project Structure

Generated: 2026-06-29 22:40:00

## Directory Tree

```
weather-app/
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   │   ├── brand/
│   │   │   │   └── logo.svg
│   │   │   ├── ui/
│   │   │   │   ├── calendar.svg
│   │   │   │   ├── clock.svg
│   │   │   │   ├── home.svg
│   │   │   │   ├── menu.svg
│   │   │   │   ├── news.svg
│   │   │   │   ├── pin.svg
│   │   │   │   ├── radar.svg
│   │   │   │   └── search.svg
│   │   │   └── weather/
│   │   │       ├── blizzard.svg
│   │   │       ├── blowing_snow.svg
│   │   │       ├── clear_day.svg
│   │   │       ├── clear_night.svg
│   │   │       ├── clear_then_cloudy.svg
│   │   │       ├── clear_then_rain.svg
│   │   │       ├── clear_then_snow.svg
│   │   │       ├── clear_with_cloudy.svg
│   │   │       ├── clear_with_rain.svg
│   │   │       ├── clear_with_snow.svg
│   │   │       ├── cloudy.svg
│   │   │       ├── cloudy_then_clear.svg
│   │   │       ├── cloudy_then_rain.svg
│   │   │       ├── cloudy_then_snow.svg
│   │   │       ├── cloudy_with_clear.svg
│   │   │       ├── cloudy_with_rain.svg
│   │   │       ├── cloudy_with_snow.svg
│   │   │       ├── drizzle.svg
│   │   │       ├── flurries.svg
│   │   │       ├── haze_fog_dust_smoke.svg
│   │   │       ├── heavy_rain.svg
│   │   │       ├── heavy_snow.svg
│   │   │       ├── icy.svg
│   │   │       ├── isolated_scattered_tstorms_day.svg
│   │   │       ├── isolated_scattered_tstorms_night.svg
│   │   │       ├── isolated_tstorms.svg
│   │   │       ├── mixed_rain_hail_sleet.svg
│   │   │       ├── mostly_clear_night.svg
│   │   │       ├── mostly_cloudy_day.svg
│   │   │       ├── mostly_cloudy_night.svg
│   │   │       ├── not_available.svg
│   │   │       ├── partly_cloudy_day.svg
│   │   │       ├── partly_cloudy_night.svg
│   │   │       ├── rain_then_clear.svg
│   │   │       ├── rain_then_cloudy.svg
│   │   │       ├── rain_then_snow.svg
│   │   │       ├── rain_with_clear.svg
│   │   │       ├── rain_with_cloudy.svg
│   │   │       ├── rain_with_snow.svg
│   │   │       ├── scattered_showers_day.svg
│   │   │       ├── scattered_showers_night.svg
│   │   │       ├── scattered_snow_showers_day.svg
│   │   │       ├── scattered_snow_showers_night.svg
│   │   │       ├── showers_rain.svg
│   │   │       ├── sleet_hail.svg
│   │   │       ├── snow_showers_snow.svg
│   │   │       ├── snow_then_clear.svg
│   │   │       ├── snow_then_cloudy.svg
│   │   │       ├── snow_then_rain.svg
│   │   │       ├── snow_with_clear.svg
│   │   │       ├── snow_with_cloudy.svg
│   │   │       ├── snow_with_rain.svg
│   │   │       ├── strong_tstorms.svg
│   │   │       ├── tornado.svg
│   │   │       ├── tropical_storm_hurricane.svg
│   │   │       ├── very_cold.svg
│   │   │       ├── very_hot.svg
│   │   │       ├── windy_breezy.svg
│   │   │       └── wintry_mix_rain_snow.svg
│   │   └── widget-bg/
│   │       ├── 00-neutral/
│   │       │   └── 00-neutral-fallback.png
│   │       ├── 01-sunny/
│   │       │   ├── 01-sunny-beach-reading.png
│   │       │   ├── 01-sunny-beach-sandcastle.png
│   │       │   ├── 01-sunny-beach-sunscreen.png
│   │       │   ├── 01-sunny-citypark-sunbathing.png
│   │       │   ├── 01-sunny-citypark-sunbathing_c.png
│   │       │   ├── 01-sunny-citypark-sunbathing_f.png
│   │       │   ├── 01-sunny-creek-swimming.png
│   │       │   ├── 01-sunny-field-kite.png
│   │       │   ├── 01-sunny-field-kite_c.png
│   │       │   ├── 01-sunny-field-kite_f.png
│   │       │   ├── 01-sunny-hills-sunbathing.png
│   │       │   ├── 01-sunny-home-laundry.png
│   │       │   ├── 01-sunny-home-laundry_c.png
│   │       │   ├── 01-sunny-home-laundry_f.png
│   │       │   ├── 01-sunny-orchard-picking.png
│   │       │   └── 01-sunny-rooftop-pinacolada.png
│   │       ├── 02-mostly-sunny/
│   │       │   ├── 02-mostly-sunny-beach-reading.png
│   │       │   ├── 02-mostly-sunny-beach-sandcastle.png
│   │       │   ├── 02-mostly-sunny-beach-sunscreen.png
│   │       │   ├── 02-mostly-sunny-citypark-picnic.png
│   │       │   ├── 02-mostly-sunny-creek-swimming.png
│   │       │   ├── 02-mostly-sunny-field-kite.png
│   │       │   ├── 02-mostly-sunny-hills-sunbathing.png
│   │       │   ├── 02-mostly-sunny-home-laundry.png
│   │       │   ├── 02-mostly-sunny-orchard-picking.png
│   │       │   └── 02-mostly-sunny-rooftop-pinacolada.png
│   │       ├── 03-partly-cloudy-day/
│   │       │   ├── 03-partly-cloudy-day-beach-shells.png
│   │       │   ├── 03-partly-cloudy-day-citypark-ukelele.png
│   │       │   ├── 03-partly-cloudy-day-citypark-ukelele_c.png
│   │       │   ├── 03-partly-cloudy-day-citypark-ukelele_f.png
│   │       │   ├── 03-partly-cloudy-day-creek-feet.png
│   │       │   ├── 03-partly-cloudy-day-field-biking.png
│   │       │   ├── 03-partly-cloudy-day-field-biking_c.png
│   │       │   ├── 03-partly-cloudy-day-field-biking_f.png
│   │       │   ├── 03-partly-cloudy-day-field-hiking.png
│   │       │   ├── 03-partly-cloudy-day-field-hiking_c.png
│   │       │   ├── 03-partly-cloudy-day-field-hiking_f.png
│   │       │   ├── 03-partly-cloudy-day-hills-painting.png
│   │       │   ├── 03-partly-cloudy-day-hills-reading.png
│   │       │   ├── 03-partly-cloudy-day-home-flowers.png
│   │       │   ├── 03-partly-cloudy-day-orchard-butterflies.png
│   │       │   ├── 03-partly-cloudy-day-orchard-butterflies_c.png
│   │       │   ├── 03-partly-cloudy-day-orchard-butterflies_f.png
│   │       │   └── 03-partly-cloudy-day-orchard-treeswing.png
│   │       ├── 04-mostly-cloudy-day/
│   │       │   ├── 04-mostly-cloudy-day-beach-shells.png
│   │       │   ├── 04-mostly-cloudy-day-citypark-ukelele.png
│   │       │   ├── 04-mostly-cloudy-day-creek-feet.png
│   │       │   ├── 04-mostly-cloudy-day-field-biking.png
│   │       │   ├── 04-mostly-cloudy-day-field-hiking.png
│   │       │   ├── 04-mostly-cloudy-day-hills-painting.png
│   │       │   ├── 04-mostly-cloudy-day-hills-painting_c.png
│   │       │   ├── 04-mostly-cloudy-day-hills-painting_f.png
│   │       │   ├── 04-mostly-cloudy-day-hills-reading.png
│   │       │   ├── 04-mostly-cloudy-day-home-flowers.png
│   │       │   ├── 04-mostly-cloudy-day-home-flowers_c.png
│   │       │   ├── 04-mostly-cloudy-day-home-flowers_f.png
│   │       │   ├── 04-mostly-cloudy-day-orchard-butterflies.png
│   │       │   ├── 04-mostly-cloudy-day-orchard-treeswing.png
│   │       │   ├── 04-mostly-cloudy-day-orchard-treeswing_c.png
│   │       │   └── 04-mostly-cloudy-day-orchard-treeswing_f.png
│   │       ├── 05-clear/
│   │       │   ├── 05-clear-creek-stars.png
│   │       │   ├── 05-clear-field-lanterns.png
│   │       │   ├── 05-clear-hills-camping.png
│   │       │   ├── 05-clear-hills-telescope.png
│   │       │   ├── 05-clear-home-lounging.png
│   │       │   └── 05-clear-orchard-fireflies.png
│   │       ├── 06-mostly-clear/
│   │       │   ├── 06-mostly-clear-creek-stars.png
│   │       │   ├── 06-mostly-clear-field-lanterns.png
│   │       │   ├── 06-mostly-clear-hills-camping.png
│   │       │   ├── 06-mostly-clear-hills-telescope.png
│   │       │   ├── 06-mostly-clear-home-lounging.png
│   │       │   └── 06-mostly-clear-orchard-fireflies.png
│   │       ├── 07-partly-cloudy-night/
│   │       │   ├── 07-partly-cloudy-night-creek-fireflies.png
│   │       │   ├── 07-partly-cloudy-night-field-fireflies.png
│   │       │   ├── 07-partly-cloudy-night-hills-smores.png
│   │       │   ├── 07-partly-cloudy-night-home-inside.png
│   │       │   └── 07-partly-cloudy-night-orchard-eating.png
│   │       ├── 08-mostly-cloudy-night/
│   │       │   ├── 08-mostly-cloudy-night-creek-fireflies.png
│   │       │   ├── 08-mostly-cloudy-night-field-fireflies.png
│   │       │   ├── 08-mostly-cloudy-night-hills-smores.png
│   │       │   ├── 08-mostly-cloudy-night-home-inside.png
│   │       │   └── 08-mostly-cloudy-night-orchard-eating.png
│   │       ├── 09-cloudy/
│   │       │   ├── 09-cloudy-hills-coffee.png
│   │       │   ├── 09-cloudy-home-flowers.png
│   │       │   └── 09-cloudy-orchard-watching.png
│   │       ├── 10-drizzle/
│   │       │   ├── 10-drizzle-creek-leaf.png
│   │       │   ├── 10-drizzle-field-leaf.png
│   │       │   ├── 10-drizzle-hills-umbrella.png
│   │       │   ├── 10-drizzle-home-laundry.png
│   │       │   └── 10-drizzle-orchard-reading.png
│   │       ├── 11-rain/
│   │       │   ├── 11-rain-creek-leaf.png
│   │       │   ├── 11-rain-hills-umbrella.png
│   │       │   ├── 11-rain-home-inside.png
│   │       │   ├── 11-rain-home-laundry.png
│   │       │   └── 11-shower-rain-field-leaf.png
│   │       ├── 12-heavy-rain/
│   │       │   ├── 12-heavy-rain-busstop-umbrella.png
│   │       │   ├── 12-heavy-rain-cafe-sitting-singing.png
│   │       │   └── 12-heavy-rain-creek-leaf.png
│   │       ├── 13-flurries/
│   │       │   ├── 13-flurries-citypark-snowman.png
│   │       │   └── 13-flurries-creek-iceskating.png
│   │       ├── 15-snow-showers-snow/
│   │       │   ├── 15-snow-showers-snow-citypark-snowman.png
│   │       │   ├── 15-snow-showers-snow-creek-iceskating.png
│   │       │   └── 15-snow-showers-snow-home-shoveling.png
│   │       ├── 16-blowing-snow/
│   │       │   └── 16-blowing-snow-field-snowman.png
│   │       ├── 17-heavy-snow-blizzard/
│   │       │   ├── 17-heavy-snow-blizzard-home-inside.png
│   │       │   └── 17-heavy-snow-blizzard-home-shoveling.png
│   │       ├── 19-mixed-rain-hail-rain-sleet/
│   │       │   ├── 19-mixed-rain-hail-rain-sleet-busstop-waiting.png
│   │       │   └── 19-mixed-rain-hail-rain-sleet-cafe-entering.png
│   │       ├── 20-rain-snow-wintry-mix/
│   │       │   └── 20-rain-snow-wintry-mix-citypark-snowman.png
│   │       ├── 22-iso-thunderstorms/
│   │       │   ├── 22-iso-thunderstorms-busstop-newspaper.png
│   │       │   ├── 22-iso-thunderstorms-cafe-looking-outside.png
│   │       │   └── 22-iso-thunderstorms-home-inside.png
│   │       ├── 23-scattered-thunderstorms/
│   │       │   ├── 23-scattered-thunderstorms-busstop-coffee.png
│   │       │   ├── 23-scattered-thunderstorms-busstop-newspaper.png
│   │       │   ├── 23-scattered-thunderstorms-cafe-looking-outside.png
│   │       │   └── 23-scattered-thunderstorms-home-inside.png
│   │       ├── 24-strong-thunderstorms/
│   │       │   ├── 24-strong-thunderstorms-busstop-coffee.png
│   │       │   ├── 24-strong-thunderstorms-busstop-newspaper.png
│   │       │   ├── 24-strong-thunderstorms-cafe-looking-outside.png
│   │       │   └── 24-strong-thunderstorms-home-inside.png
│   │       ├── 25-breezy-windy/
│   │       │   ├── 25-breezy-windy-creek-pinwheel.png
│   │       │   └── 25-breezy-windy-home-laundry.png
│   │       └── 26-haze-fog-dust-smoke/
│   │           ├── 26-haze-fog-dust-smoke-bridge.png
│   │           ├── 26-haze-fog-dust-smoke-busstop-waiting.png
│   │           ├── 26-haze-fog-dust-smoke-field-lantern.png
│   │           ├── 26-haze-fog-dust-smoke-fruit-stand.png
│   │           ├── 26-haze-fog-dust-smoke-hills-cocoa.png
│   │           ├── 26-haze-fog-dust-smoke-mountain.png
│   │           ├── 26-haze-fog-dust-smoke-pier.png
│   │           └── 26-haze-fog-dust-smoke-rooftop.png
│   ├── components/
│   │   ├── HourlyBar/
│   │   │   ├── HourlyBar.css
│   │   │   ├── HourlyBar.jsx
│   │   │   └── index.js
│   │   ├── main-card/
│   │   │   ├── index.js
│   │   │   ├── MainCard.css
│   │   │   ├── MainCard.jsx
│   │   │   └── weatherAssets.js
│   │   ├── Navbar/
│   │   │   ├── index.js
│   │   │   ├── Navbar.css
│   │   │   └── Navbar.jsx
│   │   └── toggle-menu/
│   │       ├── index.js
│   │       ├── ToggleMenu.css
│   │       └── ToggleMenu.jsx
│   ├── pages/
│   │   └── dashboard/
│   │       ├── Dashboard.css
│   │       ├── Dashboard.jsx
│   │       └── index.js
│   ├── services/
│   │   ├── config.js
│   │   ├── rateLimiter.js
│   │   ├── routes.js
│   │   └── weatherApi.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── index.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── ctx.py
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

# File Contents

## `src\assets\icons\brand\logo.svg`

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg width="100%" height="100%" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve" xmlns:serif="http://www.serif.com/" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;"><ellipse cx="11.978" cy="12" rx="11.956" ry="12" style="fill:#4e8ff8;"/><path d="M18.275,22.228l-0.876,0c-1.141,0 -2.116,-0.395 -2.925,-1.185c-0.809,-0.79 -1.213,-1.756 -1.213,-2.897c0,-0.978 0.295,-1.85 0.884,-2.615c0.589,-0.765 1.361,-1.254 2.314,-1.467c0.314,-1.154 0.941,-2.088 1.881,-2.803c0.941,-0.715 2.006,-1.072 3.198,-1.072c0.879,0 1.678,0.183 2.397,0.55c0.043,0.414 0.065,0.835 0.065,1.26c0,4.323 -2.291,8.116 -5.725,10.228Z" style="fill:#e3e3e3;"/><path d="M0.022,12.736c-0.015,-0.243 -0.022,-0.489 -0.022,-0.736c0,-4.302 2.269,-8.079 5.674,-10.197c0.164,0.131 0.323,0.273 0.477,0.427c1.022,1.022 1.533,2.267 1.533,3.734c0.865,0.1 1.583,0.473 2.154,1.119c0.571,0.646 0.856,1.401 0.856,2.267c0,0.941 -0.329,1.74 -0.988,2.398c-0.658,0.658 -1.458,0.988 -2.398,0.988l-7.286,-0Z" style="fill:#e3e3e3;"/></svg>
```

## `src\assets\icons\ui\calendar.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Z"/></svg>
```

## `src\assets\icons\ui\clock.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 27-3 53t-10 51q-14-16-32.5-27T794-418q3-15 4.5-30.5T800-480q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93q51 0 97.5-15t85.5-42q12 17 29.5 30t37.5 20q-51 41-114.5 64T480-80Zm254.5-174.5Q720-269 720-290t14.5-35.5Q749-340 770-340t35.5 14.5Q820-311 820-290t-14.5 35.5Q791-240 770-240t-35.5-14.5ZM612-292 440-464v-216h80v184l148 148-56 56Z"/></svg>
```

## `src\assets\icons\ui\home.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z"/></svg>
```

## `src\assets\icons\ui\menu.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/></svg>
```

## `src\assets\icons\ui\news.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M160-120q-33 0-56.5-23.5T80-200v-560q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v560q0 33-23.5 56.5T800-120H160Zm0-80h640v-560H160v560Zm80-80h480v-80H240v80Zm0-160h160v-240H240v240Zm240 0h240v-80H480v80Zm0-160h240v-80H480v80ZM160-200v-560 560Z"/></svg>
```

## `src\assets\icons\ui\pin.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M536.5-503.5Q560-527 560-560t-23.5-56.5Q513-640 480-640t-56.5 23.5Q400-593 400-560t23.5 56.5Q447-480 480-480t56.5-23.5ZM480-186q122-112 181-203.5T720-552q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186Zm0 106Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z"/></svg>
```

## `src\assets\icons\ui\radar.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M324-111.5Q251-143 197-197t-85.5-127Q80-397 80-480t31.5-156Q143-709 197-763t127-85.5Q397-880 480-880t156 31.5Q709-817 763-763t85.5 127Q880-563 880-480t-31.5 156Q817-251 763-197t-127 85.5Q563-80 480-80t-156-31.5ZM480-160q56 0 105.5-17.5T676-227l-57-57q-29 21-64.5 32.5T480-240q-100 0-170-70t-70-170q0-100 70-170t170-70q100 0 170 70t70 170q0 39-12 75t-33 65l57 57q32-41 50-91t18-106q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-160q22 0 42.5-5.5T561-342l-61-61q-5 2-10 2.5t-10 .5q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 6-.5 11.5T557-458l60 60q11-18 17-38.5t6-43.5q0-66-47-113t-113-47q-66 0-113 47t-47 113q0 66 47 113t113 47Z"/></svg>
```

## `src\assets\icons\ui\search.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/></svg>
```

## `src\assets\icons\weather\blizzard.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="#8F8F8F" fill-rule="evenodd" d="M28 14c0-3.31-2.69-6-6-6h-2v4h2c1.1 0 2 .9 2 2s-.9 2-2 2H5v4h17c3.31 0 6-2.69 6-6ZM13 28H5v4h8c1.1 0 2 .9 2 2s-.9 2-2 2h-2v4h2c3.31 0 6-2.69 6-6s-2.69-6-6-6Zm-8-6h32c3.31 0 6 2.69 6 6s-2.69 6-6 6h-2v-4h2c1.1 0 2-.9 2-2s-.9-2-2-2H5v-4Z" clip-rule="evenodd"/><path fill="#5E5E5E" fill-rule="evenodd" d="m32.7 31.87-1-1.74-3.7 2.14V28h-2v4.27l-3.7-2.14-1 1.74L25 34l-3.7 2.13 1 1.74 3.7-2.13V40h2v-4.26l3.7 2.13 1-1.74L29 34l3.7-2.13ZM41.7 11.87l-1-1.74-3.7 2.14V8h-2v4.27l-3.7-2.14-1 1.74L34 14l-3.7 2.13 1 1.74 3.7-2.13V20h2v-4.26l3.7 2.13 1-1.74L38 14l3.7-2.13Z" clip-rule="evenodd"/></svg>
```

## `src\assets\icons\weather\blowing_snow.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="#8F8F8F" fill-rule="evenodd" d="M22 11c3.31 0 6 2.69 6 6s-2.69 6-6 6H5v-4h17c1.1 0 2-.9 2-2s-.9-2-2-2h-2v-4h2ZM5 25h32c3.31 0 6 2.69 6 6s-2.69 6-6 6h-2v-4h2c1.1 0 2-.9 2-2s-.9-2-2-2H5v-4Z" clip-rule="evenodd"/><path fill="#5E5E5E" fill-rule="evenodd" d="m41.7 14.87-1-1.74-3.7 2.14V11h-2v4.27l-3.7-2.14-1 1.74L34 17l-3.7 2.13 1 1.74 3.7-2.13V23h2v-4.26l3.7 2.13 1-1.74L38 17l3.7-2.13Z" clip-rule="evenodd"/></svg>
```

## `src\assets\icons\weather\clear_day.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" d="M33.876 6.76a7.918 7.918 0 0 1 7.364 7.364 7.919 7.919 0 0 0 1.934 4.67 7.918 7.918 0 0 1 0 10.413 7.919 7.919 0 0 0-1.934 4.67 7.919 7.919 0 0 1-7.364 7.363 7.919 7.919 0 0 0-4.67 1.934 7.918 7.918 0 0 1-10.413 0 7.919 7.919 0 0 0-4.67-1.934 7.918 7.918 0 0 1-7.363-7.364 7.919 7.919 0 0 0-1.934-4.67 7.918 7.918 0 0 1 0-10.412 7.919 7.919 0 0 0 1.934-4.67 7.918 7.918 0 0 1 7.364-7.364 7.919 7.919 0 0 0 4.67-1.934 7.918 7.918 0 0 1 10.413 0 7.919 7.919 0 0 0 4.67 1.934Z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="matrix(9.99998 21 -21 9.99998 19 19.5)" gradientUnits="userSpaceOnUse"><stop offset=".016" stop-color="#FFBB29"/><stop offset=".531" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\clear_night.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-rule="evenodd" d="M25.85 1c-3.232 3.937-5.164 8.932-5.164 14.367 0 12.706 10.558 23.006 23.582 23.006.245 0 .489-.004.732-.01C40.678 43.627 34.034 47 26.582 47 13.558 47 3 36.7 3 23.995 3 11.528 13.164 1.377 25.85 1Z" clip-rule="evenodd"/><defs><linearGradient id="a" x1="-.652" x2="59.234" y1="1" y2="57.046" gradientUnits="userSpaceOnUse"><stop stop-color="#A8C7FA"/><stop offset=".344" stop-color="#4C8DF6"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\clear_then_cloudy.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="url(#a)" d="M26.27 42.417v-.008l-.508.007h-.077a5.328 5.328 0 0 1-5.094-3.728c-.115-.37.017-.809.358-1.152l5.078-5.12c.337-.34.769-.478 1.14-.372.464.133.902.328 1.305.574L29.1 33l.126-.725c.704-4.082 4.287-7.193 8.604-7.193 4.825 0 8.73 3.884 8.73 8.667 0 4.67-3.723 8.483-8.39 8.66l-.18.007H26.27Z"/><path stroke="url(#b)" d="M26.27 42.417v-.008l-.508.007h-.077a5.328 5.328 0 0 1-5.094-3.728c-.115-.37.017-.809.358-1.152l5.078-5.12c.337-.34.769-.478 1.14-.372.464.133.902.328 1.305.574L29.1 33l.126-.725c.704-4.082 4.287-7.193 8.604-7.193 4.825 0 8.73 3.884 8.73 8.667 0 4.67-3.723 8.483-8.39 8.66l-.18.007H26.27Z"/><path stroke="url(#c)" d="M26.27 42.417v-.008l-.508.007h-.077a5.328 5.328 0 0 1-5.094-3.728c-.115-.37.017-.809.358-1.152l5.078-5.12c.337-.34.769-.478 1.14-.372.464.133.902.328 1.305.574L29.1 33l.126-.725c.704-4.082 4.287-7.193 8.604-7.193 4.825 0 8.73 3.884 8.73 8.667 0 4.67-3.723 8.483-8.39 8.66l-.18.007H26.27Z"/><path fill="url(#d)" d="M28.2 12.373a5.247 5.247 0 0 0-4.878-4.88 5.247 5.247 0 0 1-3.095-1.282 5.247 5.247 0 0 0-6.9 0 5.247 5.247 0 0 1-3.095 1.282 5.247 5.247 0 0 0-4.88 4.88 5.247 5.247 0 0 1-1.282 3.094 5.247 5.247 0 0 0 0 6.9 5.247 5.247 0 0 1 1.282 3.095 5.247 5.247 0 0 0 4.88 4.88"/><path fill="#ABABAB" fill-rule="evenodd" d="m39.077 11.445-27.768 28-1.065-1.056 27.768-28 1.065 1.056Z" clip-rule="evenodd"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="matrix(-14.91225 -15.151 36.4439 -35.86963 42.559 41.357)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient><radialGradient id="d" cx="0" cy="0" r="1" gradientTransform="matrix(12.96927 15.7157 -18.09017 14.92878 6.428 8.403)" gradientUnits="userSpaceOnUse"><stop stop-color="#FFBB29"/><stop offset=".481" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient><linearGradient id="b" x1="37.078" x2="41.237" y1="33.158" y2="42.007" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="c" x1="43.831" x2="22.359" y1="24.583" y2="32.76" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\clear_then_rain.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="url(#a)" d="m36.776 21.196-7.072 6.834c-3.904 3.775-3.904 9.894.001 13.669 3.905 3.774 10.237 3.774 14.142 0 3.905-3.775 3.905-9.894 0-13.668l-.062-.06-7.01-6.775Z"/><path fill="url(#b)" d="M28.2 11.985a5.247 5.247 0 0 0-4.878-4.88 5.247 5.247 0 0 1-3.095-1.282 5.247 5.247 0 0 0-6.9 0 5.247 5.247 0 0 1-3.095 1.282 5.247 5.247 0 0 0-4.88 4.88 5.247 5.247 0 0 1-1.282 3.094 5.247 5.247 0 0 0 0 6.9 5.247 5.247 0 0 1 1.282 3.095 5.247 5.247 0 0 0 4.88 4.88c.712.048 1.452-.11 1.956-.614l15.399-15.4c.505-.504.662-1.243.614-1.955Z"/><path fill="#ABABAB" fill-rule="evenodd" d="m39.307 11.06-28 28-1.06-1.061 28-28 1.06 1.06Z" clip-rule="evenodd"/><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="matrix(12.99486 15.74671 -18.1258 14.95819 6.435 8.022)" gradientUnits="userSpaceOnUse"><stop stop-color="#FFBB29"/><stop offset=".481" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient><linearGradient id="a" x1="36.776" x2="36.776" y1="21.196" y2="43.593" gradientUnits="userSpaceOnUse"><stop stop-color="#2E7AF5"/><stop offset="1" stop-color="#0B57D0"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\clear_then_snow.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><g clip-path="url(#a)"><path fill="url(#b)" d="M28.2 11.597a5.247 5.247 0 0 0-4.878-4.88 5.247 5.247 0 0 1-3.095-1.282 5.247 5.247 0 0 0-6.9 0 5.247 5.247 0 0 1-3.095 1.282 5.247 5.247 0 0 0-4.88 4.88A5.247 5.247 0 0 1 4.07 14.69a5.247 5.247 0 0 0 0 6.9 5.247 5.247 0 0 1 1.282 3.095 5.247 5.247 0 0 0 4.88 4.88c.712.048 1.452-.11 1.956-.614l15.399-15.4c.505-.504.662-1.243.614-1.955Z"/><path fill="#ABABAB" fill-rule="evenodd" d="m39.307 10.672-28 28-1.06-1.06 28-28 1.06 1.06Z" clip-rule="evenodd"/><path fill="#757575" fill-rule="evenodd" d="M41.046 39.44a.3.3 0 0 1 .14.183l.958 3.575a.3.3 0 0 0 .367.212l1.932-.517a.3.3 0 0 0 .212-.368l-.715-2.67a.3.3 0 0 1 .212-.367l2.67-.715a.3.3 0 0 0 .212-.368l-.517-1.932a.3.3 0 0 0-.368-.212l-3.575.958a.3.3 0 0 1-.228-.03l-1.49-.86a.313.313 0 0 1-.147-.332 4.643 4.643 0 0 0 .002-1.722.313.313 0 0 1 .147-.33l1.488-.86a.3.3 0 0 1 .228-.03l3.575.958a.3.3 0 0 0 .367-.212l.518-1.932a.3.3 0 0 0-.212-.367l-2.67-.716a.3.3 0 0 1-.212-.367l.715-2.67a.3.3 0 0 0-.212-.367l-1.932-.518a.3.3 0 0 0-.367.212l-.958 3.575a.3.3 0 0 1-.14.182l-1.48.855a.313.313 0 0 1-.362-.039 4.61 4.61 0 0 0-1.5-.874.313.313 0 0 1-.212-.292V28.78a.3.3 0 0 1 .088-.212l2.617-2.617a.3.3 0 0 0 0-.424l-1.414-1.415a.3.3 0 0 0-.424 0l-1.955 1.955a.3.3 0 0 1-.424 0l-1.955-1.955a.3.3 0 0 0-.424 0l-1.414 1.415a.3.3 0 0 0 0 .424l2.617 2.617a.3.3 0 0 1 .088.212v1.69c0 .133-.089.25-.215.293a4.613 4.613 0 0 0-1.52.873.313.313 0 0 1-.36.039l-1.46-.843a.3.3 0 0 1-.14-.182l-.957-3.575a.3.3 0 0 0-.367-.212l-1.932.517a.3.3 0 0 0-.212.368l.715 2.67a.3.3 0 0 1-.212.367l-2.67.716a.3.3 0 0 0-.212.367l.517 1.932a.3.3 0 0 0 .368.212l3.575-.958a.3.3 0 0 1 .228.03l1.456.84a.313.313 0 0 1 .146.332 4.644 4.644 0 0 0 .002 1.758.313.313 0 0 1-.146.332l-1.458.842a.3.3 0 0 1-.228.03l-3.575-.958a.3.3 0 0 0-.368.212l-.517 1.932a.3.3 0 0 0 .212.368l2.67.715a.3.3 0 0 1 .212.367l-.715 2.67a.3.3 0 0 0 .212.368l1.931.517a.3.3 0 0 0 .368-.212l.958-3.575a.3.3 0 0 1 .14-.182l1.467-.847a.313.313 0 0 1 .36.038c.44.378.951.675 1.512.867.126.044.215.16.215.294v1.7a.3.3 0 0 1-.088.212l-2.617 2.617a.3.3 0 0 0 0 .424l1.414 1.415a.3.3 0 0 0 .424 0l1.955-1.955a.3.3 0 0 1 .424 0l1.955 1.955a.3.3 0 0 0 .424 0l1.414-1.415a.3.3 0 0 0 0-.424l-2.617-2.617a.3.3 0 0 1-.088-.212V39.78c0-.132.088-.248.213-.292a4.613 4.613 0 0 0 1.492-.868.313.313 0 0 1 .36-.039l1.49.86Zm-4.872-6.325a2.016 2.016 0 1 0 0 4.033 2.016 2.016 0 0 0 0-4.033Z" clip-rule="evenodd"/></g><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="matrix(12.99486 15.74671 -18.1258 14.95819 6.435 7.634)" gradientUnits="userSpaceOnUse"><stop stop-color="#FFBB29"/><stop offset=".481" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient><clipPath id="a"><path fill="#fff" d="M.777.141h48v48h-48z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\clear_with_cloudy.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><g clip-path="url(#a)"><path fill="url(#b)" d="M27.046 5.915a6.21 6.21 0 0 1 5.775 5.774 6.21 6.21 0 0 0 1.517 3.662 6.21 6.21 0 0 1 0 8.166 6.21 6.21 0 0 0-1.517 3.662 6.21 6.21 0 0 1-5.775 5.775 6.21 6.21 0 0 0-3.662 1.517 6.21 6.21 0 0 1-8.166 0 6.21 6.21 0 0 0-3.662-1.517 6.21 6.21 0 0 1-5.774-5.775 6.21 6.21 0 0 0-1.517-3.662 6.21 6.21 0 0 1 0-8.166 6.21 6.21 0 0 0 1.517-3.662 6.21 6.21 0 0 1 5.774-5.774 6.21 6.21 0 0 0 3.662-1.517 6.21 6.21 0 0 1 8.166 0 6.21 6.21 0 0 0 3.662 1.517Z"/><path fill="url(#c)" d="M24.942 46.417h-.046c-3.023 0-5.467-2.433-5.467-5.426 0-.223.013-.442.04-.657.019-.157.18-.334.468-.352a10.183 10.183 0 0 0 6.077-2.498l-.328-.376.328.376a2.21 2.21 0 0 1 1.304-.54 10.212 10.212 0 0 0 9.25-7.865c.063-.268.258-.416.438-.423.107-.003.215-.005.322-.005 4.946 0 8.949 3.98 8.949 8.883 0 4.787-3.817 8.695-8.6 8.877l-.184.006H24.942Z"/><path stroke="url(#d)" d="M24.942 46.417h-.046c-3.023 0-5.467-2.433-5.467-5.426 0-.223.013-.442.04-.657.019-.157.18-.334.468-.352a10.183 10.183 0 0 0 6.077-2.498l-.328-.376.328.376a2.21 2.21 0 0 1 1.304-.54 10.212 10.212 0 0 0 9.25-7.865c.063-.268.258-.416.438-.423.107-.003.215-.005.322-.005 4.946 0 8.949 3.98 8.949 8.883 0 4.787-3.817 8.695-8.6 8.877l-.184.006H24.942Z"/><path stroke="url(#e)" d="M24.942 46.417h-.046c-3.023 0-5.467-2.433-5.467-5.426 0-.223.013-.442.04-.657.019-.157.18-.334.468-.352a10.183 10.183 0 0 0 6.077-2.498l-.328-.376.328.376a2.21 2.21 0 0 1 1.304-.54 10.212 10.212 0 0 0 9.25-7.865c.063-.268.258-.416.438-.423.107-.003.215-.005.322-.005 4.946 0 8.949 3.98 8.949 8.883 0 4.787-3.817 8.695-8.6 8.877l-.184.006H24.942Z"/></g><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(64.537 -4.905 20.132) scale(18.2404)" gradientUnits="userSpaceOnUse"><stop offset=".016" stop-color="#FFBB29"/><stop offset=".531" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient><radialGradient id="c" cx="0" cy="0" r="1" gradientTransform="matrix(-15.37413 -15.50889 37.30803 -36.98386 42.135 45.321)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient><linearGradient id="d" x1="36.485" x2="40.723" y1="36.929" y2="46.01" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="e" x1="43.447" x2="21.35" y1="28.151" y2="36.626" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient><clipPath id="a"><path fill="#fff" d="M.777.918h48v48h-48z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\clear_with_rain.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><g clip-path="url(#a)"><path fill="url(#b)" d="M27.04 5.521a6.21 6.21 0 0 1 5.775 5.775 6.21 6.21 0 0 0 1.517 3.662 6.21 6.21 0 0 1 0 8.166 6.21 6.21 0 0 0-1.517 3.662 6.21 6.21 0 0 1-5.775 5.774 6.21 6.21 0 0 0-3.662 1.517 6.21 6.21 0 0 1-8.166 0 6.21 6.21 0 0 0-3.662-1.517 6.21 6.21 0 0 1-5.774-5.774 6.21 6.21 0 0 0-1.517-3.662 6.21 6.21 0 0 1 0-8.166 6.21 6.21 0 0 0 1.517-3.662A6.21 6.21 0 0 1 11.55 5.52a6.21 6.21 0 0 0 3.662-1.517 6.21 6.21 0 0 1 8.166 0 6.21 6.21 0 0 0 3.662 1.517Z"/><path fill="url(#c)" fill-rule="evenodd" d="M28.035 35.971c-.46 2.787.421 5.74 2.644 7.889 3.682 3.56 9.653 3.56 13.336 0 3.682-3.56 3.682-9.33 0-12.89a7.825 7.825 0 0 0-.06-.056l-6.419-6.204a9.805 9.805 0 0 1-.567.715 2.71 2.71 0 0 0-.662 1.598 9.71 9.71 0 0 1-8.272 8.948Z" clip-rule="evenodd"/></g><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(64.537 -4.596 19.93) scale(18.2404)" gradientUnits="userSpaceOnUse"><stop offset=".016" stop-color="#FFBB29"/><stop offset=".531" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient><linearGradient id="c" x1="37.347" x2="37.347" y1="24.526" y2="45.646" gradientUnits="userSpaceOnUse"><stop stop-color="#2E7AF5"/><stop offset="1" stop-color="#0B57D0"/></linearGradient><clipPath id="a"><path fill="#fff" d="M.777.53h48v48h-48z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\clear_with_snow.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><g clip-path="url(#a)"><path fill="url(#b)" d="M27.059 5.16a6.21 6.21 0 0 1 5.774 5.774 6.21 6.21 0 0 0 1.517 3.662 6.21 6.21 0 0 1 0 8.166 6.21 6.21 0 0 0-1.517 3.662 6.21 6.21 0 0 1-5.774 5.774 6.21 6.21 0 0 0-3.662 1.517 6.21 6.21 0 0 1-8.166 0 6.21 6.21 0 0 0-3.662-1.517 6.21 6.21 0 0 1-5.775-5.774 6.21 6.21 0 0 0-1.517-3.662 6.21 6.21 0 0 1 0-8.166 6.21 6.21 0 0 0 1.517-3.662 6.21 6.21 0 0 1 5.775-5.775 6.21 6.21 0 0 0 3.662-1.517 6.21 6.21 0 0 1 8.166 0 6.21 6.21 0 0 0 3.662 1.517Z"/><path fill="#757575" fill-rule="evenodd" d="M31.927 34.147c-.13.085-.18.25-.201.404a4.586 4.586 0 0 0 0 1.298.538.538 0 0 1-.252.547l-1.102.636a.5.5 0 0 1-.379.05l-3.121-.836a.5.5 0 0 0-.613.354l-.44 1.642a.5.5 0 0 0 .354.612l2.075.556a.5.5 0 0 1 .353.612l-.556 2.075a.5.5 0 0 0 .354.612l1.642.44a.5.5 0 0 0 .612-.353l.837-3.122a.5.5 0 0 1 .233-.303l1.111-.642c.19-.11.426-.08.598.053.337.263.712.48 1.114.64a.538.538 0 0 1 .35.493v1.288a.5.5 0 0 1-.147.353l-2.285 2.285a.5.5 0 0 0 0 .707l1.202 1.202a.5.5 0 0 0 .707 0l1.519-1.518a.5.5 0 0 1 .707 0l1.519 1.518a.5.5 0 0 0 .707 0l1.202-1.202a.5.5 0 0 0 0-.707l-2.285-2.285a.5.5 0 0 1-.147-.353V39.9c0-.219.143-.41.345-.491a4.545 4.545 0 0 0 1.097-.638.538.538 0 0 1 .6-.055l1.131.654a.5.5 0 0 1 .233.303l.837 3.122a.5.5 0 0 0 .612.353l1.642-.44a.5.5 0 0 0 .354-.612l-.556-2.075a.5.5 0 0 1 .353-.612l2.075-.556a.5.5 0 0 0 .353-.612l-.44-1.642a.5.5 0 0 0-.612-.354l-3.121.837a.5.5 0 0 1-.38-.05l-1.134-.655a.538.538 0 0 1-.253-.546 4.585 4.585 0 0 0 .002-1.265.538.538 0 0 1 .252-.544l1.133-.654a.5.5 0 0 1 .38-.05l3.121.836a.5.5 0 0 0 .612-.353l.44-1.642a.5.5 0 0 0-.353-.613l-2.075-.556a.5.5 0 0 1-.353-.612l.556-2.075a.5.5 0 0 0-.354-.612l-1.642-.44a.5.5 0 0 0-.612.354L41 30.726a.5.5 0 0 1-.233.304l-1.124.65a.538.538 0 0 1-.6-.056 4.545 4.545 0 0 0-1.104-.643.538.538 0 0 1-.345-.491v-1.291a.5.5 0 0 1 .147-.354l2.285-2.285a.5.5 0 0 0 0-.707l-1.202-1.202a.5.5 0 0 0-.707 0l-1.52 1.519c-.113.113-.247.228-.264.388a2.934 2.934 0 0 0-.009.103 9.705 9.705 0 0 1-4.399 7.486Zm2.453 1.048a1.848 1.848 0 1 1 3.696 0 1.848 1.848 0 0 1-3.696 0Z" clip-rule="evenodd"/></g><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(64.537 -4.3 19.764) scale(18.2404)" gradientUnits="userSpaceOnUse"><stop offset=".016" stop-color="#FFBB29"/><stop offset=".531" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient><clipPath id="a"><path fill="#fff" d="M.777.141h48v48h-48z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\cloudy.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><mask id="c" fill="#fff"><path fill-rule="evenodd" d="M47 23.5c0 8.358-6.662 15.171-15 15.488V39H11v-.002h-.143C5.413 38.999 1 34.617 1 29.21c0-5.407 4.413-9.79 9.857-9.79 1.89 0 3.654.528 5.154 1.444C17.271 13.559 23.678 8 31.393 8 40.013 8 47 14.94 47 23.5Z" clip-rule="evenodd"/></mask><path fill="url(#a)" fill-rule="evenodd" d="M47 23.5c0 8.358-6.662 15.171-15 15.488V39H11v-.002h-.143C5.413 38.999 1 34.617 1 29.21c0-5.407 4.413-9.79 9.857-9.79 1.89 0 3.654.528 5.154 1.444C17.271 13.559 23.678 8 31.393 8 40.013 8 47 14.94 47 23.5Z" clip-rule="evenodd"/><path fill="url(#b)" d="m32 38.988-.038-1-.962.037v.963h1ZM32 39v1h1v-1h-1Zm-21 0h-1v1h1v-1Zm0-.002h1v-1.014l-1.014.014.014 1Zm5.011-18.134-.521.853 1.256.767.25-1.45-.985-.17Zm16.027 19.123C40.905 39.65 48 32.404 48 23.5h-2c0 7.812-6.229 14.192-14.038 14.489l.076 1.998ZM33 39v-.012h-2V39h2Zm-22 1h21v-2H11v2Zm-1-1.002V39h2v-.002h-2Zm.986-1h-.13v2h.158l-.028-2Zm-.13 0C5.96 37.999 2 34.059 2 29.21H0c0 5.965 4.867 10.789 10.857 10.789v-2ZM2 29.21c0-4.848 3.959-8.79 8.857-8.79v-2C4.867 18.42 0 23.244 0 29.21h2Zm8.857-8.79c1.7 0 3.286.475 4.633 1.297l1.042-1.707a10.861 10.861 0 0 0-5.675-1.59v2ZM31.393 7c-8.204 0-15.025 5.913-16.368 13.694l1.971.34C18.174 14.205 24.168 9 31.393 9V7ZM48 23.5C48 14.38 40.558 7 31.393 7v2C39.467 9 46 15.498 46 23.5h2Z" mask="url(#c)"/><path fill="url(#d)" d="m32 38.988-.038-1-.962.037v.963h1ZM32 39v1h1v-1h-1Zm-21 0h-1v1h1v-1Zm0-.002h1v-1.014l-1.014.014.014 1Zm5.011-18.134-.521.853 1.256.767.25-1.45-.985-.17Zm16.027 19.123C40.905 39.65 48 32.404 48 23.5h-2c0 7.812-6.229 14.192-14.038 14.489l.076 1.998ZM33 39v-.012h-2V39h2Zm-22 1h21v-2H11v2Zm-1-1.002V39h2v-.002h-2Zm.986-1h-.13v2h.158l-.028-2Zm-.13 0C5.96 37.999 2 34.059 2 29.21H0c0 5.965 4.867 10.789 10.857 10.789v-2ZM2 29.21c0-4.848 3.959-8.79 8.857-8.79v-2C4.867 18.42 0 23.244 0 29.21h2Zm8.857-8.79c1.7 0 3.286.475 4.633 1.297l1.042-1.707a10.861 10.861 0 0 0-5.675-1.59v2ZM31.393 7c-8.204 0-15.025 5.913-16.368 13.694l1.971.34C18.174 14.205 24.168 9 31.393 9V7ZM48 23.5C48 14.38 40.558 7 31.393 7v2C39.467 9 46 15.498 46 23.5h2Z" mask="url(#c)"/><defs><linearGradient id="b" x1="30" x2="37" y1="22.5" y2="37.5" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="d" x1="41.5" x2="5" y1="8" y2="22" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 27.244 9.985) scale(36.0726 86.7758)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\cloudy_then_clear.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="url(#a)" d="M21.596 34.97c-.505.505-.663 1.245-.614 1.957a5.247 5.247 0 0 0 4.879 4.88 5.247 5.247 0 0 1 3.095 1.282 5.247 5.247 0 0 0 6.9 0 5.247 5.247 0 0 1 3.095-1.282 5.247 5.247 0 0 0 4.88-4.88 5.248 5.248 0 0 1 1.28-3.094 5.247 5.247 0 0 0 0-6.9 5.248 5.248 0 0 1-1.28-3.096 5.247 5.247 0 0 0-4.88-4.879c-.712-.048-1.452.11-1.957.614L21.596 34.971Z"/><path fill="#ABABAB" fill-rule="evenodd" d="m39.307 11.283-28 28-1.06-1.06 28-28 1.06 1.06Z" clip-rule="evenodd"/><path fill="url(#b)" d="M16.584 24.253H9.728v-.009l-.507.008h-.085c-3.24 0-5.86-2.607-5.86-5.815 0-3.209 2.62-5.816 5.86-5.816 1.125 0 2.174.314 3.065.858l.628.383.125-.725c.772-4.474 4.699-7.884 9.431-7.884a9.578 9.578 0 0 1 8.26 4.702.44.44 0 0 1-.088.532l-13.62 13.62a.5.5 0 0 1-.353.146Z"/><path stroke="url(#c)" d="M16.584 24.253H9.728v-.009l-.507.008h-.085c-3.24 0-5.86-2.607-5.86-5.815 0-3.209 2.62-5.816 5.86-5.816 1.125 0 2.174.314 3.065.858l.628.383.125-.725c.772-4.474 4.699-7.884 9.431-7.884a9.578 9.578 0 0 1 8.26 4.702.44.44 0 0 1-.088.532l-13.62 13.62a.5.5 0 0 1-.353.146Z"/><path stroke="url(#d)" d="M16.584 24.253H9.728v-.009l-.507.008h-.085c-3.24 0-5.86-2.607-5.86-5.815 0-3.209 2.62-5.816 5.86-5.816 1.125 0 2.174.314 3.065.858l.628.383.125-.725c.772-4.474 4.699-7.884 9.431-7.884a9.578 9.578 0 0 1 8.26 4.702.44.44 0 0 1-.088.532l-13.62 13.62a.5.5 0 0 1-.353.146Z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(64.537 -7.152 36.738) scale(15.4135)" gradientUnits="userSpaceOnUse"><stop offset=".016" stop-color="#FFBB29"/><stop offset=".531" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="matrix(-15.81312 -16.52784 39.72192 -38.00422 26.645 23.052)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient><linearGradient id="c" x1="20.834" x2="25.453" y1="14.108" y2="23.66" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="d" x1="27.995" x2="5.066" y1="4.753" y2="13.241" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\cloudy_then_rain.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="url(#a)" d="M36.776 20.365 29.705 27.2c-3.905 3.774-3.905 9.894 0 13.668 3.906 3.774 10.237 3.774 14.142 0 3.906-3.774 3.906-9.894 0-13.668l-.062-.06-7.01-6.775Z"/><path fill="url(#b)" d="M16.584 23.865H9.728v-.008l-.507.007h-.085c-3.24 0-5.86-2.607-5.86-5.815 0-3.209 2.62-5.816 5.86-5.816 1.125 0 2.174.314 3.065.858l.628.384.125-.726c.772-4.474 4.699-7.884 9.431-7.884a9.578 9.578 0 0 1 8.26 4.702.44.44 0 0 1-.088.532l-13.62 13.62a.5.5 0 0 1-.353.146Z"/><path stroke="url(#c)" d="M16.584 23.865H9.728v-.008l-.507.007h-.085c-3.24 0-5.86-2.607-5.86-5.815 0-3.209 2.62-5.816 5.86-5.816 1.125 0 2.174.314 3.065.858l.628.384.125-.726c.772-4.474 4.699-7.884 9.431-7.884a9.578 9.578 0 0 1 8.26 4.702.44.44 0 0 1-.088.532l-13.62 13.62a.5.5 0 0 1-.353.146Z"/><path stroke="url(#d)" d="M16.584 23.865H9.728v-.008l-.507.007h-.085c-3.24 0-5.86-2.607-5.86-5.815 0-3.209 2.62-5.816 5.86-5.816 1.125 0 2.174.314 3.065.858l.628.384.125-.726c.772-4.474 4.699-7.884 9.431-7.884a9.578 9.578 0 0 1 8.26 4.702.44.44 0 0 1-.088.532l-13.62 13.62a.5.5 0 0 1-.353.146Z"/><path fill="#ABABAB" fill-rule="evenodd" d="m39.307 10.896-28 28-1.06-1.061 28-28 1.06 1.06Z" clip-rule="evenodd"/><defs><linearGradient id="a" x1="36.777" x2="36.777" y1="20.365" y2="42.762" gradientUnits="userSpaceOnUse"><stop stop-color="#2E7AF5"/><stop offset="1" stop-color="#0B57D0"/></linearGradient><linearGradient id="c" x1="20.834" x2="25.453" y1="13.72" y2="23.272" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="d" x1="27.995" x2="5.066" y1="4.365" y2="12.853" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="matrix(-15.81312 -16.52784 39.72192 -38.00422 26.645 22.664)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\cloudy_then_snow.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><g clip-path="url(#a)"><path fill="url(#b)" d="M16.584 24.477H9.728v-.008l-.507.007h-.085c-3.24 0-5.86-2.607-5.86-5.815 0-3.209 2.62-5.816 5.86-5.816 1.125 0 2.174.314 3.065.858l.628.383.125-.725c.772-4.474 4.699-7.884 9.431-7.884a9.578 9.578 0 0 1 8.26 4.702.44.44 0 0 1-.088.532l-13.62 13.62a.5.5 0 0 1-.353.146Z"/><path stroke="url(#c)" d="M16.584 24.477H9.728v-.008l-.507.007h-.085c-3.24 0-5.86-2.607-5.86-5.815 0-3.209 2.62-5.816 5.86-5.816 1.125 0 2.174.314 3.065.858l.628.383.125-.725c.772-4.474 4.699-7.884 9.431-7.884a9.578 9.578 0 0 1 8.26 4.702.44.44 0 0 1-.088.532l-13.62 13.62a.5.5 0 0 1-.353.146Z"/><path stroke="url(#d)" d="M16.584 24.477H9.728v-.008l-.507.007h-.085c-3.24 0-5.86-2.607-5.86-5.815 0-3.209 2.62-5.816 5.86-5.816 1.125 0 2.174.314 3.065.858l.628.383.125-.725c.772-4.474 4.699-7.884 9.431-7.884a9.578 9.578 0 0 1 8.26 4.702.44.44 0 0 1-.088.532l-13.62 13.62a.5.5 0 0 1-.353.146Z"/><path fill="#ABABAB" fill-rule="evenodd" d="m39.209 11.507-28 28-1.06-1.06 28-28 1.06 1.06Z" clip-rule="evenodd"/><path fill="#757575" fill-rule="evenodd" d="M40.582 40.123a.3.3 0 0 1 .14.183l.957 3.575a.3.3 0 0 0 .368.212l1.932-.518a.3.3 0 0 0 .212-.367l-.716-2.67a.3.3 0 0 1 .213-.367l2.67-.716a.3.3 0 0 0 .212-.367l-.518-1.932a.3.3 0 0 0-.367-.212l-3.576.958a.3.3 0 0 1-.227-.03l-1.49-.86a.313.313 0 0 1-.148-.332 4.643 4.643 0 0 0 .002-1.722.313.313 0 0 1 .147-.33l1.489-.86a.3.3 0 0 1 .227-.03l3.575.958a.3.3 0 0 0 .368-.212l.518-1.932a.3.3 0 0 0-.213-.368l-2.67-.715a.3.3 0 0 1-.212-.367l.716-2.67a.3.3 0 0 0-.212-.368l-1.932-.517a.3.3 0 0 0-.368.212l-.958 3.575a.3.3 0 0 1-.14.182l-1.48.855a.313.313 0 0 1-.362-.04 4.616 4.616 0 0 0-1.499-.873.313.313 0 0 1-.213-.293v-1.701a.3.3 0 0 1 .088-.212l2.617-2.617a.3.3 0 0 0 0-.425l-1.414-1.414a.3.3 0 0 0-.424 0l-1.954 1.955a.3.3 0 0 1-.425 0l-1.954-1.955a.3.3 0 0 0-.424 0l-1.415 1.414a.3.3 0 0 0 0 .425l2.618 2.617a.3.3 0 0 1 .087.212v1.689c0 .134-.088.25-.215.293a4.612 4.612 0 0 0-1.52.874.313.313 0 0 1-.36.039l-1.459-.843a.3.3 0 0 1-.14-.182l-.958-3.575a.3.3 0 0 0-.367-.212l-1.932.517a.3.3 0 0 0-.212.368l.715 2.67a.3.3 0 0 1-.212.367l-2.67.715a.3.3 0 0 0-.212.368l.518 1.932a.3.3 0 0 0 .367.212l3.575-.958a.3.3 0 0 1 .228.03l1.456.84a.313.313 0 0 1 .147.332 4.635 4.635 0 0 0 .002 1.758.313.313 0 0 1-.147.332l-1.458.842a.3.3 0 0 1-.227.03l-3.576-.958a.3.3 0 0 0-.367.212l-.518 1.932a.3.3 0 0 0 .212.367l2.67.716a.3.3 0 0 1 .212.367l-.715 2.67a.3.3 0 0 0 .212.367l1.932.518a.3.3 0 0 0 .367-.212l.958-3.575a.3.3 0 0 1 .14-.182l1.467-.847a.313.313 0 0 1 .36.038c.44.378.952.675 1.512.867.127.043.215.16.215.294v1.7a.3.3 0 0 1-.087.212l-2.618 2.617a.3.3 0 0 0 0 .424l1.414 1.414a.3.3 0 0 0 .425 0l1.954-1.954a.3.3 0 0 1 .425 0l1.954 1.954a.3.3 0 0 0 .424 0l1.415-1.414a.3.3 0 0 0 0-.424l-2.618-2.617a.3.3 0 0 1-.088-.212v-1.713c0-.133.088-.249.213-.293a4.612 4.612 0 0 0 1.492-.867.313.313 0 0 1 .361-.039l1.489.86Zm-4.873-6.325a2.016 2.016 0 1 0 0 4.032 2.016 2.016 0 0 0 0-4.032Z" clip-rule="evenodd"/></g><defs><linearGradient id="c" x1="20.834" x2="25.453" y1="14.332" y2="23.884" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="d" x1="27.995" x2="5.066" y1="4.977" y2="13.465" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="matrix(-15.81312 -16.52784 39.72192 -38.00422 26.645 23.276)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient><clipPath id="a"><path fill="#fff" d="M.777.977h48v48h-48z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\cloudy_with_clear.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="url(#a)" fill-rule="evenodd" d="M40.881 25.078c.263-.36.728-.536 1.126-.336a4.641 4.641 0 0 1 2.55 3.834 4.64 4.64 0 0 0 1.133 2.737 4.64 4.64 0 0 1 0 6.102 4.64 4.64 0 0 0-1.134 2.737 4.64 4.64 0 0 1-4.315 4.315 4.64 4.64 0 0 0-2.737 1.134 4.64 4.64 0 0 1-6.102 0 4.64 4.64 0 0 0-2.737-1.134 4.64 4.64 0 0 1-4.316-4.315 4.64 4.64 0 0 0-1.133-2.737 4.642 4.642 0 0 1-.56-5.306c.157-.283.467-.436.79-.436h4.856l.234-.014a16.007 16.007 0 0 0 12.345-6.58Z" clip-rule="evenodd"/><path fill="url(#b)" d="m28.177 27.664-.252.01H10.969l-.042-.001h-.068c-4.19 0-7.582-3.374-7.582-7.528s3.391-7.527 7.582-7.527c1.455 0 2.813.406 3.966 1.11l.628.383.125-.725c.992-5.751 6.04-10.133 12.12-10.133 6.796 0 12.299 5.47 12.299 12.21 0 6.581-5.247 11.951-11.82 12.2Z"/><path stroke="url(#c)" d="m28.177 27.664-.252.01H10.969l-.042-.001h-.068c-4.19 0-7.582-3.374-7.582-7.528s3.391-7.527 7.582-7.527c1.455 0 2.813.406 3.966 1.11l.628.383.125-.725c.992-5.751 6.04-10.133 12.12-10.133 6.796 0 12.299 5.47 12.299 12.21 0 6.581-5.247 11.951-11.82 12.2Z"/><path stroke="url(#d)" d="m28.177 27.664-.252.01H10.969l-.042-.001h-.068c-4.19 0-7.582-3.374-7.582-7.528s3.391-7.527 7.582-7.527c1.455 0 2.813.406 3.966 1.11l.628.383.125-.725c.992-5.751 6.04-10.133 12.12-10.133 6.796 0 12.299 5.47 12.299 12.21 0 6.581-5.247 11.951-11.82 12.2Z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(64.537 -9.363 40.826) scale(13.6313)" gradientUnits="userSpaceOnUse"><stop offset=".016" stop-color="#FFBB29"/><stop offset=".531" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="matrix(-20.82447 -21.007 50.53416 -50.09508 34.21 26.01)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient><linearGradient id="c" x1="26.557" x2="32.297" y1="14.643" y2="26.943" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="d" x1="35.986" x2="6.057" y1="2.753" y2="14.233" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\cloudy_with_rain.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="url(#a)" fill-rule="evenodd" d="M30.406 31.085c-3.405 3.576-3.313 9.143.275 12.611 3.682 3.559 9.652 3.559 13.334 0 3.682-3.559 3.682-9.328 0-12.887a6.223 6.223 0 0 0-.059-.056l-4.511-4.36a15.969 15.969 0 0 1-9.04 4.692Z" clip-rule="evenodd"/><path fill="url(#b)" d="m28.175 27.273-.253.01H10.927l-.069-.001c-4.19 0-7.581-3.373-7.581-7.527 0-4.153 3.39-7.526 7.581-7.526 1.455 0 2.813.406 3.966 1.11l.628.384.125-.726c.992-5.75 6.04-10.132 12.12-10.132 6.794 0 12.296 5.47 12.296 12.209 0 6.58-5.246 11.95-11.818 12.2Z"/><path stroke="url(#c)" d="m28.175 27.273-.253.01H10.927l-.069-.001c-4.19 0-7.581-3.373-7.581-7.527 0-4.153 3.39-7.526 7.581-7.526 1.455 0 2.813.406 3.966 1.11l.628.384.125-.726c.992-5.75 6.04-10.132 12.12-10.132 6.794 0 12.296 5.47 12.296 12.209 0 6.58-5.246 11.95-11.818 12.2Z"/><path stroke="url(#d)" d="m28.175 27.273-.253.01H10.927l-.069-.001c-4.19 0-7.581-3.373-7.581-7.527 0-4.153 3.39-7.526 7.581-7.526 1.455 0 2.813.406 3.966 1.11l.628.384.125-.726c.992-5.75 6.04-10.132 12.12-10.132 6.794 0 12.296 5.47 12.296 12.209 0 6.58-5.246 11.95-11.818 12.2Z"/><defs><linearGradient id="a" x1="37.348" x2="37.348" y1="24.365" y2="45.482" gradientUnits="userSpaceOnUse"><stop stop-color="#2E7AF5"/><stop offset="1" stop-color="#0B57D0"/></linearGradient><linearGradient id="c" x1="26.554" x2="32.294" y1="14.254" y2="26.553" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="d" x1="35.983" x2="6.056" y1="2.365" y2="13.844" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="matrix(-20.82243 -21.00494 50.52926 -50.09023 34.207 25.62)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\cloudy_with_snow.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="#757575" fill-rule="evenodd" d="M35.68 29.896c.025-.014.05.019.03.039a.5.5 0 0 0-.146.354v1.29c0 .22.142.41.345.492.399.162.77.38 1.103.642.172.136.41.166.6.056l1.124-.65a.5.5 0 0 0 .233-.303l.836-3.12a.5.5 0 0 1 .613-.354l1.642.44a.5.5 0 0 1 .353.613l-.555 2.074a.5.5 0 0 0 .353.612l2.074.556a.5.5 0 0 1 .354.612l-.44 1.642a.5.5 0 0 1-.613.354l-3.12-.837a.5.5 0 0 0-.38.05l-1.132.654a.538.538 0 0 0-.253.544 4.59 4.59 0 0 1-.001 1.266.538.538 0 0 0 .252.545l1.134.655a.5.5 0 0 0 .38.05l3.12-.837a.5.5 0 0 1 .613.354l.44 1.642a.5.5 0 0 1-.354.612l-2.074.556a.5.5 0 0 0-.353.612l.556 2.075a.5.5 0 0 1-.354.612l-1.642.44a.5.5 0 0 1-.612-.354l-.837-3.12a.5.5 0 0 0-.233-.304l-1.131-.653a.538.538 0 0 0-.6.055c-.331.26-.7.476-1.096.637a.538.538 0 0 0-.345.491v1.301a.5.5 0 0 0 .146.354l2.285 2.284a.5.5 0 0 1 0 .708l-1.202 1.202a.5.5 0 0 1-.707 0l-1.519-1.519a.5.5 0 0 0-.707 0l-1.518 1.519a.5.5 0 0 1-.707 0l-1.202-1.202a.5.5 0 0 1 0-.708l2.284-2.284a.5.5 0 0 0 .147-.354v-1.287a.538.538 0 0 0-.35-.492 4.545 4.545 0 0 1-1.113-.64.538.538 0 0 0-.598-.054l-1.111.642a.5.5 0 0 0-.233.303l-.837 3.121a.5.5 0 0 1-.612.354l-1.642-.44a.5.5 0 0 1-.353-.613l.555-2.074a.5.5 0 0 0-.353-.612l-2.075-.556a.5.5 0 0 1-.353-.612l.44-1.643a.5.5 0 0 1 .612-.353l3.121.836a.5.5 0 0 0 .38-.05l1.101-.636c.19-.11.284-.33.252-.547a4.584 4.584 0 0 1 0-1.298.538.538 0 0 0-.253-.547l-1.1-.635a.5.5 0 0 0-.38-.05l-3.12.836a.5.5 0 0 1-.613-.353l-.44-1.642a.5.5 0 0 1 .353-.613l2.075-.555c.202-.055.394-.184.604-.184h1.481l.234-.014c.18-.007.358-.017.536-.03.224-.017.425.154.62.267l1.104.637c.19.11.426.081.598-.054a4.543 4.543 0 0 1 1.12-.645.538.538 0 0 0 .35-.492v-.297c0-.091.059-.172.145-.2a15.925 15.925 0 0 0 2.672-1.173Zm-3.331 6.389a1.848 1.848 0 1 1 3.695 0 1.848 1.848 0 0 1-3.695 0Z" clip-rule="evenodd"/><path fill="url(#a)" d="m28.178 27.887-.253.01H10.969a1.894 1.894 0 0 0-.11-.001c-4.19 0-7.582-3.373-7.582-7.527s3.391-7.527 7.582-7.527c1.455 0 2.813.406 3.966 1.11l.628.383.125-.725C16.571 7.86 21.618 3.477 27.7 3.477c6.795 0 12.298 5.47 12.298 12.21 0 6.58-5.246 11.95-11.82 12.2Z"/><path stroke="url(#b)" d="m28.178 27.887-.253.01H10.969a1.894 1.894 0 0 0-.11-.001c-4.19 0-7.582-3.373-7.582-7.527s3.391-7.527 7.582-7.527c1.455 0 2.813.406 3.966 1.11l.628.383.125-.725C16.571 7.86 21.618 3.477 27.7 3.477c6.795 0 12.298 5.47 12.298 12.21 0 6.58-5.246 11.95-11.82 12.2Z"/><path stroke="url(#c)" d="m28.178 27.887-.253.01H10.969a1.894 1.894 0 0 0-.11-.001c-4.19 0-7.582-3.373-7.582-7.527s3.391-7.527 7.582-7.527c1.455 0 2.813.406 3.966 1.11l.628.383.125-.725C16.571 7.86 21.618 3.477 27.7 3.477c6.795 0 12.298 5.47 12.298 12.21 0 6.58-5.246 11.95-11.82 12.2Z"/><defs><linearGradient id="b" x1="26.557" x2="32.297" y1="14.867" y2="27.167" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="c" x1="35.987" x2="6.057" y1="2.977" y2="14.457" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="matrix(-20.82447 -21.007 50.53416 -50.09508 34.21 26.235)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\drizzle.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><mask id="c" fill="#fff"><path fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.171-15 15.488V32H11v-.002h-.143C5.413 31.999 1 27.617 1 22.21c0-5.407 4.413-9.79 9.857-9.79 1.89 0 3.654.528 5.154 1.444C17.271 6.559 23.679 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/></mask><path fill="url(#a)" fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.171-15 15.488V32H11v-.002h-.143C5.413 31.999 1 27.617 1 22.21c0-5.407 4.413-9.79 9.857-9.79 1.89 0 3.654.528 5.154 1.444C17.271 6.559 23.679 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/><path fill="url(#b)" d="m32 31.988-.038-1-.962.037v.963h1ZM32 32v1h1v-1h-1Zm-21 0h-1v1h1v-1Zm0-.002h1v-1.014l-1.014.014.014 1Zm5.011-18.134-.521.853 1.256.767.25-1.45-.985-.17Zm16.027 19.123C40.905 32.651 48 25.404 48 16.5h-2c0 7.813-6.229 14.192-14.038 14.489l.076 1.998ZM33 32v-.012h-2V32h2Zm-22 1h21v-2H11v2Zm-1-1.002V32h2v-.002h-2Zm.986-1h-.13v2h.158l-.028-2Zm-.13 0C5.96 30.999 2 27.059 2 22.21H0c0 5.965 4.867 10.789 10.857 10.789v-2ZM2 22.21c0-4.848 3.959-8.79 8.857-8.79v-2C4.867 11.42 0 16.244 0 22.21h2Zm8.857-8.79c1.7 0 3.286.475 4.633 1.297l1.042-1.707a10.862 10.862 0 0 0-5.675-1.59v2ZM31.393 0C23.19 0 16.368 5.913 15.025 13.694l1.971.34C18.174 7.205 24.168 2 31.393 2V0ZM48 16.5C48 7.38 40.558 0 31.393 0v2C39.467 2 46 8.498 46 16.5h2Z" mask="url(#c)"/><path fill="url(#d)" d="m32 31.988-.038-1-.962.037v.963h1ZM32 32v1h1v-1h-1Zm-21 0h-1v1h1v-1Zm0-.002h1v-1.014l-1.014.014.014 1Zm5.011-18.134-.521.853 1.256.767.25-1.45-.985-.17Zm16.027 19.123C40.905 32.651 48 25.404 48 16.5h-2c0 7.813-6.229 14.192-14.038 14.489l.076 1.998ZM33 32v-.012h-2V32h2Zm-22 1h21v-2H11v2Zm-1-1.002V32h2v-.002h-2Zm.986-1h-.13v2h.158l-.028-2Zm-.13 0C5.96 30.999 2 27.059 2 22.21H0c0 5.965 4.867 10.789 10.857 10.789v-2ZM2 22.21c0-4.848 3.959-8.79 8.857-8.79v-2C4.867 11.42 0 16.244 0 22.21h2Zm8.857-8.79c1.7 0 3.286.475 4.633 1.297l1.042-1.707a10.862 10.862 0 0 0-5.675-1.59v2ZM31.393 0C23.19 0 16.368 5.913 15.025 13.694l1.971.34C18.174 7.205 24.168 2 31.393 2V0ZM48 16.5C48 7.38 40.558 0 31.393 0v2C39.467 2 46 8.498 46 16.5h2Z" mask="url(#c)"/><path fill="#0B57D0" d="m32 33-4.243 4.1a5.663 5.663 0 0 0 0 8.202c2.343 2.264 6.142 2.264 8.485 0a5.663 5.663 0 0 0-.037-8.237L32 33Z"/><defs><linearGradient id="b" x1="30" x2="37" y1="15.5" y2="30.5" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="d" x1="41.5" x2="5" y1="1" y2="15" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 25.785 6.485) scale(36.0726 86.7758)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\flurries.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><mask id="c" fill="#fff"><path fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.171-15 15.488V32H11v-.002l-.143.001C5.413 31.999 1 27.616 1 22.209c0-5.406 4.413-9.788 9.857-9.788 1.89 0 3.654.527 5.154 1.443C17.271 6.559 23.679 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/></mask><path fill="url(#a)" fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.171-15 15.488V32H11v-.002l-.143.001C5.413 31.999 1 27.616 1 22.209c0-5.406 4.413-9.788 9.857-9.788 1.89 0 3.654.527 5.154 1.443C17.271 6.559 23.679 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/><path fill="url(#b)" d="m32 31.988-.038-1-.962.037v.963h1ZM32 32v1h1v-1h-1Zm-21 0h-1v1h1v-1Zm0-.002h1v-1.014l-1.014.014.014 1Zm5.011-18.134-.521.853 1.256.767.25-1.45-.985-.17Zm16.027 19.123C40.905 32.651 48 25.404 48 16.5h-2c0 7.813-6.229 14.192-14.038 14.489l.076 1.998ZM33 32v-.012h-2V32h2Zm-22 1h21v-2H11v2Zm-1-1.002V32h2v-.002h-2Zm.986-1-.129.001v2l.157-.001-.028-2Zm-.129.001C5.959 30.999 2 27.057 2 22.209H0C0 28.176 4.867 33 10.857 33v-2ZM2 22.209c0-4.847 3.959-8.788 8.857-8.788v-2C4.867 11.42 0 16.244 0 22.21h2Zm8.857-8.788c1.7 0 3.286.474 4.633 1.296l1.042-1.707a10.861 10.861 0 0 0-5.675-1.59v2ZM31.393 0C23.19 0 16.368 5.913 15.026 13.694l1.97.34C18.174 7.205 24.17 2 31.393 2V0ZM48 16.5C48 7.38 40.558 0 31.393 0v2C39.467 2 46 8.498 46 16.5h2Z" mask="url(#c)"/><path fill="url(#d)" d="m32 31.988-.038-1-.962.037v.963h1ZM32 32v1h1v-1h-1Zm-21 0h-1v1h1v-1Zm0-.002h1v-1.014l-1.014.014.014 1Zm5.011-18.134-.521.853 1.256.767.25-1.45-.985-.17Zm16.027 19.123C40.905 32.651 48 25.404 48 16.5h-2c0 7.813-6.229 14.192-14.038 14.489l.076 1.998ZM33 32v-.012h-2V32h2Zm-22 1h21v-2H11v2Zm-1-1.002V32h2v-.002h-2Zm.986-1-.129.001v2l.157-.001-.028-2Zm-.129.001C5.959 30.999 2 27.057 2 22.209H0C0 28.176 4.867 33 10.857 33v-2ZM2 22.209c0-4.847 3.959-8.788 8.857-8.788v-2C4.867 11.42 0 16.244 0 22.21h2Zm8.857-8.788c1.7 0 3.286.474 4.633 1.296l1.042-1.707a10.861 10.861 0 0 0-5.675-1.59v2ZM31.393 0C23.19 0 16.368 5.913 15.026 13.694l1.97.34C18.174 7.205 24.17 2 31.393 2V0ZM48 16.5C48 7.38 40.558 0 31.393 0v2C39.467 2 46 8.498 46 16.5h2Z" mask="url(#c)"/><path fill="#5E5E5E" fill-rule="evenodd" d="M34.379 39.993V44h1.242v-4.007l3.758 2.003.621-.993-3.757-2.004L40 36.996l-.621-.993-3.758 2.003V34H34.38v4.006l-3.758-2.003-.621.993L33.757 39 30 41.003l.621.993 3.758-2.003Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M34.379 39.993h.15v-.25l-.22.118.07.132Zm0 4.007h-.15v.15h.15V44Zm1.242 0v.15h.15V44h-.15Zm0-4.007.071-.132-.22-.118v.25h.15Zm3.758 2.003-.07.133.123.066.074-.12-.127-.079Zm.621-.993.127.08.085-.137-.141-.076-.071.133Zm-3.757-2.004-.07-.132-.25.133.25.132.07-.133ZM40 36.996l.07.133.142-.076-.085-.136-.127.08Zm-.621-.993.127-.08-.074-.119-.124.066.07.133Zm-3.758 2.003h-.15v.25l.221-.118-.07-.132Zm0-4.006h.15v-.15h-.15V34Zm-1.242 0v-.15h-.15V34h.15Zm0 4.006-.07.132.22.118v-.25h-.15Zm-3.758-2.003.07-.133-.123-.066-.074.12.127.079Zm-.621.993-.127-.08-.085.137.141.076.071-.133ZM33.757 39l.07.133.25-.133-.25-.132-.07.133ZM30 41.003l-.07-.133-.142.076.085.136.127-.08Zm.621.993-.127.08.074.119.124-.066-.07-.133Zm3.608-2.003V44h.3v-4.007h-.3Zm.15 4.157h1.242v-.3H34.38v.3ZM35.77 44v-4.007h-.3V44h.3Zm-.22-3.874 3.757 2.003.141-.265-3.757-2.003-.141.265Zm3.955 1.95.621-.994-.254-.159-.622.994.255.159Zm.565-1.206-3.758-2.003-.14.265 3.756 2.003.142-.265Zm-.142-4.006-3.757 2.003.141.265 3.758-2.003-.142-.265Zm-.678-.782.622.994.254-.16-.621-.993-.255.16Zm-3.559 2.056 3.757-2.003-.14-.265-3.758 2.003.141.265Zm.08-.132V34h-.3v4.006h.3Zm-.15-4.156h-1.243v.3h1.242v-.3Zm-1.393.15v4.006h.3V34h-.3Zm.22 3.873-3.757-2.003-.141.265 3.757 2.003.141-.265Zm-3.955-1.95-.621.994.254.159.622-.994-.255-.159Zm-.565 1.206 3.758 2.003.14-.265-3.756-2.003-.142.265Zm.142 4.006 3.757-2.003-.141-.265-3.758 2.003.142.265Zm.678.782-.622-.994-.254.16.621.993.255-.16Zm3.56-2.056-3.758 2.003.14.265 3.758-2.003-.14-.265Z"/><defs><linearGradient id="b" x1="30" x2="37" y1="15.5" y2="30.5" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="d" x1="41.5" x2="5" y1="1" y2="15" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 25.785 6.485) scale(36.0726 86.7758)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\haze_fog_dust_smoke.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="#8F8F8F" d="M33.01 33c-2.45 0-3.96.76-5.29 1.44-1.17.59-2.1 1.06-3.71 1.06-1.61 0-2.54-.47-3.71-1.06-1.33-.68-2.84-1.44-5.29-1.44s-3.96.76-5.29 1.44c-1.17.59-2.1 1.06-3.71 1.06V39c2.45 0 3.96-.76 5.29-1.44 1.17-.59 2.1-1.06 3.71-1.06 1.61 0 2.54.47 3.71 1.06 1.33.67 2.84 1.44 5.29 1.44s3.96-.76 5.29-1.44c1.17-.59 2.1-1.06 3.71-1.06 1.61 0 2.54.47 3.71 1.06 1.33.67 2.84 1.44 5.29 1.44v-3.5c-1.61 0-2.54-.47-3.71-1.06-1.33-.68-2.84-1.44-5.29-1.44ZM33.01 25c-2.45 0-3.96.76-5.29 1.44-1.17.59-2.1 1.06-3.71 1.06-1.61 0-2.54-.47-3.71-1.06-1.33-.68-2.84-1.44-5.29-1.44s-3.96.76-5.29 1.44c-1.17.59-2.1 1.06-3.71 1.06V31c2.45 0 3.96-.76 5.29-1.44 1.17-.59 2.1-1.06 3.71-1.06 1.61 0 2.54.47 3.71 1.06 1.33.67 2.84 1.44 5.29 1.44s3.96-.76 5.29-1.44c1.17-.59 2.1-1.06 3.71-1.06 1.61 0 2.54.47 3.71 1.06 1.33.67 2.84 1.44 5.29 1.44v-3.5c-1.61 0-2.54-.47-3.71-1.06-1.33-.68-2.84-1.44-5.29-1.44ZM33.01 17c-2.45 0-3.96.76-5.29 1.44-1.17.59-2.1 1.06-3.71 1.06-1.61 0-2.54-.47-3.71-1.06-1.33-.68-2.84-1.44-5.29-1.44s-3.96.76-5.29 1.44c-1.17.59-2.1 1.06-3.71 1.06V23c2.45 0 3.96-.76 5.29-1.44 1.17-.59 2.1-1.06 3.71-1.06 1.61 0 2.54.47 3.71 1.06 1.33.67 2.84 1.44 5.29 1.44s3.96-.76 5.29-1.44c1.17-.59 2.1-1.06 3.71-1.06 1.61 0 2.54.47 3.71 1.06 1.33.67 2.84 1.44 5.29 1.44v-3.5c-1.61 0-2.54-.47-3.71-1.06-1.33-.68-2.84-1.44-5.29-1.44ZM38.3 10.44C36.97 9.76 35.46 9 33.01 9s-3.96.76-5.29 1.44c-1.17.59-2.1 1.06-3.71 1.06-1.61 0-2.54-.47-3.71-1.06C18.97 9.76 17.46 9 15.01 9s-3.96.76-5.29 1.44c-1.17.59-2.1 1.06-3.71 1.06V15c2.45 0 3.96-.76 5.29-1.44 1.17-.59 2.1-1.06 3.71-1.06 1.61 0 2.54.47 3.71 1.06 1.33.67 2.84 1.44 5.29 1.44s3.96-.76 5.29-1.44c1.17-.59 2.1-1.06 3.71-1.06 1.61 0 2.54.47 3.71 1.06 1.33.67 2.84 1.44 5.29 1.44v-3.5c-1.61 0-2.54-.47-3.71-1.06Z"/></svg>
```

## `src\assets\icons\weather\heavy_rain.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-opacity=".95" fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.171-15 15.488V32H11v-.002h-.143C5.413 31.999 1 27.617 1 22.21c0-5.407 4.413-9.79 9.857-9.79 1.89 0 3.654.528 5.154 1.444C17.271 6.559 23.679 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/><path fill="#0B57D0" d="m16 33-4.243 4.1a5.663 5.663 0 0 0 0 8.202c2.343 2.264 6.142 2.264 8.486 0a5.663 5.663 0 0 0-.038-8.237L16 33ZM24 20l-4.243 4.1a5.663 5.663 0 0 0 0 8.202c2.343 2.264 6.142 2.264 8.485 0a5.663 5.663 0 0 0-.037-8.237L24 20ZM32 33l-4.243 4.1a5.663 5.663 0 0 0 0 8.202c2.343 2.264 6.142 2.264 8.485 0a5.663 5.663 0 0 0-.037-8.237L32 33ZM7 22l-4.243 4.1a5.663 5.663 0 0 0 0 8.201c2.344 2.265 6.143 2.265 8.486 0a5.663 5.663 0 0 0 0-8.2l-.038-.036L7 22ZM41 20l-4.243 4.1a5.663 5.663 0 0 0 0 8.201c2.344 2.265 6.143 2.265 8.486 0a5.663 5.663 0 0 0 0-8.2l-.038-.036L41 20Z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 25.785 6.485) scale(36.0726 86.7758)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\heavy_snow.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-opacity=".95" fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.171-15 15.488V32H11v-.002l-.143.001C5.413 31.999 1 27.616 1 22.209c0-5.406 4.413-9.788 9.857-9.788 1.89 0 3.654.527 5.154 1.443C17.271 6.559 23.679 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/><path fill="#5E5E5E" fill-rule="evenodd" d="M7.254 33.193V38h1.491v-4.807l4.51 2.403.745-1.192L9.491 32 14 29.596l-.746-1.192-4.509 2.404V26h-1.49v4.807l-4.51-2.403L2 29.596 6.509 32 2 34.404l.746 1.192 4.508-2.403Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M7.254 33.193h.15v-.25l-.22.117.07.133Zm0 4.807h-.15v.15h.15V38Zm1.491 0v.15h.15V38h-.15Zm0-4.807.071-.133-.22-.117v.25h.15Zm4.51 2.403-.071.133.123.066.075-.12-.128-.079ZM14 34.404l.127.08.085-.137-.141-.076-.071.133ZM9.491 32l-.07-.132-.249.132.249.133.07-.133ZM14 29.596l.07.133.142-.076-.085-.136-.127.08Zm-.746-1.192.128-.08-.075-.118-.123.065.07.133Zm-4.509 2.404h-.15v.25l.221-.118-.07-.132Zm0-4.808h.15v-.15h-.15V26Zm-1.49 0v-.15h-.15V26h.15Zm0 4.807-.071.133.22.117v-.25h-.15Zm-4.51-2.403.071-.133-.123-.065-.075.118.128.08ZM2 29.596l-.127-.08-.085.137.141.076.071-.133ZM6.509 32l.07.133.249-.133-.249-.132-.07.132ZM2 34.404l-.07-.133-.142.076.085.136.127-.08Zm.746 1.192-.128.08.075.119.123-.066-.07-.133Zm4.358-2.403V38h.3v-4.807h-.3Zm.15 4.957h1.491v-.3h-1.49v.3ZM8.895 38v-4.807h-.3V38h.3Zm-.22-4.675 4.509 2.404.14-.265-4.508-2.404-.141.265Zm4.707 2.35.745-1.192-.254-.159-.746 1.193.255.159Zm.689-1.404-4.51-2.403-.14.265 4.508 2.403.142-.265Zm-.142-4.807-4.508 2.404.14.265 4.51-2.404-.142-.265Zm-.802-.98.746 1.192.254-.16-.745-1.192-.255.16ZM8.816 30.94l4.509-2.404-.141-.265-4.51 2.404.142.265Zm.08-.132V26h-.3v4.808h.3Zm-.15-4.958H7.253v.3h1.491v-.3ZM7.103 26v4.807h.3V26h-.3Zm.22 4.675-4.508-2.404-.14.265 4.508 2.404.14-.265Zm-4.706-2.35-.745 1.192.254.159.746-1.193-.255-.159Zm-.689 1.404 4.51 2.404.14-.265-4.508-2.404-.142.265Zm.142 4.807 4.508-2.404-.14-.264-4.51 2.403.142.265Zm.802.98-.746-1.192-.254.16.745 1.192.255-.16Zm4.31-2.456-4.508 2.404.141.265 4.509-2.404-.141-.265Z"/><path fill="#5E5E5E" fill-rule="evenodd" d="M20.379 42.993V47h1.242v-4.007l3.758 2.003.621-.993-3.757-2.004L26 39.996l-.621-.993-3.758 2.003V37H20.38v4.006l-3.758-2.003-.621.993L19.757 42 16 44.003l.621.993 3.758-2.003Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M20.379 42.993h.15v-.25l-.22.118.07.132Zm0 4.007h-.15v.15h.15V47Zm1.242 0v.15h.15V47h-.15Zm0-4.007.071-.132-.22-.118v.25h.15Zm3.758 2.003-.07.133.123.066.074-.12-.127-.079Zm.621-.993.127.08.085-.137-.141-.076-.071.133Zm-3.757-2.004-.07-.132-.25.133.25.132.07-.133ZM26 39.996l.07.133.142-.076-.085-.136-.127.08Zm-.621-.993.127-.08-.074-.119-.124.066.07.133Zm-3.758 2.003h-.15v.25l.221-.118-.07-.132Zm0-4.006h.15v-.15h-.15V37Zm-1.242 0v-.15h-.15V37h.15Zm0 4.006-.07.132.22.118v-.25h-.15Zm-3.758-2.003.07-.133-.123-.066-.074.12.127.079Zm-.621.993-.127-.08-.085.137.141.076.071-.133ZM19.757 42l.07.133.25-.133-.25-.132-.07.133ZM16 44.003l-.07-.133-.142.076.085.136.127-.08Zm.621.993-.127.08.074.119.124-.066-.07-.133Zm3.608-2.003V47h.3v-4.007h-.3Zm.15 4.157h1.242v-.3H20.38v.3ZM21.77 47v-4.007h-.3V47h.3Zm-.22-3.874 3.757 2.003.141-.265-3.757-2.003-.141.265Zm3.955 1.95.621-.994-.254-.159-.622.994.255.159Zm.565-1.206-3.758-2.003-.14.265 3.756 2.003.142-.265Zm-.142-4.006-3.757 2.003.141.265 3.758-2.003-.142-.265Zm-.678-.782.622.994.254-.16-.621-.993-.255.16Zm-3.559 2.056 3.757-2.003-.14-.265-3.758 2.003.141.265Zm.08-.132V37h-.3v4.006h.3Zm-.15-4.156h-1.243v.3h1.242v-.3Zm-1.393.15v4.006h.3V37h-.3Zm.22 3.873-3.757-2.003-.141.265 3.757 2.003.141-.265Zm-3.955-1.95-.621.994.254.159.622-.994-.255-.159Zm-.565 1.206 3.758 2.003.14-.265-3.756-2.003-.142.265Zm.142 4.006 3.757-2.003-.141-.265-3.758 2.003.142.265Zm.678.782-.622-.994-.254.16.621.993.255-.16Zm3.56-2.056-3.758 2.003.14.265 3.758-2.003-.14-.265Z"/><path fill="#5E5E5E" fill-rule="evenodd" d="M23.254 29.193V34h1.491v-4.807l4.51 2.403.745-1.192L25.491 28 30 25.596l-.746-1.192-4.509 2.404V22h-1.49v4.807l-4.51-2.403L18 25.596 22.509 28 18 30.404l.746 1.192 4.508-2.403Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M23.254 29.193h.15v-.25l-.22.117.07.133Zm0 4.807h-.15v.15h.15V34Zm1.491 0v.15h.15V34h-.15Zm0-4.807.071-.133-.22-.117v.25h.15Zm4.51 2.403-.071.133.123.066.075-.12-.128-.079ZM30 30.404l.127.08.085-.137-.141-.076-.071.133ZM25.491 28l-.07-.132-.249.132.249.133.07-.133ZM30 25.596l.07.133.142-.076-.085-.136-.127.08Zm-.746-1.192.127-.08-.074-.118-.123.065.07.133Zm-4.509 2.404h-.15v.25l.221-.118-.07-.132Zm0-4.808h.15v-.15h-.15V22Zm-1.49 0v-.15h-.15V22h.15Zm0 4.807-.071.133.22.117v-.25h-.15Zm-4.51-2.403.071-.133-.123-.065-.075.118.128.08ZM18 25.596l-.127-.08-.085.137.141.076.071-.133ZM22.509 28l.07.133.249-.133-.249-.132-.07.132ZM18 30.404l-.07-.133-.142.076.085.136.127-.08Zm.746 1.192-.127.08.074.119.123-.066-.07-.133Zm4.358-2.403V34h.3v-4.807h-.3Zm.15 4.957h1.491v-.3h-1.49v.3Zm1.641-.15v-4.807h-.3V34h.3Zm-.22-4.675 4.509 2.404.14-.265-4.508-2.404-.141.265Zm4.706 2.35.746-1.192-.254-.159-.746 1.193.255.159Zm.69-1.404-4.51-2.403-.14.265 4.508 2.403.142-.265Zm-.142-4.807-4.508 2.404.14.265 4.51-2.404-.142-.265Zm-.802-.98.746 1.192.254-.16-.745-1.192-.255.16Zm-4.311 2.456 4.509-2.404-.141-.265-4.51 2.404.142.265Zm.08-.132V22h-.3v4.808h.3Zm-.15-4.958h-1.492v.3h1.491v-.3Zm-1.642.15v4.807h.3V22h-.3Zm.22 4.675-4.508-2.404-.14.265 4.508 2.404.14-.265Zm-4.706-2.35-.745 1.192.254.159.746-1.193-.255-.159Zm-.689 1.404 4.51 2.404.14-.265-4.508-2.404-.142.265Zm.142 4.807 4.508-2.404-.14-.264-4.51 2.403.142.265Zm.802.98-.746-1.192-.254.16.745 1.192.255-.16Zm4.31-2.456-4.508 2.404.141.265 4.509-2.404-.141-.265Z"/><path fill="#5E5E5E" fill-rule="evenodd" d="M35.379 39.993V44h1.242v-4.007l3.758 2.003.621-.993-3.757-2.004L41 36.996l-.621-.993-3.758 2.003V34H35.38v4.006l-3.758-2.003-.621.993L34.757 39 31 41.003l.621.993 3.758-2.003Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M35.379 39.993h.15v-.25l-.22.118.07.132Zm0 4.007h-.15v.15h.15V44Zm1.242 0v.15h.15V44h-.15Zm0-4.007.071-.132-.22-.118v.25h.15Zm3.758 2.003-.07.133.123.066.074-.12-.127-.079Zm.621-.993.127.08.085-.137-.141-.076-.071.133Zm-3.757-2.004-.07-.132-.25.133.25.132.07-.133ZM41 36.996l.07.133.142-.076-.085-.136-.127.08Zm-.621-.993.127-.08-.074-.119-.124.066.07.133Zm-3.758 2.003h-.15v.25l.221-.118-.07-.132Zm0-4.006h.15v-.15h-.15V34Zm-1.242 0v-.15h-.15V34h.15Zm0 4.006-.07.132.22.118v-.25h-.15Zm-3.758-2.003.07-.133-.123-.066-.074.12.127.079Zm-.621.993-.127-.08-.085.137.141.076.071-.133ZM34.757 39l.07.133.25-.133-.25-.132-.07.133ZM31 41.003l-.07-.133-.142.076.085.136.127-.08Zm.621.993-.127.08.074.119.124-.066-.07-.133Zm3.608-2.003V44h.3v-4.007h-.3Zm.15 4.157h1.242v-.3H35.38v.3ZM36.77 44v-4.007h-.3V44h.3Zm-.22-3.874 3.757 2.003.141-.265-3.757-2.003-.141.265Zm3.955 1.95.621-.994-.254-.159-.622.994.255.159Zm.565-1.206-3.758-2.003-.14.265 3.756 2.003.142-.265Zm-.142-4.006-3.757 2.003.141.265 3.758-2.003-.142-.265Zm-.678-.782.622.994.254-.16-.621-.993-.255.16Zm-3.559 2.056 3.757-2.003-.14-.265-3.758 2.003.141.265Zm.08-.132V34h-.3v4.006h.3Zm-.15-4.156h-1.243v.3h1.242v-.3Zm-1.393.15v4.006h.3V34h-.3Zm.22 3.873-3.757-2.003-.141.265 3.757 2.003.141-.265Zm-3.955-1.95-.621.994.254.159.622-.994-.255-.159Zm-.565 1.206 3.758 2.003.14-.265-3.756-2.003-.142.265Zm.142 4.006 3.757-2.003-.141-.265-3.758 2.003.142.265Zm.678.782-.622-.994-.254.16.621.993.255-.16Zm3.56-2.056-3.758 2.003.14.265 3.758-2.003-.14-.265Z"/><path fill="#5E5E5E" fill-rule="evenodd" d="M39.254 25.193V30h1.492v-4.807l4.508 2.403.746-1.192L41.491 24 46 21.596l-.746-1.192-4.508 2.404V18h-1.492v4.807l-4.508-2.403L34 21.596 38.509 24 34 26.404l.746 1.192 4.508-2.403Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M39.254 25.193h.15v-.25l-.22.117.07.133Zm0 4.807h-.15v.15h.15V30Zm1.492 0v.15h.15V30h-.15Zm0-4.807.07-.133-.22-.117v.25h.15Zm4.508 2.403-.07.133.123.066.075-.12-.128-.079ZM46 26.404l.127.08.085-.137-.141-.076-.071.133ZM41.491 24l-.07-.132-.249.132.249.133.07-.133ZM46 21.596l.07.133.142-.076-.085-.136-.127.08Zm-.746-1.192.128-.08-.075-.118-.123.065.07.133Zm-4.508 2.404h-.15v.25l.22-.118-.07-.132Zm0-4.808h.15v-.15h-.15V18Zm-1.492 0v-.15h-.15V18h.15Zm0 4.807-.07.133.22.117v-.25h-.15Zm-4.508-2.403.07-.133-.123-.065-.075.118.128.08ZM34 21.596l-.127-.08-.085.137.141.076.071-.133ZM38.509 24l.07.133.249-.133-.249-.132-.07.132ZM34 26.404l-.07-.133-.142.076.085.136.127-.08Zm.746 1.192-.128.08.075.119.123-.066-.07-.133Zm4.358-2.403V30h.3v-4.807h-.3Zm.15 4.957h1.492v-.3h-1.492v.3Zm1.642-.15v-4.807h-.3V30h.3Zm-.221-4.675 4.509 2.404.14-.265-4.508-2.404-.141.265Zm4.707 2.35.745-1.192-.254-.159-.746 1.193.255.159Zm.689-1.404-4.51-2.403-.14.265 4.508 2.403.142-.265Zm-.142-4.807-4.508 2.404.14.265 4.51-2.404-.142-.265Zm-.802-.98.746 1.192.254-.16-.745-1.192-.255.16Zm-4.311 2.456 4.509-2.404-.141-.265-4.51 2.404.142.265Zm.08-.132V18h-.3v4.808h.3Zm-.15-4.958h-1.492v.3h1.492v-.3Zm-1.642.15v4.807h.3V18h-.3Zm.22 4.675-4.508-2.404-.14.265 4.508 2.404.14-.265Zm-4.706-2.35-.745 1.192.254.159.746-1.193-.255-.159Zm-.689 1.404 4.51 2.404.14-.265-4.508-2.404-.142.265Zm.142 4.807 4.508-2.404-.14-.264-4.51 2.403.142.265Zm.802.98-.746-1.192-.254.16.745 1.192.255-.16Zm4.31-2.456-4.508 2.404.141.265 4.509-2.404-.141-.265Z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 25.785 6.485) scale(36.0726 86.7758)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\icy.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-opacity=".95" fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.171-15 15.488V32H11v-.002h-.143C5.413 31.999 1 27.617 1 22.21c0-5.406 4.413-9.789 9.857-9.789 1.89 0 3.654.528 5.154 1.444C17.271 6.559 23.678 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M21.979 35h-7.974c-.715 0-1.339.38-1.711 1.024a2.151 2.151 0 0 0-.05 2.079l3.986 7.789c.352.686 1.027 1.108 1.772 1.108.745 0 1.42-.422 1.772-1.108l3.986-7.79a2.178 2.178 0 0 0-.05-2.078C23.338 35.38 22.693 35 21.978 35ZM32.978 26h-7.973c-.715 0-1.34.38-1.712 1.024a2.151 2.151 0 0 0-.05 2.079l3.987 7.789C27.582 37.578 28.256 38 29 38c.745 0 1.42-.422 1.772-1.108l3.987-7.79a2.178 2.178 0 0 0-.05-2.078C34.337 26.38 33.693 26 32.978 26ZM43.978 35h-7.973c-.715 0-1.339.38-1.711 1.024a2.151 2.151 0 0 0-.05 2.079l3.986 7.789c.353.686 1.027 1.108 1.772 1.108.745 0 1.42-.422 1.772-1.108l3.986-7.79a2.178 2.178 0 0 0-.05-2.078C45.338 35.38 44.693 35 43.978 35Z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="matrix(-25.3955 -25.6181 61.62662 -61.09116 39.333 29.363)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\isolated_scattered_tstorms_day.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" d="M20.761 4.944a4.619 4.619 0 0 1 4.296 4.295 4.619 4.619 0 0 0 1.128 2.724 4.62 4.62 0 0 1 0 6.074 4.62 4.62 0 0 0-1.128 2.724 4.619 4.619 0 0 1-4.296 4.296 4.62 4.62 0 0 0-2.724 1.128 4.619 4.619 0 0 1-6.074 0 4.62 4.62 0 0 0-2.724-1.128 4.619 4.619 0 0 1-4.295-4.296 4.62 4.62 0 0 0-1.129-2.724 4.62 4.62 0 0 1 0-6.074 4.619 4.619 0 0 0 1.129-2.724 4.619 4.619 0 0 1 4.295-4.295 4.62 4.62 0 0 0 2.724-1.129 4.619 4.619 0 0 1 6.074 0 4.62 4.62 0 0 0 2.724 1.129Z"/><path fill="url(#b)" fill-opacity=".92" fill-rule="evenodd" d="m21.13 31 5.752-11.4c.588-1.425 1.317-2.35 2.876-2.35H46.936c.038-.413.064-.825.064-1.25 0-8.287-6.991-15-15.606-15-7.72 0-14.123 5.375-15.389 12.45a10.065 10.065 0 0 0-5.15-1.4C5.41 12.05 1 16.288 1 21.525c0 5.025 4.064 9.125 9.203 9.45V31H21.13Z" clip-rule="evenodd"/><path fill="#0B57D0" d="m17 33-4.24 4.107a5.656 5.656 0 0 0 0 8.2c2.347 2.266 6.147 2.266 8.48 0a5.656 5.656 0 0 0 0-8.2l-.04-.04L17 33ZM7 22l-4.24 4.107a5.656 5.656 0 0 0 0 8.2c2.347 2.266 6.147 2.266 8.48 0a5.656 5.656 0 0 0 0-8.2l-.04-.04L7 22Z"/><path fill="url(#c)" fill-rule="evenodd" d="M30.667 21 24 34.754h6L29.253 47 44 30.958l-5.333-.026L44 21H30.667Z" clip-rule="evenodd"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(63.555 .448 8.427) scale(22.7304)" gradientUnits="userSpaceOnUse"><stop stop-color="#FFBB29"/><stop offset=".27" stop-color="#FCB224"/><stop offset=".524" stop-color="#E47100"/></radialGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="matrix(-25.39597 -24.79154 59.6232 -61.07683 39.333 28.448)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#898989"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient><linearGradient id="c" x1="30.5" x2="41.96" y1="22" y2="44.459" gradientUnits="userSpaceOnUse"><stop stop-color="#FCB224"/><stop offset=".557" stop-color="#E47100"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\isolated_scattered_tstorms_night.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-rule="evenodd" d="M15.636 1c-1.687 2.053-2.71 4.653-2.71 7.493 0 6.627 5.527 12 12.355 12h.386C23.408 23.24 19.927 25 16.022 25 9.193 25 3.667 19.627 3.667 13c0-6.507 5.327-11.8 11.97-12Z" clip-rule="evenodd"/><path fill="url(#b)" fill-opacity=".92" fill-rule="evenodd" d="m21.13 31 5.752-11.4c.588-1.425 1.317-2.35 2.876-2.35H46.936c.038-.413.064-.825.064-1.25 0-8.287-6.991-15-15.606-15-7.72 0-14.123 5.375-15.389 12.45a10.065 10.065 0 0 0-5.15-1.4C5.41 12.05 1 16.288 1 21.525c0 5.025 4.064 9.125 9.203 9.45V31H21.13Z" clip-rule="evenodd"/><path fill="#0B57D0" d="m17 33-4.24 4.105a5.651 5.651 0 0 0 0 8.196c2.347 2.265 6.147 2.265 8.48 0a5.651 5.651 0 0 0 0-8.196l-.04-.04L17 33ZM7 22l-4.24 4.105a5.651 5.651 0 0 0 0 8.196c2.347 2.265 6.147 2.265 8.48 0a5.651 5.651 0 0 0 0-8.196l-.04-.04L7 22Z"/><path fill="url(#c)" fill-rule="evenodd" d="M30.667 21 24 34.754h6L29.253 47 44 30.958l-5.333-.026L44 21H30.667Z" clip-rule="evenodd"/><defs><linearGradient id="a" x1="1.754" x2="26.104" y1="1" y2="27.052" gradientUnits="userSpaceOnUse"><stop stop-color="#A8C7FA"/><stop offset=".461" stop-color="#4C8DF6"/></linearGradient><linearGradient id="c" x1="30.5" x2="41.96" y1="22" y2="44.459" gradientUnits="userSpaceOnUse"><stop stop-color="#FCB224"/><stop offset=".557" stop-color="#E47100"/></linearGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="matrix(-25.39597 -24.79154 59.6232 -61.07683 39.333 28.448)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#898989"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\isolated_tstorms.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-opacity=".92" fill-rule="evenodd" d="m21.13 31 5.752-11.78c.588-1.473 1.317-2.428 2.876-2.428H46.936c.038-.427.064-.853.064-1.292C47 6.936 40.009 0 31.394 0c-7.72 0-14.123 5.554-15.389 12.865a9.82 9.82 0 0 0-5.15-1.447C5.41 11.418 1 15.798 1 21.21c0 5.193 4.064 9.43 9.203 9.765V31H21.13Z" clip-rule="evenodd"/><path fill="#0B57D0" d="m18 33-4.24 4.107a5.656 5.656 0 0 0 0 8.2c2.347 2.266 6.147 2.266 8.48 0a5.656 5.656 0 0 0 0-8.2l-.04-.04L18 33ZM7 22l-4.24 4.107a5.656 5.656 0 0 0 0 8.2c2.347 2.266 6.147 2.266 8.48 0a5.656 5.656 0 0 0 0-8.2l-.04-.04L7 22Z"/><path fill="url(#b)" fill-rule="evenodd" d="M30.667 21 24 34.754h6L29.253 47 44 30.958l-5.333-.026L44 21H30.667Z" clip-rule="evenodd"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 25.577 5.985) scale(36.0726 86.7758)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#898989"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient><linearGradient id="b" x1="30.5" x2="41.96" y1="22" y2="44.459" gradientUnits="userSpaceOnUse"><stop stop-color="#FCB224"/><stop offset=".557" stop-color="#E47100"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\mixed_rain_hail_sleet.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-opacity=".95" fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.171-15 15.488V32H11v-.002h-.143C5.413 31.999 1 27.617 1 22.21c0-5.406 4.413-9.789 9.857-9.789 1.89 0 3.654.528 5.154 1.444C17.271 6.559 23.679 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/><path fill="#474747" d="m9.44 23.735 5.44 5.439-5.44 5.44L4 29.173z"/><path fill="#0B57D0" d="m23.5 37-3.182 2.929c-1.757 1.617-1.757 4.24 0 5.858 1.758 1.617 4.607 1.617 6.364 0 1.757-1.618 1.757-4.24 0-5.858l-.028-.026L23.5 37Z"/><path fill="#5E5E5E" d="m28.48 21.015 2.72 2.72-16.32 16.318-2.72-2.72zM35.28 27.814 38 30.533l-8.16 8.159-2.72-2.72z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(-134.751 25.785 6.485) scale(36.0727 86.776)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\mostly_clear_night.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-rule="evenodd" d="M23.85 1c-3.232 3.937-5.164 8.932-5.164 14.367 0 12.706 10.558 23.006 23.582 23.006.245 0 .489-.004.732-.01C38.678 43.627 32.034 47 24.582 47 11.558 47 1 36.7 1 23.995 1 11.528 11.164 1.377 23.85 1Z" clip-rule="evenodd"/><path fill="url(#b)" fill-opacity=".95" fill-rule="evenodd" d="M47 35c0 6.225-4.824 11.343-11 11.941V47H19v-.006c-.095.003-.19.005-.286.005-4.26 0-7.714-3.393-7.714-7.579s3.454-7.579 7.714-7.579a7.78 7.78 0 0 1 4.034 1.118c.986-5.655 6-9.959 12.038-9.959C41.532 23 47 28.373 47 35Z" clip-rule="evenodd"/><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="matrix(-15.90012 -16.19986 38.90525 -38.1854 39.5 47)" gradientUnits="userSpaceOnUse"><stop stop-color="#A0A0A0"/><stop offset=".38" stop-color="#CCC"/><stop offset="1" stop-color="#fff"/></radialGradient><linearGradient id="a" x1="-2.652" x2="44.031" y1="1" y2="50.749" gradientUnits="userSpaceOnUse"><stop stop-color="#A8C7FA"/><stop offset=".413" stop-color="#4C8DF6"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\mostly_cloudy_day.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><g clip-path="url(#a)"><path fill="url(#b)" d="M26.97 5.324a6.273 6.273 0 0 1 5.986 5.985 6.296 6.296 0 0 0 1.532 3.835c2.082 2.4 2.084 5.986-.012 8.373l-.243.277a6.804 6.804 0 0 0-1.658 3.866 6.923 6.923 0 0 1-6.248 6.248 6.803 6.803 0 0 0-3.866 1.658l-.277.243c-2.388 2.097-5.973 2.094-8.373.013a6.295 6.295 0 0 0-3.835-1.533 6.273 6.273 0 0 1-5.986-5.986 6.295 6.295 0 0 0-1.532-3.834c-2.082-2.4-2.084-5.986.013-8.373l.243-.277a6.804 6.804 0 0 0 1.657-3.867 6.923 6.923 0 0 1 6.248-6.247 6.804 6.804 0 0 0 3.867-1.658l.276-.243c2.388-2.097 5.973-2.094 8.373-.013a6.295 6.295 0 0 0 3.835 1.533Z"/><path fill="url(#c)" fill-opacity=".95" fill-rule="evenodd" d="M47 27.5c0 8.358-6.662 15.17-15 15.487V43H11v-.003h-.143C5.413 42.998 1 38.616 1 33.21c0-5.407 4.413-9.79 9.857-9.79 1.89 0 3.654.529 5.154 1.444C17.271 17.559 23.68 12 31.393 12 40.013 12 47 18.94 47 27.5Z" clip-rule="evenodd"/></g><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(55.801 -4.399 11.475) scale(19.7519 20.6277)" gradientUnits="userSpaceOnUse"><stop offset=".016" stop-color="#FFBB29"/><stop offset=".393" stop-color="#FCB224"/><stop offset=".967" stop-color="#E47100"/></radialGradient><linearGradient id="c" x1="31.667" x2="17.265" y1="46.1" y2="21.977" gradientUnits="userSpaceOnUse"><stop offset=".078" stop-color="#A0A0A0"/><stop offset=".349" stop-color="#CCC"/><stop offset="1" stop-color="#fff"/></linearGradient><clipPath id="a"><path fill="#fff" d="M0 0h48v48H0z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\mostly_cloudy_night.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-rule="evenodd" d="M16.688 2c-2.076 2.51-3.319 5.696-3.319 9.162 0 8.102 6.787 14.67 15.16 14.67a16 16 0 0 0 .47-.007c-2.778 3.358-7.05 5.508-11.84 5.508C8.787 31.333 2 24.765 2 16.663 2 8.713 8.534 2.241 16.688 2Z" clip-rule="evenodd"/><path fill="url(#b)" fill-opacity=".95" fill-rule="evenodd" d="M47 31c0 7.982-6.489 14.509-14.674 14.972V46H10.196v-.02C5.061 45.652 1 41.544 1 36.526c0-5.232 4.413-9.473 9.857-9.473 1.89 0 3.654.51 5.154 1.396C17.27 21.38 23.678 16 31.393 16 40.013 16 47 22.715 47 31Z" clip-rule="evenodd"/><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(-134.297 25.502 14.13) scale(23.0534 55.4078)" gradientUnits="userSpaceOnUse"><stop stop-color="#A0A0A0"/><stop offset=".38" stop-color="#CCC"/><stop offset="1" stop-color="#fff"/></radialGradient><linearGradient id="a" x1="-.348" x2="29.405" y1="2" y2="33.963" gradientUnits="userSpaceOnUse"><stop stop-color="#A8C7FA"/><stop offset=".461" stop-color="#4C8DF6"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\not_available.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="#ABABAB" fill-rule="evenodd" d="M24 3.5C12.678 3.5 3.5 12.678 3.5 24S12.678 44.5 24 44.5 44.5 35.322 44.5 24 35.322 3.5 24 3.5ZM2.5 24C2.5 12.126 12.126 2.5 24 2.5S45.5 12.126 45.5 24 35.874 45.5 24 45.5 2.5 35.874 2.5 24Z" clip-rule="evenodd"/><path fill="#ABABAB" fill-rule="evenodd" d="m35.604 13.104-22.5 22.5-.707-.707 22.5-22.5.707.707Z" clip-rule="evenodd"/></svg>
```

## `src\assets\icons\weather\partly_cloudy_day.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><g clip-path="url(#a)"><path fill="url(#b)" d="M33.994 7.163a8.013 8.013 0 0 1 7.45 7.451 8.012 8.012 0 0 0 1.958 4.725 8.013 8.013 0 0 1 0 10.537 8.012 8.012 0 0 0-1.957 4.726 8.013 8.013 0 0 1-7.451 7.45 8.012 8.012 0 0 0-4.726 1.958 8.012 8.012 0 0 1-10.537 0 8.012 8.012 0 0 0-4.725-1.957 8.013 8.013 0 0 1-7.45-7.451 8.012 8.012 0 0 0-1.958-4.726 8.013 8.013 0 0 1 0-10.537 8.013 8.013 0 0 0 1.957-4.725 8.013 8.013 0 0 1 7.451-7.45 8.013 8.013 0 0 0 4.726-1.958 8.012 8.012 0 0 1 10.537 0 8.013 8.013 0 0 0 4.725 1.957Z"/><path fill="url(#c)" fill-opacity=".95" fill-rule="evenodd" d="M47 32c0 7.317-5.715 13.324-13 13.946V46H14v-.002c-4.97 0-9-3.959-9-8.842 0-4.883 4.03-8.841 9-8.841 1.725 0 3.337.476 4.706 1.303C19.856 23.021 25.706 18 32.75 18 40.62 18 47 24.268 47 32Z" clip-rule="evenodd"/></g><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(54.961 -5.095 15.306) scale(21.1418 21.1309)" gradientUnits="userSpaceOnUse"><stop offset=".016" stop-color="#FFBB29"/><stop offset=".359" stop-color="#FCB224"/><stop offset=".967" stop-color="#E47100"/></radialGradient><linearGradient id="c" x1="33" x2="20.059" y1="48.8" y2="26.888" gradientUnits="userSpaceOnUse"><stop offset=".078" stop-color="#A0A0A0"/><stop offset=".349" stop-color="#CCC"/><stop offset="1" stop-color="#fff"/></linearGradient><clipPath id="a"><path fill="#fff" d="M0 0h48v48H0z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\partly_cloudy_night.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-rule="evenodd" d="M23.85 1c-3.232 3.937-5.164 8.932-5.164 14.367 0 12.706 10.558 23.006 23.582 23.006.245 0 .489-.004.732-.01C38.678 43.627 32.034 47 24.582 47 11.558 47 1 36.7 1 23.995 1 11.528 11.164 1.377 23.85 1Z" clip-rule="evenodd"/><path fill="url(#b)" fill-opacity=".95" fill-rule="evenodd" d="M47 31.5c0 8.358-6.662 15.172-15 15.488V47H11v-.001l-.143.001C5.413 47 1 42.617 1 37.21c0-5.406 4.413-9.789 9.857-9.789a9.86 9.86 0 0 1 5.154 1.443C17.27 21.56 23.678 16 31.393 16 40.013 16 47 22.94 47 31.5Z" clip-rule="evenodd"/><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="matrix(-16.09985 -17.05013 40.92425 -38.64335 33.2 43.125)" gradientUnits="userSpaceOnUse"><stop stop-color="#A0A0A0"/><stop offset=".38" stop-color="#CCC"/><stop offset="1" stop-color="#fff"/></radialGradient><linearGradient id="a" x1="-2.652" x2="44.031" y1="1" y2="50.749" gradientUnits="userSpaceOnUse"><stop stop-color="#A8C7FA"/><stop offset=".359" stop-color="#4C8DF6"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\rain_then_clear.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="#ABABAB" fill-rule="evenodd" d="m39.307 10.62-28 28-1.06-1.061 28-28 1.06 1.06Z" clip-rule="evenodd"/><path fill="url(#a)" d="m7.705 10.924 7.07-6.834 7.01 6.774.063.06a9.594 9.594 0 0 1 2.334 3.546c.442 1.182-.029 2.464-.921 3.357l-8.198 8.198c-.85.85-2.053 1.318-3.207.979a10.029 10.029 0 0 1-4.15-2.412C3.8 20.818 3.8 14.698 7.705 10.924Z"/><path fill="url(#b)" d="M22.163 34.814c-.505.505-.663 1.245-.614 1.957a5.247 5.247 0 0 0 4.88 4.88 5.247 5.247 0 0 1 3.094 1.281 5.247 5.247 0 0 0 6.9 0 5.247 5.247 0 0 1 3.095-1.282 5.247 5.247 0 0 0 4.88-4.88 5.247 5.247 0 0 1 1.281-3.094 5.247 5.247 0 0 0 0-6.9 5.247 5.247 0 0 1-1.282-3.095 5.247 5.247 0 0 0-4.88-4.88c-.711-.048-1.451.11-1.956.615L22.163 34.814Z"/><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(64.537 -6.744 37.11) scale(15.4135)" gradientUnits="userSpaceOnUse"><stop offset=".016" stop-color="#FFBB29"/><stop offset=".531" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient><linearGradient id="a" x1="12.777" x2="12.777" y1="4.09" y2="26.487" gradientUnits="userSpaceOnUse"><stop stop-color="#2E7AF5"/><stop offset="1" stop-color="#0B57D0"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\rain_then_cloudy.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="#ABABAB" fill-rule="evenodd" d="m39.307 10.731-28 28-1.06-1.06 28-28 1.06 1.06Z" clip-rule="evenodd"/><path fill="url(#a)" d="m7.705 11.036 7.07-6.835 7.01 6.775.063.06a9.594 9.594 0 0 1 2.334 3.545c.442 1.183-.029 2.465-.921 3.358l-8.198 8.198c-.85.85-2.053 1.318-3.207.978a10.027 10.027 0 0 1-4.15-2.411C3.8 20.93 3.8 14.81 7.705 11.036Z"/><path fill="url(#b)" d="M37.99 41.701H26.27v-.008l-.508.007h-.077c-2.628 0-4.808-1.886-5.249-4.363l6.098-6.149a5.318 5.318 0 0 1 1.938.714l.628.383.125-.725c.705-4.082 4.288-7.193 8.605-7.193 4.825 0 8.73 3.883 8.73 8.667 0 4.67-3.723 8.483-8.39 8.66l-.18.007Z"/><path stroke="url(#c)" d="M37.99 41.701H26.27v-.008l-.508.007h-.077c-2.628 0-4.808-1.886-5.249-4.363l6.098-6.149a5.318 5.318 0 0 1 1.938.714l.628.383.125-.725c.705-4.082 4.288-7.193 8.605-7.193 4.825 0 8.73 3.883 8.73 8.667 0 4.67-3.723 8.483-8.39 8.66l-.18.007Z"/><path stroke="url(#d)" d="M37.99 41.701H26.27v-.008l-.508.007h-.077c-2.628 0-4.808-1.886-5.249-4.363l6.098-6.149a5.318 5.318 0 0 1 1.938.714l.628.383.125-.725c.705-4.082 4.288-7.193 8.605-7.193 4.825 0 8.73 3.883 8.73 8.667 0 4.67-3.723 8.483-8.39 8.66l-.18.007Z"/><defs><linearGradient id="a" x1="12.777" x2="12.777" y1="4.201" y2="26.599" gradientUnits="userSpaceOnUse"><stop stop-color="#2E7AF5"/><stop offset="1" stop-color="#0B57D0"/></linearGradient><linearGradient id="c" x1="37.024" x2="41.169" y1="32.443" y2="41.308" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="d" x1="43.813" x2="22.255" y1="23.867" y2="32.121" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(-134.699 29.747 11.446) scale(21.3151 51.2745)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\rain_then_snow.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><g clip-path="url(#a)"><path fill="url(#b)" d="m7.705 11.648 7.07-6.835 7.01 6.775.063.06a9.593 9.593 0 0 1 2.334 3.546c.442 1.182-.029 2.464-.921 3.357l-8.198 8.198c-.85.85-2.053 1.318-3.207.978a10.028 10.028 0 0 1-4.15-2.411C3.8 21.542 3.8 15.422 7.705 11.648Z"/><path fill="#ABABAB" fill-rule="evenodd" d="m39.307 11.343-28 28-1.06-1.06 28-28 1.06 1.06Z" clip-rule="evenodd"/><path fill="#757575" fill-rule="evenodd" d="M41.046 40.3a.3.3 0 0 1 .14.183l.958 3.575a.3.3 0 0 0 .367.212l1.932-.517a.3.3 0 0 0 .213-.368l-.716-2.67a.3.3 0 0 1 .212-.367l2.67-.715a.3.3 0 0 0 .212-.368l-.517-1.932a.3.3 0 0 0-.368-.212l-3.575.958a.3.3 0 0 1-.228-.03l-1.49-.86a.313.313 0 0 1-.147-.332 4.641 4.641 0 0 0 .002-1.722.313.313 0 0 1 .147-.33l1.488-.86a.3.3 0 0 1 .228-.03l3.575.958a.3.3 0 0 0 .367-.212l.518-1.932a.3.3 0 0 0-.212-.367l-2.67-.716a.3.3 0 0 1-.212-.367l.716-2.67a.3.3 0 0 0-.213-.368l-1.931-.517a.3.3 0 0 0-.368.212l-.958 3.575a.3.3 0 0 1-.14.182l-1.48.855a.313.313 0 0 1-.362-.039 4.612 4.612 0 0 0-1.5-.874.313.313 0 0 1-.212-.292V29.64a.3.3 0 0 1 .088-.212l2.617-2.617a.3.3 0 0 0 0-.424l-1.414-1.415a.3.3 0 0 0-.424 0l-1.955 1.955a.3.3 0 0 1-.424 0l-1.955-1.955a.3.3 0 0 0-.424 0l-1.414 1.415a.3.3 0 0 0 0 .424l2.617 2.617a.3.3 0 0 1 .088.212v1.69c0 .133-.089.25-.215.293a4.612 4.612 0 0 0-1.52.873.313.313 0 0 1-.36.039l-1.46-.843a.3.3 0 0 1-.14-.182l-.957-3.575a.3.3 0 0 0-.367-.212l-1.932.517a.3.3 0 0 0-.212.368l.715 2.67a.3.3 0 0 1-.212.367l-2.67.716a.3.3 0 0 0-.212.367l.517 1.932a.3.3 0 0 0 .368.212l3.575-.958a.3.3 0 0 1 .228.03l1.456.84a.314.314 0 0 1 .146.333 4.635 4.635 0 0 0 .002 1.757.313.313 0 0 1-.146.333l-1.458.841a.3.3 0 0 1-.228.03l-3.575-.958a.3.3 0 0 0-.367.212l-.518 1.932a.3.3 0 0 0 .212.368l2.67.715a.3.3 0 0 1 .212.367l-.715 2.67a.3.3 0 0 0 .212.368l1.931.517a.3.3 0 0 0 .368-.212l.958-3.575a.3.3 0 0 1 .14-.182l1.467-.847a.313.313 0 0 1 .36.038c.44.378.951.675 1.512.867.126.044.215.16.215.294v1.7a.3.3 0 0 1-.088.212l-2.617 2.617a.3.3 0 0 0 0 .424l1.414 1.415a.3.3 0 0 0 .424 0l1.955-1.955a.3.3 0 0 1 .424 0l1.955 1.955a.3.3 0 0 0 .424 0l1.414-1.415a.3.3 0 0 0 0-.424l-2.617-2.617a.3.3 0 0 1-.088-.212V40.64c0-.132.088-.248.213-.292a4.612 4.612 0 0 0 1.492-.868.313.313 0 0 1 .36-.039l1.49.86Zm-4.872-6.325a2.016 2.016 0 1 0 0 4.033 2.016 2.016 0 0 0 0-4.033Z" clip-rule="evenodd"/></g><defs><linearGradient id="b" x1="12.777" x2="12.777" y1="4.813" y2="27.211" gradientUnits="userSpaceOnUse"><stop stop-color="#2E7AF5"/><stop offset="1" stop-color="#0B57D0"/></linearGradient><clipPath id="a"><path fill="#fff" d="M.777.813h48v48h-48z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\rain_with_clear.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="url(#a)" d="M16.606 2.598a.2.2 0 0 0-.278 0l-9.536 9.218c-5.344 5.164-5.343 13.538 0 18.703 5.344 5.165 14.008 5.165 19.352 0 5.344-5.165 5.344-13.538 0-18.703a13.117 13.117 0 0 0-.085-.082l-9.453-9.136Z"/><path fill="url(#b)" fill-rule="evenodd" d="M23.4 36.477c-.32.137-.45.53-.22.793a4.64 4.64 0 0 1 1.133 2.736 4.64 4.64 0 0 0 4.315 4.316 4.64 4.64 0 0 1 2.737 1.133 4.64 4.64 0 0 0 6.103 0 4.64 4.64 0 0 1 2.736-1.133 4.64 4.64 0 0 0 4.316-4.316 4.641 4.641 0 0 1 1.133-2.736 4.64 4.64 0 0 0 0-6.103 4.64 4.64 0 0 1-1.133-2.737 4.64 4.64 0 0 0-4.316-4.315 4.64 4.64 0 0 1-2.736-1.134 4.63 4.63 0 0 0-3.03-1.144c-.47-.002-.815.402-.859.87-.356 3.773-2.024 7.45-5.003 10.329a17.167 17.167 0 0 1-5.177 3.44Z" clip-rule="evenodd"/><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(64.537 -9.266 40.724) scale(13.6313)" gradientUnits="userSpaceOnUse"><stop offset=".016" stop-color="#FFBB29"/><stop offset=".531" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient><linearGradient id="a" x1="16.468" x2="16.468" y1="2.464" y2="33.111" gradientUnits="userSpaceOnUse"><stop stop-color="#2E7AF5"/><stop offset="1" stop-color="#0B57D0"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\rain_with_cloudy.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="url(#a)" d="M16.549 2.21a.2.2 0 0 0-.278 0l-9.538 9.218c-5.344 5.166-5.343 13.54.001 18.706 5.345 5.165 14.01 5.165 19.354 0 5.344-5.166 5.344-13.54 0-18.705a13.117 13.117 0 0 0-.086-.082L16.55 2.21Z"/><path fill="url(#b)" d="M24.94 45.7h-.046c-3.023 0-5.467-2.433-5.467-5.427 0-.895.218-1.738.604-2.482a.444.444 0 0 1 .308-.211 17.832 17.832 0 0 0 5.815-2.419c.133-.085.257-.094.343-.063.287.103.61.245.864.363a17.004 17.004 0 0 1 .398.19l.023.012.005.003h.002l.548.278.16-.593c1.616-5.968 6.353-7.419 8.83-7.419 4.946 0 8.95 3.981 8.95 8.884 0 4.788-3.817 8.696-8.6 8.878l-.185.007H24.94Z"/><path stroke="url(#c)" d="M24.94 45.7h-.046c-3.023 0-5.467-2.433-5.467-5.427 0-.895.218-1.738.604-2.482a.444.444 0 0 1 .308-.211 17.832 17.832 0 0 0 5.815-2.419c.133-.085.257-.094.343-.063.287.103.61.245.864.363a17.004 17.004 0 0 1 .398.19l.023.012.005.003h.002l.548.278.16-.593c1.616-5.968 6.353-7.419 8.83-7.419 4.946 0 8.95 3.981 8.95 8.884 0 4.788-3.817 8.696-8.6 8.878l-.185.007H24.94Z"/><path stroke="url(#d)" d="M24.94 45.7h-.046c-3.023 0-5.467-2.433-5.467-5.427 0-.895.218-1.738.604-2.482a.444.444 0 0 1 .308-.211 17.832 17.832 0 0 0 5.815-2.419c.133-.085.257-.094.343-.063.287.103.61.245.864.363a17.004 17.004 0 0 1 .398.19l.023.012.005.003h.002l.548.278.16-.593c1.616-5.968 6.353-7.419 8.83-7.419 4.946 0 8.95 3.981 8.95 8.884 0 4.788-3.817 8.696-8.6 8.878l-.185.007H24.94Z"/><defs><linearGradient id="a" x1="16.411" x2="16.411" y1="2.076" y2="32.726" gradientUnits="userSpaceOnUse"><stop stop-color="#2E7AF5"/><stop offset="1" stop-color="#0B57D0"/></linearGradient><linearGradient id="c" x1="36.484" x2="40.722" y1="36.211" y2="45.293" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="d" x1="43.447" x2="21.348" y1="27.432" y2="35.908" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 30.362 13.522) scale(21.8397 52.5372)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\rain_with_snow.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="url(#a)" d="M16.6 2.947a.2.2 0 0 0-.278 0l-9.538 9.218c-5.344 5.166-5.343 13.54.001 18.706 5.344 5.165 14.01 5.165 19.353 0 5.345-5.165 5.345-13.54 0-18.705a13.1 13.1 0 0 0-.085-.082L16.6 2.947Z"/><path fill="#757575" fill-rule="evenodd" d="M26.805 34.879a.479.479 0 0 0 .032-.008l3.121-.836a.5.5 0 0 1 .38.05l1.1.635c.19.11.283.33.252.547a4.59 4.59 0 0 0 .001 1.298.538.538 0 0 1-.252.547l-1.101.636a.5.5 0 0 1-.38.05l-3.12-.836a.5.5 0 0 0-.613.353l-.44 1.642a.5.5 0 0 0 .353.613l2.074.556a.5.5 0 0 1 .354.612l-.556 2.074a.5.5 0 0 0 .354.612l1.642.44a.5.5 0 0 0 .612-.353l.836-3.12a.5.5 0 0 1 .233-.304l1.112-.642c.189-.11.425-.08.598.054.336.262.71.479 1.114.64a.539.539 0 0 1 .349.492v1.287a.5.5 0 0 1-.147.354l-2.284 2.284a.5.5 0 0 0 0 .707l1.202 1.203a.5.5 0 0 0 .707 0l1.518-1.519a.5.5 0 0 1 .707 0l1.519 1.518a.5.5 0 0 0 .707 0l1.202-1.202a.5.5 0 0 0 0-.707l-2.285-2.284a.5.5 0 0 1-.146-.354v-1.301c0-.219.142-.409.345-.491A4.542 4.542 0 0 0 39 39.488a.538.538 0 0 1 .6-.055l1.131.654a.5.5 0 0 1 .233.303l.836 3.121a.5.5 0 0 0 .613.354l1.642-.44a.5.5 0 0 0 .353-.613l-.556-2.074a.5.5 0 0 1 .354-.612l2.074-.556a.5.5 0 0 0 .354-.612l-.44-1.642a.5.5 0 0 0-.613-.354l-3.12.836a.5.5 0 0 1-.38-.05l-1.134-.654a.538.538 0 0 1-.252-.545 4.598 4.598 0 0 0 0-1.266.538.538 0 0 1 .253-.544l1.133-.654a.5.5 0 0 1 .38-.05l3.12.837a.5.5 0 0 0 .613-.354l.44-1.642a.5.5 0 0 0-.354-.612l-2.074-.556a.5.5 0 0 1-.354-.613l.556-2.074a.5.5 0 0 0-.353-.612l-1.642-.44a.5.5 0 0 0-.613.354l-.836 3.12a.5.5 0 0 1-.233.304l-1.124.649a.538.538 0 0 1-.6-.056 4.54 4.54 0 0 0-1.103-.642.538.538 0 0 1-.345-.491v-1.292a.5.5 0 0 1 .146-.353l2.285-2.285a.5.5 0 0 0 0-.707l-1.202-1.202a.5.5 0 0 0-.707 0l-1.519 1.518a.5.5 0 0 1-.707 0l-1.518-1.518a.5.5 0 0 0-.707 0l-.6.6c-.137.483-.296.962-.478 1.434l2.16 2.16a.5.5 0 0 1 .147.353v1.278c0 .22-.145.41-.35.492-.405.162-.782.38-1.12.645a.538.538 0 0 1-.599.054l-1.104-.637a.5.5 0 0 1-.233-.304l-.322-1.205a16.844 16.844 0 0 1-2.561 3.15 17.204 17.204 0 0 1-1.766 1.49Zm9.387-.815a1.848 1.848 0 1 0 0 3.695 1.848 1.848 0 0 0 0-3.695Z" clip-rule="evenodd"/><defs><linearGradient id="a" x1="16.462" x2="16.462" y1="2.813" y2="33.463" gradientUnits="userSpaceOnUse"><stop stop-color="#2E7AF5"/><stop offset="1" stop-color="#0B57D0"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\scattered_showers_day.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" d="M20.83 5.623a4.674 4.674 0 0 1 4.346 4.346 4.674 4.674 0 0 0 1.142 2.757 4.674 4.674 0 0 1 0 6.146 4.674 4.674 0 0 0-1.142 2.757 4.674 4.674 0 0 1-4.346 4.346 4.674 4.674 0 0 0-2.757 1.142 4.674 4.674 0 0 1-6.146 0 4.674 4.674 0 0 0-2.757-1.142 4.674 4.674 0 0 1-4.346-4.346 4.674 4.674 0 0 0-1.142-2.757 4.674 4.674 0 0 1 0-6.146 4.674 4.674 0 0 0 1.142-2.757A4.674 4.674 0 0 1 9.17 5.623a4.674 4.674 0 0 0 2.757-1.142 4.674 4.674 0 0 1 6.146 0 4.674 4.674 0 0 0 2.757 1.142Z"/><path fill="url(#b)" fill-opacity=".95" fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.171-15 15.488V32H11v-.002h-.143C5.413 31.999 1 27.617 1 22.21c0-5.407 4.413-9.79 9.857-9.79 1.89 0 3.654.528 5.154 1.444C17.271 6.559 23.679 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/><path fill="#0B57D0" d="m23 20-4.243 4.1a5.663 5.663 0 0 0 0 8.202c2.343 2.264 6.142 2.264 8.485 0a5.663 5.663 0 0 0-.037-8.237L23 20ZM31 33l-4.243 4.1a5.663 5.663 0 0 0 0 8.202c2.343 2.264 6.142 2.264 8.485 0a5.663 5.663 0 0 0-.037-8.237L31 33ZM41 20l-4.243 4.1a5.663 5.663 0 0 0 0 8.201c2.344 2.265 6.143 2.265 8.486 0a5.663 5.663 0 0 0 0-8.2l-.038-.036L41 20Z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(63.555 -.137 8.694) scale(23.0007)" gradientUnits="userSpaceOnUse"><stop stop-color="#FFBB29"/><stop offset=".27" stop-color="#FCB224"/><stop offset=".524" stop-color="#E47100"/></radialGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 25.785 6.485) scale(36.0727 86.7759)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\scattered_showers_night.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-rule="evenodd" d="M12.968 1a11.744 11.744 0 0 0-2.705 7.496c0 6.63 5.53 12.003 12.352 12.003.128 0 .256-.002.383-.006C20.735 23.241 17.254 25 13.351 25 6.53 25 1 19.626 1 12.997 1 6.493 6.324 1.197 12.968 1Z" clip-rule="evenodd"/><path fill="url(#b)" fill-opacity=".95" fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.171-15 15.488V32H11v-.002h-.143C5.413 31.999 1 27.617 1 22.21c0-5.407 4.413-9.79 9.857-9.79 1.89 0 3.654.528 5.154 1.444C17.271 6.559 23.679 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/><path fill="#0B57D0" d="m23 20-4.243 4.1a5.663 5.663 0 0 0 0 8.202c2.343 2.264 6.142 2.264 8.485 0a5.663 5.663 0 0 0-.037-8.237L23 20ZM31 33l-4.243 4.1a5.663 5.663 0 0 0 0 8.202c2.343 2.264 6.142 2.264 8.485 0a5.663 5.663 0 0 0-.037-8.237L31 33ZM41 20l-4.243 4.1a5.663 5.663 0 0 0 0 8.201c2.344 2.265 6.143 2.265 8.486 0a5.663 5.663 0 0 0 0-8.2l-.038-.036L41 20Z"/><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 25.785 6.485) scale(36.0726 86.7758)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient><linearGradient id="a" x1="-.913" x2="23.437" y1="1" y2="27.05" gradientUnits="userSpaceOnUse"><stop stop-color="#A8C7FA"/><stop offset=".461" stop-color="#4C8DF6"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\scattered_snow_showers_day.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" d="M19.761 3.944a4.619 4.619 0 0 1 4.296 4.295 4.619 4.619 0 0 0 1.128 2.724 4.62 4.62 0 0 1 0 6.074 4.62 4.62 0 0 0-1.128 2.724 4.619 4.619 0 0 1-4.296 4.296 4.62 4.62 0 0 0-2.724 1.128 4.619 4.619 0 0 1-6.074 0 4.62 4.62 0 0 0-2.724-1.128 4.619 4.619 0 0 1-4.295-4.296 4.62 4.62 0 0 0-1.129-2.724 4.62 4.62 0 0 1 0-6.074 4.619 4.619 0 0 0 1.129-2.724 4.619 4.619 0 0 1 4.295-4.295 4.62 4.62 0 0 0 2.724-1.129 4.619 4.619 0 0 1 6.074 0 4.62 4.62 0 0 0 2.724 1.129Z"/><path fill="url(#b)" fill-opacity=".95" fill-rule="evenodd" d="M47 16.499c0 8.358-6.662 15.17-15 15.487V32H11v-.004l-.143.001C5.413 31.997 1 27.615 1 22.21c0-5.406 4.413-9.789 9.857-9.789 1.89 0 3.654.528 5.154 1.443C17.27 6.56 23.678 1 31.393 1 40.013 1 47 7.939 47 16.499Z" clip-rule="evenodd"/><path fill="#5E5E5E" fill-rule="evenodd" d="M23.254 29.193V34h1.491v-4.807l4.51 2.403.745-1.192L25.491 28 30 25.596l-.746-1.192-4.509 2.404V22h-1.49v4.807l-4.51-2.403L18 25.596 22.509 28 18 30.404l.746 1.192 4.508-2.403Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M23.254 29.193h.15v-.25l-.22.117.07.133Zm0 4.807h-.15v.15h.15V34Zm1.491 0v.15h.15V34h-.15Zm0-4.807.071-.133-.22-.117v.25h.15Zm4.51 2.403-.071.133.123.066.075-.12-.128-.079ZM30 30.404l.127.08.085-.137-.141-.076-.071.133ZM25.491 28l-.07-.132-.249.132.249.133.07-.133ZM30 25.596l.07.133.142-.076-.085-.136-.127.08Zm-.746-1.192.127-.08-.074-.118-.123.065.07.133Zm-4.509 2.404h-.15v.25l.221-.118-.07-.132Zm0-4.808h.15v-.15h-.15V22Zm-1.49 0v-.15h-.15V22h.15Zm0 4.807-.071.133.22.117v-.25h-.15Zm-4.51-2.403.071-.133-.123-.065-.075.118.128.08ZM18 25.596l-.127-.08-.085.137.141.076.071-.133ZM22.509 28l.07.133.249-.133-.249-.132-.07.132ZM18 30.404l-.07-.133-.142.076.085.136.127-.08Zm.746 1.192-.127.08.074.119.123-.066-.07-.133Zm4.358-2.403V34h.3v-4.807h-.3Zm.15 4.957h1.491v-.3h-1.49v.3Zm1.641-.15v-4.807h-.3V34h.3Zm-.22-4.675 4.509 2.404.14-.265-4.508-2.404-.141.265Zm4.706 2.35.746-1.192-.254-.159-.746 1.193.255.159Zm.69-1.404-4.51-2.403-.14.265 4.508 2.403.142-.265Zm-.142-4.807-4.508 2.404.14.265 4.51-2.404-.142-.265Zm-.802-.98.746 1.192.254-.16-.745-1.192-.255.16Zm-4.311 2.456 4.509-2.404-.141-.265-4.51 2.404.142.265Zm.08-.132V22h-.3v4.808h.3Zm-.15-4.958h-1.492v.3h1.491v-.3Zm-1.642.15v4.807h.3V22h-.3Zm.22 4.675-4.508-2.404-.14.265 4.508 2.404.14-.265Zm-4.706-2.35-.745 1.192.254.159.746-1.193-.255-.159Zm-.689 1.404 4.51 2.404.14-.265-4.508-2.404-.142.265Zm.142 4.807 4.508-2.404-.14-.264-4.51 2.403.142.265Zm.802.98-.746-1.192-.254.16.745 1.192.255-.16Zm4.31-2.456-4.508 2.404.141.265 4.509-2.404-.141-.265Z"/><path fill="#5E5E5E" fill-rule="evenodd" d="M34.379 39.993V44h1.242v-4.007l3.758 2.003.621-.993-3.757-2.004L40 36.996l-.621-.993-3.758 2.003V34H34.38v4.006l-3.758-2.003-.621.993L33.757 39 30 41.003l.621.993 3.758-2.003Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M34.379 39.993h.15v-.25l-.22.118.07.132Zm0 4.007h-.15v.15h.15V44Zm1.242 0v.15h.15V44h-.15Zm0-4.007.071-.132-.22-.118v.25h.15Zm3.758 2.003-.07.133.123.066.074-.12-.127-.079Zm.621-.993.127.08.085-.137-.141-.076-.071.133Zm-3.757-2.004-.07-.132-.25.133.25.132.07-.133ZM40 36.996l.07.133.142-.076-.085-.136-.127.08Zm-.621-.993.127-.08-.074-.119-.124.066.07.133Zm-3.758 2.003h-.15v.25l.221-.118-.07-.132Zm0-4.006h.15v-.15h-.15V34Zm-1.242 0v-.15h-.15V34h.15Zm0 4.006-.07.132.22.118v-.25h-.15Zm-3.758-2.003.07-.133-.123-.066-.074.12.127.079Zm-.621.993-.127-.08-.085.137.141.076.071-.133ZM33.757 39l.07.133.25-.133-.25-.132-.07.133ZM30 41.003l-.07-.133-.142.076.085.136.127-.08Zm.621.993-.127.08.074.119.124-.066-.07-.133Zm3.608-2.003V44h.3v-4.007h-.3Zm.15 4.157h1.242v-.3H34.38v.3ZM35.77 44v-4.007h-.3V44h.3Zm-.22-3.874 3.757 2.003.141-.265-3.757-2.003-.141.265Zm3.955 1.95.621-.994-.254-.159-.622.994.255.159Zm.565-1.206-3.758-2.003-.14.265 3.756 2.003.142-.265Zm-.142-4.006-3.757 2.003.141.265 3.758-2.003-.142-.265Zm-.678-.782.622.994.254-.16-.621-.993-.255.16Zm-3.559 2.056 3.757-2.003-.14-.265-3.758 2.003.141.265Zm.08-.132V34h-.3v4.006h.3Zm-.15-4.156h-1.243v.3h1.242v-.3Zm-1.393.15v4.006h.3V34h-.3Zm.22 3.873-3.757-2.003-.141.265 3.757 2.003.141-.265Zm-3.955-1.95-.621.994.254.159.622-.994-.255-.159Zm-.565 1.206 3.758 2.003.14-.265-3.756-2.003-.142.265Zm.142 4.006 3.757-2.003-.141-.265-3.758 2.003.142.265Zm.678.782-.622-.994-.254.16.621.993.255-.16Zm3.56-2.056-3.758 2.003.14.265 3.758-2.003-.14-.265Z"/><path fill="#5E5E5E" fill-rule="evenodd" d="M39.254 25.193V30h1.492v-4.807l4.508 2.403.746-1.192L41.491 24 46 21.596l-.746-1.192-4.508 2.404V18h-1.492v4.807l-4.508-2.403L34 21.596 38.509 24 34 26.404l.746 1.192 4.508-2.403Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M39.254 25.193h.15v-.25l-.22.117.07.133Zm0 4.807h-.15v.15h.15V30Zm1.492 0v.15h.15V30h-.15Zm0-4.807.07-.133-.22-.117v.25h.15Zm4.508 2.403-.07.133.123.066.075-.12-.128-.079ZM46 26.404l.127.08.085-.137-.141-.076-.071.133ZM41.491 24l-.07-.132-.249.132.249.133.07-.133ZM46 21.596l.07.133.142-.076-.085-.136-.127.08Zm-.746-1.192.128-.08-.075-.118-.123.065.07.133Zm-4.508 2.404h-.15v.25l.22-.118-.07-.132Zm0-4.808h.15v-.15h-.15V18Zm-1.492 0v-.15h-.15V18h.15Zm0 4.807-.07.133.22.117v-.25h-.15Zm-4.508-2.403.07-.133-.123-.065-.075.118.128.08ZM34 21.596l-.127-.08-.085.137.141.076.071-.133ZM38.509 24l.07.133.249-.133-.249-.132-.07.132ZM34 26.404l-.07-.133-.142.076.085.136.127-.08Zm.746 1.192-.128.08.075.119.123-.066-.07-.133Zm4.358-2.403V30h.3v-4.807h-.3Zm.15 4.957h1.492v-.3h-1.492v.3Zm1.642-.15v-4.807h-.3V30h.3Zm-.221-4.675 4.509 2.404.14-.265-4.508-2.404-.141.265Zm4.707 2.35.745-1.192-.254-.159-.746 1.193.255.159Zm.689-1.404-4.51-2.403-.14.265 4.508 2.403.142-.265Zm-.142-4.807-4.508 2.404.14.265 4.51-2.404-.142-.265Zm-.802-.98.746 1.192.254-.16-.745-1.192-.255.16Zm-4.311 2.456 4.509-2.404-.141-.265-4.51 2.404.142.265Zm.08-.132V18h-.3v4.808h.3Zm-.15-4.958h-1.492v.3h1.492v-.3Zm-1.642.15v4.807h.3V18h-.3Zm.22 4.675-4.508-2.404-.14.265 4.508 2.404.14-.265Zm-4.706-2.35-.745 1.192.254.159.746-1.193-.255-.159Zm-.689 1.404 4.51 2.404.14-.265-4.508-2.404-.142.265Zm.142 4.807 4.508-2.404-.14-.264-4.51 2.403.142.265Zm.802.98-.746-1.192-.254.16.745 1.192.255-.16Zm4.31-2.456-4.508 2.404.141.265 4.509-2.404-.141-.265Z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(63.555 .755 7.12) scale(22.7304)" gradientUnits="userSpaceOnUse"><stop stop-color="#FFBB29"/><stop offset=".27" stop-color="#FCB224"/><stop offset=".524" stop-color="#E47100"/></radialGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 25.785 6.485) scale(36.0726 86.7758)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\scattered_snow_showers_night.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-rule="evenodd" d="M13.969 1a11.743 11.743 0 0 0-2.705 7.496c0 6.63 5.53 12.003 12.352 12.003.129 0 .257-.002.384-.006C21.736 23.241 18.256 25 14.352 25 7.53 25 2 19.626 2 12.997 2 6.493 7.324 1.197 13.969 1Z" clip-rule="evenodd"/><path fill="url(#b)" fill-opacity=".95" fill-rule="evenodd" d="M47 16.499c0 8.358-6.662 15.17-15 15.488V32H11v-.003h-.143C5.413 31.998 1 27.616 1 22.21c0-5.406 4.413-9.789 9.857-9.789 1.89 0 3.655.528 5.154 1.444C17.271 6.559 23.678 1 31.393 1 40.013 1 47 7.94 47 16.499Z" clip-rule="evenodd"/><path fill="#5E5E5E" fill-rule="evenodd" d="M23.254 29.193V34h1.491v-4.807l4.51 2.403.745-1.192L25.491 28 30 25.596l-.746-1.192-4.509 2.404V22h-1.49v4.807l-4.51-2.403L18 25.596 22.509 28 18 30.404l.746 1.192 4.508-2.403Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M23.254 29.193h.15v-.25l-.22.117.07.133Zm0 4.807h-.15v.15h.15V34Zm1.491 0v.15h.15V34h-.15Zm0-4.807.071-.133-.22-.117v.25h.15Zm4.51 2.403-.071.133.123.066.075-.12-.128-.079ZM30 30.404l.127.08.085-.137-.141-.076-.071.133ZM25.491 28l-.07-.132-.249.132.249.133.07-.133ZM30 25.596l.07.133.142-.076-.085-.136-.127.08Zm-.746-1.192.127-.08-.074-.118-.123.065.07.133Zm-4.509 2.404h-.15v.25l.221-.118-.07-.132Zm0-4.808h.15v-.15h-.15V22Zm-1.49 0v-.15h-.15V22h.15Zm0 4.807-.071.133.22.117v-.25h-.15Zm-4.51-2.403.071-.133-.123-.065-.075.118.128.08ZM18 25.596l-.127-.08-.085.137.141.076.071-.133ZM22.509 28l.07.133.249-.133-.249-.132-.07.132ZM18 30.404l-.07-.133-.142.076.085.136.127-.08Zm.746 1.192-.127.08.074.119.123-.066-.07-.133Zm4.358-2.403V34h.3v-4.807h-.3Zm.15 4.957h1.491v-.3h-1.49v.3Zm1.641-.15v-4.807h-.3V34h.3Zm-.22-4.675 4.509 2.404.14-.265-4.508-2.404-.141.265Zm4.706 2.35.746-1.192-.254-.159-.746 1.193.255.159Zm.69-1.404-4.51-2.403-.14.265 4.508 2.403.142-.265Zm-.142-4.807-4.508 2.404.14.265 4.51-2.404-.142-.265Zm-.802-.98.746 1.192.254-.16-.745-1.192-.255.16Zm-4.311 2.456 4.509-2.404-.141-.265-4.51 2.404.142.265Zm.08-.132V22h-.3v4.808h.3Zm-.15-4.958h-1.492v.3h1.491v-.3Zm-1.642.15v4.807h.3V22h-.3Zm.22 4.675-4.508-2.404-.14.265 4.508 2.404.14-.265Zm-4.706-2.35-.745 1.192.254.159.746-1.193-.255-.159Zm-.689 1.404 4.51 2.404.14-.265-4.508-2.404-.142.265Zm.142 4.807 4.508-2.404-.14-.264-4.51 2.403.142.265Zm.802.98-.746-1.192-.254.16.745 1.192.255-.16Zm4.31-2.456-4.508 2.404.141.265 4.509-2.404-.141-.265Z"/><path fill="#5E5E5E" fill-rule="evenodd" d="M34.379 39.993V44h1.242v-4.007l3.758 2.003.621-.993-3.757-2.004L40 36.996l-.621-.993-3.758 2.003V34H34.38v4.006l-3.758-2.003-.621.993L33.757 39 30 41.003l.621.993 3.758-2.003Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M34.379 39.993h.15v-.25l-.22.118.07.132Zm0 4.007h-.15v.15h.15V44Zm1.242 0v.15h.15V44h-.15Zm0-4.007.071-.132-.22-.118v.25h.15Zm3.758 2.003-.07.133.123.066.074-.12-.127-.079Zm.621-.993.127.08.085-.137-.141-.076-.071.133Zm-3.757-2.004-.07-.132-.25.133.25.132.07-.133ZM40 36.996l.07.133.142-.076-.085-.136-.127.08Zm-.621-.993.127-.08-.074-.119-.124.066.07.133Zm-3.758 2.003h-.15v.25l.221-.118-.07-.132Zm0-4.006h.15v-.15h-.15V34Zm-1.242 0v-.15h-.15V34h.15Zm0 4.006-.07.132.22.118v-.25h-.15Zm-3.758-2.003.07-.133-.123-.066-.074.12.127.079Zm-.621.993-.127-.08-.085.137.141.076.071-.133ZM33.757 39l.07.133.25-.133-.25-.132-.07.133ZM30 41.003l-.07-.133-.142.076.085.136.127-.08Zm.621.993-.127.08.074.119.124-.066-.07-.133Zm3.608-2.003V44h.3v-4.007h-.3Zm.15 4.157h1.242v-.3H34.38v.3ZM35.77 44v-4.007h-.3V44h.3Zm-.22-3.874 3.757 2.003.141-.265-3.757-2.003-.141.265Zm3.955 1.95.621-.994-.254-.159-.622.994.255.159Zm.565-1.206-3.758-2.003-.14.265 3.756 2.003.142-.265Zm-.142-4.006-3.757 2.003.141.265 3.758-2.003-.142-.265Zm-.678-.782.622.994.254-.16-.621-.993-.255.16Zm-3.559 2.056 3.757-2.003-.14-.265-3.758 2.003.141.265Zm.08-.132V34h-.3v4.006h.3Zm-.15-4.156h-1.243v.3h1.242v-.3Zm-1.393.15v4.006h.3V34h-.3Zm.22 3.873-3.757-2.003-.141.265 3.757 2.003.141-.265Zm-3.955-1.95-.621.994.254.159.622-.994-.255-.159Zm-.565 1.206 3.758 2.003.14-.265-3.756-2.003-.142.265Zm.142 4.006 3.757-2.003-.141-.265-3.758 2.003.142.265Zm.678.782-.622-.994-.254.16.621.993.255-.16Zm3.56-2.056-3.758 2.003.14.265 3.758-2.003-.14-.265Z"/><path fill="#5E5E5E" fill-rule="evenodd" d="M39.254 25.193V30h1.492v-4.807l4.508 2.403.746-1.192L41.491 24 46 21.596l-.746-1.192-4.508 2.404V18h-1.492v4.807l-4.508-2.403L34 21.596 38.509 24 34 26.404l.746 1.192 4.508-2.403Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M39.254 25.193h.15v-.25l-.22.117.07.133Zm0 4.807h-.15v.15h.15V30Zm1.492 0v.15h.15V30h-.15Zm0-4.807.07-.133-.22-.117v.25h.15Zm4.508 2.403-.07.133.123.066.075-.12-.128-.079ZM46 26.404l.127.08.085-.137-.141-.076-.071.133ZM41.491 24l-.07-.132-.249.132.249.133.07-.133ZM46 21.596l.07.133.142-.076-.085-.136-.127.08Zm-.746-1.192.128-.08-.075-.118-.123.065.07.133Zm-4.508 2.404h-.15v.25l.22-.118-.07-.132Zm0-4.808h.15v-.15h-.15V18Zm-1.492 0v-.15h-.15V18h.15Zm0 4.807-.07.133.22.117v-.25h-.15Zm-4.508-2.403.07-.133-.123-.065-.075.118.128.08ZM34 21.596l-.127-.08-.085.137.141.076.071-.133ZM38.509 24l.07.133.249-.133-.249-.132-.07.132ZM34 26.404l-.07-.133-.142.076.085.136.127-.08Zm.746 1.192-.128.08.075.119.123-.066-.07-.133Zm4.358-2.403V30h.3v-4.807h-.3Zm.15 4.957h1.492v-.3h-1.492v.3Zm1.642-.15v-4.807h-.3V30h.3Zm-.221-4.675 4.509 2.404.14-.265-4.508-2.404-.141.265Zm4.707 2.35.745-1.192-.254-.159-.746 1.193.255.159Zm.689-1.404-4.51-2.403-.14.265 4.508 2.403.142-.265Zm-.142-4.807-4.508 2.404.14.265 4.51-2.404-.142-.265Zm-.802-.98.746 1.192.254-.16-.745-1.192-.255.16Zm-4.311 2.456 4.509-2.404-.141-.265-4.51 2.404.142.265Zm.08-.132V18h-.3v4.808h.3Zm-.15-4.958h-1.492v.3h1.492v-.3Zm-1.642.15v4.807h.3V18h-.3Zm.22 4.675-4.508-2.404-.14.265 4.508 2.404.14-.265Zm-4.706-2.35-.745 1.192.254.159.746-1.193-.255-.159Zm-.689 1.404 4.51 2.404.14-.265-4.508-2.404-.142.265Zm.142 4.807 4.508-2.404-.14-.264-4.51 2.403.142.265Zm.802.98-.746-1.192-.254.16.745 1.192.255-.16Zm4.31-2.456-4.508 2.404.141.265 4.509-2.404-.141-.265Z"/><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 25.785 6.485) scale(36.0726 86.7758)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient><linearGradient id="a" x1=".087" x2="24.437" y1="1" y2="27.052" gradientUnits="userSpaceOnUse"><stop stop-color="#A8C7FA"/><stop offset=".461" stop-color="#4C8DF6"/></linearGradient></defs></svg>
```

## `src\assets\icons\weather\showers_rain.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-opacity=".95" fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.171-15 15.488V32H11v-.002h-.143C5.413 31.999 1 27.617 1 22.21c0-5.407 4.413-9.79 9.857-9.79 1.89 0 3.654.528 5.154 1.444C17.271 6.559 23.679 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/><path fill="#0B57D0" d="m23 20-4.243 4.1a5.663 5.663 0 0 0 0 8.202c2.343 2.264 6.142 2.264 8.485 0a5.663 5.663 0 0 0-.037-8.237L23 20ZM31 33l-4.243 4.1a5.663 5.663 0 0 0 0 8.202c2.343 2.264 6.142 2.264 8.485 0a5.663 5.663 0 0 0-.037-8.237L31 33ZM41 20l-4.243 4.1a5.663 5.663 0 0 0 0 8.201c2.344 2.265 6.143 2.265 8.486 0a5.663 5.663 0 0 0 0-8.2l-.038-.036L41 20Z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 25.785 6.485) scale(36.0726 86.7758)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\sleet_hail.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-opacity=".95" fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.172-15 15.488V32H11v-.002h-.143C5.413 31.999 1 27.617 1 22.21c0-5.407 4.413-9.79 9.857-9.79 1.89 0 3.654.528 5.154 1.444C17.271 6.559 23.68 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/><path fill="#474747" d="m9.44 21.72 5.44 5.439-5.44 5.44L4 27.158zM23.04 35.316l5.44 5.44-5.44 5.44-5.44-5.44z"/><path fill="#5E5E5E" d="m28.48 19 2.72 2.72-16.32 16.318-2.72-2.72zM35.28 25.799 38 28.518l-8.16 8.159-2.72-2.72z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(-134.751 25.785 6.485) scale(36.0727 86.776)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\snow_showers_snow.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-opacity=".95" fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.171-15 15.488V32H11v-.002l-.143.001C5.413 31.999 1 27.616 1 22.209c0-5.406 4.413-9.788 9.857-9.788 1.89 0 3.654.527 5.154 1.443C17.271 6.559 23.679 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/><path fill="#5E5E5E" fill-rule="evenodd" d="M23.254 37.193V42h1.491v-4.807l4.51 2.403.745-1.192L25.491 36 30 33.596l-.746-1.192-4.509 2.404V30h-1.49v4.807l-4.51-2.403L18 33.596 22.509 36 18 38.404l.746 1.192 4.508-2.403Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M23.254 37.193h.15v-.25l-.22.117.07.133Zm0 4.807h-.15v.15h.15V42Zm1.491 0v.15h.15V42h-.15Zm0-4.807.071-.133-.22-.117v.25h.15Zm4.51 2.403-.071.133.123.066.075-.12-.128-.079ZM30 38.404l.127.08.085-.137-.141-.076-.071.133ZM25.491 36l-.07-.132-.249.132.249.133.07-.133ZM30 33.596l.07.133.142-.076-.085-.136-.127.08Zm-.746-1.192.127-.08-.074-.118-.123.065.07.133Zm-4.509 2.404h-.15v.25l.221-.118-.07-.132Zm0-4.808h.15v-.15h-.15V30Zm-1.49 0v-.15h-.15V30h.15Zm0 4.807-.071.133.22.117v-.25h-.15Zm-4.51-2.403.071-.133-.123-.065-.075.118.128.08ZM18 33.596l-.127-.08-.085.137.141.076.071-.133ZM22.509 36l.07.133.249-.133-.249-.132-.07.132ZM18 38.404l-.07-.133-.142.076.085.136.127-.08Zm.746 1.192-.127.08.074.119.123-.066-.07-.133Zm4.358-2.403V42h.3v-4.807h-.3Zm.15 4.957h1.491v-.3h-1.49v.3Zm1.641-.15v-4.807h-.3V42h.3Zm-.22-4.675 4.509 2.404.14-.265-4.508-2.404-.141.265Zm4.706 2.35.746-1.192-.254-.159-.746 1.193.255.159Zm.69-1.404-4.51-2.403-.14.264 4.508 2.404.142-.265Zm-.142-4.807-4.508 2.404.14.264 4.51-2.403-.142-.265Zm-.802-.98.746 1.192.254-.16-.745-1.192-.255.16Zm-4.311 2.456 4.509-2.404-.141-.265-4.51 2.404.142.265Zm.08-.132V30h-.3v4.808h.3Zm-.15-4.958h-1.492v.3h1.491v-.3Zm-1.642.15v4.807h.3V30h-.3Zm.22 4.675-4.508-2.404-.14.265 4.508 2.404.14-.265Zm-4.706-2.35-.745 1.192.254.159.746-1.193-.255-.159Zm-.689 1.404 4.51 2.404.14-.265-4.508-2.404-.142.265Zm.142 4.807 4.508-2.404-.14-.264-4.51 2.403.142.265Zm.802.98-.746-1.192-.254.16.745 1.192.255-.16Zm4.31-2.456-4.508 2.404.141.265 4.509-2.404-.141-.265Z"/><path fill="#5E5E5E" fill-rule="evenodd" d="M36.379 42.993V47h1.242v-4.007l3.758 2.003.621-.993-3.757-2.004L42 39.996l-.621-.993-3.758 2.003V37H36.38v4.006l-3.758-2.003-.621.993L35.757 42 32 44.003l.621.993 3.758-2.003Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M36.379 42.993h.15v-.25l-.22.118.07.132Zm0 4.007h-.15v.15h.15V47Zm1.242 0v.15h.15V47h-.15Zm0-4.007.071-.132-.22-.118v.25h.15Zm3.758 2.003-.07.133.123.066.074-.12-.127-.079Zm.621-.993.127.08.085-.137-.141-.076-.071.133Zm-3.757-2.004-.07-.132-.25.133.25.132.07-.133ZM42 39.996l.07.133.142-.076-.085-.136-.127.08Zm-.621-.993.127-.08-.074-.119-.124.066.07.133Zm-3.758 2.003h-.15v.25l.221-.118-.07-.132Zm0-4.006h.15v-.15h-.15V37Zm-1.242 0v-.15h-.15V37h.15Zm0 4.006-.07.132.22.118v-.25h-.15Zm-3.758-2.003.07-.133-.123-.066-.074.12.127.079Zm-.621.993-.127-.08-.085.137.141.076.071-.133ZM35.757 42l.07.133.25-.133-.25-.132-.07.133ZM32 44.003l-.07-.133-.142.076.085.136.127-.08Zm.621.993-.127.08.074.119.124-.066-.07-.133Zm3.608-2.003V47h.3v-4.007h-.3Zm.15 4.157h1.242v-.3H36.38v.3ZM37.77 47v-4.007h-.3V47h.3Zm-.22-3.874 3.757 2.003.141-.265-3.757-2.003-.141.265Zm3.955 1.95.621-.994-.254-.159-.622.994.255.159Zm.565-1.206-3.758-2.003-.14.265 3.756 2.003.142-.265Zm-.142-4.006-3.757 2.003.141.265 3.758-2.003-.142-.265Zm-.678-.782.622.994.254-.16-.621-.993-.255.16Zm-3.559 2.056 3.757-2.003-.14-.265-3.758 2.003.141.265Zm.08-.132V37h-.3v4.006h.3Zm-.15-4.156h-1.243v.3h1.242v-.3Zm-1.393.15v4.006h.3V37h-.3Zm.22 3.873-3.757-2.003-.141.265 3.757 2.003.141-.265Zm-3.955-1.95-.621.994.254.159.622-.994-.255-.159Zm-.565 1.206 3.758 2.003.14-.265-3.756-2.003-.142.265Zm.142 4.006 3.757-2.003-.141-.265-3.758 2.003.142.265Zm.678.782-.622-.994-.254.16.621.993.255-.16Zm3.56-2.056-3.758 2.003.14.265 3.758-2.003-.14-.265Z"/><path fill="#5E5E5E" fill-rule="evenodd" d="M39.254 29.193V34h1.492v-4.807l4.508 2.403.746-1.192L41.491 28 46 25.596l-.746-1.192-4.508 2.404V22h-1.492v4.807l-4.508-2.403L34 25.596 38.509 28 34 30.404l.746 1.192 4.508-2.403Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M39.254 29.193h.15v-.25l-.22.117.07.133Zm0 4.807h-.15v.15h.15V34Zm1.492 0v.15h.15V34h-.15Zm0-4.807.07-.133-.22-.117v.25h.15Zm4.508 2.403-.07.133.123.066.075-.12-.128-.079ZM46 30.404l.127.08.085-.137-.141-.076-.071.133ZM41.491 28l-.07-.132-.249.132.249.133.07-.133ZM46 25.596l.07.133.142-.076-.085-.136-.127.08Zm-.746-1.192.128-.08-.075-.118-.123.065.07.133Zm-4.508 2.404h-.15v.25l.22-.118-.07-.132Zm0-4.808h.15v-.15h-.15V22Zm-1.492 0v-.15h-.15V22h.15Zm0 4.807-.07.133.22.117v-.25h-.15Zm-4.508-2.403.07-.133-.123-.065-.075.118.128.08ZM34 25.596l-.127-.08-.085.137.141.076.071-.133ZM38.509 28l.07.133.249-.133-.249-.132-.07.132ZM34 30.404l-.07-.133-.142.076.085.136.127-.08Zm.746 1.192-.128.08.075.119.123-.066-.07-.133Zm4.358-2.403V34h.3v-4.807h-.3Zm.15 4.957h1.492v-.3h-1.492v.3Zm1.642-.15v-4.807h-.3V34h.3Zm-.221-4.675 4.509 2.404.14-.265-4.508-2.404-.141.265Zm4.707 2.35.745-1.192-.254-.159-.746 1.193.255.159Zm.689-1.404-4.51-2.403-.14.265 4.508 2.403.142-.265Zm-.142-4.807-4.508 2.404.14.265 4.51-2.404-.142-.265Zm-.802-.98.746 1.192.254-.16-.745-1.192-.255.16Zm-4.311 2.456 4.509-2.404-.141-.265-4.51 2.404.142.265Zm.08-.132V22h-.3v4.808h.3Zm-.15-4.958h-1.492v.3h1.492v-.3Zm-1.642.15v4.807h.3V22h-.3Zm.22 4.675-4.508-2.404-.14.265 4.508 2.404.14-.265Zm-4.706-2.35-.745 1.192.254.159.746-1.193-.255-.159Zm-.689 1.404 4.51 2.404.14-.265-4.508-2.404-.142.265Zm.142 4.807 4.508-2.404-.14-.264-4.51 2.403.142.265Zm.802.98-.746-1.192-.254.16.745 1.192.255-.16Zm4.31-2.456-4.508 2.404.141.265 4.509-2.404-.141-.265Z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 25.785 6.485) scale(36.0726 86.7758)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\snow_then_clear.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><g clip-path="url(#a)"><path fill="#757575" fill-rule="evenodd" d="M18.213 17.597a.3.3 0 0 1 .14.183l.958 3.575a.3.3 0 0 0 .367.212l1.932-.518a.3.3 0 0 0 .212-.367l-.715-2.67a.3.3 0 0 1 .212-.367l2.67-.716a.3.3 0 0 0 .212-.367l-.518-1.932a.3.3 0 0 0-.367-.212l-3.575.958a.3.3 0 0 1-.228-.03l-1.49-.86a.313.313 0 0 1-.147-.332 4.635 4.635 0 0 0 .001-1.722.313.313 0 0 1 .148-.331l1.488-.86a.3.3 0 0 1 .228-.03l3.575.959a.3.3 0 0 0 .367-.213l.518-1.931a.3.3 0 0 0-.212-.368l-2.67-.715a.3.3 0 0 1-.212-.368l.715-2.67a.3.3 0 0 0-.212-.367l-1.932-.517a.3.3 0 0 0-.367.212l-.958 3.575a.3.3 0 0 1-.14.182l-1.48.855a.313.313 0 0 1-.362-.04 4.611 4.611 0 0 0-1.5-.873.313.313 0 0 1-.212-.293V6.938a.3.3 0 0 1 .088-.212l2.617-2.617a.3.3 0 0 0 0-.425L15.95 2.27a.3.3 0 0 0-.425 0l-1.954 1.955a.3.3 0 0 1-.424 0L11.192 2.27a.3.3 0 0 0-.424 0L9.354 3.684a.3.3 0 0 0 0 .425l2.617 2.617a.3.3 0 0 1 .088.212v1.689c0 .133-.089.25-.215.293a4.611 4.611 0 0 0-1.52.874.313.313 0 0 1-.36.038l-1.46-.842a.3.3 0 0 1-.14-.182l-.957-3.575a.3.3 0 0 0-.368-.212l-1.932.517a.3.3 0 0 0-.212.368l.716 2.67a.3.3 0 0 1-.212.367l-2.67.715a.3.3 0 0 0-.212.368l.517 1.931a.3.3 0 0 0 .368.213l3.575-.958a.3.3 0 0 1 .227.03l1.456.84a.313.313 0 0 1 .147.332 4.64 4.64 0 0 0 .002 1.758.313.313 0 0 1-.147.332l-1.458.842a.3.3 0 0 1-.227.03l-3.575-.958a.3.3 0 0 0-.368.212l-.517 1.932a.3.3 0 0 0 .212.367l2.67.716a.3.3 0 0 1 .212.367l-.716 2.67a.3.3 0 0 0 .212.367l1.932.518a.3.3 0 0 0 .368-.212l.958-3.575a.3.3 0 0 1 .14-.183l1.466-.847a.313.313 0 0 1 .36.039c.44.378.952.675 1.513.867.126.043.215.16.215.294v1.7a.3.3 0 0 1-.088.212l-2.617 2.617a.3.3 0 0 0 0 .424l1.414 1.414a.3.3 0 0 0 .424 0l1.955-1.954a.3.3 0 0 1 .424 0l1.954 1.954a.3.3 0 0 0 .425 0l1.414-1.414a.3.3 0 0 0 0-.424l-2.617-2.617a.3.3 0 0 1-.088-.212v-1.713c0-.133.087-.249.213-.293a4.614 4.614 0 0 0 1.491-.867.313.313 0 0 1 .361-.04l1.49.86Zm-4.872-6.325a2.016 2.016 0 1 0 0 4.032 2.016 2.016 0 0 0 0-4.032Z" clip-rule="evenodd"/><path fill="#ABABAB" fill-rule="evenodd" d="m39.307 10.955-28 28-1.06-1.06 28-28 1.06 1.06Z" clip-rule="evenodd"/><path fill="url(#b)" d="M21.966 35.013c-.505.505-.662 1.245-.614 1.957a5.247 5.247 0 0 0 4.88 4.88 5.247 5.247 0 0 1 3.094 1.281 5.247 5.247 0 0 0 6.9 0 5.247 5.247 0 0 1 3.095-1.282 5.247 5.247 0 0 0 4.88-4.88 5.248 5.248 0 0 1 1.282-3.094 5.247 5.247 0 0 0 0-6.9A5.248 5.248 0 0 1 44.2 23.88 5.247 5.247 0 0 0 39.32 19c-.712-.048-1.451.11-1.956.615L21.966 35.013Z"/></g><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(64.537 -7 37.053) scale(15.4135)" gradientUnits="userSpaceOnUse"><stop offset=".016" stop-color="#FFBB29"/><stop offset=".531" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient><clipPath id="a"><path fill="#fff" d="M.777.425h48v48h-48z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\snow_then_cloudy.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><g clip-path="url(#a)"><path fill="#757575" fill-rule="evenodd" d="M18.582 17.183a.3.3 0 0 1 .14.182l.958 3.575a.3.3 0 0 0 .367.213l1.932-.518a.3.3 0 0 0 .212-.368l-.715-2.67a.3.3 0 0 1 .212-.367l2.67-.715a.3.3 0 0 0 .212-.368l-.518-1.931a.3.3 0 0 0-.367-.213l-3.575.958a.3.3 0 0 1-.228-.03l-1.49-.86a.313.313 0 0 1-.148-.331 4.643 4.643 0 0 0 .002-1.723.313.313 0 0 1 .147-.33l1.489-.86a.3.3 0 0 1 .227-.03l3.576.958a.3.3 0 0 0 .367-.212l.518-1.932a.3.3 0 0 0-.212-.367l-2.67-.715a.3.3 0 0 1-.212-.368l.715-2.67a.3.3 0 0 0-.212-.367l-1.932-.518a.3.3 0 0 0-.367.212l-.958 3.575a.3.3 0 0 1-.14.183L17.1 9.43a.313.313 0 0 1-.362-.04 4.612 4.612 0 0 0-1.499-.873.313.313 0 0 1-.213-.293V6.524a.3.3 0 0 1 .088-.213l2.618-2.617a.3.3 0 0 0 0-.424l-1.415-1.414a.3.3 0 0 0-.424 0L13.94 3.81a.3.3 0 0 1-.425 0l-1.954-1.954a.3.3 0 0 0-.424 0L9.722 3.27a.3.3 0 0 0 0 .424l2.618 2.617a.3.3 0 0 1 .088.213v1.688c0 .134-.09.25-.216.294a4.611 4.611 0 0 0-1.52.874.313.313 0 0 1-.36.038l-1.459-.842a.3.3 0 0 1-.14-.182l-.958-3.576a.3.3 0 0 0-.367-.212l-1.932.518a.3.3 0 0 0-.212.367l.715 2.67a.3.3 0 0 1-.212.368l-2.67.715a.3.3 0 0 0-.212.367l.518 1.932a.3.3 0 0 0 .367.212l3.576-.958a.3.3 0 0 1 .227.03l1.456.84a.313.313 0 0 1 .147.333 4.64 4.64 0 0 0 .002 1.757.313.313 0 0 1-.147.333l-1.458.841a.3.3 0 0 1-.227.03l-3.576-.957a.3.3 0 0 0-.367.212l-.518 1.932a.3.3 0 0 0 .212.367l2.67.715a.3.3 0 0 1 .212.368l-.715 2.67a.3.3 0 0 0 .212.367l1.932.518a.3.3 0 0 0 .367-.212l.958-3.576a.3.3 0 0 1 .14-.182l1.467-.847a.313.313 0 0 1 .36.038c.44.379.952.676 1.512.868.127.043.216.16.216.293v1.7a.3.3 0 0 1-.088.212l-2.618 2.618a.3.3 0 0 0 0 .424l1.415 1.414a.3.3 0 0 0 .424 0l1.954-1.954a.3.3 0 0 1 .425 0l1.954 1.954a.3.3 0 0 0 .424 0l1.415-1.414a.3.3 0 0 0 0-.424l-2.618-2.618a.3.3 0 0 1-.088-.212v-1.712c0-.133.088-.249.213-.293a4.612 4.612 0 0 0 1.492-.867.313.313 0 0 1 .361-.04l1.489.86Zm-4.873-6.325a2.016 2.016 0 1 0 0 4.032 2.016 2.016 0 0 0 0-4.032Z" clip-rule="evenodd"/><path fill="#ABABAB" fill-rule="evenodd" d="m39.307 10.567-28 28-1.06-1.06 28-28 1.06 1.06Z" clip-rule="evenodd"/><path fill="url(#b)" d="M37.99 41.536H26.27v-.008l-.508.007h-.077c-2.628 0-4.808-1.886-5.249-4.363l6.098-6.149a5.318 5.318 0 0 1 1.938.714l.628.383.125-.725c.705-4.082 4.288-7.193 8.605-7.193 4.825 0 8.73 3.884 8.73 8.667 0 4.67-3.723 8.483-8.39 8.66l-.18.007Z"/><path stroke="url(#c)" d="M37.99 41.536H26.27v-.008l-.508.007h-.077c-2.628 0-4.808-1.886-5.249-4.363l6.098-6.149a5.318 5.318 0 0 1 1.938.714l.628.383.125-.725c.705-4.082 4.288-7.193 8.605-7.193 4.825 0 8.73 3.884 8.73 8.667 0 4.67-3.723 8.483-8.39 8.66l-.18.007Z"/><path stroke="url(#d)" d="M37.99 41.536H26.27v-.008l-.508.007h-.077c-2.628 0-4.808-1.886-5.249-4.363l6.098-6.149a5.318 5.318 0 0 1 1.938.714l.628.383.125-.725c.705-4.082 4.288-7.193 8.605-7.193 4.825 0 8.73 3.884 8.73 8.667 0 4.67-3.723 8.483-8.39 8.66l-.18.007Z"/></g><defs><linearGradient id="c" x1="37.024" x2="41.169" y1="32.278" y2="41.143" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="d" x1="43.813" x2="22.255" y1="23.702" y2="31.956" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(-134.699 29.712 11.364) scale(21.3151 51.2745)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient><clipPath id="a"><path fill="#fff" d="M.777.037h48v48h-48z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\snow_then_rain.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><g clip-path="url(#a)"><path fill="#757575" fill-rule="evenodd" d="M18.213 17.821a.3.3 0 0 1 .14.182l.958 3.575a.3.3 0 0 0 .367.213l1.932-.518a.3.3 0 0 0 .212-.368l-.715-2.67a.3.3 0 0 1 .212-.367l2.67-.715a.3.3 0 0 0 .212-.368l-.518-1.931a.3.3 0 0 0-.367-.213l-3.575.958a.3.3 0 0 1-.228-.03l-1.49-.86a.313.313 0 0 1-.147-.331 4.634 4.634 0 0 0 .001-1.723.313.313 0 0 1 .148-.33l1.488-.86a.3.3 0 0 1 .228-.03l3.575.958a.3.3 0 0 0 .367-.212l.518-1.932a.3.3 0 0 0-.212-.367l-2.67-.716a.3.3 0 0 1-.212-.367l.715-2.67a.3.3 0 0 0-.212-.367l-1.932-.518a.3.3 0 0 0-.367.212l-.958 3.575a.3.3 0 0 1-.14.183l-1.48.855a.313.313 0 0 1-.362-.04 4.612 4.612 0 0 0-1.5-.873.313.313 0 0 1-.212-.293V7.162a.3.3 0 0 1 .088-.213l2.617-2.617a.3.3 0 0 0 0-.424L15.95 2.494a.3.3 0 0 0-.425 0l-1.954 1.954a.3.3 0 0 1-.424 0l-1.955-1.954a.3.3 0 0 0-.424 0L9.354 3.908a.3.3 0 0 0 0 .424L11.97 6.95a.3.3 0 0 1 .088.213V8.85c0 .134-.089.25-.215.294a4.612 4.612 0 0 0-1.52.873.313.313 0 0 1-.36.04l-1.46-.843a.3.3 0 0 1-.14-.183l-.957-3.575a.3.3 0 0 0-.368-.212l-1.932.518a.3.3 0 0 0-.212.367l.716 2.67a.3.3 0 0 1-.212.368l-2.67.715a.3.3 0 0 0-.212.367l.517 1.932a.3.3 0 0 0 .368.212l3.575-.958a.3.3 0 0 1 .227.03l1.456.84a.313.313 0 0 1 .147.333 4.64 4.64 0 0 0 .002 1.757.313.313 0 0 1-.147.333l-1.458.841a.3.3 0 0 1-.227.03l-3.575-.958a.3.3 0 0 0-.368.213l-.517 1.931a.3.3 0 0 0 .212.368l2.67.715a.3.3 0 0 1 .212.368l-.716 2.67a.3.3 0 0 0 .212.367l1.932.518a.3.3 0 0 0 .368-.213l.958-3.575a.3.3 0 0 1 .14-.182l1.466-.847a.313.313 0 0 1 .36.038c.44.379.952.676 1.513.868.126.043.215.16.215.293v1.7a.3.3 0 0 1-.088.212l-2.617 2.618a.3.3 0 0 0 0 .424l1.414 1.414a.3.3 0 0 0 .424 0l1.955-1.954a.3.3 0 0 1 .424 0l1.954 1.954a.3.3 0 0 0 .425 0l1.414-1.414a.3.3 0 0 0 0-.424l-2.617-2.618a.3.3 0 0 1-.088-.212v-1.712c0-.133.087-.25.213-.293A4.612 4.612 0 0 0 16.363 17a.313.313 0 0 1 .361-.04l1.49.86Zm-4.872-6.325a2.016 2.016 0 1 0 0 4.032 2.016 2.016 0 0 0 0-4.032Z" clip-rule="evenodd"/><path fill="#ABABAB" fill-rule="evenodd" d="m39.307 11.179-28 28-1.06-1.06 28-28 1.06 1.06Z" clip-rule="evenodd"/><path fill="url(#b)" d="m36.774 21.315-7.07 6.834c-3.905 3.775-3.905 9.895 0 13.669 3.905 3.774 10.237 3.774 14.142 0 3.905-3.774 3.905-9.894 0-13.668l-.062-.06-7.01-6.775Z"/></g><defs><linearGradient id="b" x1="36.775" x2="36.775" y1="21.315" y2="43.712" gradientUnits="userSpaceOnUse"><stop stop-color="#2E7AF5"/><stop offset="1" stop-color="#0B57D0"/></linearGradient><clipPath id="a"><path fill="#fff" d="M.777.648h48v48h-48z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\snow_with_clear.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><g fill-rule="evenodd" clip-path="url(#a)" clip-rule="evenodd"><path fill="url(#b)" d="M23.233 37.106a.026.026 0 0 0-.013.042 4.64 4.64 0 0 1 1.134 2.737 4.64 4.64 0 0 0 4.315 4.315 4.64 4.64 0 0 1 2.737 1.134 4.64 4.64 0 0 0 6.102 0 4.64 4.64 0 0 1 2.737-1.134 4.64 4.64 0 0 0 4.315-4.315 4.64 4.64 0 0 1 1.134-2.737 4.64 4.64 0 0 0 0-6.103 4.64 4.64 0 0 1-1.134-2.736 4.64 4.64 0 0 0-4.315-4.316 4.64 4.64 0 0 1-2.737-1.133c-.103-.09-.262-.035-.297.098a20.038 20.038 0 0 1-13.978 14.148Z"/><path fill="#757575" d="M24.7 23.677a.5.5 0 0 1 .233.304l1.312 4.897a.5.5 0 0 0 .613.353l2.222-.595a.5.5 0 0 0 .353-.613l-.986-3.68a.5.5 0 0 1 .354-.612l3.68-.987a.5.5 0 0 0 .355-.612l-.596-2.222a.5.5 0 0 0-.612-.353l-4.898 1.312a.5.5 0 0 1-.38-.05l-2.127-1.228a.528.528 0 0 1-.245-.561 6.273 6.273 0 0 0 .002-2.398.528.528 0 0 1 .245-.56l2.126-1.227a.5.5 0 0 1 .379-.05l4.898 1.312a.5.5 0 0 0 .612-.354l.595-2.221a.5.5 0 0 0-.353-.612l-3.682-.987a.5.5 0 0 1-.353-.612l.986-3.68a.5.5 0 0 0-.354-.613l-2.221-.595a.5.5 0 0 0-.613.353l-1.312 4.897a.5.5 0 0 1-.233.304l-2.114 1.22a.528.528 0 0 1-.611-.07 6.239 6.239 0 0 0-2.088-1.216.528.528 0 0 1-.363-.493V9a.5.5 0 0 1 .147-.353l3.586-3.585a.5.5 0 0 0 0-.707L21.63 2.728a.5.5 0 0 0-.708 0l-2.695 2.695a.5.5 0 0 1-.707 0l-2.696-2.695a.5.5 0 0 0-.707 0l-1.626 1.627a.5.5 0 0 0 0 .707l3.586 3.585a.5.5 0 0 1 .146.353v2.411a.528.528 0 0 1-.367.494 6.238 6.238 0 0 0-2.115 1.216.528.528 0 0 1-.61.069l-2.085-1.204a.5.5 0 0 1-.233-.303L9.502 6.786a.5.5 0 0 0-.612-.353l-2.222.595a.5.5 0 0 0-.353.612l.986 3.681a.5.5 0 0 1-.354.613l-3.68.986a.5.5 0 0 0-.354.612l.595 2.222a.5.5 0 0 0 .613.353l4.898-1.312a.5.5 0 0 1 .38.05l2.08 1.2a.528.528 0 0 1 .244.563 6.276 6.276 0 0 0 .003 2.446.528.528 0 0 1-.245.563L9.398 20.82a.5.5 0 0 1-.38.05l-4.897-1.313a.5.5 0 0 0-.613.354l-.595 2.221a.5.5 0 0 0 .354.612l3.681.987a.5.5 0 0 1 .354.612l-.987 3.68a.5.5 0 0 0 .354.613l2.222.595a.5.5 0 0 0 .612-.353l1.313-4.897a.5.5 0 0 1 .233-.304l2.094-1.209a.527.527 0 0 1 .609.068c.61.53 1.323.944 2.105 1.207a.528.528 0 0 1 .367.495v2.426a.5.5 0 0 1-.146.353l-3.586 3.585a.5.5 0 0 0 0 .707l1.626 1.627a.5.5 0 0 0 .707 0l2.696-2.695a.5.5 0 0 1 .707 0l2.695 2.695a.5.5 0 0 0 .708 0l1.626-1.626a.5.5 0 0 0 0-.707l-3.586-3.586a.5.5 0 0 1-.147-.353V24.22c0-.225.15-.42.363-.493a6.238 6.238 0 0 0 2.078-1.208.528.528 0 0 1 .61-.07l2.125 1.227Zm-6.85-8.796a2.944 2.944 0 1 0-.002 5.888 2.944 2.944 0 0 0 .001-5.888Z"/></g><defs><radialGradient id="b" cx="0" cy="0" r="1" gradientTransform="rotate(64.537 -9.15 40.695) scale(13.6313)" gradientUnits="userSpaceOnUse"><stop offset=".016" stop-color="#FFBB29"/><stop offset=".531" stop-color="#FCB224"/><stop offset=".99" stop-color="#E47100"/></radialGradient><clipPath id="a"><path fill="#fff" d="M.777.425h48v48h-48z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\snow_with_cloudy.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><path fill="url(#a)" d="M24.94 46.442h-.046c-3.023 0-5.467-2.434-5.467-5.428 0-.73.145-1.426.408-2.061.048-.117.177-.221.37-.243a20.37 20.37 0 0 0 7.722-2.502l.006-.003.418-.243.005-.003a20.602 20.602 0 0 0 6.992-6.904.471.471 0 0 1 .307-.227 9.062 9.062 0 0 1 1.673-.155c4.945 0 8.949 3.981 8.949 8.884 0 4.788-3.817 8.696-8.6 8.878l-.185.007H24.94Z"/><path stroke="url(#b)" d="M24.94 46.442h-.046c-3.023 0-5.467-2.434-5.467-5.428 0-.73.145-1.426.408-2.061.048-.117.177-.221.37-.243a20.37 20.37 0 0 0 7.722-2.502l.006-.003.418-.243.005-.003a20.602 20.602 0 0 0 6.992-6.904.471.471 0 0 1 .307-.227 9.062 9.062 0 0 1 1.673-.155c4.945 0 8.949 3.981 8.949 8.884 0 4.788-3.817 8.696-8.6 8.878l-.185.007H24.94Z"/><path stroke="url(#c)" d="M24.94 46.442h-.046c-3.023 0-5.467-2.434-5.467-5.428 0-.73.145-1.426.408-2.061.048-.117.177-.221.37-.243a20.37 20.37 0 0 0 7.722-2.502l.006-.003.418-.243.005-.003a20.602 20.602 0 0 0 6.992-6.904.471.471 0 0 1 .307-.227 9.062 9.062 0 0 1 1.673-.155c4.945 0 8.949 3.981 8.949 8.884 0 4.788-3.817 8.696-8.6 8.878l-.185.007H24.94Z"/><path fill="#757575" fill-rule="evenodd" d="M26.85 29.741a.5.5 0 0 1-.612-.354l-1.312-4.896a.5.5 0 0 0-.233-.304l-2.125-1.227a.527.527 0 0 0-.61.07 6.238 6.238 0 0 1-2.078 1.208.528.528 0 0 0-.363.493v2.442a.5.5 0 0 0 .147.354l3.586 3.585a.5.5 0 0 1 0 .707l-1.626 1.627a.5.5 0 0 1-.707 0l-2.696-2.695a.5.5 0 0 0-.707 0l-2.696 2.695a.5.5 0 0 1-.707 0l-1.626-1.627a.5.5 0 0 1 0-.707l3.586-3.585a.5.5 0 0 0 .146-.353v-2.426a.528.528 0 0 0-.367-.495 6.238 6.238 0 0 1-2.105-1.207.527.527 0 0 0-.609-.068l-2.094 1.209a.5.5 0 0 0-.233.304l-1.313 4.897a.5.5 0 0 1-.612.353l-2.222-.595a.5.5 0 0 1-.353-.612l.986-3.68a.5.5 0 0 0-.354-.613l-3.681-.987a.5.5 0 0 1-.354-.612l.595-2.221a.5.5 0 0 1 .613-.354l4.898 1.312a.5.5 0 0 0 .379-.05l2.083-1.202a.528.528 0 0 0 .245-.564 6.269 6.269 0 0 1-.003-2.445.528.528 0 0 0-.245-.563l-2.08-1.2a.5.5 0 0 0-.379-.05l-4.898 1.312a.5.5 0 0 1-.613-.353l-.595-2.222a.5.5 0 0 1 .354-.612l3.68-.987a.5.5 0 0 0 .354-.612l-.986-3.68a.5.5 0 0 1 .353-.613l2.222-.596a.5.5 0 0 1 .612.354l1.312 4.896a.5.5 0 0 0 .233.304l2.086 1.204c.195.112.44.08.609-.069a6.237 6.237 0 0 1 2.115-1.216.528.528 0 0 0 .367-.494V9.51a.5.5 0 0 0-.146-.354l-3.586-3.585a.5.5 0 0 1 0-.708l1.626-1.626a.5.5 0 0 1 .707 0l2.696 2.695a.5.5 0 0 0 .707 0l2.695-2.695a.5.5 0 0 1 .708 0l1.626 1.626a.5.5 0 0 1 0 .708l-3.586 3.585a.5.5 0 0 0-.147.353v2.428c0 .224.15.42.363.493a6.239 6.239 0 0 1 2.088 1.216c.17.15.415.183.61.07l2.115-1.22a.5.5 0 0 0 .233-.304l1.312-4.897a.5.5 0 0 1 .613-.353l2.221.595a.5.5 0 0 1 .354.612l-.986 3.68a.5.5 0 0 0 .353.613l3.682.987a.5.5 0 0 1 .353.612l-.595 2.221a.5.5 0 0 1-.612.354l-4.898-1.313a.5.5 0 0 0-.38.05l-2.125 1.227a.528.528 0 0 0-.245.56 6.273 6.273 0 0 1-.002 2.399c-.044.22.05.449.245.561l2.127 1.228a.5.5 0 0 0 .38.05l4.898-1.312a.5.5 0 0 1 .612.353l.596 2.222a.5.5 0 0 1-.354.612l-3.681.986a.5.5 0 0 0-.354.613l.986 3.68a.5.5 0 0 1-.353.613l-2.222.595ZM14.899 18.334a2.944 2.944 0 1 1 5.888.001 2.944 2.944 0 0 1-5.888 0Z" clip-rule="evenodd"/><defs><linearGradient id="b" x1="36.484" x2="40.722" y1="36.952" y2="46.034" gradientUnits="userSpaceOnUse"><stop stop-color="#80868B" stop-opacity="0"/><stop offset="1" stop-color="#80868B"/></linearGradient><linearGradient id="c" x1="43.447" x2="21.348" y1="28.173" y2="36.649" gradientUnits="userSpaceOnUse"><stop stop-color="#81878C"/><stop offset="1" stop-color="#C3C5C6" stop-opacity="0"/></linearGradient><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 30.517 13.892) scale(21.8397 52.5372)" gradientUnits="userSpaceOnUse"><stop stop-color="#B4B4B4"/><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\snow_with_rain.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" fill="none"><g fill-rule="evenodd" clip-path="url(#a)" clip-rule="evenodd"><path fill="url(#b)" d="M28.243 35.15c-.85 3.047-.039 6.437 2.436 8.83 3.682 3.558 9.653 3.558 13.336 0 3.682-3.56 3.682-9.33 0-12.89l-.06-.056-6.47-6.254a.2.2 0 0 0-.278 0l-.792.765a20.074 20.074 0 0 1-8.172 9.605Z"/><path fill="#757575" d="M24.693 23.894a.5.5 0 0 1 .233.304l1.312 4.896a.5.5 0 0 0 .613.354l2.222-.596a.5.5 0 0 0 .353-.612l-.986-3.68a.5.5 0 0 1 .354-.613l3.68-.986a.5.5 0 0 0 .355-.612l-.596-2.222a.5.5 0 0 0-.612-.353l-4.898 1.312a.5.5 0 0 1-.38-.05l-2.127-1.228a.528.528 0 0 1-.245-.561 6.275 6.275 0 0 0 .002-2.399.528.528 0 0 1 .245-.56l2.125-1.227a.5.5 0 0 1 .38-.05l4.898 1.312a.5.5 0 0 0 .612-.353l.595-2.222a.5.5 0 0 0-.353-.612l-3.682-.986a.5.5 0 0 1-.353-.613l.986-3.68a.5.5 0 0 0-.353-.613L26.85 6.65a.5.5 0 0 0-.613.354L24.926 11.9a.5.5 0 0 1-.233.303l-2.115 1.22a.528.528 0 0 1-.61-.07 6.238 6.238 0 0 0-2.088-1.216.528.528 0 0 1-.363-.492V9.217a.5.5 0 0 1 .147-.354l3.586-3.585a.5.5 0 0 0 0-.707l-1.626-1.626a.5.5 0 0 0-.708 0L18.221 5.64a.5.5 0 0 1-.707 0l-2.696-2.695a.5.5 0 0 0-.707 0L12.485 4.57a.5.5 0 0 0 0 .707l3.586 3.585a.5.5 0 0 1 .146.354v2.41a.528.528 0 0 1-.367.495 6.239 6.239 0 0 0-2.115 1.216.528.528 0 0 1-.61.069l-2.085-1.204a.5.5 0 0 1-.233-.304L9.495 7.003a.5.5 0 0 0-.612-.354l-2.222.596a.5.5 0 0 0-.353.612l.986 3.68a.5.5 0 0 1-.354.613l-3.68.986a.5.5 0 0 0-.354.613l.595 2.222a.5.5 0 0 0 .613.353l4.898-1.313a.5.5 0 0 1 .38.05l2.08 1.2a.528.528 0 0 1 .244.563 6.276 6.276 0 0 0 .003 2.446.528.528 0 0 1-.245.564L9.39 21.036a.5.5 0 0 1-.38.05l-4.897-1.312a.5.5 0 0 0-.613.353l-.595 2.222a.5.5 0 0 0 .354.612l3.681.986a.5.5 0 0 1 .354.613l-.987 3.68a.5.5 0 0 0 .354.613l2.222.595a.5.5 0 0 0 .612-.354l1.313-4.897a.5.5 0 0 1 .232-.303l2.095-1.21a.528.528 0 0 1 .609.069c.61.53 1.323.944 2.105 1.207a.528.528 0 0 1 .367.494v2.426a.5.5 0 0 1-.146.354l-3.586 3.585a.5.5 0 0 0 0 .707l1.626 1.626a.5.5 0 0 0 .707 0l2.696-2.695a.5.5 0 0 1 .707 0l2.695 2.695a.5.5 0 0 0 .708 0l1.626-1.626a.5.5 0 0 0 0-.707l-3.587-3.586a.5.5 0 0 1-.146-.353v-2.442c0-.225.15-.42.363-.493a6.24 6.24 0 0 0 2.078-1.208.528.528 0 0 1 .61-.07l2.125 1.227Zm-6.85-8.796a2.944 2.944 0 1 0-.002 5.888 2.944 2.944 0 0 0 .001-5.889Z"/></g><defs><linearGradient id="b" x1="37.346" x2="37.346" y1="24.645" y2="45.765" gradientUnits="userSpaceOnUse"><stop stop-color="#2E7AF5"/><stop offset="1" stop-color="#0B57D0"/></linearGradient><clipPath id="a"><path fill="#fff" d="M.777.648h48v48h-48z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\strong_tstorms.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-rule="evenodd" d="M30.667 21 24 34.757h6L29.257 47 44 30.962l-5.335-.02L44 21H30.667Z" clip-rule="evenodd"/><path fill="url(#b)" fill-rule="evenodd" d="M18.667 37 16 42.291h2.4L18.103 47 24 40.832l-2.134-.008L24 37h-5.333Z" clip-rule="evenodd"/><path fill="url(#c)" fill-opacity=".92" fill-rule="evenodd" d="M27.304 20.22 21.604 32H18.77a.835.835 0 0 1-.297-1.105l1.044-1.952c.712-1.332-.253-2.943-1.764-2.943h-3.586c-.179 0-.354.024-.52.069a1.985 1.985 0 0 0-.523-.069h-3.039a2 2 0 0 0-1.806 1.14l-1.82 3.83C3.222 29.366 1 26.049 1 22.21c0-5.413 4.41-9.792 9.854-9.792a9.82 9.82 0 0 1 5.151 1.447C17.271 6.555 23.675 1 31.394 1 40.009 1 47 7.936 47 16.5c0 .44-.026.865-.064 1.292H30.857c-1.56 0-2.965.955-3.553 2.428Z" clip-rule="evenodd"/><path fill="url(#d)" fill-rule="evenodd" d="m10 28-4 7.937h3.6L9.154 43 18 33.748l-3.201-.013L18 28h-8Z" clip-rule="evenodd"/><defs><linearGradient id="a" x1="30.5" x2="41.96" y1="22" y2="44.459" gradientUnits="userSpaceOnUse"><stop stop-color="#FCB224"/><stop offset=".557" stop-color="#E47100"/></linearGradient><linearGradient id="b" x1="18.6" x2="22.905" y1="37.385" y2="46.159" gradientUnits="userSpaceOnUse"><stop stop-color="#FCB224"/><stop offset=".557" stop-color="#E47100"/></linearGradient><linearGradient id="d" x1="9.9" x2="16.358" y1="28.577" y2="41.739" gradientUnits="userSpaceOnUse"><stop stop-color="#FCB224"/><stop offset=".557" stop-color="#E47100"/></linearGradient><radialGradient id="c" cx="0" cy="0" r="1" gradientTransform="rotate(-134.75 25.785 6.485) scale(36.0726 86.7758)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#898989"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\tornado.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><mask id="a" width="37" height="36" x="7" y="3" maskUnits="userSpaceOnUse" style="mask-type:luminance"><path fill="#fff" fill-rule="evenodd" d="M21.01 39h5.49c0-1.47.43-2.84 1.16-4H19c0 1.64.79 3.09 2.01 4ZM44 3H7v4h33l4-4ZM21 31h13l4-4H21v4Zm-2.1-8H40c.87-1.16 1.5-2.52 1.8-4H14.9l4 4ZM8.67 11c.62 1.43 1.41 2.77 2.33 4h30.8c-.3-1.48-.93-2.84-1.8-4H8.67Z" clip-rule="evenodd"/></mask><g mask="url(#a)"><path fill="#8F8F8F" fill-rule="evenodd" d="M7 3h37l-4 4H7V3Zm14 28h13l4-4H21v4Zm.01 8h5.49c0-1.47.43-2.84 1.16-4H19c0 1.64.79 3.09 2.01 4ZM8.67 11c.62 1.43 1.41 2.77 2.33 4h30.8c-.3-1.48-.93-2.84-1.8-4H8.67ZM40 23H18.9l-4-4h26.9c-.3 1.48-.93 2.84-1.8 4Z" clip-rule="evenodd"/></g><mask id="b" width="37" height="36" x="7" y="3" maskUnits="userSpaceOnUse" style="mask-type:luminance"><path fill="#fff" fill-rule="evenodd" d="M21.01 39h5.49c0-1.47.43-2.84 1.16-4H19c0 1.64.79 3.09 2.01 4ZM44 3H7v4h33l4-4ZM21 31h13l4-4H21v4Zm-2.1-8H40c.87-1.16 1.5-2.52 1.8-4H14.9l4 4ZM8.67 11c.62 1.43 1.41 2.77 2.33 4h30.8c-.3-1.48-.93-2.84-1.8-4H8.67Z" clip-rule="evenodd"/></mask><g fill="#fff" fill-rule="evenodd" clip-rule="evenodd" mask="url(#b)" opacity=".2"><path d="M21 27.25h16.51L38 27H21v.25ZM41.68 19.25H15.4l-.5-.25h26.9l-.12.25ZM19 35l.03.25h8.34l.29-.25H19ZM8.67 11H40c.87 1.16 1.5 2.52 1.8 4l-.12-.25c-.33-1.29-.9-2.47-1.68-3.5H8.9L8.67 11ZM7 3v.25h36.5L44 3H7Z"/></g><mask id="c" width="37" height="36" x="7" y="3" maskUnits="userSpaceOnUse" style="mask-type:luminance"><path fill="#fff" fill-rule="evenodd" d="M21.01 39h5.49c0-1.47.43-2.84 1.16-4H19c0 1.64.79 3.09 2.01 4ZM44 3H7v4h33l4-4ZM21 31h13l4-4H21v4Zm-2.1-8H40c.87-1.16 1.5-2.52 1.8-4H14.9l4 4ZM8.67 11c.62 1.43 1.41 2.77 2.33 4h30.8c-.3-1.48-.93-2.84-1.8-4H8.67Z" clip-rule="evenodd"/></mask><g mask="url(#c)"><path fill="#8F8F8F" fill-rule="evenodd" d="m44 3-.5.25-3.5 3.5H7V7h33l4-4ZM26.5 38.75h-5.49a4.993 4.993 0 0 1-1.98-3.5L19 35c0 1.64.79 3.09 2.01 4h5.49c0-1.47.43-2.84 1.16-4l-.28.25a7.385 7.385 0 0 0-.88 3.5Zm-5.5-8h13l3.49-3.49L38 27l-4 4H21v-.25Zm20.68-11.5c-.33 1.28-.91 2.47-1.68 3.5H18.9l-3.5-3.5-.5-.25 4 4H40c.87-1.16 1.5-2.52 1.8-4l-.12.25ZM11 15c-.92-1.23-1.71-2.57-2.33-4l.23.25c.58 1.24 1.28 2.41 2.1 3.5h30.68l.12.25H11Z" clip-rule="evenodd"/></g><path fill="#DBDBDB" d="M38 45a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM10 45a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z"/><path fill="#BBB" fill-rule="evenodd" d="M39 45a7.5 7.5 0 0 0-15 0M9 45a7.5 7.5 0 0 1 15 0" clip-rule="evenodd"/></svg>
```

## `src\assets\icons\weather\tropical_storm_hurricane.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="#757575" fill-rule="evenodd" d="M24 39c-9.539 0-15.962-7.19-18.993-11.578a5.821 5.821 0 0 1-.024-6.636C8.003 16.336 14.436 9 24 9c9.565 0 15.996 7.337 19.017 11.786a5.821 5.821 0 0 1-.024 6.636C39.962 31.81 33.539 39 24 39Z" clip-rule="evenodd"/><path fill="#757575" stroke="#757575" d="M20.5 1.55a1 1 0 1 0 0 2c11.123 0 20.14 9.018 20.14 20.14a1 1 0 1 0 2 0c0-12.227-9.913-22.14-22.14-22.14ZM5.5 24.45a1 1 0 1 1 2 0c0 11.123 9.018 20.14 20.14 20.14a1 1 0 1 1 0 2c-12.227 0-22.14-9.912-22.14-22.14Z"/><path fill="#fff" d="M24 36c6.627 0 12-5.373 12-12s-5.373-12-12-12-12 5.373-12 12 5.373 12 12 12Z"/><path fill="#757575" stroke="#757575" d="M18.25 24a5.75 5.75 0 1 1 11.5 0 5.75 5.75 0 0 1-11.5 0ZM24 16.25a7.75 7.75 0 1 0 0 15.5 7.75 7.75 0 0 0 0-15.5Z"/></svg>
```

## `src\assets\icons\weather\very_cold.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><g clip-path="url(#a)"><path fill="#ABABAB" fill-rule="evenodd" d="M37 3a6.91 6.91 0 0 0-6.918 6.91v18.428c0 .158 0 .303.013.462C28.191 30.623 27 33.173 27 36.013 27 41.522 31.471 46 37 46c5.53 0 10-4.465 10-9.987 0-2.84-1.19-5.403-3.095-7.213.013-.159.013-.304.013-.462V9.909C43.931 6.091 40.823 3 37 3Z" clip-rule="evenodd"/><path fill="#fff" fill-rule="evenodd" d="M37 5.51a3.746 3.746 0 0 0-3.743 3.739v20.978a6.907 6.907 0 0 0-3.175 5.812A6.91 6.91 0 0 0 37 42.95a6.91 6.91 0 0 0 6.918-6.91c0-2.43-1.27-4.584-3.175-5.812V9.249C40.757 7.188 39.077 5.51 37 5.51Z" clip-rule="evenodd"/><path fill="#0B57D0" d="M37 32.948a3.746 3.746 0 0 1 3.743 3.739c0 2.06-1.68 3.738-3.743 3.738a3.746 3.746 0 0 1-3.743-3.738c0-2.061 1.68-3.739 3.743-3.739Z"/><path fill="#0B57D0" d="M37 22.96c.74 0 1.336.595 1.336 1.335v9.314c0 .74-.595 1.334-1.336 1.334-.74 0-1.336-.595-1.336-1.334v-9.314c.013-.726.608-1.334 1.336-1.334Z"/><path fill="#5E5E5E" d="M22.603 38.646v-7.341A6.979 6.979 0 0 0 28 24.507a6.965 6.965 0 0 0-5.397-6.798v-7.341l4.634-4.665.46-.464-.46-.463-1.29-1.299L25.486 3l-.461.464-3.976 4.002-3.988-3.989-.461-.464-.461.464.448.464-.461-.464-1.29 1.299-.461.463.46.464 4.635 4.665v7.327a6.963 6.963 0 0 0-2.12.875l-5.147-5.181V6.14H9.07v6.334H2.79v3.153h7.201l5.148 5.182a6.795 6.795 0 0 0-.87 2.12H8.307l-4.634-4.665-.46.464-.461-.464-1.29 1.299-.46.464.46.463 3.975 4.002-3.975 4.002.46.477-.46-.463-.46.463.46.464 1.29 1.299.46.463.461-.463 4.634-4.665h5.964c.17.769.474 1.484.882 2.134l-5.147 5.18H2.79V36.54h6.293V42.873h3.133V35.624l5.134-5.18c.645.41 1.356.701 2.12.887v7.315l-4.634 4.664-.461.464.46.464 1.29 1.298.462.464.46-.464 3.976-4.002 3.976 4.002.46.464.461-.464 1.29-1.298.461-.464-.46-.464-4.608-4.664ZM21.14 28.363h-.21c-2.054-.053-3.713-1.75-3.726-3.83v-.04c.014-2.12 1.725-3.842 3.831-3.842 2.12 0 3.831 1.722 3.831 3.856a3.853 3.853 0 0 1-3.726 3.856Z"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h48v48H0z"/></clipPath></defs></svg>
```

## `src\assets\icons\weather\very_hot.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="#ABABAB" fill-rule="evenodd" d="M35.577 4a6.5 6.5 0 0 0-6.5 6.5v19.358A9.971 9.971 0 0 0 26 37.076c0 5.523 4.477 10 10 10s10-4.477 10-10a9.97 9.97 0 0 0-3.077-7.215V10.5a6.5 6.5 0 0 0-6.5-6.5h-.846Z" clip-rule="evenodd"/><path fill="#fff" fill-rule="evenodd" d="M36.001 6.513a3.75 3.75 0 0 0-3.75 3.75V31.27a6.923 6.923 0 1 0 7.5 0V10.262a3.75 3.75 0 0 0-3.75-3.75Z" clip-rule="evenodd"/><rect width="7.5" height="7.5" x="32.251" y="34.003" fill="#EA4335" rx="3.75"/><rect width="2.667" height="24" x="34.667" y="12" fill="#EA4335" rx="1.333"/><path fill="url(#a)" fill-rule="evenodd" d="M24.903 44.17a7.92 7.92 0 0 1-8.983-.996 7.918 7.918 0 0 0-4.67-1.934 7.918 7.918 0 0 1-7.363-7.363 7.919 7.919 0 0 0-1.935-4.67 7.918 7.918 0 0 1 0-10.413 7.919 7.919 0 0 0 1.935-4.67 7.918 7.918 0 0 1 7.363-7.363 7.919 7.919 0 0 0 4.67-1.934 7.918 7.918 0 0 1 10.413 0c.212.184.432.357.66.517a9.186 9.186 0 0 0-.779 3.718V27.62c-2.214 3.414-3.088 5.893-3.088 10.031 0 2.395.599 4.628 1.777 6.519Z" clip-rule="evenodd"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(130.956 15.583 12.847) scale(35.0892 47.2165)" gradientUnits="userSpaceOnUse"><stop offset=".064" stop-color="#FFD323"/><stop offset=".62" stop-color="#EA6A16"/><stop offset="1" stop-color="#EA4335"/></radialGradient></defs></svg>
```

## `src\assets\icons\weather\windy_breezy.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="#8F8F8F" d="M18 28H5v4h13c1.1 0 2 .9 2 2s-.9 2-2 2h-2v4h2c3.31 0 6-2.69 6-6s-2.69-6-6-6Z"/><path fill="#8F8F8F" d="M37 22H5v4h32c1.1 0 2 .9 2 2s-.9 2-2 2h-2v4h2c3.31 0 6-2.69 6-6s-2.69-6-6-6ZM32 14c0-3.31-2.69-6-6-6h-2v4h2c1.1 0 2 .9 2 2s-.9 2-2 2H5v4h21c3.31 0 6-2.69 6-6Z"/></svg>
```

## `src\assets\icons\weather\wintry_mix_rain_snow.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path fill="url(#a)" fill-opacity=".95" fill-rule="evenodd" d="M47 16.5c0 8.358-6.662 15.172-15 15.488V32H11v-.002l-.143.001C5.413 31.999 1 27.616 1 22.209c0-5.406 4.413-9.788 9.857-9.788 1.89 0 3.655.527 5.154 1.443C17.271 6.559 23.68 1 31.393 1 40.013 1 47 7.94 47 16.5Z" clip-rule="evenodd"/><path fill="#5E5E5E" fill-rule="evenodd" d="M19.13 41.392V47h1.74v-5.609l5.26 2.805.87-1.392L21.74 40 27 37.196l-.87-1.392-5.26 2.805V33h-1.74v5.609l-5.26-2.805-.87 1.392L18.26 40 13 42.804l.87 1.392 5.26-2.804Z" clip-rule="evenodd"/><path fill="#5E5E5E" d="M19.13 41.392h.15v-.25l-.22.117.07.133Zm0 5.608h-.15v.15h.15V47Zm1.74 0v.15h.15V47h-.15Zm0-5.609.07-.132-.22-.118v.25h.15Zm5.26 2.805-.07.132.123.066.074-.119-.127-.08Zm.87-1.392.127.08.085-.136-.141-.076-.071.132ZM21.74 40l-.07-.132-.249.132.248.133.07-.133ZM27 37.196l.07.132.142-.076-.085-.136-.127.08Zm-.87-1.392.127-.08-.074-.118-.123.066.07.132Zm-5.26 2.805h-.15v.25l.22-.118-.07-.132Zm0-5.609h.15v-.15h-.15V33Zm-1.74 0v-.15h-.15V33h.15Zm0 5.609-.07.132.22.118v-.25h-.15Zm-5.26-2.805.07-.132-.123-.066-.074.119.127.08ZM13 37.196l-.127-.08-.085.136.141.076.071-.132ZM18.26 40l.07.133.249-.133-.248-.132-.07.132ZM13 42.804l-.07-.132-.142.076.085.136.127-.08Zm.87 1.392-.127.08.074.118.123-.066-.07-.132Zm5.11-2.804V47h.3v-5.608h-.3Zm.15 5.758h1.74v-.3h-1.74v.3Zm1.89-.15v-5.609h-.3V47h.3Zm-.22-5.476 5.26 2.804.14-.265-5.26-2.804-.14.265Zm5.457 2.751.87-1.391-.254-.16-.87 1.392.254.16Zm.814-1.603-5.26-2.804-.142.264 5.26 2.805.142-.265Zm-.142-5.609-5.26 2.805.141.264 5.26-2.804-.14-.265Zm-.926-1.179.87 1.391.254-.159-.87-1.391-.254.159Zm-5.063 2.857 5.26-2.804-.14-.265-5.26 2.805.14.264Zm.08-.132V33h-.3v5.609h.3Zm-.15-5.759h-1.74v.3h1.74v-.3Zm-1.89.15v5.609h.3V33h-.3Zm.22 5.476-5.26-2.804-.14.265 5.26 2.804.14-.265Zm-5.457-2.751-.87 1.391.254.16.87-1.392-.254-.16Zm-.814 1.603 5.26 2.804.142-.264-5.26-2.805-.142.265Zm.142 5.609 5.26-2.804-.141-.265-5.26 2.804.14.265Zm.926 1.18-.87-1.392-.254.159.87 1.391.254-.159Zm5.062-2.858-5.26 2.804.142.265 5.26-2.804-.142-.265Z"/><path fill="#474747" d="m37 35 5.657 5.656L37 46.313l-5.657-5.657z"/><path fill="#0B57D0" d="m37 19-4.243 4.1a5.663 5.663 0 0 0 0 8.201c2.344 2.265 6.143 2.265 8.486 0a5.663 5.663 0 0 0 0-8.2l-.038-.036L37 19Z"/><defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="rotate(-134.751 25.785 6.485) scale(36.0727 86.7761)" gradientUnits="userSpaceOnUse"><stop offset=".298" stop-color="#B4B4B4"/><stop offset="1" stop-color="#E3E3E3"/></radialGradient></defs></svg>
```

## `src\assets\widget-bg\00-neutral\00-neutral-fallback.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-beach-reading.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-beach-sandcastle.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-beach-sunscreen.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-citypark-sunbathing.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-citypark-sunbathing_c.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-citypark-sunbathing_f.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-creek-swimming.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-field-kite.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-field-kite_c.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-field-kite_f.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-hills-sunbathing.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-home-laundry.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-home-laundry_c.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-home-laundry_f.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-orchard-picking.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\01-sunny\01-sunny-rooftop-pinacolada.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\02-mostly-sunny\02-mostly-sunny-beach-reading.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\02-mostly-sunny\02-mostly-sunny-beach-sandcastle.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\02-mostly-sunny\02-mostly-sunny-beach-sunscreen.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\02-mostly-sunny\02-mostly-sunny-citypark-picnic.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\02-mostly-sunny\02-mostly-sunny-creek-swimming.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\02-mostly-sunny\02-mostly-sunny-field-kite.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\02-mostly-sunny\02-mostly-sunny-hills-sunbathing.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\02-mostly-sunny\02-mostly-sunny-home-laundry.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\02-mostly-sunny\02-mostly-sunny-orchard-picking.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\02-mostly-sunny\02-mostly-sunny-rooftop-pinacolada.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-beach-shells.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-citypark-ukelele.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-citypark-ukelele_c.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-citypark-ukelele_f.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-creek-feet.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-field-biking.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-field-biking_c.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-field-biking_f.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-field-hiking.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-field-hiking_c.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-field-hiking_f.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-hills-painting.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-hills-reading.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-home-flowers.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-orchard-butterflies.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-orchard-butterflies_c.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-orchard-butterflies_f.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\03-partly-cloudy-day\03-partly-cloudy-day-orchard-treeswing.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-beach-shells.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-citypark-ukelele.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-creek-feet.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-field-biking.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-field-hiking.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-hills-painting.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-hills-painting_c.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-hills-painting_f.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-hills-reading.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-home-flowers.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-home-flowers_c.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-home-flowers_f.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-orchard-butterflies.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-orchard-treeswing.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-orchard-treeswing_c.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\04-mostly-cloudy-day\04-mostly-cloudy-day-orchard-treeswing_f.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\05-clear\05-clear-creek-stars.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\05-clear\05-clear-field-lanterns.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\05-clear\05-clear-hills-camping.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\05-clear\05-clear-hills-telescope.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\05-clear\05-clear-home-lounging.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\05-clear\05-clear-orchard-fireflies.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\06-mostly-clear\06-mostly-clear-creek-stars.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\06-mostly-clear\06-mostly-clear-field-lanterns.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\06-mostly-clear\06-mostly-clear-hills-camping.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\06-mostly-clear\06-mostly-clear-hills-telescope.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\06-mostly-clear\06-mostly-clear-home-lounging.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\06-mostly-clear\06-mostly-clear-orchard-fireflies.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\07-partly-cloudy-night\07-partly-cloudy-night-creek-fireflies.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\07-partly-cloudy-night\07-partly-cloudy-night-field-fireflies.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\07-partly-cloudy-night\07-partly-cloudy-night-hills-smores.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\07-partly-cloudy-night\07-partly-cloudy-night-home-inside.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\07-partly-cloudy-night\07-partly-cloudy-night-orchard-eating.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\08-mostly-cloudy-night\08-mostly-cloudy-night-creek-fireflies.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\08-mostly-cloudy-night\08-mostly-cloudy-night-field-fireflies.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\08-mostly-cloudy-night\08-mostly-cloudy-night-hills-smores.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\08-mostly-cloudy-night\08-mostly-cloudy-night-home-inside.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\08-mostly-cloudy-night\08-mostly-cloudy-night-orchard-eating.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\09-cloudy\09-cloudy-hills-coffee.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\09-cloudy\09-cloudy-home-flowers.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\09-cloudy\09-cloudy-orchard-watching.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\10-drizzle\10-drizzle-creek-leaf.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\10-drizzle\10-drizzle-field-leaf.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\10-drizzle\10-drizzle-hills-umbrella.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\10-drizzle\10-drizzle-home-laundry.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\10-drizzle\10-drizzle-orchard-reading.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\11-rain\11-rain-creek-leaf.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\11-rain\11-rain-hills-umbrella.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\11-rain\11-rain-home-inside.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\11-rain\11-rain-home-laundry.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\11-rain\11-shower-rain-field-leaf.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\12-heavy-rain\12-heavy-rain-busstop-umbrella.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\12-heavy-rain\12-heavy-rain-cafe-sitting-singing.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\12-heavy-rain\12-heavy-rain-creek-leaf.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\13-flurries\13-flurries-citypark-snowman.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\13-flurries\13-flurries-creek-iceskating.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\15-snow-showers-snow\15-snow-showers-snow-citypark-snowman.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\15-snow-showers-snow\15-snow-showers-snow-creek-iceskating.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\15-snow-showers-snow\15-snow-showers-snow-home-shoveling.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\16-blowing-snow\16-blowing-snow-field-snowman.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\17-heavy-snow-blizzard\17-heavy-snow-blizzard-home-inside.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\17-heavy-snow-blizzard\17-heavy-snow-blizzard-home-shoveling.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\19-mixed-rain-hail-rain-sleet\19-mixed-rain-hail-rain-sleet-busstop-waiting.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\19-mixed-rain-hail-rain-sleet\19-mixed-rain-hail-rain-sleet-cafe-entering.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\20-rain-snow-wintry-mix\20-rain-snow-wintry-mix-citypark-snowman.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\22-iso-thunderstorms\22-iso-thunderstorms-busstop-newspaper.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\22-iso-thunderstorms\22-iso-thunderstorms-cafe-looking-outside.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\22-iso-thunderstorms\22-iso-thunderstorms-home-inside.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\23-scattered-thunderstorms\23-scattered-thunderstorms-busstop-coffee.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\23-scattered-thunderstorms\23-scattered-thunderstorms-busstop-newspaper.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\23-scattered-thunderstorms\23-scattered-thunderstorms-cafe-looking-outside.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\23-scattered-thunderstorms\23-scattered-thunderstorms-home-inside.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\24-strong-thunderstorms\24-strong-thunderstorms-busstop-coffee.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\24-strong-thunderstorms\24-strong-thunderstorms-busstop-newspaper.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\24-strong-thunderstorms\24-strong-thunderstorms-cafe-looking-outside.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\24-strong-thunderstorms\24-strong-thunderstorms-home-inside.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\25-breezy-windy\25-breezy-windy-creek-pinwheel.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\25-breezy-windy\25-breezy-windy-home-laundry.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\26-haze-fog-dust-smoke\26-haze-fog-dust-smoke-bridge.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\26-haze-fog-dust-smoke\26-haze-fog-dust-smoke-busstop-waiting.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\26-haze-fog-dust-smoke\26-haze-fog-dust-smoke-field-lantern.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\26-haze-fog-dust-smoke\26-haze-fog-dust-smoke-fruit-stand.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\26-haze-fog-dust-smoke\26-haze-fog-dust-smoke-hills-cocoa.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\26-haze-fog-dust-smoke\26-haze-fog-dust-smoke-mountain.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\26-haze-fog-dust-smoke\26-haze-fog-dust-smoke-pier.png`

> ⚠️ Skipped: binary file

## `src\assets\widget-bg\26-haze-fog-dust-smoke\26-haze-fog-dust-smoke-rooftop.png`

> ⚠️ Skipped: binary file

## `src\components\HourlyBar\HourlyBar.css`

```css
.hourly-bar {
  width: 100%;
  max-width: 800px;
  background-color: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  padding: 12px 8px;
  box-sizing: border-box;
  overflow-x: auto;
  scrollbar-width: none;
}

.hourly-bar::-webkit-scrollbar {
  display: none;
}

.hourly-bar__list {
  display: flex;
  gap: 0;
  width: max-content;
}

.hourly-bar__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  transition: background 0.15s;
  min-width: 72px;
}

.hourly-bar__item:hover {
  background-color: var(--color-accent);
}

.hourly-bar__temp {
  font-family: var(--font-body);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-text-primary);
}

.hourly-bar__precip {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: #4fc3f7;
  height: 18px;
  line-height: 18px;
}

.hourly-bar__precip-placeholder {
  height: 18px;
}

.hourly-bar__icon {
  width: 44px;
  height: 44px;
  object-fit: contain;
}

.hourly-bar__time {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
}
```

## `src\components\HourlyBar\HourlyBar.jsx`

```javascriptreact
import "./HourlyBar.css";
import { getWeatherAssets } from "../main-card/weatherAssets";

export default function HourlyBar({ hourly }) {
  if (!hourly?.length) return null;

  const slots = hourly.slice(0, 24);

  const fmtTime = (unix) => {
    const d = new Date(unix * 1000);
    const h = d.getHours();
    const suffix = h >= 12 ? "PM" : "AM";
    const display = h % 12 || 12;
    return `${display} ${suffix}`;
  };

  const isDay = (unix) => {
    const h = new Date(unix * 1000).getHours();
    return h >= 6 && h < 20;
  };

  return (
    <div className="hourly-bar">
      <div className="hourly-bar__list">
        {slots.map((slot, i) => {
          const { icon } = getWeatherAssets(slot.weather[0].id, isDay(slot.dt));
          const precip = slot.pop != null ? Math.round(slot.pop * 100) : 0;

          return (
            <div key={slot.dt} className="hourly-bar__item">
              <span className="hourly-bar__temp">{Math.round(slot.temp)}°</span>
              {precip > 0 ? (
                <span className="hourly-bar__precip">{precip}%</span>
              ) : (
                <div className="hourly-bar__precip-placeholder" />
              )}
              <img
                src={icon}
                alt={slot.weather[0].description}
                className="hourly-bar__icon"
              />
              <span className="hourly-bar__time">{i === 0 ? "Now" : fmtTime(slot.dt)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

## `src\components\HourlyBar\index.js`

```javascript
export { default } from "./HourlyBar";
```

## `src\components\main-card\index.js`

```javascript
export { default } from "./MainCard";
```

## `src\components\main-card\MainCard.css`

```css
/* ─── Main Card ─────────────────────────────────────────────── */
.main-card {
  position: relative;
  width: 100%;
  max-width: 800px;
  aspect-ratio: 22 / 8;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

/* ─── Overlay ───────────────────────────────────────────────── */
.main-card__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,.1), rgba(0,0,0,.35));
}

/* ─── Content ───────────────────────────────────────────────── */
.main-card__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  width: 100%;
  height: 100%;
  padding: 20px 24px;
  box-sizing: border-box;
  color: #fff;
}

/* ─── "Now" label ───────────────────────────────────────────── */
.main-card__now {
  font-size: 1rem;
  font-weight: 500;
  color: rgba(255,255,255,.9);
  margin-left: 3px;
}

/* ─── Body ──────────────────────────────────────────────────── */
.main-card__body {
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  padding-top: 10px;
}

/* ─── Left col ──────────────────────────────────────────────── */
.main-card__left {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 6px;
}

.main-card__temp-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: -7px;
  margin-left: 8px;
}

.main-card__temp {
  font-family: var(--font-display);
  font-size: 6rem;
  font-weight: 500;
  line-height: 1;
}

.main-card__icon {
  width: 72px;
  height: 72px;
  object-fit: contain;
  margin-right: 5;
}

.main-card__minmax {
    margin-left: 3px;
  display: flex;
  gap: 8px;
  font-size: 1rem;
  color: rgba(255,255,255,.8);
}

/* ─── Right col ─────────────────────────────────────────────── */
.main-card__right {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-end;
  gap: 4px;
}

.main-card__description {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 500;
  text-transform: capitalize;
  color: rgba(255,255,255,.95);
}

.main-card__feels {
  margin: 0;
  font-size: 0.95rem;
  color: rgba(255,255,255,.75);
}
```

## `src\components\main-card\MainCard.jsx`

```javascriptreact
import "./MainCard.css";
import { getWeatherAssets } from "./weatherAssets";

const fmt = (val) => Math.round(val);

export default function MainCard({ weather }) {
  const { name, sys, main, weather: conditions } = weather;
  const condition = conditions[0];

  const now = Math.floor(Date.now() / 1000);
  const isDay = now > sys.sunrise && now < sys.sunset;
  const { icon, background } = getWeatherAssets(condition.id, isDay);

  return (
    <div className="main-card" style={{ backgroundImage: `url(${background})` }}>
      <div className="main-card__overlay" aria-hidden="true" />

      <div className="main-card__content">

        <span className="main-card__now">Now</span>

        <div className="main-card__body">
          {/* LEFT: temp + icon + h/l */}
          <div className="main-card__left">
            <div className="main-card__temp-row">
              <span className="main-card__temp">{fmt(main.temp)}°</span>
              <img
                src={icon}
                alt={condition.description}
                className="main-card__icon"
                width={80}
                height={80}
              />
            </div>
            <div className="main-card__minmax">
              <span>High: {fmt(main.temp_max)}°</span>
              <span>·</span>
              <span>Low: {fmt(main.temp_min)}°</span>
            </div>
          </div>

          {/* RIGHT: condition + feels like */}
          <div className="main-card__right">
            <p className="main-card__description">{condition.description}</p>
            <p className="main-card__feels">Feels like {fmt(main.feels_like)}°</p>
          </div>
        </div>

      </div>
    </div>
  );
}
```

## `src\components\main-card\weatherAssets.js`

```javascript
// Weather icons
import clearDay        from "../../assets/icons/weather/clear_day.svg";
import clearNight      from "../../assets/icons/weather/clear_night.svg";
import partlyCloudyDay from "../../assets/icons/weather/partly_cloudy_day.svg";
import partlyCloudyNight from "../../assets/icons/weather/partly_cloudy_night.svg";
import mostlyCloudyDay from "../../assets/icons/weather/mostly_cloudy_day.svg";
import mostlyCloudyNight from "../../assets/icons/weather/mostly_cloudy_night.svg";
import cloudy          from "../../assets/icons/weather/cloudy.svg";
import drizzle         from "../../assets/icons/weather/drizzle.svg";
import showersRain     from "../../assets/icons/weather/showers_rain.svg";
import heavyRain       from "../../assets/icons/weather/heavy_rain.svg";
import isolatedTstorms from "../../assets/icons/weather/isolated_tstorms.svg";
import strongTstorms   from "../../assets/icons/weather/strong_tstorms.svg";
import heavySnow       from "../../assets/icons/weather/heavy_snow.svg";
import snowShowersSnow from "../../assets/icons/weather/snow_showers_snow.svg";
import sleetHail       from "../../assets/icons/weather/sleet_hail.svg";
import hazeFogDust     from "../../assets/icons/weather/haze_fog_dust_smoke.svg";
import windyBreezy     from "../../assets/icons/weather/windy_breezy.svg";

// Backgrounds
import sunnyCitypark   from "../../assets/widget-bg/01-sunny/01-sunny-citypark-sunbathing.png";
import sunnyField      from "../../assets/widget-bg/01-sunny/01-sunny-field-kite.png";
import clearCreek      from "../../assets/widget-bg/05-clear/05-clear-creek-stars.png";
import clearHills      from "../../assets/widget-bg/05-clear/05-clear-hills-camping.png";
import partlyCloudyDayField from "../../assets/widget-bg/03-partly-cloudy-day/03-partly-cloudy-day-field-biking.png";
import partlyCloudyNightOrchard from "../../assets/widget-bg/07-partly-cloudy-night/07-partly-cloudy-night-orchard-eating.png";
import mostlyCloudyDayHills from "../../assets/widget-bg/04-mostly-cloudy-day/04-mostly-cloudy-day-hills-painting.png";
import mostlyCloudyNightHome from "../../assets/widget-bg/08-mostly-cloudy-night/08-mostly-cloudy-night-home-inside.png";
import cloudyHills     from "../../assets/widget-bg/09-cloudy/09-cloudy-hills-coffee.png";
import drizzleHills    from "../../assets/widget-bg/10-drizzle/10-drizzle-hills-umbrella.png";
import rainHome        from "../../assets/widget-bg/11-rain/11-rain-home-inside.png";
import heavyRainCafe   from "../../assets/widget-bg/12-heavy-rain/12-heavy-rain-cafe-sitting-singing.png";
import isoTstormsHome  from "../../assets/widget-bg/22-iso-thunderstorms/22-iso-thunderstorms-home-inside.png";
import strongTstormsCafe from "../../assets/widget-bg/24-strong-thunderstorms/24-strong-thunderstorms-cafe-looking-outside.png";
import snowHome        from "../../assets/widget-bg/15-snow-showers-snow/15-snow-showers-snow-home-shoveling.png";
import blizzardHome    from "../../assets/widget-bg/17-heavy-snow-blizzard/17-heavy-snow-blizzard-home-inside.png";
import sleetBusstop    from "../../assets/widget-bg/19-mixed-rain-hail-rain-sleet/19-mixed-rain-hail-rain-sleet-busstop-waiting.png";
import hazeBridge      from "../../assets/widget-bg/26-haze-fog-dust-smoke/26-haze-fog-dust-smoke-bridge.png";
import breezyHome      from "../../assets/widget-bg/25-breezy-windy/25-breezy-windy-home-laundry.png";
import neutral         from "../../assets/widget-bg/00-neutral/00-neutral-fallback.png";

export function getWeatherAssets(conditionId, isDay) {
  // Thunderstorm: 200–232
  if (conditionId >= 200 && conditionId <= 202) {
    return { icon: isolatedTstorms, background: isoTstormsHome };
  }
  if (conditionId >= 210 && conditionId <= 232) {
    return { icon: strongTstorms, background: strongTstormsCafe };
  }

  // Drizzle: 300–321
  if (conditionId >= 300 && conditionId <= 321) {
    return { icon: drizzle, background: drizzleHills };
  }

  // Rain: 500–531
  if (conditionId === 500 || conditionId === 501) {
    return { icon: showersRain, background: rainHome };
  }
  if (conditionId >= 502 && conditionId <= 531) {
    return { icon: heavyRain, background: heavyRainCafe };
  }

  // Snow: 600–622
  if (conditionId >= 600 && conditionId <= 613) {
    return { icon: snowShowersSnow, background: snowHome };
  }
  if (conditionId >= 615 && conditionId <= 622) {
    return { icon: heavySnow, background: blizzardHome };
  }

  // Sleet / hail: 611–613 handled above, ice pellets
  if (conditionId === 611 || conditionId === 612) {
    return { icon: sleetHail, background: sleetBusstop };
  }

  // Atmosphere: 700–781
  if (conditionId >= 700 && conditionId <= 781) {
    return { icon: hazeFogDust, background: hazeBridge };
  }

  // Wind: 771, 781
  if (conditionId === 771 || conditionId === 781) {
    return { icon: windyBreezy, background: breezyHome };
  }

  // Clear: 800
  if (conditionId === 800) {
    return isDay
      ? { icon: clearDay,   background: sunnyCitypark }
      : { icon: clearNight, background: clearCreek };
  }

  // Clouds: 801–804
  if (conditionId === 801) {
    return isDay
      ? { icon: partlyCloudyDay,   background: partlyCloudyDayField }
      : { icon: partlyCloudyNight, background: partlyCloudyNightOrchard };
  }
  if (conditionId === 802) {
    return isDay
      ? { icon: mostlyCloudyDay,   background: mostlyCloudyDayHills }
      : { icon: mostlyCloudyNight, background: mostlyCloudyNightHome };
  }
  if (conditionId >= 803) {
    return { icon: cloudy, background: cloudyHills };
  }

  return { icon: clearDay, background: neutral };
}
```

## `src\components\Navbar\index.js`

```javascript
export { default } from "./Navbar"
```

## `src\components\Navbar\Navbar.css`

```css
.navbar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 8px 16px;
  background-color: var(--color-bg-secondary);
  position: sticky;
  top: 0;
  z-index: 100;
  height: 64px;
}

/* ── Left ────────────────────────────────────────────── */
.navbar__left {
  display: flex;
  align-items: center;
  gap: 4px;
  justify-content: flex-start;
}

.home-button {
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: var(--radius-full);
  flex-shrink: 0;
  transition: background 0.2s;
}

.home-button:hover {
  background-color: rgba(255, 255, 255, 0.08);
}

.home-button img {
  width: 28px;
  height: 28px;
}

.home-button h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 500;
  color: var(--color-text-primary);
  letter-spacing: -0.3px;
}

/* ── Menu toggle ─────────────────────────────────────── */
.menu-toggle-icon {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.2s;
}

.menu-toggle-icon:hover {
  background-color: rgba(255, 255, 255, 0.08);
}

.menu-toggle-icon img {
  width: 24px;
  height: 24px;
}

/* ── Search ──────────────────────────────────────────── */
.search-wrapper {
  position: relative;
  width: 560px;
}

.search-input {
  width: 100%;
  height: 44px;
  padding: 0 20px;
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border);
  background-color: var(--color-accent);
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-size: var(--text-md);
  outline: none;
  transition: border-color 0.2s, background 0.2s;
  box-sizing: border-box;
}

.search-input::placeholder {
  color: var(--color-text-tertiary);
}

.search-input:focus {
  border-color: rgba(255, 255, 255, 0.3);
  background-color: var(--color-accent-hover);
}

/* ── Suggestions dropdown ────────────────────────────── */
.suggestions-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background-color: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  list-style: none;
  margin: 0;
  padding: 6px 0;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  z-index: 200;
  overflow: hidden;
}

.suggestions-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 20px;
  cursor: pointer;
  transition: background 0.15s;
}

.suggestions-item:hover {
  background-color: var(--color-accent);
}

.suggestions-city {
  font-size: var(--text-md);
  color: var(--color-text-primary);
  font-family: var(--font-body);
}

.suggestions-meta {
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
}

.suggestions-loading {
  padding: 10px 20px;
  color: var(--color-text-tertiary);
  font-size: var(--text-sm);
  list-style: none;
}

/* ── Side menu overlay ───────────────────────────────── */
.sidemenu-overlay {
  position: fixed;
  inset: 0;
  z-index: 150;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

/* ── Side menu ───────────────────────────────────────── */
.sidemenu {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 280px;
  background-color: var(--color-bg-secondary);
  z-index: 200;
  display: flex;
  flex-direction: column;
  transform: translateX(-100%);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.4);
}

.sidemenu--open {
  transform: translateX(0);
}

.sidemenu__header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 24px;
  height: 64px;
  border-bottom: 1px solid var(--color-border);
}

.sidemenu__logo {
  width: 28px;
  height: 28px;
}

.sidemenu__title {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 500;
  color: var(--color-text-primary);
}

.sidemenu__nav {
  display: flex;
  flex-direction: column;
  padding: 12px 0;
}

.sidemenu__item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 24px;
  color: var(--color-text-primary);
  text-decoration: none;
  font-family: var(--font-body);
  font-size: var(--text-md);
  border-radius: var(--radius-full);
  margin: 2px 12px;
  transition: background 0.15s;
}

.sidemenu__item:hover {
  background-color: var(--color-accent);
}

.sidemenu__item img {
  width: 22px;
  height: 22px;
  opacity: 0.85;
}
```

## `src\components\Navbar\Navbar.jsx`

```javascriptreact
import "./Navbar.css";
import Logo from "../../assets/icons/brand/logo.svg";
import MenuIcon from "../../assets/icons/ui/menu.svg";
import { useState, useEffect, useRef } from "react";
import { fetchSuggestions } from "../../services/weatherApi";
import ToggleMenu from "../toggle-menu/ToggleMenu";

export default function Navbar({ onCitySelect }) {
  const [isOpen, setIsOpen]           = useState(false);
  const [query, setQuery]             = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading]     = useState(false);
  const dropdownRef                   = useRef(null);

  const visibleSuggestions = query.trim().length < 2 ? [] : suggestions;

  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    const timeout = setTimeout(async () => {
      setIsLoading(true);
      try {
        const data = await fetchSuggestions(query);
        setSuggestions(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }, 350);
    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setSuggestions([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (city) => {
    setQuery(city.name);
    setSuggestions([]);
    onCitySelect(city);
  };

  return (
    <>
      <ToggleMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
      <nav className="navbar">
        <div className="navbar__left">
          <button className="menu-toggle-icon" onClick={() => setIsOpen(!isOpen)}>
            <img src={MenuIcon} alt="Toggle menu" />
          </button>
          <button className="home-button">
            <img src={Logo} alt="Logo" />
            <h3>Weather</h3>
          </button>
        </div>

        <div className="search-wrapper" ref={dropdownRef}>
          <input
            type="text"
            className="search-input"
            placeholder="Search city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {(visibleSuggestions.length > 0 || isLoading) && (
            <ul className="suggestions-dropdown">
              {isLoading && <li className="suggestions-loading">Loading...</li>}
              {visibleSuggestions.map((city) => (
                <li
                  key={`${city.name}-${city.country}`}
                  className="suggestions-item"
                  onMouseDown={() => handleSelect(city)}
                >
                  <span className="suggestions-city">{city.name}</span>
                  <span className="suggestions-meta">
                    {city.state ? `${city.state}, ` : ""}{city.country}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>
    </>
  );
}
```

## `src\components\toggle-menu\index.js`

```javascript
export { default } from "./ToggleMenu";
```

## `src\components\toggle-menu\ToggleMenu.css`

```css
/* ── Side menu overlay ───────────────────────────────── */
.sidemenu-overlay {
  position: fixed;
  inset: 0;
  z-index: 98;
  animation: fadeIn 0.2s ease;
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

/* ── Side menu ───────────────────────────────────────── */
.sidemenu {
  position: fixed;
  top: 64px;
  left: 0;
  height: calc(100vh - 64px);
  width: 280px;
  background-color: var(--color-bg-secondary);
  z-index: 99;
  display: flex;
  flex-direction: column;
  transform: translateX(-100%);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.4);
}
.sidemenu--open {
  transform: translateX(0);
}

/* ── Nav ─────────────────────────────────────────────── */
.sidemenu__nav {
  display: flex;
  flex-direction: column;
  padding: 12px 0;
}
.sidemenu__item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 24px;
  color: var(--color-text-primary);
  text-decoration: none;
  font-family: var(--font-body);
  font-size: var(--text-md);
  border-radius: var(--radius-full);
  margin: 2px 12px;
  transition: background 0.15s;
}
.sidemenu__item:hover {
  background-color: var(--color-accent);
}
.sidemenu__item img {
  width: 22px;
  height: 22px;
  opacity: 0.85;
}

/* ── Footer ──────────────────────────────────────────── */
.sidemenu__footer {
  margin-top: auto;
  padding: 12px;
}
.sidemenu__location-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 12px;
  border-radius: var(--radius-full);
}
.sidemenu__location-left {
  display: flex;
  align-items: center;
  gap: 16px;
}
.sidemenu__location-left > img {
  width: 22px;
  height: 22px;
  opacity: 0.85;
  flex-shrink: 0;
}
.sidemenu__location-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.sidemenu__location-city {
  font-family: var(--font-body);
  font-size: var(--text-md);
  font-weight: 600;
  color: var(--color-text-primary);
  line-height: 1.2;
}
.sidemenu__location-zip {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--color-text-secondary, rgba(255, 255, 255, 0.5));
  line-height: 1.2;
}
.sidemenu__location-placeholder {
  font-family: var(--font-body);
  font-size: var(--text-md);
  color: var(--color-text-primary);
}

/* ── Refresh button ──────────────────────────────────── */
.sidemenu__refresh-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px;
  border-radius: 50%;
  transition: background 0.15s;
  flex-shrink: 0;
}
.sidemenu__refresh-btn:hover {
  background-color: var(--color-accent);
}
.sidemenu__refresh-btn img {
  width: 18px;
  height: 18px;
  opacity: 0.6;
}
.sidemenu__refresh-btn--spinning img {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
```

## `src\components\toggle-menu\ToggleMenu.jsx`

```javascriptreact
import "./ToggleMenu.css";
import HomeIcon from "../../assets/icons/ui/home.svg";
import CalendarIcon from "../../assets/icons/ui/calendar.svg";
import RadarIcon from "../../assets/icons/ui/radar.svg";
import NewsIcon from "../../assets/icons/ui/news.svg";
import PinIcon from "../../assets/icons/ui/pin.svg";
import { useRef, useEffect, useState, useCallback } from "react";

export default function ToggleMenu({ isOpen, onClose, onCitySelect }) {
  const menuRef = useRef(null);
  const onCitySelectRef = useRef(onCitySelect);
  const [isLocating, setIsLocating] = useState(false);
  const [locationInfo, setLocationInfo] = useState(null);
  const [locationError, setLocationError] = useState(false);

  useEffect(() => {
    onCitySelectRef.current = onCitySelect;
  }, [onCitySelect]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  useEffect(() => {
    if (!navigator.geolocation) return;

    const controller = new AbortController();

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        setIsLocating(true);
        setLocationError(false);
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${coords.latitude}&lon=${coords.longitude}&format=json`,
            { signal: controller.signal }
          );
          const data = await res.json();
          const city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            "Unknown";
          const country = data.address.country_code?.toUpperCase();
          const postcode = data.address.postcode || null;
          setLocationInfo({ city, country, postcode });
          onCitySelectRef.current?.({
            name: city,
            country,
            lat: coords.latitude,
            lon: coords.longitude,
          });
        } catch (err) {
          if (err.name !== "AbortError") {
            console.error(err);
            setLocationError(true);
          }
        } finally {
          setIsLocating(false);
        }
      },
      (err) => {
        console.error(err);
        setLocationError(true);
      }
    );

    return () => controller.abort();
  }, []);

  const getLocation = useCallback(() => {
    if (!navigator.geolocation || isLocating) return;

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        setIsLocating(true);
        setLocationError(false);
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${coords.latitude}&lon=${coords.longitude}&format=json`
          );
          const data = await res.json();
          const city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            "Unknown";
          const country = data.address.country_code?.toUpperCase();
          const postcode = data.address.postcode || null;
          setLocationInfo({ city, country, postcode });
          onCitySelectRef.current?.({
            name: city,
            country,
            lat: coords.latitude,
            lon: coords.longitude,
          });
        } catch (err) {
          console.error(err);
          setLocationError(true);
        } finally {
          setIsLocating(false);
        }
      },
      (err) => {
        console.error(err);
        setLocationError(true);
      }
    );
  }, [isLocating]);

  const locationLabel = isLocating
    ? "Locating..."
    : locationError
    ? "Location unavailable"
    : "Current location";

  return (
    <>
      {isOpen && <div className="sidemenu-overlay" onClick={onClose} />}
      <div className={`sidemenu ${isOpen ? "sidemenu--open" : ""}`} ref={menuRef}>
        <nav className="sidemenu__nav">
          <a href="/" className="sidemenu__item">
            <img src={HomeIcon} alt="" />
            <span>Home</span>
          </a>
          <a href="/forecast" className="sidemenu__item">
            <img src={CalendarIcon} alt="" />
            <span>Forecast</span>
          </a>
          <a href="/radar" className="sidemenu__item">
            <img src={RadarIcon} alt="" />
            <span>Radar</span>
          </a>
          <a href="/news" className="sidemenu__item">
            <img src={NewsIcon} alt="" />
            <span>News</span>
          </a>
        </nav>
        <div className="sidemenu__footer">
          <div className="sidemenu__location-row">
            <div className="sidemenu__location-left">
              <img src={PinIcon} alt="" />
              {locationInfo && !locationError ? (
                <div className="sidemenu__location-info">
                  <span className="sidemenu__location-city">
                    {locationInfo.city}, {locationInfo.country}
                  </span>
                  <span className="sidemenu__location-zip">
                    {locationInfo.postcode ?? "—"}
                  </span>
                </div>
              ) : (
                <span
                  className={`sidemenu__location-placeholder${
                    locationError ? " sidemenu__location-placeholder--error" : ""
                  }`}
                >
                  {locationLabel}
                </span>
              )}
            </div>
            <button
              className={`sidemenu__refresh-btn${
                isLocating ? " sidemenu__refresh-btn--spinning" : ""
              }`}
              onClick={getLocation}
              disabled={isLocating}
              aria-label="Refresh location"
            >
              ↻
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
```

## `src\pages\dashboard\Dashboard.css`

```css
.dashboard {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-primary);
}

.dashboard__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 24px 16px;
}

.dashboard__loading,
.dashboard__placeholder {
  color: var(--color-text-tertiary);
  font-family: var(--font-body);
  margin-top: 80px;
  font-size: var(--text-md);
}
```

## `src\pages\dashboard\Dashboard.jsx`

```javascriptreact
import { useState } from "react";
import Navbar from "../../components/Navbar";
import MainCard from "../../components/main-card/MainCard";
import HourlyBar from "../../components/HourlyBar";
import { fetchWeather, fetchForecast } from "../../services/weatherApi";
import "./Dashboard.css";

export default function Dashboard() {
  const [weather, setWeather] = useState(null);
  const [hourly, setHourly] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCitySelect = async (city) => {
    setLoading(true);
    try {
      const [weatherData, hourlyData] = await Promise.all([
        fetchWeather(city.lat, city.lon),
        fetchForecast(city.lat, city.lon),
      ]);
      setWeather(weatherData);
      setHourly(hourlyData);
    } catch (err) {
      console.error("Failed to fetch weather:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <Navbar onCitySelect={handleCitySelect} />
      <main className="dashboard__content">
        {loading && <p className="dashboard__loading">Loading...</p>}
        {weather && !loading && (
          <>
            <MainCard weather={weather} />
            <HourlyBar hourly={hourly} />
          </>
        )}
        {!weather && !loading && (
          <p className="dashboard__placeholder">Search for a city to see the weather.</p>
        )}
      </main>
    </div>
  );
}
```

## `src\pages\dashboard\index.js`

```javascript
export { default } from "./Dashboard";
```

## `src\services\config.js`

```javascript

```

## `src\services\rateLimiter.js`

```javascript

```

## `src\services\routes.js`

```javascript

```

## `src\services\weatherApi.js`

```javascript
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const GEO_URL = "https://api.openweathermap.org/geo/1.0/direct";
const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";
const ONECALL_URL = "https://api.openweathermap.org/data/3.0/onecall";

export async function fetchSuggestions(query) {
  const res = await fetch(`${GEO_URL}?q=${query}&limit=5&appid=${API_KEY}`);
  return res.json();
}

export async function fetchWeather(lat, lon) {
  const res = await fetch(
    `${WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
  return res.json();
}

export async function fetchForecast(lat, lon) {
  const res = await fetch(
    `${ONECALL_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&exclude=current,minutely,daily,alerts`
  );
  const data = await res.json();
  return data.hourly;
}
```

## `src\styles\global.css`

```css
/* ─── RESET ─────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }

/* ─── BODY ───────────────────────────────────────────── */
body {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-md);
  line-height: 1.6;
  background-color: var(--color-bg-primary);
  color: var(--color-text-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* ─── ROOT ───────────────────────────────────────────── */
:root {
  /* Typography */
  --text-xs:  12px;
  --text-sm:  14px;
  --text-md:  16px;
  --text-lg:  20px;
  --text-xl:  28px;
  --text-2xl: 36px;
  --text-3xl: 48px;

  /* Radius */
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   14px;
  --radius-full: 999px;
}
```

## `src\styles\index.css`

```css
@import './global.css';
@import './variables.css';
```

## `src\styles\variables.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,1..1000&family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');

:root {
  /* Colors */
  --color-bg-primary:     #3c4856;
  --color-bg-secondary:   #111d29;
  --color-text-primary:   #ffffff;
  --color-text-secondary: #f0f4f8;
  --color-text-tertiary:  #a8b8c8;
  --color-accent:         #1a2d3d;
  --color-accent-hover:   #0f1e2b;
  --color-success:        #3dba7a;
  --color-error:          #e05555;
  --color-warning:        #f0a500;
  --color-border:         #2a3744;

  /* Fonts */
  --font-display: 'Google Sans flex', sans-serif;
  --font-body:    'Google Sans', sans-serif;
  --font-mono:    'Roboto', sans-serif;
}
```

## `src\App.jsx`

```javascriptreact
import Dashboard from "./pages/dashboard/Dashboard";

export default function App() {
  return <Dashboard />;
}
```

## `src\main.jsx`

```javascriptreact
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import './styles/index.css';

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

## `ctx.py`

````python
from pathlib import Path
from datetime import datetime
import fnmatch
import argparse
import re


# --- Config -------------------------------------------------------------------

LANG_MAP = {
    ".js": "javascript", ".ts": "typescript", ".tsx": "typescriptreact",
    ".jsx": "javascriptreact", ".svelte": "svelte", ".vue": "vue",
    ".html": "html", ".css": "css", ".scss": "scss", ".less": "less",
    ".json": "json", ".yaml": "yaml", ".yml": "yaml", ".toml": "toml",
    ".py": "python", ".rb": "ruby", ".rs": "rust", ".go": "go",
    ".c": "c", ".cpp": "cpp", ".h": "c", ".java": "java",
    ".sh": "bash", ".bash": "bash", ".zsh": "bash",
    ".sql": "sql", ".md": "markdown", ".xml": "xml", ".tf": "hcl",
}


# --- Gitignore ----------------------------------------------------------------

def load_gitignore_patterns(root: Path) -> list[tuple[Path, str]]:
    """Load patterns from all .gitignore files found at root and its parents."""
    patterns: list[tuple[Path, str]] = []

    for directory in [root] + list(root.parents):
        gi = directory / ".gitignore"
        if gi.exists():
            try:
                for line in gi.read_text(encoding="utf-8").splitlines():
                    line = line.strip()
                    if line and not line.startswith("#"):
                        patterns.append((directory, line))
            except OSError:
                pass

    return patterns


def is_ignored(path: Path, root: Path, patterns: list[tuple[Path, str]], output_name: str) -> bool:
    """Check if a path should be excluded from the export."""
    name = path.name

    if name.startswith(".") or name == output_name:
        return True

    for base_dir, pat in patterns:
        try:
            rel = path.relative_to(base_dir)
        except ValueError:
            continue

        rel_str = rel.as_posix()
        parts = rel_str.split("/")

        is_dir_pat = pat.endswith("/")
        clean_pat = pat.rstrip("/")

        for target in [name, rel_str] + parts:
            if fnmatch.fnmatch(target, clean_pat):
                if is_dir_pat and not path.is_dir():
                    continue
                return True

    return False


# --- Tree builder -------------------------------------------------------------

def build_tree(
    root: Path,
    patterns: list[tuple[Path, str]],
    output_name: str,
) -> tuple[list[str], list[Path]]:
    """Walk the directory tree, returning the ASCII tree lines and file list."""
    lines = [f"{root.name}/"]
    files: list[Path] = []

    def _walk(p: Path, prefix: str) -> None:
        try:
            items = sorted(p.iterdir(), key=lambda x: (not x.is_dir(), x.name.lower()))
        except PermissionError:
            return

        items = [x for x in items if not is_ignored(x, root, patterns, output_name)]

        for i, item in enumerate(items):
            is_last = i == len(items) - 1
            connector = "└── " if is_last else "├── "
            lines.append(f"{prefix}{connector}{item.name}{'/' if item.is_dir() else ''}")

            if item.is_dir():
                _walk(item, prefix + ("    " if is_last else "│   "))
            else:
                files.append(item)

    _walk(root, "")
    return lines, files


# --- Markdown rendering -------------------------------------------------------

def make_fence(content: str) -> str:
    """Return the shortest code fence that won't clash with content."""
    max_ticks = max(
        (len(m) for m in re.findall(r"`+", content)),
        default=2,
    )
    return "`" * max(3, max_ticks + 1)


def render_file_section(f: Path, root: Path) -> list[str]:
    """Render a single file as a markdown section."""
    rel = f.relative_to(root)
    print(f"  Reading {rel}...")
    lang = LANG_MAP.get(f.suffix.lower(), "")
    lines = [f"## `{rel}`", ""]

    try:
        raw = f.read_bytes()
        if b"\x00" in raw[:8192]:
            lines += ["> ⚠️ Skipped: binary file", ""]
            return lines
        content = raw.decode("utf-8")
    except UnicodeDecodeError:
        lines += ["> ⚠️ Skipped: non-UTF-8 encoding", ""]
        return lines
    except OSError as e:
        lines += [f"> ⚠️ Error reading file: {e}", ""]
        return lines

    fence = make_fence(content)
    lines += [f"{fence}{lang}", content.rstrip(), fence, ""]
    return lines


# --- Main export --------------------------------------------------------------

def export_tree_to_md(path: str = ".", output_name: str = "structure.md", tree_only: bool = False) -> None:
    root = Path(path).resolve()

    if not root.is_dir():
        raise NotADirectoryError(f"Not a directory: {root}")

    patterns = load_gitignore_patterns(root)
    tree_lines, files = build_tree(root, patterns, output_name)

    md: list[str] = [
        "# Project Structure",
        "",
        f"Generated: {datetime.now():%Y-%m-%d %H:%M:%S}",
        "",
        "## Directory Tree",
        "",
        "```",
        *tree_lines,
        "```",
        "",
    ]

    if not tree_only:
        md += [
            "---",
            "",
            "# File Contents",
            "",
        ]
        for f in files:
            md.extend(render_file_section(f, root))

    out = root / output_name
    out.write_text("\n".join(md), encoding="utf-8")

    print(f"✓ Exported to:  {out}")
    print(f"  Files included: {0 if tree_only else len(files)}")


# --- CLI ----------------------------------------------------------------------

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Export a project tree + file contents to Markdown.")
    subparsers = parser.add_subparsers(dest="command")

    # Full export (default)
    full_parser = subparsers.add_parser("full", help="Export tree + file contents (default)")
    full_parser.add_argument("path", nargs="?", default=".", help="Root directory (default: current dir)")
    full_parser.add_argument("-o", "--output", default="structure.md", help="Output filename")

    # Tree only
    tree_parser = subparsers.add_parser("tree", help="Export directory tree only")
    tree_parser.add_argument("path", nargs="?", default=".", help="Root directory (default: current dir)")
    tree_parser.add_argument("-o", "--output", default="structure.md", help="Output filename")

    args = parser.parse_args()

    # Default to full if no subcommand given
    if args.command == "tree":
        export_tree_to_md(args.path, args.output, tree_only=True)
    else:
        path = getattr(args, "path", ".")
        output = getattr(args, "output", "structure.md")
        export_tree_to_md(path, output)
````

## `eslint.config.js`

```javascript
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
```

## `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="../src/assets/brand/logo.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>weather</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

## `package.json`

```json
{
  "name": "weather-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "dev:host": "vite --host",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.2.7",
    "react-dom": "^19.2.7"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.2",
    "eslint": "^10.5.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.3",
    "globals": "^17.6.0",
    "vite": "^8.1.0"
  }
}
```

## `README.md`

```markdown
<p align="center">
  <img src="./src/assets/icons/brand/logo.svg" width="100" />
</p>
<h1 align="center">Weather</h1>


A minimal and responsive weather application with a clean,
card-based interface.


The application displays current weather conditions, hourly
forecasts, and a 10-day daily outlook. Condition cards
provide detailed information on wind speed and direction,
humidity, UV index, and atmospheric pressure. A
sunrise/sunset arc visualization is also included.


This project was built as a personal practice exercise with
a focus on crafting a polished and responsive user interface.
The goal was to recreate the card-based design language of
Google Weather while integrating a live weather API and
deepening my understanding of React and CSS layout techniques.


**Disclaimer:** This project is inspired by Google Weather.
All original design elements, including the Froggy mascot
and weather icons, are the property of Google. The assets
used in this project are custom-made recreations intended
for educational purposes only.
```

## `vite.config.js`

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
```
