const prompt = require("prompt-sync")();
const {
    validarDatosUsuario, obtenerTipoUsuario, buscarPedido,
    obtenerClientePedido, obtenerServicioPedido, obtenerPrecioBasePedido,
    obtenerDuracionPedido, obtenerDescuentoPedido, actualizarPedido
} = require("./datos");



let nombreUsuario = "";
let clave = "";
let tipoUsuario = "";
let nombreCliente = "";
let servicioElegido = "";
let tipoHerrajes = "";
let aceptaCotizacion = "";
let estadoPedido = "";

let codigoPedido = 0;
let cantidadCajones = 0;
let precioBase = 0;
let duracion = 0;
let precioCajon = 15000;
let costoHerrajes = 0;
let costoOtrosDetalles = 0;
let costoExtras = 0;
let cotizacionFinal = 0;
let descuento = 0;
let precioFinal = 0;

// Seña: se cobra el 50% al aceptar la cotización y el resto en la entrega
const porcentajeSena = 0.50;
let montoSena = 0;
let saldoPendiente = 0;
let dineroIngresado = 0;
let vuelto = 0;
let dineroFaltante = 0;

let datosCorrectos = false;
let pedidoExiste = false;
let herrajeValido = false;
let tieneDescuento = false;

do {
    console.log("=== ACCESO CARPINTERO - CC AMOBLAMIENTOS ===");
    nombreUsuario = prompt("Ingrese su usuario: ");
    clave = prompt("Ingrese su clave: ");
    datosCorrectos = validarDatosUsuario(nombreUsuario, clave);

    if(datosCorrectos){
        tipoUsuario = obtenerTipoUsuario(nombreUsuario);
            if (tipoUsuario !== "Carpintero") {
                console.log("Acceso permitido solo para carpinteros");
                datosCorrectos = false;
            }
    } else {
        console.log("Usuario o clave incorrectos.");
    }

} while(!datosCorrectos);

do {
    codigoPedido = Number(prompt("Ingrese el codigo del pedido: "));
    pedidoExiste = buscarPedido(codigoPedido);
    
    if(!pedidoExiste){
        console.log("No existe un pedido con ese código");
    }

} while (!pedidoExiste)

nombreCliente = obtenerClientePedido(codigoPedido);
servicioElegido = obtenerServicioPedido(codigoPedido);
precioBase = obtenerPrecioBasePedido(codigoPedido);
duracion = obtenerDuracionPedido(codigoPedido);

console.log(`
Cliente:         ${nombreCliente}
Servicio:        ${servicioElegido}
Cotización base: ${formatearPrecio(precioBase)}
`);


// EXTRAS
do {
    cantidadCajones = Number(prompt("Ingrese la cantidad de cajones: "));
    if (!Number.isInteger(cantidadCajones) || cantidadCajones < 0) {
        console.log("Ingrese un número válido (0 o más).");
    }
    
} while (!Number.isInteger(cantidadCajones) || cantidadCajones < 0);

do {
    console.log("Tipos de herrajes: 1. Común | 2. Cierre suave");
    tipoHerrajes = prompt("Ingrese el número o el nombre del herraje: ").toLowerCase();
    herrajeValido = true;

    if (tipoHerrajes === "1" || tipoHerrajes === "común" || tipoHerrajes === "comun") {
        tipoHerrajes = "Común";
        costoHerrajes = 0;

    } else if (tipoHerrajes === "2" || tipoHerrajes === "cierre suave") {
        tipoHerrajes = "Cierre suave";
        costoHerrajes = 40000;
    } else {
        console.log("Tipo de herraje inválido.");
        herrajeValido = false;
    }
} while (!herrajeValido);

do {
    costoOtrosDetalles = Number(prompt("Ingrese el costo de otros detalles o ajustes por medidas (0 si no hay): "));
    
    if (isNaN(costoOtrosDetalles) || costoOtrosDetalles < 0) {
        console.log("Ingrese un monto válido (0 o más).");
    }
} while (isNaN(costoOtrosDetalles) || costoOtrosDetalles < 0);

costoExtras = (cantidadCajones * precioCajon) + costoHerrajes + costoOtrosDetalles;
cotizacionFinal = precioBase + costoExtras;


// ===== DESCUENTO  =====
tieneDescuento = obtenerDescuentoPedido(codigoPedido);
if (tieneDescuento) {
    descuento =  Math.round(cotizacionFinal * 0.20);
} else {
    descuento = 0;
}

precioFinal = cotizacionFinal - descuento;

// ===== SEÑA Y SALDO =====
montoSena = Math.round(precioFinal * porcentajeSena);
saldoPendiente = precioFinal - montoSena;

// ===== RESUMEN DE FACTURACIÓN =====
console.log(`
==========================================
    CC AMOBLAMIENTOS - COTIZACIÓN FINAL
==========================================
Pedido N°:  ${codigoPedido}
Cliente:    ${nombreCliente}
Servicio:   ${servicioElegido}
------------------------------------------
Cotización base: ${formatearPrecio(precioBase)}
Cajones (${cantidadCajones} x ${formatearPrecio(precioCajon)}): ${formatearPrecio(cantidadCajones * precioCajon)}
Herrajes (${tipoHerrajes}): ${formatearPrecio(costoHerrajes)}
Otros detalles: ${formatearPrecio(costoOtrosDetalles)}
------------------------------------------
Subtotal: ${formatearPrecio(cotizacionFinal)}
Descuento${tieneDescuento ? " (20%)" : ""}: ${formatearPrecio(descuento)}
==========================================
TOTAL A PAGAR: ${formatearPrecio(precioFinal)}
------------------------------------------
Seña al aceptar (50%): ${formatearPrecio(montoSena)}
Saldo en la entrega (50%): ${formatearPrecio(saldoPendiente)}
==========================================
`);

do {
    aceptaCotizacion = prompt("¿El cliente acepta la cotización final? (Si/No): ").toLowerCase();
    if (aceptaCotizacion !== "si" && aceptaCotizacion !== "no") {
        console.log("Respuesta inválida. Escriba Si o No.");
    }

} while (aceptaCotizacion !== "si" && aceptaCotizacion !== "no");

if (aceptaCotizacion === "si") {
    // ===== COBRO DE LA SEÑA =====
    do {
        dineroIngresado = Number(prompt(`Ingrese el dinero entregado para la seña (${formatearPrecio(montoSena)}): `));
        if (isNaN(dineroIngresado) || dineroIngresado < 0) {
            console.log("Ingrese un monto válido (0 o más).");
        }
    } while (isNaN(dineroIngresado) || dineroIngresado < 0);

    if (dineroIngresado >= montoSena) {
        // El dinero alcanza: se calcula el vuelto y el pedido pasa a producción
        vuelto = dineroIngresado - montoSena;
        estadoPedido = "En producción";
        actualizarPedido(codigoPedido, cotizacionFinal, precioFinal, estadoPedido);
        console.log(`
¡SEÑA CONFIRMADA!
Vuelto a entregar: ${formatearPrecio(vuelto)}
Pedido en producción. Tiempo estimado: ${duracion} día(s).
Saldo a abonar en la entrega y colocación: ${formatearPrecio(saldoPendiente)}
`);
    } else {
        // El dinero no alcanza: el pedido queda aceptado pero sin iniciar la producción
        dineroFaltante = montoSena - dineroIngresado;
        estadoPedido = "Aceptado - seña pendiente";
        actualizarPedido(codigoPedido, cotizacionFinal, precioFinal, estadoPedido);
        console.log(`
ALERTA: Dinero insuficiente. Faltan ${formatearPrecio(dineroFaltante)} para cubrir la seña.
La producción comenzará cuando se complete el pago de la seña.
`);
    }

} else {
    estadoPedido = "Cotización final rechazada";
    actualizarPedido(codigoPedido, cotizacionFinal, precioFinal, estadoPedido);
    console.log("El pedido fue rechazado.");
}


// Convierte un número en precio con formato argentino: 420000 -> "$420.000"
function formatearPrecio(monto) {
    return `$${monto.toLocaleString("es-AR")}`;
}


