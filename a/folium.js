/* Folium home: language switch (EN/ES), the hero's dither field, and the one filled button rule.
   Loaded as a classic script at the end of <body>, so the first language is set before the moments mount. */
(function () {
  'use strict';
  var html = document.documentElement;

  /* ---------- i18n ---------- */
  var ES = {
    metaTitle: 'Folium: un lector de PDF gratis para Windows y Android',
    metaDesc: 'Lee, anota y ordena tus PDF sin conexión y sin cuenta. Folium es de código abierto con licencia MIT y nunca modifica tu archivo original.',
    ogDesc: 'Lee, anota y ordena tus PDF sin conexión y sin cuenta. Código abierto con licencia MIT.',
    skip: 'Saltar al contenido',
    navLabel: 'Principal',
    navReader: 'Lector', navFeatures: 'Funciones', navSync: 'Sincronización', navFaq: 'Preguntas',
    langLabel: 'Idioma',
    cta: 'Descargar Folium',
    pillA: 'Licencia MIT', pillB: 'Leer la licencia',
    h1: 'Un lector de PDF gratis para Windows y Android',
    lead: 'Lee, anota y ordena tus PDF sin conexión y sin cuenta. Folium es de código abierto con licencia MIT y nunca modifica tu archivo original.',
    source: 'Ver el código',
    heroAlt: 'La biblioteca de Folium en Windows, con cuatro documentos mostrados como portadas',
    uGo: 'Ir a…', uLibrary: 'Biblioteca', uAll: 'Todos los documentos', uRecent: 'Recientes', uFav: 'Favoritos',
    uHistory: 'Historial de lectura', uFolders: 'Carpetas', uWork: 'Trabajo', uPersonal: 'Personal', uTags: 'Etiquetas',
    uTagRead: 'Por leer', uTagRef: 'Consulta', uSearch: 'Buscar título, autor o etiqueta', uAdd: 'Añadir',
    uSales: 'ventas', uSheets: '3 hojas', uNotebook: 'Cuaderno de prueba de Folium', uNotebookMeta: 'Equipo Folium, 12 páginas',
    uNote: 'nota', uOnePage: '1 página', uMinutes: 'acta de reunión', uTwoPages: '2 páginas',
    readerH: 'El lector guarda tus anotaciones junto a la página',
    readerP: 'Elige una herramienta, marca una línea y añade una nota. Cada marca aparece en el panel de la izquierda con su página y su color, y un clic te lleva de vuelta a ella.',
    readerLink: 'Ver las herramientas de anotación',
    readerAlt: 'El lector de Folium: la lista de anotaciones junto a una página con resaltados amarillos y azules y una nota al margen',
    uAnnots: 'Anotaciones', uAllShort: 'Todas', uHls: 'Resaltados', uNotesTab: 'Notas',
    n1: 'recuerda dónde dejaste de leer', n2: 'agrupa archivos en carpetas y etiquetas', n3: 'se guardan aparte del PDF',
    n3b: 'Revisar esto antes de imprimir', n4: 'se abre en la misma página', n5: 'exporta las notas a Markdown',
    n6: 'cinco colores de resaltado', n7: 'trazos, notas y marcadores', n8: 'las hojas de cálculo se abren en solo lectura',
    n9: 'OCR en español e inglés', n10: 'temas claro, oscuro y sepia',
    uDone: 'Listo', uChapter: 'Capítulo 1', pH: 'Leer en cualquier dispositivo',
    p1: 'Folium abre documentos locales y <mark class="fo-hl y">recuerda dónde dejaste de leer</mark> en cada uno.',
    p2: 'La biblioteca <span class="fo-ul">agrupa archivos en carpetas y etiquetas</span>, y detecta cuando un archivo se mueve o se borra.',
    p3: '<span class="fo-margin">Revisar esto antes de imprimir</span>Los resaltados, las notas y los trazos <mark class="fo-hl b">se guardan aparte del PDF</mark>, así el archivo original nunca cambia.',
    p4: 'Con la sincronización activa, la misma cuenta muestra qué página tiene abierta el otro dispositivo.',
    featH: 'Funciones de Folium',
    f1H: 'Notas del PDF exportadas a Markdown',
    f1P: 'Envía cada resaltado y nota a Markdown o JSON.',
    f1Alt: 'Una exportación en Markdown de las anotaciones del cuaderno',
    f1File: 'notas-cuaderno.md', f1L1: '# Cuaderno de prueba de Folium', f1L2: '## Página 1',
    f1L3: '&gt; recuerda dónde dejaste de leer', f1L4: '- resaltado amarillo', f1L5: '&gt; se guardan aparte del PDF',
    f1L6: '- nota: Revisar esto antes de imprimir',
    f2H: 'Hojas de cálculo de Excel, en solo lectura',
    f2P: 'Lee hojas .xlsx y .xls con sus formatos de número y celdas combinadas.',
    f2Alt: 'Una hoja de cálculo abierta en Folium con tres hojas y un encabezado combinado',
    f2File: 'ventas.xlsx', f2Ro: 'Solo lectura', f2Merged: 'Primer trimestre', f2Date: 'Fecha', f2Item: 'Artículo',
    f2Amount: 'Importe', f2A: 'Papel', f2B: 'Tóner', f2C: 'Carpetas', f2T1: 'Hoja 1', f2T2: 'Hoja 2', f2T3: 'Hoja 3',
    f3H: 'OCR para PDF escaneados',
    f3P: 'El OCR local lee español e inglés, así un escaneo se vuelve texto que puedes buscar.',
    f3Alt: 'Una página escaneada con una línea de texto reconocido seleccionada',
    f3File: 'carta-escaneada.pdf',
    f3Text: '<span class="fo-sel">Trae la copia firmada del contrato</span><span class="fo-hide-sm"> y las llaves de la segunda planta.</span>',
    f3Chip: 'Texto encontrado: español e inglés',
    f4H: 'Textos guardados como PDF',
    f4P: 'Escribe en Folium y guarda un PDF que puedes editar después, o convierte un .txt.',
    f4Alt: 'Un documento nuevo escrito en Folium, con un botón para guardarlo como PDF',
    f4File: 'Documento nuevo', f4T: 'Lecturas de marzo',
    f4Body: 'Terminar el capítulo 4 y exportar las notas antes del viernes.<span class="fo-caret"></span>',
    f4Save: 'Guardar como PDF',
    fmtLabel: 'Abre y exporta', fmtAnnot: 'PDF anotado', fmtLink: 'Ver todas las funciones',
    origAlt: 'Los ajustes «Acerca de» de Folium: está al día, y la búsqueda de actualizaciones al abrir se puede desactivar',
    setAbout: 'Acerca de', setUp: 'Folium está al día', setUpD: 'Tienes la versión más reciente.',
    setCheck: 'Buscar actualizaciones al abrir', setCheckD: 'Folium consulta si hay una versión nueva al abrirse y te avisa. No envía ningún dato tuyo.',
    builtAlt: 'Las bibliotecas de código abierto con las que está hecho Folium: PDF.js, pdf-lib, SheetJS y Tesseract',
    builtH: 'Hecho con', b1: 'Motor de lectura de PDF, de Mozilla. Apache 2.0.', b2: 'Exportación y reorganización de páginas. MIT.',
    b3: 'Lectura de hojas de Excel. Apache 2.0.', b4: 'Reconocimiento de texto local. Apache 2.0.',
    origH: 'El archivo PDF original queda intacto',
    origP: 'Resaltados, notas y trazos se guardan aparte del archivo. El JavaScript de un PDF nunca se ejecuta, y sin cuenta Folium solo consulta su versión, algo que puedes desactivar.',
    syncH: 'Sincronización cifrada entre Windows y Android',
    syncP: 'Inicia sesión para mantener tu biblioteca y tus notas al día entre Windows y Android. Tu clave sale de tu contraseña mediante Argon2id, así el servidor solo guarda datos cifrados.',
    syncF1: 'Cada elemento cifrado con AES-256-GCM',
    syncF2: 'Mira qué página tiene abierta el otro dispositivo',
    syncF3: 'Aloja tu propio servidor con Docker',
    syncLink: 'Leer el código del servidor',
    syncAlt: 'Folium en un teléfono Android, indicando que el mismo documento está abierto en un PC con Windows',
    uChapter2: 'Capítulo 2', pH2: 'Una biblioteca, dos dispositivos',
    pP2: 'La biblioteca, la posición de lectura y las notas siguen a tu cuenta.',
    presA: 'También abierto en Windows', presB: 'Página 2, en directo',
    faqH: 'Preguntas sobre Folium', faqP: 'Respuestas breves sacadas del README del proyecto.', faqLink: 'Abrir el repositorio',
    q1: '¿Folium es gratis?', a1: 'Sí. Folium es gratis y de código abierto con licencia MIT, y su código está en GitHub.',
    q2: '¿Necesito una cuenta para usar Folium?', a2: 'No. La lectura, las notas y la biblioteca funcionan sin conexión y sin cuenta. La cuenta solo sirve para sincronizar.',
    q3: '¿Folium envía datos sobre mí?', a3: 'No. Folium no tiene telemetría. Sin cuenta solo consulta si hay una versión nueva, y puedes desactivarlo.',
    q4: '¿Necesito permisos de administrador en Windows?', a4: 'No. El instalador configura Folium solo para tu usuario y lo registra como visor de PDF.',
    q5: '¿Cómo se actualiza Folium?', a5: 'Solas, en Windows y Android. Cada actualización va firmada, y la firma se comprueba antes de instalarla.',
    q6: '¿Puedo alojar yo el servidor de sincronización?', a6: 'Sí. El servidor está escrito en Rust con SQLite y se ejecuta desde una imagen de Docker.',
    closeH: 'Lee tus PDF con Folium',
    closeP: 'Gratis para Windows y Android, desde la página de versiones en GitHub.',
    colProduct: 'Producto', colProject: 'Proyecto', colCode: 'Código fuente', colReleases: 'Versiones', colLicence: 'Licencia MIT',
    legal: '&copy; 2026 Folium. Código abierto con licencia MIT.',
    pause: 'Pausar', play: 'Reproducir'
  };
  var EN = {};
  var metaDesc = document.querySelector('meta[name="description"]');
  var ogTitle = document.querySelector('meta[property="og:title"]');
  var ogDesc = document.querySelector('meta[property="og:description"]');
  EN.metaTitle = document.title;
  EN.metaDesc = metaDesc ? metaDesc.content : '';
  EN.ogDesc = ogDesc ? ogDesc.content : '';

  // English lives in the HTML; store it by key before anything is translated.
  function capture() {
    document.querySelectorAll('[data-i18n],[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html');
      if (!(k in EN)) EN[k] = el.innerHTML;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      if (!(k in EN)) EN[k] = el.getAttribute('aria-label');
    });
  }
  capture();

  var current = 'en';
  function apply(lang) {
    var d = lang === 'es' ? ES : EN;
    current = lang;
    html.lang = lang;
    html.setAttribute('data-lang', lang);
    document.querySelectorAll('[data-i18n],[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html');
      if (d[k] != null && el.innerHTML !== d[k]) el.innerHTML = d[k];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      if (d[k] != null) el.setAttribute('aria-label', d[k]);
    });
    document.title = d.metaTitle;
    if (metaDesc) metaDesc.content = d.metaDesc;
    if (ogTitle) ogTitle.content = d.metaTitle;
    if (ogDesc) ogDesc.content = d.ogDesc;
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
    relabelPause();
  }

  // the marquee's own pause button: keep its label in the page's language
  function relabelPause() {
    if (current !== 'es') return;
    document.querySelectorAll('[data-moment="marquee-row"] button[aria-label]').forEach(function (b) {
      var l = b.getAttribute('aria-label');
      if (l === 'Pause') b.setAttribute('aria-label', ES.pause);
      else if (l === 'Play') b.setAttribute('aria-label', ES.play);
    });
  }
  new MutationObserver(relabelPause).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['aria-label'], childList: true });

  function initialLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'es' || q === 'en') return q;
      var s = localStorage.getItem('folium-lang');
      if (s === 'es' || s === 'en') return s;
    } catch (e) {}
    return (navigator.language || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  }
  apply(initialLang());

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-set-lang]');
    if (!b) return;
    var lang = b.getAttribute('data-set-lang');
    try { localStorage.setItem('folium-lang', lang); } catch (err) {}
    apply(lang);
  });

  /* ---------- one filled button per view ---------- */
  var mains = document.querySelectorAll('[data-cta-main]');
  if ('IntersectionObserver' in window && mains.length) {
    var seen = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) seen.add(en.target); else seen.delete(en.target); });
      html.classList.toggle('cta-near', seen.size > 0);
    });
    mains.forEach(function (m) { io.observe(m); });
  }

  /* ---------- the dither field (ported from folio/app/src/ds/dither.ts) ---------- */
  var VERTEX = 'attribute vec2 corner; void main() { gl_Position = vec4(corner, 0.0, 1.0); }';
  var FRAGMENT = [
    'precision highp float;',
    'const float CEILING = 0.8;',
    'uniform vec2 u_cells; uniform float u_time; uniform float u_gone; uniform vec2 u_origin; uniform vec2 u_light;',
    'uniform float u_spread; uniform float u_strength; uniform vec3 u_ground; uniform vec3 u_middle; uniform vec3 u_top;',
    'float bayer2(vec2 cell){ cell=floor(cell); return fract(cell.x/2.0 + cell.y*cell.y*0.75); }',
    'float bayer4(vec2 cell){ return bayer2(0.5*cell)*0.25 + bayer2(cell); }',
    'float bayer8(vec2 cell){ return bayer4(0.5*cell)*0.25 + bayer2(cell); }',
    'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }',
    'float noise(vec2 p){ vec2 w=floor(p); vec2 f=fract(p); f=f*f*(3.0-2.0*f);',
    '  return mix(mix(hash(w),hash(w+vec2(1.0,0.0)),f.x), mix(hash(w+vec2(0.0,1.0)),hash(w+vec2(1.0,1.0)),f.x), f.y); }',
    'void main(){',
    '  vec2 cell=floor(gl_FragCoord.xy); vec2 uv=(cell+0.5)/u_cells; float aspect=u_cells.x/u_cells.y;',
    '  vec2 point=(uv-0.5)*vec2(aspect,1.0); float drift=u_time*0.02;',
    '  vec2 bend=vec2(noise(point*1.2+vec2(drift,1.7)), noise(point*1.2+vec2(4.3,-0.8*drift)))-0.5;',
    '  vec2 bent=point+bend*0.28*u_spread;',
    '  vec2 light=(vec2(u_light.x,1.0-u_light.y)-0.5)*vec2(aspect,1.0)+0.06*u_spread*vec2(sin(drift*1.3),cos(drift*0.9+1.7));',
    '  float reach=length(bent-light)/u_spread;',
    '  float glow=exp(-reach*reach*1.9)*(0.85+0.3*noise(bent*1.3-vec2(0.5*drift,2.1)));',
    '  float value=clamp(glow*u_strength,0.0,CEILING)*2.0;',
    '  float threshold=bayer8(cell)+0.5/64.0;',
    '  float level=min(floor(value)+step(threshold,fract(value)),2.0);',
    '  vec3 colour= level>1.5?u_top: level>0.5?u_middle:u_ground;',
    '  vec2 away=(uv-vec2(u_origin.x,1.0-u_origin.y))*vec2(aspect,1.0);',
    '  float farthest=length(vec2(aspect,1.0));',
    '  float stay=clamp(length(away)/farthest,0.0,1.0)*0.72+threshold*0.27;',
    '  float alpha=step(u_gone,stay);',
    '  if(u_gone>0.0 && stay-u_gone<0.05) colour=u_top;',
    '  gl_FragColor=vec4(colour*alpha,alpha);',
    '}'
  ].join('\n');
  // Folium's BRAND_LOOK
  var LOOK = { tones: ['#0f2466', '#2456d6', '#5a8bff'], light: [0.84, 0.94], spread: 1, strength: 0.95, cell: 2 };
  function rgb(hex) { var n = parseInt(hex.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }

  function mountDither(canvas) {
    var host = canvas.parentElement;
    var gl = null;
    try {
      gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: 'low-power' });
    } catch (e) { gl = null; }
    if (!gl) { canvas.remove(); return; } // the window keeps its flat brand blue
    function shader(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
    var vs = shader(gl.VERTEX_SHADER, VERTEX), fs = shader(gl.FRAGMENT_SHADER, FRAGMENT);
    if (!vs || !fs) { canvas.remove(); return; }
    var prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); return; }
    gl.useProgram(prog);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'corner');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var u = {};
    ['u_cells', 'u_time', 'u_gone', 'u_origin', 'u_light', 'u_spread', 'u_strength', 'u_ground', 'u_middle', 'u_top'].forEach(function (n) { u[n] = gl.getUniformLocation(prog, n); });
    gl.uniform3fv(u.u_ground, rgb(LOOK.tones[0]));
    gl.uniform3fv(u.u_middle, rgb(LOOK.tones[1]));
    gl.uniform3fv(u.u_top, rgb(LOOK.tones[2]));
    gl.uniform2f(u.u_light, LOOK.light[0], LOOK.light[1]);
    gl.uniform1f(u.u_spread, LOOK.spread);
    gl.uniform1f(u.u_strength, LOOK.strength);
    gl.uniform1f(u.u_gone, 0);
    gl.uniform2f(u.u_origin, 0.5, 0.5);

    var cols = 0, rows = 0;
    function resize() {
      var r = host.getBoundingClientRect();
      var c = Math.max(1, Math.ceil(r.width / LOOK.cell)), w = Math.max(1, Math.ceil(r.height / LOOK.cell));
      if (c === cols && w === rows) return;
      cols = c; rows = w;
      canvas.width = cols; canvas.height = rows;
      canvas.style.width = cols * LOOK.cell + 'px';
      canvas.style.height = rows * LOOK.cell + 'px';
      gl.viewport(0, 0, cols, rows);
      gl.uniform2f(u.u_cells, cols, rows);
    }
    var t0 = performance.now();
    function render(now) {
      gl.uniform1f(u.u_time, (now - t0) / 1000 + 12);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    resize();
    render(t0);
    host.classList.add('has-dither');

    var still = window.matchMedia('(prefers-reduced-motion: reduce)');
    var phone = window.matchMedia('(max-width: 639px)');
    var raf = 0, visible = false;
    function loop(now) { render(now); raf = requestAnimationFrame(loop); }
    function update() {
      var run = visible && !still.matches && !phone.matches && !document.hidden;
      if (run && !raf) raf = requestAnimationFrame(loop);
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    }
    if ('ResizeObserver' in window) new ResizeObserver(function () { resize(); render(performance.now()); }).observe(host);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; update(); }).observe(host);
    }
    [still, phone].forEach(function (m) { if (m.addEventListener) m.addEventListener('change', update); });
    document.addEventListener('visibilitychange', update);
  }
  document.querySelectorAll('canvas.fo-dither').forEach(mountDither);
})();

/* Reader list: show only the notes that fit whole in the pane. */
(function () {
  var list = document.querySelector('.fo-notes');
  if (!list) return;
  var pane = list.parentElement;
  function fit() {
    var notes = list.querySelectorAll('.fo-note');
    notes.forEach(function (n) { n.hidden = false; });
    var bottom = pane.getBoundingClientRect().bottom;
    var cut = false;
    notes.forEach(function (n) {
      if (cut || n.getBoundingClientRect().bottom > bottom + 0.5) { cut = true; n.hidden = true; }
    });
  }
  fit();
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(pane);
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-set-lang]')) setTimeout(fit, 0);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
