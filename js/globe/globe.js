// Homepage globe: MuSCAT / LCO telescope network with the live day–night terminator.
// Trimmed port of the muscatdb home-page globe (github.com/muscat-team/muscatdb).
(function () {
  const container = document.getElementById('globe-container');
  if (!container || typeof d3 === 'undefined' || typeof topojson === 'undefined') return;

  const SITES = [
    { name: 'MuSCAT', loc: 'Okayama, Japan', lat: 34.5768, lon: 133.5962 },
    { name: 'MuSCAT2', loc: 'Teide, Canary Is.', lat: 28.3003, lon: -16.5101 },
    { name: 'MuSCAT3', loc: 'Haleakala, Hawaii', lat: 20.7082, lon: -156.2570 },
    { name: 'MuSCAT4', loc: 'Siding Spring, Australia', lat: -31.2729, lon: 149.0617 },
    { name: 'LCO', loc: 'Cerro Tololo, Chile', lat: -30.1691, lon: -70.8063 },
    { name: 'LCO', loc: 'Sutherland, South Africa', lat: -32.3783, lon: 20.8108 },
    { name: 'LCO', loc: 'McDonald, Texas', lat: 30.6783, lon: -104.0151 },
  ];
  const SIZE = 340;
  const RADIUS = SIZE / 2 - 6;
  const SPIN_DEG_PER_FRAME = 0.12;
  const NIGHT = '#f0c060';
  const DAY = '#8a93a6';
  const rad = Math.PI / 180;

  // Sub-solar point (NOAA approximation, as in muscatdb).
  function sunPosition(t) {
    const c = (t - Date.UTC(2000, 0, 1, 12)) / 864e5 / 36525;
    const m = (357.52911 + c * (35999.05029 - 0.0001537 * c)) * rad;
    let l0 = (280.46646 + c * (36000.76983 + c * 0.0003032)) % 360;
    l0 = (l0 < 0 ? l0 + 360 : l0) * rad;
    const e = 0.016708634 - c * (0.000042037 + 0.0000001267 * c);
    const omega = (125.04 - 1934.136 * c) * rad;
    const eps = (23 + (26 + (21.448 - c * (46.815 + c * (0.00059 - c * 0.001813))) / 60) / 60) * rad
      + 0.00256 * Math.cos(omega) * rad;
    const center = (Math.sin(m) * (1.914602 - c * (0.004817 + 0.000014 * c))
      + Math.sin(2 * m) * (0.019993 - 0.000101 * c) + Math.sin(3 * m) * 0.000289) * rad;
    const lambda = l0 + center - (0.00569 + 0.00478 * Math.sin(omega)) * rad;
    let y = Math.tan(eps / 2); y *= y;
    const eqTime = y * Math.sin(2 * l0) - 2 * e * Math.sin(m) + 4 * e * y * Math.sin(m) * Math.cos(2 * l0)
      - 0.5 * y * y * Math.sin(4 * l0) - 1.25 * e * e * Math.sin(2 * m);
    const secs = t.getUTCHours() * 3600 + t.getUTCMinutes() * 60 + t.getUTCSeconds();
    const lon = ((180 - secs / 86400 * 360 - eqTime / rad + 540) % 360) - 180;
    return [lon, Math.asin(Math.sin(eps) * Math.sin(lambda)) / rad];
  }

  const svg = d3.select(container).append('svg')
    .attr('viewBox', `0 0 ${SIZE} ${SIZE}`)
    .attr('role', 'img')
    .attr('aria-label', 'Rotating globe showing the MuSCAT and LCO telescope sites and the current day and night sides of Earth');
  svg.append('defs').append('clipPath').attr('id', 'globe-clip')
    .append('circle').attr('cx', SIZE / 2).attr('cy', SIZE / 2).attr('r', RADIUS);

  const projection = d3.geoOrthographic().scale(RADIUS).translate([SIZE / 2, SIZE / 2])
    .rotate([-120, -15]).clipAngle(90);
  const path = d3.geoPath(projection);
  const g = svg.append('g').attr('clip-path', 'url(#globe-clip)');
  g.append('circle').attr('class', 'globe-ocean').attr('cx', SIZE / 2).attr('cy', SIZE / 2).attr('r', RADIUS);
  const grat = g.append('path').datum(d3.geoGraticule10()).attr('class', 'globe-graticule');
  const land = g.append('path').attr('class', 'globe-land');
  const night = [92, 86, 80].map(r => ({ circle: d3.geoCircle().radius(r), el: g.append('path').attr('class', 'globe-night') }));
  const sitesG = g.append('g');
  svg.append('circle').attr('class', 'globe-rim').attr('cx', SIZE / 2).attr('cy', SIZE / 2).attr('r', RADIUS);

  function draw() {
    const sun = sunPosition(new Date());
    const anti = [sun[0] + 180 > 180 ? sun[0] - 180 : sun[0] + 180, -sun[1]];
    grat.attr('d', path);
    land.attr('d', path);
    night.forEach(n => n.el.datum(n.circle.center(anti)()).attr('d', path));
    const centre = projection.invert([SIZE / 2, SIZE / 2]);
    const visible = SITES.filter(s => d3.geoDistance(centre, [s.lon, s.lat]) < Math.PI / 2);
    const pins = sitesG.selectAll('g.globe-site').data(visible, s => s.loc);
    pins.exit().remove();
    const enter = pins.enter().append('g').attr('class', 'globe-site');
    enter.append('circle').attr('class', 'halo').attr('r', 9);
    enter.append('circle').attr('class', 'dot').attr('r', 4);
    enter.append('text').attr('x', 8).attr('y', -6).text(s => s.name);
    enter.append('title');
    enter.merge(pins).each(function (s) {
      const isNight = d3.geoDistance(sun, [s.lon, s.lat]) > Math.PI / 2;
      const colour = isNight ? NIGHT : DAY;
      const pt = projection([s.lon, s.lat]);
      const sel = d3.select(this).attr('transform', `translate(${pt})`);
      // Put the label on the inner side of the pin so it is not clipped at the globe's edge.
      const labelLeft = pt[0] > SIZE * 0.62;
      sel.select('text').attr('x', labelLeft ? -8 : 8).attr('text-anchor', labelLeft ? 'end' : 'start');
      sel.select('.halo').attr('fill', colour).attr('fill-opacity', isNight ? 0.35 : 0.15);
      sel.select('.dot').attr('fill', colour);
      sel.select('title').text(`${s.name}, ${s.loc}: ${isNight ? 'night, can observe' : 'daytime'}`);
    });
  }

  let dragging = false;
  // Mouse only: touch swipes over the globe scroll the page instead of rotating it.
  svg.call(d3.drag()
    .filter(() => !d3.event.touches && !d3.event.button)
    .on('start', () => { dragging = true; })
    .on('drag', () => {
      const r = projection.rotate();
      projection.rotate([r[0] + d3.event.dx * 0.4, Math.max(-60, Math.min(60, r[1] - d3.event.dy * 0.4))]);
      draw();
    })
    .on('end', () => { dragging = false; }));

  // Pause the spin while the globe is scrolled out of view.
  let onScreen = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }).observe(container);
  }

  const topoUrl = container.getAttribute('data-topo');
  d3.json(topoUrl).then(world => {
    land.datum(topojson.feature(world, world.objects.land));
    draw();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    d3.timer(() => {
      if (dragging || !onScreen || document.hidden) return;
      const r = projection.rotate();
      projection.rotate([r[0] + SPIN_DEG_PER_FRAME, r[1]]);
      draw();
    });
  }).catch(err => {
    console.error('globe: could not load world topology', err);
    container.hidden = true;
  });
})();
