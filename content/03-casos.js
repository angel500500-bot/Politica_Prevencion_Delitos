"use strict";
/* ============================================================
   SECCIÓN 3 · CASOS  (pantallas 19 a 24 · PPT diapositivas 19 a 24)
   Casos SIN NOTA: retroalimentación inmediata, se puede reintentar,
   nunca bloquean. Lógica en js/interactions.js (caseSlide).
   Alternativas y retroalimentación: textos exactos del PPT.
   Ilustración de cada caso: ILL.caso1…caso4 (js/illustrations.js)
   ============================================================ */
SLIDES.push(

/* ---------- 19 · Casos prácticos: instrucciones (PPT 19) ---------- */
{ id: "19", menu: "casos", tema: "Casos prácticos", title: "Casos prácticos: instrucciones",
  narr: [{ k: "19-instrucciones-casos", t: "Ahora pondremos en práctica lo aprendido. Lee cada caso con atención y elige la alternativa que consideres más adecuada. Después de responder, recibirás una explicación. Estos ejercicios están pensados para reforzar el aprendizaje y no tienen una nota mínima de aprobación." }],
  render: function (s) {
    function c(icon, text, cue) { return '<div class="stepcard"' + G(0, cue) + '><span class="sic cc">' + cic(icon, 34) + '</span><p class="big">' + text + "</p></div>"; }
    return head(s) + '<div class="grid g3">' +
      c("clipboard", "Lee cada situación y elige cómo actuarías.", "lee cada caso") +
      c("chat", "Después de responder, recibirás una explicación.", "después de responder") +
      c("ribbon", "Son ejercicios de aprendizaje: no tienen nota mínima de aprobación.", "estos ejercicios") + "</div>";
  }
},

/* ---------- 20 · Caso 1 (PPT 20) · correcta C ---------- */
caseSlide({ id: "20", tema: "Casos prácticos", title: "Caso 1: Entrega no realizada", scene: ILL.caso1,
  consigna: "Lee el escenario y selecciona cómo deberías actuar. Un compañero te pide registrar como entregados productos que llegarán mañana para cerrar el reporte. ¿Cuál es la mejor decisión?",
  situation: "Tu compañero te pide registrar hoy una entrega que llegará mañana, porque necesita cerrar el reporte.",
  opts: ["Registrar la entrega y corregirla después.", "Pedirle que lo confirme por WhatsApp.", "No registrar una entrega inexistente y comunicar la situación.", "Registrar solo una parte para reducir la diferencia."],
  correct: 2,
  okText: "Correcto. Los registros deben reflejar hechos reales. Una entrega pendiente no puede figurar como realizada.",
  noText: "Registrar algo que no ocurrió, incluso temporalmente o en parte, altera la información. Debes mantener el registro verdadero y comunicar la situación." }),

/* ---------- 21 · Caso 2 (PPT 21) · correcta B ---------- */
caseSlide({ id: "21", tema: "Casos prácticos", title: "Caso 2: Pago a un tercero", scene: ILL.caso2,
  consigna: "Lee este segundo caso. Un proveedor solicita que se pague a una cuenta de un tercero y dice que no hace falta modificar documentos. ¿Cómo actuarías?",
  situation: "Un proveedor solicita cambiar el pago a una cuenta de otra persona y dice que no hace falta modificar ningún documento.",
  opts: ["Pagar porque es un proveedor conocido.", "Verificar la solicitud y comunicarla antes de cualquier pago.", "Pagar si el monto es pequeño.", "Dividir el pago para evitar demoras."],
  correct: 1,
  okText: "Correcto. Un cambio de beneficiario sin sustento requiere verificación. Es una señal de alerta, no una prueba automática de delito.",
  noText: "La confianza previa o el monto pequeño no reemplazan los controles. Debes detener el pago y solicitar verificación." }),

/* ---------- 22 · Caso 3: dos registros del mismo período (nueva #22) · correcta D ----------
   La retroalimentación en pantalla (okShow/noShow) difiere ligeramente del audio. */
caseSlide({ id: "22", tema: "Casos prácticos", title: "Caso 3: dos registros del mismo período", scene: ILL.caso3,
  consigna: "Te piden actualizar dos registros contables del mismo período. Uno contiene todas las ventas y el otro omite algunas para presentar menores ingresos y pagar menos impuestos. Lee las alternativas y selecciona cómo deberías actuar.",
  situation: "Te piden actualizar dos registros contables: uno con todas las ventas y otro sin algunas de ellas, para presentar menores ingresos y pagar menos impuestos.",
  opts: ["Actualizar ambos si un superior confirma la instrucción por escrito.", "Omitir solo las ventas de menor importe.", "Preparar el segundo registro y pedir que lo revisen antes de usarlo.", "Negarte a ocultar operaciones y comunicar la solicitud."],
  correct: 3,
  okText: "Correcto. Mantener registros distintos para ocultar operaciones y obtener una ventaja indebida es una práctica que debes rechazar. No participes y comunica la solicitud.",
  noText: "La respuesta correcta es la D. Una instrucción superior o la intención de revisar el registro después no justifica ocultar operaciones. No participes y comunica la solicitud.",
  okShow: "Correcto. No debes participar en registros destinados a ocultar operaciones y obtener una ventaja indebida. Comunica la solicitud.",
  noShow: "La respuesta correcta es la D. Una instrucción superior o una revisión posterior no justifica ocultar operaciones. Comunica la solicitud." }),

/* ---------- 23 · Caso 4: Un gasto que no existió (nueva #23) · correcta A ---------- */
caseSlide({ id: "23", tema: "Casos prácticos", title: "Caso 4: Un gasto que no existió", scene: ILL.caso4,
  consigna: "Te piden tramitar una factura por un servicio que no se realizó, para registrarlo como gasto y reducir indebidamente los impuestos que debe pagar la empresa. Lee las alternativas y selecciona cómo actuarías.",
  situation: "Te piden tramitar una factura por un servicio que no se realizó, para registrarlo como gasto y reducir indebidamente los impuestos que debe pagar la empresa.",
  opts: ["Negarte a tramitar la factura falsa y comunicar la solicitud.", "Tramitarla si un superior confirma la instrucción por escrito.", "Pedir que se utilice una descripción genérica del servicio.", "Tramitarla ahora y solicitar que el servicio se realice después."],
  correct: 0,
  okText: "Correcto. Utilizar una factura por un servicio inexistente para reducir indebidamente impuestos puede constituir un delito tributario. No participes y comunica la solicitud.",
  noText: "Una instrucción superior, una descripción genérica o la promesa de realizar el servicio después no justifican tramitar una factura falsa. Debes rechazar la solicitud y comunicarla." }),

/* ---------- 24 · Cinco ideas para recordar (PPT 24) · una a una ---------- */
{ id: "24", menu: "casos", tema: "Cinco ideas para recordar", title: "Cinco ideas para recordar",
  narr: [{ k: "24-cinco-ideas", t: "Para finalizar, recuerda cinco ideas: prevenir es actuar a tiempo; no debemos ofrecer ni aceptar ventajas indebidas; los documentos deben reflejar hechos reales; las señales de alerta merecen atención; y, ante una situación sospechosa, debemos comunicarla. La prevención comienza con nuestras decisiones de cada día." }],
  render: function (s) {
    var it = [["clock", "Actúa antes de que ocurra un problema.", "prevenir es actuar"], ["ban", "No ofrezcas ni aceptes ventajas indebidas.", "no debemos ofrecer"], ["file", "Mantén documentos y registros verdaderos.", "los documentos deben"], ["alert", "No ignores señales de alerta.", "las señales de alerta"], ["megaphone", "Comunica las situaciones sospechosas.", "ante una situación sospechosa"]];
    return head(s) + '<div class="seq5">' + it.map(function (x, k) {
      return '<div class="seqstep"' + G(0, x[2]) + '><span class="sqn">' + (k + 1) + '</span><span class="sqi cc">' + cic(x[0], 34) + "</span><p>" + x[1] + "</p></div>";
    }).join("") + "</div>";
  }
}

);
