# Astrolipse World v1.0

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25248190.svg)](https://doi.org/10.5281/zenodo.25248190)

The map style of [Astrolipse](https://astrolipse.com): the way we draw the real world in the game. Free to use, with credit.

It is a [MapLibre GL](https://maplibre.org) style, in four versions that follow the light of the day: **morning**, **day**, **dusk** and **night**.

This folder holds the map style only. The game code is not here and stays closed.

## What is in the box

| File | What it is |
|---|---|
| `styles/astrolipse-world-day.json` | Full day |
| `styles/astrolipse-world-morning.json` | Morning, Sun low and rising |
| `styles/astrolipse-world-dusk.json` | Dusk, Sun low and setting |
| `styles/astrolipse-world-night.json` | Night |
| `icons/` | The patterns and icons the styles use: the windows on the facades, the waves on the water, the arrows painted on the road |
| `astrolipse-world.js` | A small helper that adds those icons to your map |
| `demo/index.html` | One page that shows the four styles on a live map |
| `LICENSE` | Attribution Assurance License |
| `CREDITS.md` | The credit lines you must show |

## Use it

```html
<link href="https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.1/dist/maplibre-gl.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.1/dist/maplibre-gl.js"></script>
<script src="astrolipse-world.js"></script>
<div id="map" style="height:100vh"></div>
<script>
  const map = new maplibregl.Map({
    container: 'map',
    style: 'styles/astrolipse-world-day.json',
    center: [-9.15, 38.7253], zoom: 16.5, pitch: 60,
    attributionControl: false
  });
  AstrolipseWorld.attach(map, 'icons/');
  map.addControl(new maplibregl.AttributionControl({
    customAttribution: AstrolipseWorld.credit
  }));
</script>
```

The styles read tiles, fonts and icons from the free public instance of [OpenFreeMap](https://openfreemap.org). If your project has many users, host your own tiles and change the four addresses at the top of each style file.

## What it is, and what it is not

- It is the style exactly as the game draws it on 15 December 2026 (game build v230). It is given "as is".
- Each file is a snapshot. In the game the light changes continuously with the real position of the Sun; here you get the four main moments.
- Included: land, water with waves, roads, tunnels, bridges, railways, 3D buildings with windows and roofs, labels, and the areas the game protects (schools, hospitals, places of worship, cemeteries, memorials), drawn in red.
- Not included: the sky, the shadow of the night over the planet, the clouds, the trees, the monuments, the vehicles, the humanoids and everything else the game draws on top of the map.
- The window patterns are a fixed picture made for zoom 17. In the game they are redrawn as the camera moves; here they keep one size.
- New versions may come. You choose whether to update.

## Licence and credits

Attribution Assurance License: use it, change it and share it, also in commercial work, as long as the credit stays visible. If you do not want to show the credit, do not use the style.

The credit line:

> Map style: Astrolipse World by Bernardo Ramos Coelho · Velmoxia

The credits for OpenStreetMap, OpenMapTiles and OpenFreeMap are also required. See [CREDITS.md](CREDITS.md).

## Cite

Ramos Coelho, B. (2026). *Astrolipse World: the map style of Astrolipse* (1.0) [Software]. Zenodo. https://doi.org/10.5281/zenodo.25248190

## Contact

Bernardo Ramos Coelho · Velmoxia · Lisbon, Portugal · support@velmoxia.com

---

*Português:* este é o estilo do mapa do Astrolipse, oferecido tal como está, com créditos obrigatórios. O código do jogo continua fechado.
