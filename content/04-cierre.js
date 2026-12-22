"use strict";
/* ============================================================
   SECCIÓN 4 · CIERRE  (pantallas 25 y 26 · PPT diapositivas 25 y 26)
   La finalización se registra automáticamente en el LMS al cumplir
   las condiciones (js/progress.js).
   Botón «Descargar constancia de participación»: abre el certificado que genera
   Chamilo (URL en js/config.js → COURSE.certUrl). Se habilita al
   completar el curso.
   ============================================================ */
SLIDES.push(

/* ---------- 25 · Para mayor información (PPT 25) · sin URLs no verificadas ---------- */
{ id: "25", menu: "cierre", tema: "Para mayor información", title: "Para mayor información",
  narr: [{ k: "25-mayor-informacion", t: "Para mayor información, pueden revisarse la Política de Prevención de Delitos de Roche, la Ley número treinta mil cuatrocientos veinticuatro y su reglamento, así como las normas penales aplicables. La política de Roche cita la norma ISO treinta y siete mil uno, versión dos mil veinticinco, sobre sistemas de gestión antisoborno. Su mención no significa que la empresa tenga una certificación. Ante consultas concretas, acude a los responsables internos correspondientes." }],
  render: function (s) {
    var r = [["book", "Política de Prevención de Delitos de Roche — Anexo 8.", "la política de prevención"],
      ["law", "Ley N.º 30424 y sus modificatorias, incluida la Ley N.º 31740.", "la ley número"],
      ["scroll", "Reglamento de la Ley N.º 30424: D.S. N.º 002-2019-JUS y modificatorias.", "y su reglamento"],
      ["scale", "Código Penal peruano, según la conducta.", "las normas penales"],
      ["shield", "ISO 37001:2025: referencia de gestión antisoborno citada en la política de Roche.", "la política de roche cita"]];
    return head(s) + '<div class="grid reflist">' + r.map(function (x) { return '<div class="reslink"' + G(0, x[2]) + '><span class="ic cc">' + cic(x[0], 30) + "</span><span>" + x[1] + "</span></div>"; }).join("") + "</div>" +
      note("info", "users", "Ante consultas concretas, acude a los responsables internos correspondientes.", { g: 0, cue: "ante consultas" });
  }
},

/* ---------- 26 · ¡Capacitación completada! (PPT 26) ---------- */
{ id: "26", menu: "cierre", tema: "Capacitación completada", title: "¡Capacitación completada!", last: true, cardClass: "hero endcard",
  narr: [{ k: "26-cierre", t: "Has concluido la capacitación sobre prevención de delitos. Gracias por participar y por contribuir a una cultura de integridad y cumplimiento. Recuerda que, si detectas una situación sospechosa, debes comunicarla oportunamente." }],
  render: function (s) {
    return '<div class="endbox"><span class="endic sq">' + cic("check", 84) + '</span><h1 class="t sq">¡Capacitación completada!</h1><div class="tbar sq"></div>' +
      '<p class="sub sq">La prevención de delitos empieza con las decisiones de cada día.</p><p class="sub2 sq">Gracias por participar.</p>' +
      (WEB ? webCodeBox() : '<button type="button" class="startbtn sq" data-cert disabled><span class="pi">' + svg("file", 18) + '</span><span>Descargar constancia de participación</span></button>' +
      '<small class="endnote" data-certnote></small>') + '</div>';
  },
  wire: function (sc) {
    if (WEB) { wireWebCode(sc); return; }
    $("[data-cert]", sc).addEventListener("click", function () {
      if (this.disabled) return;
      saveNow(); // asegura que Chamilo ya tenga registrada la finalización
      window.open(certUrl(), "_blank");
    });
  },
  enter: function (sc) { paintCert(sc); },
  afterNarr: function (sc) { paintCert(sc); }
}

);

/** URL del botón de certificado: abre «Evaluaciones» del curso en Chamilo.
 *  Al entrar ahí, Chamilo genera el certificado (si se alcanzó la nota mínima)
 *  y muestra el enlace para descargarlo. El código del curso se toma de la
 *  página de Chamilo que ejecuta el SCORM (?cidReq=…) o de la ruta
 *  …/courses/CODIGO/scorm/…. Si no se detecta, abre «Mis certificados». */
function certUrl() {
  if (COURSE.certUrl) return COURSE.certUrl;
  var cid = "", sid = "0", root = "", w = window;
  for (var n = 0; n < 6 && w; n++) {
    try {
      var u = new URL(w.location.href);
      if (!cid && u.searchParams.get("cidReq")) cid = u.searchParams.get("cidReq");
      if (u.searchParams.get("id_session")) sid = u.searchParams.get("id_session");
      var mr = u.href.match(/^(.*?\/)(?:app\/)?(?:courses|main)\//); if (!root && mr) root = mr[1];
    } catch (e) { break; }
    if (w === w.parent) break; w = w.parent;
  }
  if (!cid) { var mc = location.pathname.match(/\/courses\/([^\/]+)\/scorm\//); if (mc) cid = mc[1]; }
  if (!root) { var mp = location.pathname.match(/^(.*?)\/(?:app\/)?courses\//); root = location.protocol + "//" + location.host + (mp ? mp[1] : "") + "/"; }
  if (cid) return root + "main/gradebook/index.php?cidReq=" + encodeURIComponent(cid) + "&id_session=" + encodeURIComponent(sid) + "&gidReq=0&gradebook=0&origin=";
  return root + "main/gradebook/my_certificates.php";
}
/** Botón de constancia de participación (la genera Chamilo, «Mis certificados»):
 *  CON restricciones → se habilita solo al completar el curso.
 *  SIN restricciones → siempre habilitado (versión de prueba). */
function paintCert(sc) {
  sc = sc || scenes[SLIDES.length - 1]; if (!sc) return;
  /* Versión web (sin restricciones): el código se muestra siempre en la pantalla final. */
  if (WEB) { paintWebCode(sc, true); return; }
  var ok = !RESTRICT || completed || courseCompleteMet();
  $("[data-cert]", sc).disabled = !ok;
  $("[data-certnote]", sc).textContent = ok ? "Se abrirá en una pestaña nueva." :
    (RESTRICT ? "Disponible al completar todas las pantallas y escuchar este audio." : "");
}
/** Se llama cuando se registra la finalización en el LMS (js/progress.js). */
function onCourseComplete() { paintCert(); }

/* ---------- Versión web: código de confirmación ----------
   Al completar todas las pantallas y escuchar el audio final aparece el código
   que el participante envía para validar que terminó la capacitación. */
function webCode() { return WEB_K.map(function (n, i) { return String.fromCharCode(n ^ ((0x5A + i * 7) & 0xFF)); }).join(""); }
function webCodeBox() {
  return '<div class="webcode sq" data-wc><span class="wclbl">Código de confirmación</span>' +
    '<div class="wcrow"><b class="wcval" data-wcv>— — — — —</b><button type="button" class="wccopy" data-wcc disabled>' + svg("file", 16) + ' Copiar</button></div>' +
    '<small class="endnote" data-wcn></small></div>';
}
function wireWebCode(sc) {
  $("[data-wcc]", sc).addEventListener("click", function () {
    var t = webCode(), b = this;
    var done = function () { b.textContent = "Copiado"; setTimeout(function () { b.innerHTML = svg("file", 16) + " Copiar"; }, 1800); };
    try { navigator.clipboard.writeText(t).then(done, done); } catch (e) { done(); }
  });
}
function paintWebCode(sc, ok) {
  var v = $("[data-wcv]", sc); if (!v) return;
  v.textContent = ok ? webCode() : "— — — — —"; $("[data-wc]", sc).classList.toggle("on", ok);
  $("[data-wcc]", sc).disabled = !ok;
  $("[data-wcn]", sc).textContent = ok ? "Envía este código para registrar que completaste la capacitación." :
    "Disponible al revisar todas las pantallas y responder los casos.";
}
