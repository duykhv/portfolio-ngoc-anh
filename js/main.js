/* The carousel, the riding horses, petals, the music box and the viewers. No canvas: everything is moved with transforms. */
(function () {
  'use strict';
  var root = document.documentElement, $ = function (s) { return document.querySelector(s); };
  function all(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function on() { return root.dataset.fx !== 'off'; }
  var hoa = $('#hoa'), roi = $('#roi');

  /* ---------- carousel ---------- */
  var quay = $('#quay'), ngua = all('.n', quay), bien = $('.bien'), goc = 0.35, v = 0.3, cam = null, keo = 0, truoc = -1, thay = true, last = 0;
  var hinh = ngua.map(function (a) { return a.querySelector('img'); });
  function ve(t) {
    var S = quay.clientWidth / 1024, best = -2, bi = 0;
    ngua.forEach(function (a, i) {
      var g = goc + i * Math.PI / 3, c = Math.cos(g), x = 512 + 318 * Math.sin(g), y = 776 + 32 * c, s = 0.78 + 0.22 * (c + 1) / 2;
      a.style.transform = 'translate3d(' + (x * S).toFixed(1) + 'px,' + (y * S).toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ')';
      a.style.zIndex = c > 0 ? 60 + Math.round(c * 30) : 20 + Math.round(c * 10);
      var f = (c < 0 ? -1 : 1) * Math.max(0.06, Math.pow(Math.abs(c), 0.55)), nhay = Math.sin(goc * 3 + i * 2.1);
      hinh[i].style.transform = 'translate(-50%,' + ((-34 + nhay * 17) * S).toFixed(1) + 'px) scaleX(' + f.toFixed(3) + ') rotate(' + (nhay * 2.4).toFixed(2) + 'deg)';
      if (c > best) { best = c; bi = i; }
    });
    if (bi !== truoc) { truoc = bi; bien.textContent = 'Bài ' + (bi + 1) + ', ' + ngua[bi].dataset.t; }
  }
  function chay(t) {
    requestAnimationFrame(chay);
    var dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
    if (!thay || document.hidden) return;
    if (cam) return;
    var nen = on() ? (nhac.dang ? 0.42 : 0.3) : 0; if (!on()) v *= 0.9;
    v += (nen - v) * Math.min(1, dt * 1.1);
    if (Math.abs(v) < 0.002) return;
    goc += v * dt; ve();
  }
  quay.addEventListener('pointerdown', function (e) { cam = { x: e.clientX, t: e.timeStamp }; keo = 0; v = 0; });
  addEventListener('pointermove', function (e) {
    if (!cam) return;
    var dx = e.clientX - cam.x; keo += Math.abs(dx);
    if (keo > 5) quay.classList.add('cam');
    var d = dx / (quay.clientWidth * 0.33); goc += d; v = Math.max(-5, Math.min(5, d / Math.max(0.008, (e.timeStamp - cam.t) / 1000)));
    cam.x = e.clientX; cam.t = e.timeStamp; ve();
  });
  function tha() { cam = null; quay.classList.remove('cam'); }
  addEventListener('pointerup', tha); addEventListener('pointercancel', tha);
  quay.addEventListener('click', function (e) { if (keo > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
  addEventListener('resize', function () { ve(); });

  /* a chosen horse leaps off the ride, clouds roll over, and the page is at its exercise */
  var man = $('#man'), ban = false;
  ngua.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      if (!on() || e.ctrlKey || e.metaKey || !e.isTrusted && !e.detail) return;
      e.preventDefault(); if (ban) return; ban = true;
      var g = hinh[i], r = g.getBoundingClientRect(), W = innerWidth, H = innerHeight, c = g.cloneNode(), k = Math.min(W * 0.62, H * 0.62) / g.offsetWidth, h = g.offsetHeight, w = g.offsetWidth;
      c.id = 'phi'; c.style.cssText = 'width:' + w + 'px'; document.body.appendChild(c); a.style.visibility = 'hidden'; man.style.visibility = 'visible';
      no(r.left + r.width / 2, r.top + r.height / 2, 16); tinh(3);
      var s0 = r.height / h;
      function at(x, y, s, d) { return 'translate(' + (x - w / 2) + 'px,' + (y - h / 2) + 'px) scale(' + s + ') rotate(' + d + 'deg)'; }
      c.animate([{ transform: at(r.left + r.width / 2, r.top + r.height / 2, s0, 0) }, { transform: at(W * 0.42, H * 0.42, k * 0.9, -13), offset: 0.34 }, { transform: at(W * 0.52, H * 0.54, k, 5), offset: 0.55 }, { transform: at(W * 0.62, H * 0.44, k * 0.95, -8), offset: 0.74 }, { transform: at(W * 1.6, H * 0.3, k * 0.9, -14) }], { duration: 1900, easing: 'ease-in-out', fill: 'both' }).onfinish = function () { c.remove(); };
      man.animate([{ transform: 'translateY(130%)' }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' }).onfinish = function () {
        root.style.scrollBehavior = 'auto'; location.hash = a.hash; $(a.hash).scrollIntoView();
        setTimeout(function () {
          root.style.scrollBehavior = '';
          man.animate([{ transform: 'none' }, { transform: 'translateY(-130%)' }], { duration: 820, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' }).onfinish = function (x) { man.getAnimations().forEach(function (y) { y.cancel(); }); man.style.visibility = ''; a.style.visibility = ''; ban = false; };
        }, 380);
      };
    });
  });

  /* the sky answers the pointer */
  var bay = all('.bay'), md = $('.mo-dau');
  md.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch' || !on()) return;
    var x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    troi.style.translate = (-x * 26).toFixed(1) + 'px ' + (-y * 14).toFixed(1) + 'px'; may.style.translate = (x * 46).toFixed(1) + 'px 0'; mayb.style.translate = (-x * 30).toFixed(1) + 'px 0';
    bay.forEach(function (b, k) { b.style.translate = (x * (k ? -34 : 52)).toFixed(1) + 'px ' + (y * 26).toFixed(1) + 'px'; });
  }, { passive: true });

  /* ---------- effects run only on screen ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (x) { x.target.classList.toggle('xa', !x.isIntersecting); if (x.target.classList.contains('mo-dau')) thay = x.isIntersecting; });
  }, { rootMargin: '80px' });
  all('.mo-dau,.giay,.dem,.phong,.kh,.mep').forEach(function (x) { io.observe(x); });

  /* ---------- scroll: rail, current link, horses on their poles ---------- */
  var ri = $('.ray i'), rh = $('.ray img'), muc = all('[data-muc]'), link = all('.dau nav a'), con = all('.con'), nay = '', cho = false, may = $('.m2'), mayb = $('.m1'), troi = $('.troi');
  function cuon() {
    cho = false;
    var y = scrollY, H = innerHeight, p = Math.min(1, y / Math.max(1, root.scrollHeight - H));
    ri.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    rh.style.transform = 'translate(' + (p * innerWidth).toFixed(1) + 'px,' + (on() ? Math.sin(y / 60) * 2.5 : 0).toFixed(1) + 'px) rotate(' + (on() ? Math.sin(y / 60 + 1) * 7 : 0).toFixed(1) + 'deg)';
    if (on()) {
      con.forEach(function (c, i) {
        var r = c.closest('.nd').getBoundingClientRect(); if (r.bottom < 0 || r.top > H) return;
        c.style.transform = 'translateY(' + (Math.sin(y / 170 + i) * 24).toFixed(1) + 'px) rotate(' + (Math.sin(y / 170 + i + 1.2) * 4).toFixed(2) + 'deg)';
      });
    }
    canh();
    var id = ''; muc.forEach(function (m) { if (m.getBoundingClientRect().top < H * 0.45) id = m.id; });
    if (id !== nay) { nay = id; link.forEach(function (a) { var o = a.getAttribute('href') === '#' + id; a.setAttribute('aria-current', o); if (o) a.parentNode.scrollTo({ left: a.offsetLeft - a.parentNode.clientWidth / 2, behavior: on() ? 'smooth' : 'auto' }); }); }
  }
  addEventListener('scroll', function () { if (!cho) { cho = true; requestAnimationFrame(cuon); } }, { passive: true });
  addEventListener('resize', cuon);

  /* ---------- painted worlds: camera, riding horse and big word follow the scroll ---------- */
  var nho = innerWidth <= 900, px = 0, py = 0, tx = 0, ty = 0;
  var the = all('.bai,.gioi').map(function (s, i) {
    return { s: s, nen: s.querySelector('.nen'), che: s.querySelector('.che'), mc: s.querySelector('.mo-canh'), tu: s.querySelector('.tu'), ng: s.querySelector('.phi-vao'), chu: s.querySelector('.chu'), vien: s.querySelector('.vien'), dat: all('.dat', s), k: s.classList.contains('phai') ? 1 : -1 };
  }), tr = all('.tr'), loi = $('.loi'), san = $('.san'), xa = all('.xa1,.xa2'), meo = $('.meo');
  function kep(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function em(x) { x = kep(x); return x * x * (3 - 2 * x); }
  function xoa() { the.forEach(function (o) { [o.nen, o.tu, o.ng, o.chu, o.vien].concat(o.dat).forEach(function (e) { if (e) e.style.transform = e.style.opacity = ''; }); if (o.che) o.che.style.opacity = 0.45; }); tr.concat([loi, san, troi, may, mayb, meo], xa).forEach(function (e) { e.style.transform = e.style.opacity = e.style.visibility = ''; }); san.style.animation = 'none'; }
  function canh() {
    if (!on()) return;
    var H = innerHeight, W = innerWidth, y = scrollY;
    if (y < H * 1.7) {
      var p = nho ? 0 : kep(y / (H * 0.65)), q = p * p;
      troi.style.transform = 'scale(' + (1 + q * 0.22).toFixed(4) + ')';
      if (!nho) {
        san.style.animation = p > 0 ? 'none' : ''; san.style.transform = p > 0 ? 'translate3d(' + (-W * 0.2 * em(p)).toFixed(1) + 'px,' + (H * 0.07 * q).toFixed(1) + 'px,0) scale(' + (1 + q * 0.75).toFixed(4) + ')' : '';
        loi.style.transform = 'translate3d(' + (-W * 0.12 * q).toFixed(1) + 'px,0,0)'; loi.style.opacity = (1 - em(p * 1.7)).toFixed(3); loi.style.visibility = p > 0.62 ? 'hidden' : ''; meo.style.opacity = 1 - kep(p * 3);
        may.style.transform = 'translate3d(0,' + (-H * 0.09 * p).toFixed(1) + 'px,0) scale(' + (1 + q * 0.5).toFixed(3) + ')'; mayb.style.transform = 'translate3d(0,' + (-H * 0.03 * p).toFixed(1) + 'px,0) scaleX(-1)';
        xa.forEach(function (e, i) { e.style.transform = 'translate3d(' + ((i ? -1 : 1) * W * 0.07 * q).toFixed(1) + 'px,0,0) scale(' + (1 + q * 0.3).toFixed(3) + ')'; });
      }
    }
    the.forEach(function (o) {
      var r = o.s.getBoundingClientRect(); if (r.bottom < -40 || r.top > H + 40) return;
      var t = kep(-r.top / Math.max(1, r.height - H)), rong = o.nen.offsetWidth - W;
      o.nen.style.transform = 'translate3d(' + ((nho ? (0.5 - t) * rong * 0.86 : 0) - px * 22).toFixed(1) + 'px,' + (-py * 12).toFixed(1) + 'px,0) scale(' + (1.035 + t * 0.13).toFixed(4) + ')';
      if (o.vien) o.vien.style.transform = 'translate3d(' + (px * 60).toFixed(1) + 'px,' + (py * 16 + (o.mc ? kep(r.top / H) * 120 : 0)).toFixed(1) + 'px,0)';
      o.dat.forEach(function (d, i) { d.style.transform = 'translate3d(' + (px * (i ? 26 : 34)).toFixed(1) + 'px,0,0)'; });
      if (!o.mc) return;
      var m = o.mc.getBoundingClientRect(), q = kep(-m.top / Math.max(1, m.height - H)), vao = em(1 - m.top / H), ra = em((q - 0.45) / 0.55);
      if (m.bottom > -20) {
        var di = 1 - vao, x = o.k * (di * W * 0.78 + ra * W * (nho ? 0 : 0.2)) + px * 46, nhay = -Math.abs(Math.sin(di * 7.5)) * H * 0.13 * Math.min(1, di * 3) - Math.sin(ra * Math.PI * 0.5) * H * 0.16;
        o.ng.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + nhay.toFixed(1) + 'px,0) rotate(' + (-o.k * (-Math.sin(di * 15) * 7 * Math.min(1, di * 3) - ra * 9)).toFixed(2) + 'deg) scale(' + (1 + ra * 0.12).toFixed(3) + ')';
        o.tu.style.transform = 'translate3d(' + (-px * 34).toFixed(1) + 'px,' + (di * 24 - ra * 20).toFixed(1) + 'vh,0) scale(' + (1 + ra * 0.3).toFixed(3) + ')'; o.tu.style.opacity = (1 - ra).toFixed(3);
        o.chu.style.opacity = (1 - em((q - 0.72) / 0.28)).toFixed(3);
      }
      o.che.style.opacity = (0.4 * ra).toFixed(3);
    });
    if (!nho) tr.forEach(function (e) { var b = e.parentNode.getBoundingClientRect(); if (b.bottom < -300 || b.top > H + 300) return; var c = b.top + e.offsetTop - H / 2; if (Math.abs(c) < H * 1.2) e.style.transform = 'translate3d(' + (px * 24).toFixed(1) + 'px,' + (c * +e.dataset.p).toFixed(1) + 'px,0) rotate(' + (Math.sin(c / 260) * 4).toFixed(2) + 'deg)'; });
  }
  /* the camera leans gently toward the pointer */
  var lac = false;
  function nghieng() { px += (tx - px) * 0.07; py += (ty - py) * 0.07; canh(); if (Math.abs(tx - px) + Math.abs(ty - py) > 0.004) requestAnimationFrame(nghieng); else lac = false; }
  addEventListener('pointermove', function (e) { if (e.pointerType === 'touch' || !on()) return; tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; if (!lac) { lac = true; requestAnimationFrame(nghieng); } }, { passive: true });
  addEventListener('resize', function () { nho = innerWidth <= 900; xoa(); cuon(); });
  var ih = new IntersectionObserver(function (es) { es.forEach(function (x) { x.target.parentNode.classList.toggle('hien', x.isIntersecting); }); }, { threshold: 0.35 });
  all('.kh').forEach(function (k) { ih.observe(k); });
  var ik = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('hien'); ik.unobserve(x.target); } }); }, { rootMargin: '0px 0px -12% 0px' });
  all('.khoi').forEach(function (k) { ik.observe(k); });

  /* ---------- petals, stars ---------- */
  function R(a, b) { return a + Math.random() * (b - a); }
  function canhhoa(dau) {
    if (!on() || document.hidden || !thay) return setTimeout(canhhoa, 1500);
    var e = document.createElement('i'), x = R(-0.05, 1) * innerWidth, k = R(0.6, 1.35), H = roi.clientHeight; e.className = 'canhhoa'; roi.appendChild(e);
    var a = e.animate([0, 1, 2, 3, 4].map(function (i) { return { transform: 'translate3d(' + (x + i * R(10, 50) + (i % 2 ? 36 : 0)) + 'px,' + (-30 + (H + 60) * i / 4) + 'px,0) rotate(' + i * R(70, 130) + 'deg) scale(' + k + ')' }; }), { duration: R(11000, 19000), delay: dau ? -R(0, 9000) : 0 });
    a.onfinish = function () { e.remove(); canhhoa(); };
  }
  for (var i = 0, N = innerWidth < 700 ? 7 : 13; i < N; i++) canhhoa(true);
  /* every world has its own small things in the air */
  var SO = { hoa: 12, thu: 9, sao: 18, vong: 7, not: 11, bot: 14, dom: 18, dem: 22 };
  function T(x, y, s, r) { return 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + s + ') rotate(' + (r || 0) + 'deg)'; }
  function mot(h, l, dau) {
    if (!h.v || !on() || document.hidden) { h.c--; return; }
    var e = document.createElement('i'), W = h.clientWidth, H = h.clientHeight, x = R(0.02, 0.98) * W, y, k, f, d, o = 0;
    if (l === 'hoa' || l === 'thu') { k = R(0.7, 1.4); y = R(70, 150); e.className = l === 'hoa' ? 'canhhoa' : 'thu'; d = R(11000, 19000); f = [0, 1, 2, 3, 4].map(function (i) { return { transform: T(x + i * 26 + (i % 2 ? 44 : 0), -40 + (H + 80) * i / 4, k, i * (l === 'thu' ? (i % 2 ? 14 : -9) : y)) }; }); }
    else if (l === 'vong') { e.className = 'vongn'; y = R(0.66, 0.96) * H; x = R(0, 0.85) * W; d = R(4200, 6500); f = [{ transform: T(x, y, 0.05), opacity: 0.95 }, { transform: T(x, y, R(0.9, 1.5)), opacity: 0 }]; }
    else if (l === 'not') { e.className = 'not'; e.textContent = '\u266a\u266b\u2669\u266c'[Math.random() * 4 | 0]; k = R(0.7, 1.5); d = R(7000, 11000); f = [0, 1, 2, 3, 4].map(function (i) { return { transform: T(x + (i % 2 ? 34 : -14), H * (0.95 - i * 0.24), k, i % 2 ? 14 : -12), opacity: [0, 1, 1, 0.8, 0][i] }; }); }
    else if (l === 'bot') { e.className = 'bot'; k = R(0.5, 1.9); d = R(5500, 9500); f = [0, 1, 2, 3].map(function (i) { return { transform: T(x + (i % 2 ? 22 : -10), H * (1 - i * 0.3), k), opacity: [0, 1, 0.9, 0][i] }; }); }
    else if (Math.random() < 0.09 && l !== 'dom') { e.className = 'sbang'; y = R(0.05, 0.3) * H; d = 1100; o = R(500, 4000); f = [{ transform: T(x, y, 0.4, 28), opacity: 0 }, { transform: T(x + 150, y + 80, 1.2, 28), opacity: 1, offset: 0.4 }, { transform: T(x + 420, y + 223, 0.5, 28), opacity: 0 }]; }
    else if (l === 'dom' || Math.random() < 0.4 && l === 'dem') { e.className = 'lap'; y = R(0.35, 0.97) * H; k = R(0.8, 2); d = R(5000, 9000); f = [0, 1, 2, 3, 4].map(function (i) { return { transform: T(x + R(-70, 70), y + R(-60, 40), k), opacity: [0, 1, 0.25, 1, 0][i] }; }); }
    else { e.className = 'sao h'; y = R(0.03, l === 'dem' ? 0.7 : 0.55) * H; k = R(0.4, 1.2); d = R(2200, 4600); f = [{ transform: T(x, y, 0, 0) }, { transform: T(x, y, k, 45) }, { transform: T(x, y, 0, 90) }]; }
    h.appendChild(e);
    e.animate(f, { duration: d, delay: dau ? -R(0, d * 0.8) : o, fill: 'backwards', easing: l === 'hoa' || l === 'thu' ? 'linear' : 'ease-in-out' }).onfinish = function () { e.remove(); mot(h, l); };
  }
  function doi(h) { var n = Math.round(SO[h.dataset.h] * (innerWidth < 700 ? 0.55 : 1)); while (h.v && on() && h.c < n) { h.c++; mot(h, h.dataset.h === 'vong' && h.c > 4 ? 'hoa' : h.dataset.h, true); } }
  var hats = all('.hat'), ihh = new IntersectionObserver(function (es) { es.forEach(function (x) { x.target.v = x.isIntersecting; doi(x.target); }); });
  hats.forEach(function (h) { h.c = 0; ihh.observe(h); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(function () { hats.forEach(doi); }, 300); });
  all('.nl').forEach(function (b) { b.addEventListener('click', function (e) { no(e.clientX, e.clientY, 20); tinh(3); if (on()) b.firstElementChild.animate([{ transform: 'none' }, { transform: 'translateY(-15vh) rotate(-12deg)', offset: 0.4 }, { transform: 'rotate(4deg)', offset: 0.8 }, { transform: 'none' }], { duration: 950, easing: 'ease-out' }); }); });
  var dem = 0;
  function sao(x, y, xa) {
    if (dem > 36 || !on()) return; dem++;
    var e = document.createElement('i'), g = R(0, 6.28), d = R(xa * 0.4, xa), k = R(0.5, 1.2); e.className = 'sao ' + ['', 'h', 'r'][Math.random() * 3 | 0]; hoa.appendChild(e);
    e.animate([{ transform: 'translate3d(' + (x - 8) + 'px,' + (y - 8) + 'px,0) scale(' + k + ')', opacity: 1 }, { transform: 'translate3d(' + (x - 8 + Math.cos(g) * d) + 'px,' + (y - 8 + Math.sin(g) * d + xa * 0.5) + 'px,0) scale(0) rotate(120deg)', opacity: 1 }], { duration: R(600, 1100), easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = function () { e.remove(); dem--; };
  }
  var lx = 0, ly = 0;
  addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; if (Math.hypot(e.clientX - lx, e.clientY - ly) > 46) { lx = e.clientX; ly = e.clientY; sao(lx, ly, 34); } }, { passive: true });
  function no(x, y, n) { for (var k = 0; k < n; k++) sao(x, y, 150); }
  con.forEach(function (c) {
    c.addEventListener('click', function (e) {
      var r = c.getBoundingClientRect(); no(r.left + r.width / 2, r.top + r.height / 2, 18); tinh(3);
      if (on()) c.firstElementChild.animate([{ transform: 'none' }, { transform: 'translateY(-46px) rotate(-9deg)', offset: 0.35 }, { transform: 'translateY(0) rotate(3deg)', offset: 0.75 }, { transform: 'none' }], { duration: 850, easing: 'ease-out' });
    });
  });
  $('#tha').addEventListener('click', function () {
    if (!on()) return;
    for (var k = 0; k < 7 && all('.bong').length < 21; k++) (function () {
      var b = document.createElement('button'), im = new Image(), x = R(0.03, 0.9) * innerWidth, H = innerHeight; b.className = 'bong'; b.type = 'button'; b.tabIndex = -1; im.src = 'assets/img/bongtim.webp'; im.alt = ''; b.appendChild(im); hoa.appendChild(b);
      var s = R(0.6, 1.25), a = b.animate([{ transform: 'translate3d(' + x + 'px,' + (H + 40) + 'px,0) scale(' + s + ')' }, { transform: 'translate3d(' + (x + R(-60, 60)) + 'px,' + H * 0.4 + 'px,0) scale(' + s + ') rotate(' + R(-8, 8) + 'deg)' }, { transform: 'translate3d(' + (x + R(-90, 90)) + 'px,-190px,0) scale(' + s + ')' }], { duration: R(6500, 11000), delay: k * 160, fill: 'both' });
      a.onfinish = function () { b.remove(); };
      b.addEventListener('pointerdown', function () { var r = b.getBoundingClientRect(); no(r.left + r.width / 2, r.top + r.height * 0.35, 14); tinh(2); b.remove(); });
    })();
  });

  /* ---------- music box: Brahms' lullaby (public domain), synthesised ---------- */
  var nhac = { dang: false }, ac, hen, nut = $('#nhac');
  var bai = 'E4,.5 E4,.5 G4,2 E4,.5 E4,.5 G4,2 E4,.5 G4,.5 C5,1 B4,1 A4,1 A4,1 G4,1 D4,.5 E4,.5 F4,1 D4,1 D4,.5 E4,.5 F4,2 D4,.5 F4,.5 B4,.5 A4,.5 G4,1 B4,1 C5,2 C4,.5 C4,.5 C5,2 A4,.5 F4,.5 G4,2 E4,.5 C4,.5 F4,1 G4,1 A4,1 G4,2 C4,.5 C4,.5 C5,2 A4,.5 F4,.5 G4,2 E4,.5 C4,.5 F4,1 E4,1 D4,1 C4,3'.split(' ').map(function (s) { s = s.split(','); return [s[0], +s[1]]; });
  function hz(n) { return 440 * Math.pow(2, ({ C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 }[n[0]] + (n[1] - 4) * 12) / 12) * 2; }
  function got(f, t, g) {
    [[1, g], [3.01, g * 0.16], [5.4, g * 0.05]].forEach(function (h) {
      var o = ac.createOscillator(), a = ac.createGain(); o.frequency.value = f * h[0]; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(h[1], t + 0.004); a.gain.exponentialRampToValueAtTime(0.0001, t + 1.7 / h[0] + 0.15);
      o.connect(a).connect(ac.destination); o.start(t); o.stop(t + 1.9);
    });
  }
  function bat() { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); }
  function tinh(n) { if (nhac.dang) for (var k = 0; k < n; k++) got([1568, 2093, 2637][k % 3], ac.currentTime + k * 0.07, 0.04); }
  function choi() {
    var k = 0, t = ac.currentTime + 0.12, P = 0.56;
    (function xep() {
      if (!nhac.dang) return;
      while (t < ac.currentTime + 0.7) {
        var n = bai[k]; got(hz(n[0]), t, 0.11); if (n[1] >= 1) got(hz(n[0]) / 2, t, 0.035);
        t += n[1] * P; k++; if (k === bai.length) { k = 0; t += P * 2; }
      }
      hen = setTimeout(xep, 250);
    })();
  }
  function dung() { nhac.dang = false; clearTimeout(hen); nut.setAttribute('aria-pressed', 'false'); nut.querySelector('span').textContent = 'Mở hộp nhạc'; if (ac) ac.suspend(); }
  nut.addEventListener('click', function () {
    if (nhac.dang) return dung();
    bat(); nhac.dang = true; nut.setAttribute('aria-pressed', 'true'); nut.querySelector('span').textContent = 'Đóng hộp nhạc'; choi();
    var r = nut.getBoundingClientRect(); no(r.left + r.width / 2, r.top + r.height * 0.35, 16);
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden && nhac.dang) dung(); });

  /* ---------- effects switch ---------- */
  var fx = $('#fx');
  function nhan() { fx.textContent = 'Hiệu ứng: ' + (on() ? 'bật' : 'tắt'); fx.setAttribute('aria-pressed', on()); }
  fx.addEventListener('click', function () {
    if (on()) { root.dataset.fx = 'off'; con.forEach(function (c) { c.style.transform = ''; }); all('.bong').forEach(function (b) { b.remove(); }); if (nhac.dang) dung(); xoa(); hats.forEach(function (h) { h.textContent = ''; h.c = 0; }); } else { delete root.dataset.fx; }
    try { localStorage.setItem('na-fx', on() ? 'on' : 'off'); } catch (e) {}
    nhan(); cuon(); hats.forEach(doi);
  });

  /* ---------- report viewer and picture zoom ---------- */
  var viewer = $('#viewer'), zoom = $('#zoom');
  function mo(d) { d.showModal(); document.body.style.overflow = 'hidden'; }
  [viewer, zoom].forEach(function (d) {
    d.addEventListener('close', function () { document.body.style.overflow = ''; });
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.x')) d.close(); });
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-report]');
    if (b) {
      var n = +b.dataset.report, c = +b.dataset.pages, box = viewer.querySelector('.pages');
      viewer.querySelector('.vt').textContent = 'Báo cáo Bài ' + n + ', ' + c + ' trang'; viewer.querySelector('.dl').href = 'assets/pdf/' + window.REPORTS[n] + '.pdf'; box.textContent = '';
      for (var i = 1; i <= c; i++) { var im = new Image(1100, 1556); im.loading = 'lazy'; im.alt = 'Bài ' + n + ', trang ' + i; im.src = 'assets/pages/b' + n + '-' + i + '.webp'; box.appendChild(im); }
      mo(viewer); box.scrollTop = 0; return;
    }
    var z = e.target.closest('[data-zoom]');
    if (z && !(e.ctrlKey || e.metaKey)) { e.preventDefault(); var g = zoom.querySelector('img'), a = z.querySelector('img').alt; g.src = z.getAttribute('href'); g.alt = a; zoom.querySelector('p').textContent = a; mo(zoom); }
  });
  if (!on()) xoa(); nhan(); ve(); cuon(); requestAnimationFrame(chay);
})();
