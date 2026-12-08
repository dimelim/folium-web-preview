(function () {
  'use strict'
  var D = window.FOLIUM_I18N
  var root = document.documentElement
  var $ = function (s, el) { return (el || document).querySelector(s) }
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)) }
  var reduce = matchMedia('(prefers-reduced-motion: reduce)')
  var lang = root.lang === 'es' ? 'es' : 'en'

  function t(key, vars) {
    var s = (D[lang] && D[lang][key]) || D.en[key] || key
    if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k])
    return s
  }
  function store(k, v) { try { localStorage.setItem(k, v) } catch (e) {} }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') }
  function icon(name) { return '<svg class="i i-' + name + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>' }
  function setIcon(btn, name) { var u = btn.querySelector('svg.i use'); if (u) u.setAttribute('href', '#i-' + name) }

  /* language */
  var renderers = []
  function applyLang(next) {
    lang = next === 'es' ? 'es' : 'en'
    root.lang = lang
    $$('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'))
      if (el.tagName === 'TITLE') { document.title = v; return }
      if (el.innerHTML !== v) el.innerHTML = v
    })
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))) })
    $$('[data-i18n-content]').forEach(function (el) { el.setAttribute('content', t(el.getAttribute('data-i18n-content'))) })
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)) })
    renderers.forEach(function (fn) { fn() })
  }
  $$('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-lang')
      store('folium-lang', l)
      applyLang(l)
    })
  })

  /* site theme */
  var THEMES = ['light', 'dark', 'sepia']
  var THEME_ICON = { light: 'sun', dark: 'moon', sepia: 'paper' }
  var THEME_BG = { light: '#ffffff', dark: '#141414', sepia: '#f6efde' }
  function paintSiteTheme() {
    var cur = root.getAttribute('data-theme')
    $$('[data-site-theme]').forEach(function (b) {
      setIcon(b, THEME_ICON[cur])
      b.setAttribute('aria-label', t('theme.change', { t: t('theme.' + cur).toLowerCase() }))
    })
    $$('meta[name="theme-color"]').forEach(function (m) { m.setAttribute('content', THEME_BG[cur]) })
  }
  $$('[data-site-theme]').forEach(function (b) {
    b.addEventListener('click', function () {
      var cur = root.getAttribute('data-theme')
      var next = THEMES[(THEMES.indexOf(cur) + 1) % 3]
      root.setAttribute('data-theme', next)
      store('folium-theme', next)
      paintSiteTheme()
    })
  })
  renderers.push(paintSiteTheme)

  /* nav */
  var nav = $('.nav')
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8) }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  var menu = $('#menu')
  var burger = $('.burger')
  var menuOpen = false
  function setMenu(open) {
    menuOpen = open
    burger.setAttribute('aria-expanded', String(open))
    burger.setAttribute('data-i18n-aria', open ? 'nav.close' : 'nav.menu')
    burger.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.menu'))
    setIcon(burger, open ? 'close' : 'menu')
    document.body.classList.toggle('menu-open', open)
    if (open) {
      menu.hidden = false
      requestAnimationFrame(function () { menu.classList.add('open') })
      var first = $('a', menu)
      if (first) first.focus({ preventScroll: true })
    } else {
      menu.classList.remove('open')
      setTimeout(function () { if (!menuOpen) menu.hidden = true }, reduce.matches ? 0 : 200)
    }
  }
  burger.addEventListener('click', function () { setMenu(!menuOpen) })
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false) }) })
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuOpen) { setMenu(false); burger.focus() }
  })
  matchMedia('(min-width: 768px)').addEventListener('change', function (e) { if (e.matches && menuOpen) setMenu(false) })

  /* downloads */
  if (/Android/i.test(navigator.userAgent)) {
    $$('.js-dl [data-i18n]').forEach(function (s) { s.setAttribute('data-i18n', 'hero.dl.android') })
    $$('.js-also').forEach(function (a) { a.setAttribute('data-i18n', 'hero.also.android') })
  }

  /* app window */
  var DOCS = [
    { id: 1, folder: 'research', tags: ['ref'], fav: true, recent: 1, prog: 0.19, pages: 64, cover: 'classic' },
    { id: 4, folder: 'work', tags: ['review', 'ideas'], fav: true, recent: 2, prog: 0.33, pages: 42, cover: 'number', big: '3' },
    { id: 6, folder: 'research', tags: ['ideas', 'ref'], fav: true, recent: 3, prog: 0.66, pages: 212, cover: 'center' },
    { id: 3, folder: 'work', tags: ['review'], fav: false, recent: 4, prog: 0.8, pages: 18, cover: 'number', big: 'Q3' },
    { id: 7, folder: 'home', tags: ['review'], fav: false, recent: 0, prog: 0, pages: 3, sheet: true, cover: 'sheet' },
    { id: 2, folder: 'research', tags: ['ideas'], fav: false, recent: 0, prog: 0.42, pages: 148, cover: 'band' },
    { id: 8, folder: 'home', tags: ['ideas'], fav: false, recent: 5, prog: 0.25, pages: 24, cover: 'center' },
    { id: 5, folder: 'home', tags: ['ref'], fav: false, recent: 0, prog: 1, pages: 36, cover: 'band' }
  ]
  var FOLDER = { work: ['briefcase', 'g-blue'], research: ['book', 'g-green'], home: ['home', 'g-orange'] }
  var TAG = { review: 'yellow', ref: 'blue', ideas: 'pink' }
  var LABEL = { all: 'app.all', recent: 'app.recent', fav: 'app.fav', history: 'app.history', 'f:work': 'app.f.work', 'f:research': 'app.f.research', 'f:home': 'app.f.home', 't:review': 'app.t.review', 't:ref': 'app.t.ref', 't:ideas': 'app.t.ideas' }

  function matches(d, f) {
    if (f === 'all') return true
    if (f === 'recent') return d.recent > 0
    if (f === 'fav') return d.fav
    if (f === 'history') return d.prog > 0
    if (f.indexOf('f:') === 0) return d.folder === f.slice(2)
    if (f.indexOf('t:') === 0) return d.tags.indexOf(f.slice(2)) > -1
    return true
  }
  function lines(n) { var s = ''; var w = [92, 80, 88, 64, 86, 72]; for (var i = 0; i < n; i++) s += '<i style="width:' + w[i % w.length] + '%"></i>'; return s }
  function cover(d) {
    var title = esc(t('doc.' + d.id))
    var by = esc(t('doc.' + d.id + '.by'))
    var inner
    if (d.cover === 'sheet') {
      var cells = ''
      for (var i = 0; i < 21; i++) cells += '<i></i>'
      inner = '<div class="cv-sheet-head"><div class="cv-kicker">' + by + '</div><div class="cv-title">' + title + '</div></div><div class="cv-sheet">' + cells + '</div>'
    } else if (d.cover === 'number') {
      inner = '<div class="cv-kicker">' + by + '</div><div class="cv-big" style="margin-top:14%">' + esc(d.big) + '</div><div class="cv-rule"></div><div class="cv-title" style="margin-top:0">' + title + '</div>'
    } else if (d.cover === 'center') {
      inner = '<div class="cv-center"><div class="cv-kicker">' + by + '</div><div class="cv-rule"></div><div class="cv-title" style="margin-top:0">' + title + '</div></div>'
    } else if (d.cover === 'band') {
      inner = '<div class="cv-kicker">' + by + '</div><div class="cv-title">' + title + '</div><div class="cv-band"></div>'
    } else {
      inner = '<div class="cv-kicker">' + by + '</div><div class="cv-title">' + title + '</div><div class="cv-rule"></div><div class="cv-lines">' + lines(5) + '</div>'
    }
    var prog = d.prog > 0 && d.prog < 1 ? '<span class="prog"><i style="width:' + Math.round(d.prog * 100) + '%"></i></span>' : ''
    return '<span class="cover" aria-hidden="true">' + inner + prog + '</span>'
  }

  var app = $('.app')
  var grid = $('#appGrid')
  var state = { filter: 'all', view: 'library', doc: 1, theme: 'light' }

  function renderApp() {
    var list = DOCS.filter(function (d) { return matches(d, state.filter) })
    if (state.filter === 'recent') list.sort(function (a, b) { return a.recent - b.recent })
    grid.innerHTML = list.length ? list.map(function (d) {
      var f = FOLDER[d.folder]
      var meta = d.tags.map(function (tg) { return '<span class="tagmark tm-' + TAG[tg] + '"></span>' }).join('') +
        '<span class="by">' + esc(t(d.sheet ? 'app.sheets' : 'app.pages', { n: d.pages })) + '</span>'
      return '<button class="card" type="button" data-doc="' + d.id + '">' + cover(d) +
        '<span class="card-t">' + esc(t('doc.' + d.id)) + '</span>' +
        '<span class="card-m"><span class="g ' + f[1] + '">' + icon(f[0]) + '</span>' + meta + '</span></button>'
    }).join('') : '<p class="empty">' + esc(t('app.empty')) + '</p>'
    $('.lib-name', app).textContent = t(LABEL[state.filter])
    $('.lib-n', app).textContent = String(list.length)
    $$('[data-count]', app).forEach(function (el) {
      el.textContent = String(DOCS.filter(function (d) { return matches(d, el.getAttribute('data-count')) }).length)
    })
    $$('.side-item', app).forEach(function (b) {
      var on = state.view === 'library' ? b.getAttribute('data-filter') === state.filter : b.getAttribute('data-open') === String(state.doc)
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current')
    })
    $$('[data-mtab]', app).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mtab') === state.view)) })
    var doc = DOCS.filter(function (d) { return d.id === state.doc })[0]
    var title = $('.rd-title', app)
    title.setAttribute('data-i18n', 'doc.' + doc.id)
    title.textContent = t('doc.' + doc.id)
    var page = Math.max(1, Math.round(doc.prog * doc.pages)) || 1
    if (doc.id === 1) page = 12
    $('.rd-num', app).textContent = String(page)
    $('.rd-of', app).textContent = '/ ' + doc.pages
    $('.pg-foot', app).textContent = page + ' / ' + doc.pages
    var name = t('theme.' + state.theme)
    $$('[data-app-theme-btn]', app).forEach(function (b) {
      setIcon(b, THEME_ICON[state.theme])
      $('.app-theme-val', b).textContent = name
      b.setAttribute('aria-label', t('app.theme.label', { t: name.toLowerCase() }))
    })
  }
  function setView(view, animate) {
    state.view = view
    app.setAttribute('data-view', view)
    if (animate && !reduce.matches) {
      app.classList.remove('swap'); void app.offsetWidth; app.classList.add('swap')
    }
    if (view === 'reader') $('.desk', app).scrollTop = 0
    renderApp()
  }
  app.addEventListener('click', function (e) {
    var el = e.target.closest('button')
    if (!el || !app.contains(el)) return
    if (el.hasAttribute('data-filter')) { state.filter = el.getAttribute('data-filter'); setView('library', true); grid.scrollTop = 0 }
    else if (el.hasAttribute('data-open')) { state.doc = +el.getAttribute('data-open'); setView('reader', true) }
    else if (el.hasAttribute('data-doc')) { state.doc = +el.getAttribute('data-doc'); setView('reader', true) }
    else if (el.hasAttribute('data-back')) setView('library', true)
    else if (el.hasAttribute('data-mtab')) setView(el.getAttribute('data-mtab'), true)
    else if (el.hasAttribute('data-app-theme-btn')) {
      state.theme = THEMES[(THEMES.indexOf(state.theme) + 1) % 3]
      app.setAttribute('data-app-theme', state.theme)
      renderApp()
    } else if (el.closest('.rd-tools')) {
      $$('.rd-tools button', app).forEach(function (b) { b.classList.toggle('on', b === el); b.setAttribute('aria-pressed', String(b === el)) })
    }
  })
  renderers.push(renderApp)

  /* annotate demo */
  var target = $('.target')
  var out = $('#mdOut')
  var demo = { kind: 'highlight', color: null, touched: false }
  function renderDemo(fresh) {
    target.setAttribute('data-kind', demo.kind)
    if (demo.color) { target.setAttribute('data-c', demo.color); target.setAttribute('data-on', '') }
    else target.removeAttribute('data-on')
    $$('[data-kind]', $('.demo-tools')).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-kind') === demo.kind)) })
    $$('[data-color]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-color') === demo.color)) })
    var head = '<span class="md-h"># </span>' + esc(t('doc.1')) + '\n\n<span class="md-h">## </span>' + esc(t('ann.md.h')) + '\n\n'
    var body = demo.color
      ? '<span class="' + (fresh ? 'md-new' : '') + '"><span class="md-h">&gt; </span><span class="md-q">' + esc(t('ann.sentence')) + '</span>\n\n<span class="md-m">' +
        esc(t('ann.md.page') + ', ' + t('kind.' + demo.kind) + ', ' + t('c.' + demo.color).toLowerCase()) + '</span></span>'
      : '<span class="md-m">' + esc(t('ann.md.none')) + '</span>'
    out.innerHTML = head + body
  }
  $('.demo-tools').addEventListener('click', function (e) {
    var b = e.target.closest('button')
    if (!b) return
    demo.touched = true
    if (b.hasAttribute('data-kind')) { demo.kind = b.getAttribute('data-kind'); if (!demo.color) demo.color = 'yellow' }
    else if (b.hasAttribute('data-color')) demo.color = b.getAttribute('data-color')
    else if (b.hasAttribute('data-clear')) demo.color = null
    renderDemo(true)
  })
  renderers.push(function () { renderDemo(false) })
  if ('IntersectionObserver' in window) {
    var demoIo = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) {
        demoIo.disconnect()
        setTimeout(function () { if (!demo.touched) { demo.color = 'yellow'; renderDemo(true) } }, reduce.matches ? 0 : 700)
      }
    }, { threshold: 0.6 })
    demoIo.observe($('.demo-paper'))
  }

  /* organize */
  var rows = $('#orgRows')
  var orgTag = 'all'
  var ORDER = [4, 1, 6, 3, 2, 7, 8, 5]
  function renderRows() {
    var list = ORDER.map(function (id) { return DOCS.filter(function (d) { return d.id === id })[0] })
      .filter(function (d) { return orgTag === 'all' || d.tags.indexOf(orgTag) > -1 })
    rows.innerHTML = list.map(function (d, i) {
      var f = FOLDER[d.folder]
      var page = Math.max(1, Math.round(d.prog * d.pages))
      var p = d.prog >= 1 ? esc(t('org.done')) : d.prog > 0 ? page + ' / ' + d.pages : '0 / ' + d.pages
      return '<li style="animation-delay:' + i * 30 + 'ms"><span class="thumb" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>' +
        '<div style="min-width:0"><p class="row-t">' + esc(t('doc.' + d.id)) + '</p><p class="row-f"><span class="g ' + f[1] + '">' + icon(f[0]) + '</span>' + esc(t('app.f.' + d.folder)) + '</p></div>' +
        '<span class="row-tags">' + d.tags.map(function (tg) { return '<span class="tagmark tm-' + TAG[tg] + '" title="' + esc(t('app.t.' + tg)) + '"></span>' }).join('') + '</span>' +
        '<span class="row-p"><span class="bar"><i style="width:' + Math.round(d.prog * 100) + '%"></i></span>' + p + '</span></li>'
    }).join('')
  }
  $$('[data-tag]').forEach(function (b) {
    b.addEventListener('click', function () {
      orgTag = b.getAttribute('data-tag')
      $$('[data-tag]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)) })
      renderRows()
    })
  })
  renderers.push(renderRows)

  /* live between devices */
  var live = { page: 14, step: 0, timer: 0, visible: false }
  var SPOTS = [[38, 34], [62, 46], [30, 58], [70, 30], [48, 70]]
  var cursor = $('.js-cursor')
  var ghost = $('.js-cursor-ghost')
  function renderLive() {
    $('.js-chip-phone').textContent = t('live.chip2', { n: live.page })
    $('.js-chip-desk').textContent = t('live.chip', { n: live.page })
  }
  function liveTick() {
    var s = SPOTS[live.step % SPOTS.length]
    cursor.style.left = s[0] + '%'; cursor.style.top = s[1] + '%'
    ghost.style.left = (s[0] - 6) + '%'; ghost.style.top = (s[1] - 8) + '%'
    live.step++
    if (live.step % SPOTS.length === 0) {
      var pages = $$('.js-desk-page, .js-phone-page')
      pages.forEach(function (p) { p.classList.add('turn') })
      setTimeout(function () {
        live.page = live.page >= 18 ? 14 : live.page + 1
        renderLive()
        pages.forEach(function (p) { p.classList.remove('turn') })
      }, 450)
    }
  }
  function liveRun() {
    clearInterval(live.timer)
    if (live.visible && !reduce.matches && !document.hidden) live.timer = setInterval(liveTick, 1500)
  }
  renderers.push(renderLive)
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { live.visible = es[0].isIntersecting; liveRun() }, { threshold: 0.2 }).observe($('.devices'))
  }
  document.addEventListener('visibilitychange', liveRun)
  liveTick()

  /* dither field, ported from app/src/ds/dither.ts */
  var VERTEX = 'attribute vec2 corner; void main() { gl_Position = vec4(corner, 0.0, 1.0); }'
  var FRAGMENT = [
    'precision highp float;',
    'const float CEILING = 0.8;',
    'uniform vec2 u_cells; uniform float u_time; uniform float u_gone; uniform vec2 u_origin;',
    'uniform vec2 u_light; uniform float u_spread; uniform float u_strength;',
    'uniform vec3 u_ground; uniform vec3 u_middle; uniform vec3 u_top;',
    'float bayer2(vec2 cell) { cell = floor(cell); return fract(cell.x / 2.0 + cell.y * cell.y * 0.75); }',
    'float bayer4(vec2 cell) { return bayer2(0.5 * cell) * 0.25 + bayer2(cell); }',
    'float bayer8(vec2 cell) { return bayer4(0.5 * cell) * 0.25 + bayer2(cell); }',
    'float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'float noise(vec2 p) { vec2 w = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hash(w), hash(w + vec2(1.0, 0.0)), f.x), mix(hash(w + vec2(0.0, 1.0)), hash(w + vec2(1.0, 1.0)), f.x), f.y); }',
    'void main() {',
    '  vec2 cell = floor(gl_FragCoord.xy);',
    '  vec2 uv = (cell + 0.5) / u_cells;',
    '  float aspect = u_cells.x / u_cells.y;',
    '  vec2 point = (uv - 0.5) * vec2(aspect, 1.0);',
    '  float drift = u_time * 0.02;',
    '  vec2 bend = vec2(noise(point * 1.2 + vec2(drift, 1.7)), noise(point * 1.2 + vec2(4.3, -0.8 * drift))) - 0.5;',
    '  vec2 bent = point + bend * 0.28 * u_spread;',
    '  vec2 light = (vec2(u_light.x, 1.0 - u_light.y) - 0.5) * vec2(aspect, 1.0) + 0.06 * u_spread * vec2(sin(drift * 1.3), cos(drift * 0.9 + 1.7));',
    '  float reach = length(bent - light) / u_spread;',
    '  float glow = exp(-reach * reach * 1.9) * (0.85 + 0.3 * noise(bent * 1.3 - vec2(0.5 * drift, 2.1)));',
    '  float value = clamp(glow * u_strength, 0.0, CEILING) * 2.0;',
    '  float threshold = bayer8(cell) + 0.5 / 64.0;',
    '  float level = min(floor(value) + step(threshold, fract(value)), 2.0);',
    '  vec3 colour = level > 1.5 ? u_top : level > 0.5 ? u_middle : u_ground;',
    '  vec2 away = (uv - vec2(u_origin.x, 1.0 - u_origin.y)) * vec2(aspect, 1.0);',
    '  float farthest = length(vec2(aspect, 1.0));',
    '  float stay = clamp(length(away) / farthest, 0.0, 1.0) * 0.72 + threshold * 0.27;',
    '  float alpha = step(u_gone, stay);',
    '  if (u_gone > 0.0 && stay - u_gone < 0.05) colour = u_top;',
    '  gl_FragColor = vec4(colour * alpha, alpha);',
    '}'
  ].join('\n')
  function hex(h) { return [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255] }
  var TONES = ['#0f2466', '#2456d6', '#5a8bff'].map(hex)
  var LOOK = { light: [0.84, 0.94], spread: 1, strength: 0.95, cell: 2 }
  var NARROW = { light: [0.88, 0.02], spread: 0.46, strength: 0.95, cell: 2 }

  function compile(gl, type, src) {
    var s = gl.createShader(type)
    gl.shaderSource(s, src); gl.compileShader(s)
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null
  }
  function dither(canvas, opts) {
    var gl = null
    try { gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: 'low-power' }) } catch (e) {}
    if (!gl) return null
    var v = compile(gl, gl.VERTEX_SHADER, VERTEX), f = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT), p = gl.createProgram()
    if (!v || !f || !p) return null
    gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null
    gl.useProgram(p)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    var corner = gl.getAttribLocation(p, 'corner')
    gl.enableVertexAttribArray(corner)
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)
    var u = function (n) { return gl.getUniformLocation(p, n) }
    gl.uniform3fv(u('u_ground'), TONES[0]); gl.uniform3fv(u('u_middle'), TONES[1]); gl.uniform3fv(u('u_top'), TONES[2])
    gl.uniform1f(u('u_gone'), 0); gl.uniform2fv(u('u_origin'), [0.5, 0.5])
    var uCells = u('u_cells'), uTime = u('u_time'), uLight = u('u_light'), uSpread = u('u_spread'), uStrength = u('u_strength')
    var host = canvas.parentElement
    var r = {
      canvas: canvas,
      visible: false,
      resize: function () {
        var look = opts.look()
        var cols = Math.max(1, Math.ceil(host.clientWidth / look.cell))
        var rowsN = Math.max(1, Math.ceil(host.clientHeight / look.cell))
        if (canvas.width !== cols || canvas.height !== rowsN) {
          canvas.width = cols; canvas.height = rowsN
          canvas.style.width = cols * look.cell + 'px'; canvas.style.height = rowsN * look.cell + 'px'
        }
        gl.viewport(0, 0, cols, rowsN)
        gl.uniform2f(uCells, cols, rowsN)
        gl.uniform2fv(uLight, look.light); gl.uniform1f(uSpread, look.spread); gl.uniform1f(uStrength, look.strength)
      },
      render: function (sec) {
        gl.uniform1f(uTime, sec)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      }
    }
    return r
  }
  var narrowMq = matchMedia('(max-width: 767px)')
  var fields = []
  $$('.field canvas').forEach(function setup(c) {
    var isCta = c.parentElement.classList.contains('field-cta')
    c.addEventListener('webglcontextlost', function (e) {
      e.preventDefault()
      c.style.display = 'none'
      window.__ditherLost = true
      fields = fields.filter(function (x) { return x.canvas !== c })
    })
    c.addEventListener('webglcontextrestored', function () {
      var fresh = c.cloneNode(false)
      c.replaceWith(fresh)
      setup(fresh)
    })
    var r = dither(c, {
      look: function () {
        if (isCta) return narrowMq.matches ? { light: [0.5, 0.15], spread: 0.6, strength: 0.95, cell: 2 } : { light: [0.5, 0.1], spread: 0.9, strength: 0.95, cell: 2 }
        return narrowMq.matches ? NARROW : LOOK
      }
    })
    if (!r) { c.style.display = 'none'; return }
    r.resize(); r.render(12)
    fields.push(r)
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { r.visible = es[0].isIntersecting; kick() }).observe(c.parentElement)
    }
    if ('ResizeObserver' in window) new ResizeObserver(function () { r.resize(); r.render(clock()) }).observe(c.parentElement)
  })
  var t0 = performance.now(), raf = 0, last = 0
  function clock() { return reduce.matches ? 12 : 12 + (performance.now() - t0) / 1000 }
  function frame(now) {
    raf = 0
    var any = false
    if (now - last > 32) {
      last = now
      fields.forEach(function (r) { if (r.visible) { r.render(clock()); any = true } })
    } else any = fields.some(function (r) { return r.visible })
    if (any && !reduce.matches && !document.hidden) raf = requestAnimationFrame(frame)
  }
  function kick() {
    if (reduce.matches) { fields.forEach(function (r) { r.render(12) }); return }
    if (!raf) raf = requestAnimationFrame(frame)
  }
  document.addEventListener('visibilitychange', kick)
  reduce.addEventListener('change', function () { kick(); liveRun() })

  /* reveal */
  var rv = $$('.rv')
  if ('IntersectionObserver' in window && !reduce.matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    rv.forEach(function (el) { io.observe(el) })
  } else rv.forEach(function (el) { el.classList.add('in') })

  applyLang(lang)
})()
