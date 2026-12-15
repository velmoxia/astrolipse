/* Astrolipse World v1.0 · helper that adds the icons and patterns the styles use.
   Map style: Astrolipse World by Bernardo Ramos Coelho · Velmoxia · Attribution Assurance License (see LICENSE).
   Use: AstrolipseWorld.attach(map, 'icons/');  // call once, right after creating the map */
(function (g) {
  var CREDIT = 'Map style: Astrolipse World by Bernardo Ramos Coelho · Velmoxia';
  function add(map, base) {
    return fetch(base + 'icons.json').then(function (r) { return r.json(); }).then(function (idx) {
      return Promise.all(Object.keys(idx).map(function (id) {
        return map.loadImage(base + idx[id].file).then(function (im) {
          if (!map.hasImage(id)) map.addImage(id, im.data, { pixelRatio: idx[id].pixelRatio });
        }).catch(function () {});
      }));
    });
  }
  g.AstrolipseWorld = {
    credit: CREDIT,
    attach: function (map, base) {
      base = base || 'icons/';
      var run = function () { add(map, base); };
      map.on('style.load', run);          // styles lose their images when you call setStyle
      if (map.isStyleLoaded && map.isStyleLoaded()) run();
    }
  };
})(typeof window !== 'undefined' ? window : this);
