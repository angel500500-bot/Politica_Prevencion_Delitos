"use strict";
/* ============================================================
   SECCIÓN 1 · INICIO  (pantallas 1 y 2 · PPT diapositivas 1 y 2)
   Cada pantalla: id, menu (sección), tema (apartado de la tabla
   de contenido), title, narr (audios), render (HTML).
   Aparición sincronizada con el audio: G(grupo, "frase del guion").
   Íconos a color: cic("nombre") → lista en js/icons-color.js
   ============================================================ */
SLIDES.push(

/* ---------- 1 · Portada (PPT 1) ----------
   Sin botón «Iniciar»: el audio se reproduce con ▶ del reproductor. */
{ id: "01", menu: "inicio", tema: "Bienvenida", cardClass: "hero", nextLabel: "Comenzar", title: "Política de Prevención de Delitos",
  narr: [{ k: "01-bienvenida", t: "Bienvenido a la capacitación sobre prevención de delitos. Aprenderemos cómo reconocer situaciones de riesgo, por qué es importante prevenirlas y qué debemos hacer cuando algo no parece correcto. Esta capacitación utiliza como referencia la Política de Prevención de Delitos de Roche y está dirigida a todo el personal de la empresa." }],
  render: function (s) {
    return '<div><div class="sub sq">Capacitación interna</div><h1 class="t sq">Política de<br>Prevención de Delitos</h1><div class="tbar sq"></div>' +
      '<div class="meta sq"><span class="chip">' + svg("book", 15) + " Referencia: Política de Prevención de Delitos de Roche (Anexo 8)</span></div>" + "</div>" +
      '<figure class="media heroimg sq"><img src="assets/img/portada.jpg" alt="Colaborador frente a dos registros contables distintos"></figure>';
  }
},

/* ---------- 2 · ¿Qué aprenderemos? (PPT 2) · cinco etapas ----------
   Sin sincronizar con el audio (la locución no menciona «consecuencias»):
   las cinco etapas entran escalonadas al abrir la pantalla (.stagger). */
{ id: "02", menu: "inicio", audioAfter: true, tema: "¿Qué aprenderemos?", title: "¿Qué aprenderemos?",
  narr: [{ k: "02-que-aprenderemos", t: "En este curso conoceremos qué significa prevenir delitos y algunas situaciones que pueden presentarse en el trabajo. También aprenderemos a identificar señales de alerta, a actuar con prudencia y a comunicar los hechos mediante los canales correspondientes. Al final encontrarás casos para comprobar lo aprendido." }],
  render: function (s) {
    var st = [["shield", "Qué significa prevenir delitos.", "qué significa prevenir"],
      ["alert", "Qué conductas pueden generar riesgos.", "algunas situaciones"],
      ["hand", "Cómo actuar ante situaciones sospechosas.", "a actuar con prudencia"],
      ["scale", "Qué consecuencias puede haber.", "a comunicar los hechos"],
      ["bulb", "Cómo aplicar lo aprendido.", "al final encontrarás"]];
    return head(s) + '<div class="seq5 stagger">' + st.map(function (x, k) {
      return '<div class="seqstep"><span class="sqn">' + (k + 1) + '</span><span class="sqi cc">' + cic(x[0], 34) + "</span><p>" + x[1] + "</p></div>";
    }).join("") + "</div>";
  }
}

);
