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
import clearCreek      from "../../assets/widget-bg/05-clear/05-clear-creek-stars.png";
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