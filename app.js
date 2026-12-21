// =========================================================================
// CC AMOBLAMIENTOS - LÓGICA PRINCIPAL DE COBRO EN CAJA
// Reglas del negocio:
//   1. La visita de medición es SIN CARGO.
//   2. Después de la visita se arma la cotización final (precio base + extras).
//   3. Si el cliente acepta, paga una seña del 50% para iniciar la producción.
//   4. El otro 50% se paga en la entrega y colocación.
// =========================================================================

// ===== DATOS DEL NEGOCIO =====
const nombreNegocio = "CC Amoblamientos";

// Precios base fijos de cada servicio
const precioMueblesCocina = 300000;
const precioMueblesBano = 200000;
const precioMueblesDormitorio = 400000;

// Precios fijos de los extras que se definen en la visita
const precioCajon = 15000;
const precioHerrajesCierreSuave = 40000;

// Descuento por cupón PROMO20 o cliente VIP
const porcentajeDescuento = 0.20;

// Seña que se cobra al aceptar la cotización final
const porcentajeSena = 0.50;

// ===== DATOS DE LA COTIZACIÓN FINAL (simulación, después de la visita) =====
let cliente = "Mariana Rossi";
let servicioElegido = "Muebles de cocina";
let cantidadCajones = 4;
let llevaCierreSuave = true;
let tieneDescuento = false;
let aceptaCotizacion = true;
let dineroIngresado = 250000;

// Variables que calcula el sistema
let precioBase = 0;
let costoExtras = 0;
let cotizacionFinal = 0;
let descuento = 0;
let precioFinal = 0;
let montoSena = 0;
let saldoPendiente = 0;
let vuelto = 0;
let dineroFaltante = 0;
let servicioValido = true;

// ===== 1. IDENTIFICAR EL SERVICIO Y SU PRECIO BASE =====
if (servicioElegido === "Muebles de cocina") {
    precioBase = precioMueblesCocina;
} else if (servicioElegido === "Muebles de baño") {
    precioBase = precioMueblesBano;
} else if (servicioElegido === "Muebles dormitorio") {
    precioBase = precioMueblesDormitorio;
} else {
    servicioValido = false;
    console.log(`ERROR: El servicio "${servicioElegido}" no existe en el catálogo de ${nombreNegocio}.`);
}

if (servicioValido) {
    // ===== 2. CALCULAR LA COTIZACIÓN FINAL =====
    costoExtras = cantidadCajones * precioCajon;
    if (llevaCierreSuave) {
        costoExtras = costoExtras + precioHerrajesCierreSuave;
    }
    cotizacionFinal = precioBase + costoExtras;

    if (tieneDescuento) {
        descuento = cotizacionFinal * porcentajeDescuento;
    }
    precioFinal = cotizacionFinal - descuento;

    // Seña (50%) y saldo que queda para la entrega
    montoSena = precioFinal * porcentajeSena;
    saldoPendiente = precioFinal - montoSena;

    console.log(`
==========================================
        ${nombreNegocio} - CAJA
==========================================
Cliente: ${cliente}
Servicio: ${servicioElegido}
------------------------------------------
Visita de medición: SIN CARGO
Precio base: $${precioBase}
Extras (cajones y herrajes): $${costoExtras}
Descuento: $${descuento}
------------------------------------------
COTIZACIÓN FINAL: $${precioFinal}
Seña a pagar hoy (50%): $${montoSena}
Saldo en la entrega (50%): $${saldoPendiente}
==========================================`);

    // ===== 3. ACEPTACIÓN DE LA COTIZACIÓN =====
    if (aceptaCotizacion) {
        console.log(`Dinero ingresado: $${dineroIngresado}`);

        // ===== 4. VERIFICAR EL PAGO DE LA SEÑA =====
        if (dineroIngresado >= montoSena) {
            // El dinero alcanza: se calcula el vuelto
            vuelto = dineroIngresado - montoSena;
            console.log("¡SEÑA CONFIRMADA! El pedido pasa a producción.");
            console.log(`Vuelto a entregar: $${vuelto}`);
            console.log(`Recuerde abonar $${saldoPendiente} en la entrega y colocación.`);
        } else {
            dineroFaltante = montoSena - dineroIngresado;
            console.log(`ALERTA: Dinero insuficiente. Faltan $${dineroFaltante} para cubrir la seña.`);
        }
    } else {
        // Si no acepta, no se cobra nada (la visita fue sin cargo)
        console.log("El cliente no aceptó la cotización. No se realiza ningún cobro.");
    }
}
