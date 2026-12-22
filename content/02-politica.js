"use strict";
/* ============================================================
   SECCIÓN 2 · POLÍTICA DE PREVENCIÓN DE DELITOS
   (pantallas 3 a 18 · PPT diapositivas 3 a 18)
   Los ejemplos son formativos e ilustrativos y no se presentan
   como delitos comprobados. Ilustraciones: js/illustrations.js
   ============================================================ */

/** Tarjeta con ícono a color, título opcional y texto. */
function ccard(icon, title, text, cue, cls) {
  return '<div class="stepcard' + (cls ? " " + cls : "") + '"' + G(0, cue) + '><span class="sic cc">' + cic(icon, 34) + "</span>" +
    (title ? "<h3>" + title + "</h3>" : "") + (text ? (title ? "<p>" : '<p class="big">') + text + "</p>" : "") + "</div>";
}
/** Diagrama de etapas con flechas (pantallas 7 y 16). */
function cycle(steps, cls) {
  return '<div class="cycle' + (cls ? " " + cls : "") + '">' + steps.map(function (x, k) {
    return (k ? '<span class="carrow"' + G(0, x[2]) + ">" + svg("chevR", 22) + "</span>" : "") +
      '<div class="cstep"' + G(0, x[2]) + '><span class="cn">' + (k + 1) + '</span><span class="ci cc">' + cic(x[0], 34) + "</span><b>" + x[1] + "</b></div>";
  }).join("") + "</div>";
}

SLIDES.push(

/* ---------- 3 · ¿Por qué prevenir delitos? (PPT 3) · tres tarjetas ---------- */
{ id: "03", menu: "politica", tema: "¿Por qué prevenir delitos?", title: "¿Por qué prevenir delitos?",
  narr: [{ k: "03-por-que-prevenir", t: "Prevenir delitos no consiste solamente en castigar conductas indebidas. Significa reconocer riesgos y actuar antes de que ocurra un problema. Cuando cumplimos las reglas, registramos información verdadera y comunicamos irregularidades, protegemos a las personas, a la empresa y la confianza de quienes trabajan con nosotros." }],
  render: function (s) {
    return head(s) + defpanel("clock", "Prevenir significa <b>actuar antes</b> de que ocurra un problema.", { g: 0, cue: "significa reconocer riesgos" }) +
      '<div class="grid g3">' +
      ccard("user", "Protege a las personas", "Evita involucrarlas en hechos ilícitos.", "protegemos a las personas") +
      ccard("shield", "Protege a la empresa", "Reduce riesgos legales y económicos.", "a la empresa") +
      ccard("handshake", "Genera confianza", "Fortalece las relaciones comerciales.", "y la confianza") + "</div>";
  }
},

/* ---------- 4 · ¿Qué es un delito? (PPT 4) · tres diferencias en tarjetas ---------- */
{ id: "04", menu: "politica", tema: "¿Qué es un delito?", title: "¿Qué es un delito?",
  narr: [{ k: "04-que-es-delito", t: "Un delito es una conducta prohibida por la ley penal. Por ejemplo: ofrecer o recibir sobornos, robar, estafar, falsificar documentos, lavar activos o evadir impuestos, entre otras conductas prohibidas por la ley penal. Es importante no confundir conceptos: cometer un error en el trabajo no significa automáticamente haber cometido un delito, y no toda falta interna constituye un delito. Sin embargo, cuando detectamos algo sospechoso, debemos comunicarlo para que sea evaluado por las personas responsables." }],
  render: function (s) {
    return head(s) + '<div class="defill"' + G(0, "un delito es") + '><span class="dfi">' + cic("scale", 64) + "</span><p>Es una conducta que la <b>ley penal prohíbe</b> y que puede generar consecuencias legales.</p></div>" +
      '<p class="lead"' + G(0, "por ejemplo") + '><b>Por ejemplo:</b> ofrecer o recibir sobornos, robar, estafar, falsificar documentos, lavar activos o evadir impuestos, entre otras conductas prohibidas por la ley penal.</p>' +
      '<div class="grid g3">' +
      ccard("file", "", "No todo error es un delito.", "cometer un error") +
      ccard("help", "", "No toda conducta incorrecta es necesariamente delito.", "no toda falta interna") +
      ccard("megaphone", "", "Ante una duda, no debemos investigar ni calificar por nuestra cuenta: <b>debemos comunicarla</b>.", "sin embargo", "accent") + "</div>";
  }
},

/* ---------- 5 · ¿Qué establece la política de Roche? (PPT 5) ---------- */
{ id: "05", menu: "politica", tema: "¿Qué establece la política de Roche?", title: "¿Qué establece la política de Roche?",
  narr: [{ k: "05-politica-roche", t: "La Política de Prevención de Delitos de Roche establece lineamientos orientados a evitar conductas delictivas en sus actividades y relaciones de negocio. Su cumplimiento es obligatorio para los colaboradores de Roche Farma del Perú y sus socios de negocios vinculados comercialmente con ella. Incluye la prohibición de conductas ilícitas, la prevención, el cumplimiento de las normas, la gestión de riesgos, la capacitación y los mecanismos para comunicar preocupaciones." }],
  render: function (s) {
    return head(s, "La política promueve una actuación ética y el cumplimiento de las normas.") +
      note("info", "users", "Su cumplimiento es obligatorio para los colaboradores de Roche Farma (Perú) S. A. y sus socios de negocios vinculados comercialmente con ella.", { g: 0, cue: "su cumplimiento es obligatorio" }) +
      '<div class="grid g4" style="margin-top:12px">' +
      ccard("ban", "", "Prohíbe conductas delictivas.", "la prohibición") +
      ccard("shield", "", "Impulsa la prevención y la gestión de riesgos.", "la prevención") +
      ccard("book", "", "Promueve capacitación y comunicación.", "la capacitación") +
      ccard("megaphone", "", "Contempla denuncias, supervisión y mejora continua.", "los mecanismos") + "</div>";
  }
},

/* ---------- 6 · ¿A quiénes nos involucra? (PPT 6) · áreas animadas con iconos ---------- */
{ id: "06", menu: "politica", tema: "¿A quiénes nos involucra?", title: "¿A quiénes nos involucra?",
  narr: [{ k: "06-a-quienes", t: "La prevención de delitos es una responsabilidad compartida. Una persona de almacén puede detectar diferencias en documentos de entrega; alguien de Contabilidad puede advertir un sustento extraño; y quien trabaja en ventas o logística puede recibir una propuesta indebida. Todos debemos conocer las señales de alerta relacionadas con nuestro trabajo." }],
  render: function (s) {
    var a = [["truck", "Almacén y transporte"], ["chart", "Ventas"], ["briefcase", "Administración"], ["box", "Logística"], ["ledger", "Contabilidad"], ["laptop", "Sistemas"], ["team", "Todas las áreas"]];
    return head(s, "La prevención no corresponde únicamente a la Gerencia o al área Legal.") +
      '<div class="areas"' + G(0, "responsabilidad compartida") + ">" + a.map(function (x, k) { return '<div class="area' + (k === 6 ? " all" : "") + '" style="--d:' + (k * 0.12) + 's"><span class="ai cc">' + cic(x[0], 36) + "</span><b>" + x[1] + "</b></div>"; }).join("") + "</div>" +
      note("ok", "user", "<b>Cada trabajador contribuye desde sus funciones.</b>", { g: 0, cue: "todos debemos conocer" });
  }
},

/* ---------- 7 · ¿Qué es un modelo de prevención? (PPT 7) · diagrama de cinco etapas ---------- */
{ id: "07", menu: "politica", tema: "¿Qué es un modelo de prevención?", title: "¿Qué es un modelo de prevención?",
  narr: [{ k: "07-modelo-prevencion", t: "Un modelo de prevención reúne medidas que ayudan a identificar y reducir riesgos de delitos. Puede incluir reglas de conducta, responsables, controles, capacitación, canales de denuncia y revisiones periódicas. En Roche, el Sistema de Prevención de Delitos integra el Sistema de Gestión Antisoborno y el Modelo de Prevención de Delitos. La Ley número treinta mil cuatrocientos veinticuatro y su reglamento regulan los modelos de prevención en el Perú. Esta explicación no significa afirmar que la empresa ya tiene implementado un modelo con todos esos elementos." }],
  render: function (s) {
    return head(s, "Es un conjunto de medidas para reducir el riesgo de delitos.") +
      cycle([["search", "Identificar riesgos", "identificar y reducir"], ["shield", "Establecer controles", "controles"], ["book", "Capacitar", "capacitación"], ["megaphone", "Comunicar", "canales de denuncia"], ["refresh", "Mejorar", "revisiones periódicas"]]) +
      '<div class="grid g2" style="margin-top:6px">' +
      note("info", "gavel", "La <b>Ley N.º 30424</b> y su reglamento regulan los modelos de prevención en el Perú.", { g: 0, cue: "la ley número" }) +
      note("warn", "alert", "Esta explicación no significa afirmar que la empresa ya tiene implementado un modelo con todos esos elementos.", { g: 0, cue: "esta explicación" }) + "</div>";
  }
},

/* ---------- 8 · ¿Qué conductas debemos conocer? (nueva #8 · Anexo 8, apartado 4.1) ----------
   Siete tarjetas sincronizadas en el orden de la locución (la última ocupa dos columnas).
   La franja azul aparece después de la última tarjeta, con la advertencia final. */
{ id: "08", menu: "politica", tema: "¿Qué conductas debemos conocer?", title: "¿Qué conductas debemos conocer?",
  narr: [{ k: "08-conductas", t: "La Política de Prevención de Delitos de Roche prohíbe terminantemente el soborno público y privado, el lavado de activos, la contabilidad paralela, el terrorismo, los delitos tributarios, los delitos aduaneros y los atentados o la extracción de bienes culturales y patrimonio paleontológico del Perú. Estas conductas no serán toleradas en ninguna circunstancia. A continuación, veremos algunos ejemplos y señales de alerta. Los ejemplos son ilustrativos y no significan que toda situación descrita constituya automáticamente un delito." }],
  render: function (s) {
    var c = [["gift", "Soborno público y privado", "el soborno público"], ["moneyWings", "Lavado de activos", "el lavado de activos"], ["ledger", "Contabilidad paralela", "la contabilidad paralela"], ["alert", "Terrorismo", "el terrorismo"],
      ["receipt", "Delitos tributarios", "los delitos tributarios"], ["box", "Delitos aduaneros", "los delitos aduaneros"], ["gov", "Atentados o extracción de bienes culturales y patrimonio paleontológico del Perú", "y los atentados"]];
    return head(s) + '<div class="grid g4">' + c.map(function (x, k) { return '<div class="catcard"' + (k === 6 ? ' style="grid-column:span 2"' : "") + G(0, x[2]) + '><span class="ci cc">' + cic(x[0], 40) + "</span><b>" + x[1] + "</b></div>"; }).join("") + "</div>" +
      note("info", "alert", "Los ejemplos son ilustrativos y no significan que toda situación descrita constituya automáticamente un delito.", { g: 0, cue: "estas conductas no serán" });
  }
},

/* ---------- 9 · Soborno y corrupción (PPT 9) · escena: proveedor, regalo tachado, comprador ---------- */
{ id: "09", menu: "politica", tema: "Soborno público y privado", title: "Soborno público y privado",
  narr: [{ k: "09-soborno", t: "Imagina que un proveedor ofrece dinero o un regalo costoso a quien decide una compra para que lo favorezca. Esa propuesta puede constituir una situación de soborno. También pueden presentarse beneficios indebidos en relaciones con entidades públicas o con clientes privados. Nunca debemos aceptar ventajas personales para alterar una decisión de trabajo." }],
  render: function (s) {
    return head(s) + '<div class="split even" style="align-items:center"><div' + G(0, "imagina que") + ">" + ILL.soborno() + "</div>" +
      '<div style="display:flex;flex-direction:column;gap:12px">' +
      blk("search", "un proveedor ofrece un beneficio personal a cambio de ser elegido.", { title: "Ejemplo:", g: 0, cue: "imagina que" }) +
      note("ok", "check", "<b>Recuerda:</b> las decisiones deben tomarse sin pagos, regalos o favores indebidos.", { g: 0, cue: "nunca debemos" }) +
      note("info", "book", "Este tema se desarrolla en el curso específico de <b>Antisoborno y Anticorrupción</b>.", { g: 0, cue: "nunca debemos" }) + "</div></div>";
  }
},

/* ---------- 10 · Contabilidad paralela (nueva #10) ----------
   Concepto visible al inicio; cada señal aparece cuando la locución la menciona;
   franja verde al comenzar «No participes en estas prácticas». */
{ id: "10", menu: "politica", tema: "Contabilidad paralela", title: "Contabilidad paralela",
  narr: [{ k: "10-contabilidad-paralela", t: "La contabilidad paralela consiste en mantener una contabilidad distinta de la exigida por la ley para obtener una ventaja indebida. Algunas señales de alerta son llevar registros para ocultar operaciones, excluir ingresos intencionalmente o presentar información contable diferente para esconder la realidad. No participes en estas prácticas y comunica la situación." }],
  render: function (s) {
    return head(s) + defpanel("ledger", "Mantener una contabilidad distinta de la exigida por la ley para obtener una <b>ventaja indebida</b>.") +
      '<div style="margin-top:12px"' + G(0, "algunas señales de alerta") + ">" + lbl("Señales de alerta", "", "alert") + '<div class="grid">' +
      blk("docLock", "Llevar registros separados para ocultar operaciones.", { g: 0, cue: "llevar registros", cls: "compact" }) +
      blk("x", "Excluir intencionalmente ingresos de la contabilidad.", { g: 0, cue: "excluir ingresos", cls: "compact" }) +
      blk("file", "Preparar información contable diferente según a quién se presenta, para ocultar la información real.", { g: 0, cue: "presentar información", cls: "compact" }) + "</div></div>" +
      note("ok", "check", "No participes en prácticas destinadas a ocultar operaciones. Comunica la situación.", { g: 0, cue: "no participes" });
  }
},

/* ---------- 11 · Lavado de activos (PPT 11) · flujo de pago con signo de interrogación ---------- */
{ id: "11", menu: "politica", tema: "Lavado de activos", title: "Lavado de activos",
  narr: [{ k: "11-lavado", t: "El lavado de activos busca dar apariencia legal a recursos de origen ilícito. No necesitamos ser especialistas para reconocer algunas señales de alerta. Por ejemplo, una solicitud de pago a una cuenta de un tercero que no tiene relación clara con la operación y sin documentación suficiente. Esa situación no demuestra por sí sola un delito, pero sí exige verificación y comunicación." }],
  render: function (s) {
    return head(s) + defpanel("coins", "Consiste, en términos sencillos, en intentar dar <b>apariencia legal</b> a dinero o bienes de origen ilícito.", { g: 0, cue: "el lavado de activos" }) +
      "<div" + G(0, "por ejemplo") + ">" + ILL.lavado() + "</div>" +
      blk("alert", "un tercero pide recibir pagos por una operación sin relación clara con el contrato ni sustento suficiente.", { title: "Ejemplo de alerta:", g: 0, cue: "por ejemplo", style: "margin-top:12px" }) +
      '<div class="grid g2" style="margin-top:12px">' +
      note("info", "equal", "Una señal de alerta <b>no demuestra por sí sola</b> un delito…", { g: 0, cue: "esa situación" }) +
      note("warn", "search", "…pero <b>sí exige</b> verificación y comunicación.", { g: 0, cue: "pero sí exige" }) + "</div>";
  }
},

/* ---------- 12 · Tributos y aduanas (PPT 12) · factura y guía de mercancías ---------- */
{ id: "12", menu: "politica", tema: "Delitos tributarios y aduaneros", title: "Delitos tributarios y aduaneros",
  narr: [{ k: "12-tributos-aduanas", t: "En temas tributarios y aduaneros, la información debe reflejar operaciones reales. Emitir o utilizar documentación falsa, o alterar datos de una mercancía, puede generar consecuencias graves según las circunstancias. Si observas diferencias o te solicitan modificar un sustento sin razón válida, consulta antes de actuar." }],
  render: function (s) {
    return head(s) + "<div" + G(0, "emitir o utilizar") + ">" + lbl("Ejemplos de alertas:", "", "alert") + "</div>" + '<div class="grid g2">' +
      '<div class="doccard"' + G(0, "emitir o utilizar") + '><span class="dimg">' + cic("receipt", 70) + "</span><div><h3>Factura</h3><p>Facturas por operaciones inexistentes.</p></div></div>" +
      '<div class="doccard"' + G(0, "o alterar datos") + '><span class="dimg">' + cic("box", 66) + "</span><div><h3>Guía de mercancías</h3><p>Declarar datos falsos sobre mercancías.</p><p>Ocultar documentos relevantes para una operación.</p></div></div></div>" +
      note("ok", "check", "<b>Regla:</b> no inventar ni alterar información para obtener ventajas.", { g: 0, cue: "si observas diferencias" });
  }
},

/* ---------- 13 · Otras conductas prohibidas por Roche (nueva #13) ----------
   Ilustración a la izquierda; a la derecha, los dos encabezados al nombrar ambas
   conductas, cada explicación al iniciar su segmento y la franja final en «Estas conductas». */
{ id: "13", menu: "politica", tema: "Otras conductas prohibidas por Roche", title: "Otras conductas prohibidas por Roche",
  narr: [{ k: "13-otras-conductas", t: "El apartado cuatro punto uno de la política de Roche también prohíbe el terrorismo y los atentados o la extracción de bienes culturales y patrimonio paleontológico del Perú. El terrorismo comprende actos que buscan provocar terror en la población mediante violencia o medios capaces de causar graves daños. La segunda prohibición se relaciona con el daño a bienes culturales y su extracción ilegal, así como la del patrimonio paleontológico. Un ejemplo es extraer ilegalmente piezas arqueológicas o fósiles protegidos. Estas conductas forman parte de las prohibiciones de Roche y no serán toleradas en ninguna circunstancia." }],
  render: function (s) {
    /* El recuadro (encabezado) aparece al nombrar la conducta y su explicación al iniciar su
       segmento. El segundo recuadro usa data-free para mostrarse cuando se nombra, aunque
       en pantalla esté debajo de la primera explicación. */
    function bx(icon, title, text, cueH, cueT, extra, freeH) {
      return '<div class="blk compact"' + G(0, cueH) + (freeH ? " data-free" : "") + '><span class="ic cc">' + cic(icon, 30) + "</span><div><b>" + title + "</b><p" + G(0, cueT) + ">" + text + "</p>" + (extra || "") + "</div></div>";
    }
    return head(s) + '<div class="split even" style="align-items:center"><div>' + scenePanel(illItem("ban", "Terrorismo", { size: 56 }) + illItem("gov", "Bienes culturales y patrimonio", { size: 56, badge: "ban" })) + "</div>" +
      '<div style="display:flex;flex-direction:column;gap:12px">' +
      bx("alert", "Terrorismo", "Actos que buscan provocar terror en la población mediante violencia o medios capaces de causar graves daños.", "prohíbe el terrorismo", "el terrorismo comprende") +
      bx("gov", "Atentados o extracción de bienes culturales y patrimonio paleontológico del Perú", "Conductas que dañan bienes culturales o implican su extracción ilegal, así como la del patrimonio paleontológico.", "y los atentados", "la segunda prohibición",
        '<p class="ex"' + G(0, "un ejemplo es") + "><b>Por ejemplo,</b> extraer ilegalmente piezas arqueológicas o fósiles protegidos.</p>", true) +
      "</div></div>" +
      note("no", "ban", "Estas prohibiciones forman parte del Anexo 8 y no serán toleradas en ninguna circunstancia.", { g: 0, cue: "estas conductas forman" });
  }
},

/* ---------- 14 · ¿Cómo reconocer una señal de alerta? (PPT 14) · preguntas de una en una, sin examen ---------- */
{ id: "14", menu: "politica", audioAfter: true, tema: "¿Cómo reconocer una señal de alerta?", title: "¿Cómo reconocer una señal de alerta?",
  narr: [{ k: "14-senales-alerta", t: "Una señal de alerta es algo que merece revisión. Puede ser una solicitud de ocultar información, un pago sin sustento, presión para saltarse controles o documentos que no reflejan lo ocurrido. Una señal no prueba un delito. Nos indica que debemos actuar con cuidado y comunicar la situación." }],
  render: function (s) {
    var q = [["docLock", "¿Me piden ocultar algo?", "una solicitud de ocultar"], ["file", "¿El documento refleja lo que ocurrió?", "un pago sin sustento"], ["money", "¿Hay un pago o favor sin explicación?", "presión para saltarse"], ["hand", "¿Me presionan para evitar controles?", "documentos que no reflejan"], ["search", "¿La operación tiene sustento verificable?", "una señal no prueba"]];
    return head(s) + lbl("Pregúntate:", "", "help") + /* Preguntas sin sincronizar: el audio las menciona en otro orden. */
      '<div class="qlist stagger">' + q.map(function (x) { return '<div class="qitem"><span class="qi cc">' + cic(x[0], 32) + "</span><b>" + x[1] + "</b></div>"; }).join("") + "</div>" +
      note("info", "alert", "Una señal <b>no prueba</b> un delito: nos indica que debemos actuar con cuidado y comunicar la situación.", { g: 0, cue: "nos indica" });
  }
},

/* ---------- 15 · Documentos y registros verdaderos (PPT 15) · secuencia numerada ---------- */
{ id: "15", menu: "politica", audioAfter: true, tema: "Documentos y registros verdaderos", title: "Documentos y registros verdaderos",
  narr: [{ k: "15-registros-verdaderos", t: "Los registros correctos son una herramienta de prevención. Si detectas una diferencia en una guía, factura, inventario o informe, no la ocultes ni inventes una explicación. Comunícala y solicita la corrección por los canales establecidos. Conserva la información relacionada y evita alterar documentos para hacer que los datos coincidan artificialmente." }],
  render: function (s) {
    var p = [["megaphone", "Comunícalo.", "comunícala"], ["folder", "Conserva los documentos originales.", "y solicita la corrección"], ["clipboard", "Solicita la corrección mediante el procedimiento correspondiente.", "conserva la información"], ["ban", "No inventes sustentos ni borres evidencia.", "evita alterar"]];
    return head(s) + lbl("Si detectas un error:", "", "alert") + /* Pasos sin sincronizar: el audio los menciona en otro orden. */
      '<div class="numseq stagger">' + p.map(function (x, k) {
      return '<div class="nstep' + (k === 3 ? " no" : "") + '"><div class="nrow"><span class="nn">' + (k + 1) + '</span><span class="nimg">' + cic(x[0], 40) + "</span></div><b>" + x[1] + "</b></div>";
    }).join("") + "</div>";
  }
},

/* ---------- 16 · ¿Qué hacer ante una situación sospechosa? (PPT 16) ---------- */
{ id: "16", menu: "politica", tema: "¿Qué hacer ante una situación sospechosa?", title: "¿Qué hacer ante una situación sospechosa?",
  narr: [{ k: "16-situacion-sospechosa", t: "Si una propuesta o situación parece indebida, no tienes que resolverla solo. No participes, no ocultes ni alteres información y comunica lo ocurrido. Comunica lo ocurrido a tu Jefe Inmediato, a Gestión Humana o a Gerencia General, según corresponda. Si tu Jefe Inmediato está involucrado, acude a Gestión Humana o a Gerencia General." }],
  render: function (s) {
    return head(s) + cycle([["hand", "Detente", "si una propuesta"], ["ban", "No participes", "no participes"], ["folder", "Conserva información", "no ocultes"], ["megaphone", "Comunica", "y comunica"]], "c4") +
      '<div class="grid g2">' +
      blk("user", "Comunica lo ocurrido a tu Jefe Inmediato, a Gestión Humana o a Gerencia General, según corresponda.", { title: "¿A quién comunicar?", g: 0, cue: "a tu jefe inmediato, a gestión" }) +
      blk("person2", "Si tu Jefe Inmediato está involucrado, acude a Gestión Humana o a Gerencia General.", { title: "Vía alternativa", g: 0, cue: "si tu jefe inmediato está" }) + "</div>" +
      note("info", "shield", "La política de Roche contempla comunicaciones de buena fe, confidencialidad y protección frente a represalias.", { g: 0, cue: "si tu jefe inmediato está", style: "margin-top:12px" });
  }
},

/* ---------- 17 · ¿Y los canales de Roche? (PPT 17) · sin datos de contacto ---------- */
{ id: "17", menu: "politica", tema: "¿Y los canales de Roche?", title: "¿Y los canales de Roche?",
  narr: [{ k: "17-canales-roche", t: "Roche dispone de mecanismos de comunicación previstos en sus políticas, incluyendo canales relacionados con cumplimiento. Es importante distinguirlos de los canales internos de la empresa. Para una situación que ocurra en nuestras actividades, debemos seguir el procedimiento aplicable y utilizar los canales habilitados. Si la comunicación involucra directamente la relación con Roche, corresponde revisar los mecanismos previstos por esa organización. No necesitas demostrar que ocurrió un delito para comunicar una preocupación de buena fe." }],
  render: function (s) {
    return head(s, "La política de Roche contempla mecanismos propios de consulta y denuncia.") +
      note("warn", "alert", "Estos canales <b>no sustituyen automáticamente</b> los canales internos de la empresa.", { g: 0, cue: "es importante distinguirlos" }) +
      /* Se retiraron los paneles «Canales internos de la empresa» y «Mecanismos de Roche»; el audio los mantiene. */
      note("ok", "check", "No necesitas demostrar que ocurrió un delito para comunicar una preocupación de buena fe.", { g: 0, cue: "no necesitas demostrar", style: "margin-top:12px" });
  }
},

/* ---------- 18 · ¿Qué consecuencias puede haber? (PPT 18) · tres tarjetas ---------- */
{ id: "18", menu: "politica", tema: "¿Qué consecuencias puede haber?", title: "¿Qué consecuencias puede haber?",
  narr: [{ k: "18-consecuencias", t: "Incumplir las reglas puede tener consecuencias importantes. Dependiendo de los hechos y de la normativa aplicable, pueden existir medidas laborales, responsabilidades legales, investigaciones y sanciones. También puede dañarse la reputación de la empresa y la confianza de sus clientes y socios comerciales. Roche puede activar los mecanismos contractuales previstos para sus socios de negocios, incluida la terminación de la relación contractual. Las consecuencias concretas dependen de cada caso y no deben darse por automáticas." }],
  render: function (s) {
    return head(s) + '<div class="grid g3">' +
      ccard("person2", "Para las personas", "Medidas laborales y responsabilidades legales, según corresponda.", "pueden existir medidas") +
      ccard("office", "Para la empresa", "Investigaciones, sanciones, pérdidas y daño reputacional.", "investigaciones") +
      ccard("handshake", "Para la relación comercial", "Roche puede activar los mecanismos contractuales previstos para sus socios de negocios, incluida la terminación de la relación contractual.", "roche puede activar") + "</div>" +
      note("info", "scale", "Las consecuencias concretas dependen de cada caso y no deben darse por automáticas.", { g: 0, cue: "las consecuencias concretas" });
  }
}

);
