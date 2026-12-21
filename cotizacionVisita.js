// =========================================================================
// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES DE TURNOS
// Emprendimiento:  CC Amoblamientos
// =========================================================================

const prompt = require("prompt-sync")();

const {
    buscarUsuarioExistente, validarDatosUsuario, crearCuenta,
    calcularCupo, buscarClienteVip, registrarPedido, obtenerTipoUsuario
} = require("./datos");


// ===== DATOS DEL NEGOCIO =====
const nombreNegocio = "CC Amoblamientos";

let nombreCliente = "";
let telefonoCliente = "";
let direccionCliente = "";
let nombreUsuario = "";
let clave = "";
let tipoUsuario = "";
let tieneCuenta = "";
let deseaConsultar = "";
let servicioElegido = "";
let fechaTurno = "";
let horaTurno = "";
let codigoCupon = "";
let descripcionTrabajo = "";
let aceptaCotizacion = "";
let estadoPedido = "";

let codigoPedido = 0;
let cupoDisponible = 0;
let duracion = 0;
let precioBase = 0;


let esClienteVIP = false;
let turnoConfirmado = false;
let usuarioExiste = false;
let datosCorrectos = false;
let servicioValido = false;
let tieneDescuento = false;




console.log("=========================================\n" +
        "   BIENVENIDO A CC AMOBLAMIENTOS\n" +
        "   Muebles a medida y carpintería\n" +
        "==========================================\n" +
        "=== CATÁLOGO DE SERVICIOS ===\n" +
        "Muebles de cocina       | 3 días de producción | Desde $300000\n" +
        "Muebles de baño         | 2 días de producción | Desde $200000\n" +
        "Muebles dormitorio      | 4 días de producción | Desde $400000\n" +
        
        "=== ¿CÓMO TRABAJAMOS? ===\n" +
        "1. Cotización base  2. Visita de medición  3. Cotización final\n" +
        "4. Producción artesanal  5. Entrega y colocación\n" +
        "==========================================");

deseaConsultar = prompt("¿Desea solicitar una cotización?: ").toLowerCase().replace("í", "i");

if (deseaConsultar === "si"){
    console.log("Para solicitar una cotizacion necesita una cuenta.")
    
    do {
        tieneCuenta = prompt("¿Tiene cuenta? (Si/No): ").toLowerCase().replace("í", "i");

        if (tieneCuenta !== "si" && tieneCuenta !== "no") {
            console.log("Respuesta inválida. Escriba Si o No.");
        }

    } while (tieneCuenta !== "si" && tieneCuenta !== "no");

    if (tieneCuenta === "no") {
        do {
            console.log("=== REGISTRO - CC AMOBLAMIENTOS ===")
            nombreUsuario = pedirObligatorio("Ingrese un nombre de usuario: ");
            usuarioExiste = buscarUsuarioExistente(nombreUsuario)
            if (usuarioExiste) {
                console.log("Ese usuario ya existe. Elija otro.");
            }

        } while (usuarioExiste);
            
        clave = pedirObligatorio("Ingrese una clave: ");
        tipoUsuario = "Cliente"
        console.log("¡Cuenta creada con éxito!")
        crearCuenta(nombreUsuario, clave, tipoUsuario)
        

    } else {
        // Inicio de sesión
        do {
            console.log( "=== INICIO DE SESIÓN - CC AMOBLAMIENTOS ===")
            nombreUsuario = pedirObligatorio("Ingrese su usuario: ")
            clave = pedirObligatorio("Ingrese clave: ")

            datosCorrectos = validarDatosUsuario(nombreUsuario, clave)
            if (datosCorrectos) {
                tipoUsuario = obtenerTipoUsuario(nombreUsuario);
                if (tipoUsuario !== "Cliente") {
                    console.log("Esta sección es solo para clientes.");
                    datosCorrectos = false;
                }
            } else {
                console.log("Usuario o clave incorrectos.");
            }
        } while (!datosCorrectos);
        
        console.log(`¡Bienvenido/a, ${nombreUsuario}!`);
    } 

    nombreCliente = pedirObligatorio("Ingrese su nombre y apellido: ");
    telefonoCliente = pedirObligatorio("Ingrese su teléfono: ");
    direccionCliente = pedirObligatorio("Ingrese su dirección (para la visita de medición): ");

    // ===== ELECCIÓN DEL SERVICIO =====
    do {
        console.log("Servicios disponibles:");
        console.log("1. Muebles de cocina");
        console.log("2. Muebles de baño");
        console.log("3. Muebles dormitorio");
        servicioElegido = prompt("Ingrese el número o el nombre del servicio: ").toLowerCase();
        servicioValido = true;

        if (servicioElegido === "1" || servicioElegido === "muebles de cocina") {
            servicioElegido = "Muebles de cocina";
            precioBase = 300000;
            duracion = 3;
        } else if (servicioElegido === "2" || servicioElegido === "muebles de baño") {
            servicioElegido = "Muebles de baño";
            precioBase = 200000;
            duracion = 2;
        } else if (servicioElegido === "3" || servicioElegido === "muebles dormitorio") {
            servicioElegido = "Muebles dormitorio";
            precioBase = 400000;
            duracion = 4;
        } else {
            console.log("Servicio inválido.");
            servicioValido = false;
        }
    } while (!servicioValido);

    descripcionTrabajo = prompt("Describa el trabajo que necesita (medidas aproximadas, materiales, etc.): ");

    console.log(`
==========================================
            COTIZACIÓN BASE
==========================================
Servicio: ${servicioElegido}
Producción estimada: ${duracion} día(s)
Precio orientativo: $${precioBase.toLocaleString("es-AR")}
------------------------------------------
El precio final se define en la visita de
medición, según medidas, herrajes y
detalles adicionales.
==========================================
`);

    do {
        aceptaCotizacion = prompt("¿Acepta la cotización base y desea agendar la visita de medición? (Si/No): ").toLowerCase().replace("í", "i");
        
        if (aceptaCotizacion !== "si" && aceptaCotizacion !== "no") {
            console.log("Respuesta inválida. Escriba Si o No.");
        }
    
    } while (aceptaCotizacion !== "si" && aceptaCotizacion !== "no");

    if (aceptaCotizacion === "si") {

        do {
            do {
                fechaTurno = pedirObligatorio("Ingrese la fecha deseada para la visita (AAAA-MM-DD): ");
            } while (!validarFecha(fechaTurno)) 

            do {
                horaTurno = pedirObligatorio("Ingrese la hora deseada (HH:MM): ");
            } while (!validarHora(horaTurno))

            cupoDisponible = calcularCupo(fechaTurno, horaTurno)
    
            if(cupoDisponible <= 0){
                console.log("No hay disponibilidad para ese horario. Elija otro.")
            }
            
        } while (cupoDisponible <= 0);
            
        console.log("¡Cupo disponible!");

        // ===== CUPÓN Y VIP =====
        codigoCupon = prompt("Ingrese código de cupón (o deje vacío): ").toUpperCase();
        esClienteVIP = buscarClienteVip(nombreUsuario);

        if (codigoCupon === "PROMO20" || esClienteVIP) {
            tieneDescuento = true;
            console.log("¡Tiene un 20% de descuento! Se aplicará sobre la cotización final.");
        } else {
            tieneDescuento = false;
        }

        turnoConfirmado = true;
        estadoPedido = "Visita de medición agendada";
        codigoPedido = registrarPedido(nombreUsuario, nombreCliente, telefonoCliente, direccionCliente,
        servicioElegido, descripcionTrabajo, precioBase, duracion,
        fechaTurno, horaTurno, tieneDescuento, estadoPedido);

        console.log(`
==========================================
    ¡VISITA DE MEDICIÓN CONFIRMADA!
==========================================
Código de pedido: ${codigoPedido}
Cliente: ${nombreCliente}
Teléfono: ${telefonoCliente}
Dirección: ${direccionCliente}
------------------------------------------
Servicio: ${servicioElegido}
Precio orientativo: $${precioBase.toLocaleString("es-AR")}
Descuento en cotización final: ${tieneDescuento ? "Sí (20%)" : "No"}
------------------------------------------
Visita: ${fechaTurno} a las ${horaTurno} hs.
Estado: ${estadoPedido}
==========================================
`);

    } else {
        turnoConfirmado = false;
        console.log("Puede volver a solicitar una cotización cuando quiera.");
    }

} else {
    console.log("Gracias por visitar CC Amoblamientos. ¡Lo esperamos pronto!");
}


function pedirObligatorio(mensaje) {
    let respuesta = "";
    do {
        respuesta = prompt(mensaje).trim();
        if (respuesta === "") {
            console.log("Este dato es obligatorio.");
        }
    } while (respuesta === "");
    return respuesta;
}

function validarFecha(fecha) {
    let fechaIngresada = new Date(`${fecha}T00:00:00`);

    if (isNaN(fechaIngresada)) {
        console.log("Fecha inválida.");
        return false;
    }

    let hoy = new Date();
    hoy.setHours(0, 0, 0, 0); 

    if (fechaIngresada <= hoy) {
        console.log("No puede sacar turno para fechas pasadas o para el mismo día.");
        return false;
    }

    return true;
}

function validarHora(hora) {
    if (!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(hora)) {
        console.log("Hora inválida.");
        return false;
    }
    return true;
}