"use strict";
/* ============================================================
   ILUSTRACIONES DE ESCENA (composiciones con íconos a color)
   ------------------------------------------------------------
   illItem(icono, etiqueta, opciones) → figura con etiqueta
       opciones.badge = ícono pequeño superpuesto (p. ej. "ban")
       opciones.tag   = texto en globo (p. ej. "Mañana")
   illArrow()  → flecha entre figuras
   scenePanel(html, clase) → panel contenedor
   ILL.<nombre>  → escenas listas usadas en content/
   ============================================================ */
function illItem(icon, label, o) {
  o = o || {};
  return '<div class="ii' + (o.cls ? " " + o.cls : "") + '"><span class="iic">' + cic(icon, o.size || 60) +
    (o.badge ? '<i class="ibadge">' + cic(o.badge, 30) + "</i>" : "") + (o.tag ? '<i class="itag">' + o.tag + "</i>" : "") + "</span>" +
    (label ? "<small>" + label + "</small>" : "") + "</div>";
}
function illArrow() { return '<span class="iar">' + svg("arrowR", 22) + "</span>"; }
function scenePanel(html, cls) { return '<div class="scn' + (cls ? " " + cls : "") + '">' + html + "</div>"; }

var ILL = {
  /* Pantalla 9 · Soborno: proveedor → regalo (tachado) → quien decide la compra */
  soborno: function () { return scenePanel(illItem("user", "Proveedor") + illArrow() + illItem("gift", "Regalo o dinero", { badge: "ban", size: 72 }) + illArrow() + illItem("briefcase", "Quien decide la compra"), "big"); },
  /* Pantalla 10 · Fraude: entrega que aún no llega */
  entrega: function () { return scenePanel(illItem("truck", "En camino", { size: 54 }) + illArrow() + illItem("box", "Productos", { size: 54, tag: "Mañana" }) + illArrow() + illItem("clipboard", "Registro", { size: 54, badge: "alert" }), "slim"); },
  /* Pantalla 11 · Lavado: pago → ¿? → cuenta de un tercero */
  lavado: function () { return scenePanel(illItem("moneyWings", "Pago de una operación") + illArrow() + illItem("redQ", "¿Relación con el contrato? ¿Sustento?", { cls: "warn" }) + illArrow() + illItem("bank", "Cuenta de un tercero"), "big"); },
  /* Pantalla 13 · Tráfico de influencias: intermediario + entidad + dinero */
  trafico: function () { return scenePanel(illItem("personWarn", "Intermediario", { size: 64 }) + illArrow() + illItem("gov", "Entidad", { size: 64 }) + illItem("moneyWings", "A cambio de dinero", { size: 56, badge: "ban" }), "big"); },
  /* Casos prácticos (pantallas 20 a 23) */
  caso1: function () { return scenePanel(illItem("truck", "Llega mañana", { size: 52 }) + illArrow() + illItem("clipboard", "Registrar hoy", { size: 52, badge: "alert" }), "case"); },
  caso2: function () { return scenePanel(illItem("moneyBag", "Pago al proveedor", { size: 52 }) + illArrow() + illItem("bank", "Cuenta de otra persona", { size: 52, badge: "redQ" }), "case"); },
  caso3: function () { return scenePanel(illItem("ledger", "Todas las ventas", { size: 52 }) + illArrow() + illItem("ledger", "Ventas omitidas", { size: 52, badge: "alert" }), "case"); },
  caso4: function () { return scenePanel(illItem("clipboard", "Servicio no realizado", { size: 52, badge: "ban" }) + illArrow() + illItem("receipt", "Factura falsa", { size: 52, badge: "alert" }) + illArrow() + illItem("money", "Menos impuestos", { size: 52 }), "case"); }
};
