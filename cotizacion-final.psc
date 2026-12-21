Algoritmo GestionCotizacionFinal
    Definir nombreUsuario, clave, tipoUsuario Como Caracter;
    Definir nombreCliente, servicioElegido, tipoHerrajes Como Caracter;
    Definir aceptaCotizacion, estadoPedido Como Caracter;
    Definir codigoPedido, cantidadCajones Como Entero;
    Definir precioBase, duracion, precioCajon, costoHerrajes, costoOtrosDetalles Como Real;
    Definir costoExtras, cotizacionFinal, descuento, precioFinal Como Real;
    Definir porcentajeSena, montoSena, saldoPendiente Como Real;
    Definir dineroIngresado, vuelto, dineroFaltante Como Real;
    Definir datosCorrectos, pedidoExiste, herrajeValido, tieneDescuento Como Logico;

    precioCajon <- 15000
    // Seña: se cobra el 50% al aceptar la cotización y el resto en la entrega
    porcentajeSena <- 0.50
    // Solo el carpintero puede entrar
    Repetir
        Escribir "=== ACCESO CARPINTERO - CC AMOBLAMIENTOS ==="
        Escribir "Ingrese su usuario y clave:"
        Leer nombreUsuario, clave
        datosCorrectos <- validarDatosUsuario(nombreUsuario, clave)
        Si datosCorrectos = Verdadero Entonces
            tipoUsuario <- obtenerTipoUsuario(nombreUsuario)
            Si tipoUsuario <> "Carpintero" Entonces
                Escribir "Acceso permitido solo para carpinteros."
                datosCorrectos <- Falso
            FinSi
        SiNo
            Escribir "Usuario o clave incorrectos."
        FinSi
    Hasta Que datosCorrectos = Verdadero

    // Buscar el pedido de la visita realizada
    Repetir
        Escribir "Ingrese el código de pedido:"
        Leer codigoPedido
        pedidoExiste <- buscarPedido(codigoPedido)
        Si pedidoExiste = Falso Entonces
            Escribir "No existe un pedido con ese código."
        FinSi
    Hasta Que pedidoExiste = Verdadero

    nombreCliente <- obtenerClientePedido(codigoPedido)
    servicioElegido <- obtenerServicioPedido(codigoPedido)
    precioBase <- obtenerPrecioBasePedido(codigoPedido)
    duracion <- obtenerDuracionPedido(codigoPedido)

    Escribir "Cliente: ", nombreCliente
    Escribir "Servicio: ", servicioElegido
    Escribir "Cotización base: $", precioBase

    // Etapa 3: extras definidos en la visita
    Escribir "Ingrese la cantidad de cajones:"
    Leer cantidadCajones

    Repetir
        Escribir "Ingrese el tipo de herrajes (Común/Cierre suave):"
        Leer tipoHerrajes
        herrajeValido <- Verdadero
        Si tipoHerrajes = "Común" Entonces
            costoHerrajes <- 0
        SiNo
            Si tipoHerrajes = "Cierre suave" Entonces
                costoHerrajes <- 40000
            SiNo
                Escribir "Tipo de herraje inválido"
                herrajeValido <- Falso
            FinSi
        FinSi
    Hasta Que herrajeValido = Verdadero

    Escribir "Ingrese el costo de otros detalles o ajustes por medidas (0 si no hay):"
    Leer costoOtrosDetalles

    costoExtras <- (cantidadCajones * precioCajon) + costoHerrajes + costoOtrosDetalles
    cotizacionFinal <- precioBase + costoExtras

    tieneDescuento <- obtenerDescuentoPedido(codigoPedido)
    Si tieneDescuento = Verdadero Entonces
        descuento <- cotizacionFinal * 0.20
    SiNo
        descuento <- 0
    FinSi
    precioFinal <- cotizacionFinal - descuento

    // Seña y saldo
    montoSena <- precioFinal * porcentajeSena
    saldoPendiente <- precioFinal - montoSena

    Escribir "=========================================="
    Escribir "COTIZACIÓN FINAL - Pedido ", codigoPedido
    Escribir "Cotización base: $", precioBase
    Escribir "Cajones (", cantidadCajones, "): $", cantidadCajones * precioCajon
    Escribir "Herrajes (", tipoHerrajes, "): $", costoHerrajes
    Escribir "Otros detalles: $", costoOtrosDetalles
    Escribir "Subtotal: $", cotizacionFinal
    Escribir "Descuento: $", descuento
    Escribir "TOTAL A PAGAR: $", precioFinal
    Escribir "------------------------------------------"
    Escribir "Seña al aceptar (50%): $", montoSena
    Escribir "Saldo en la entrega (50%): $", saldoPendiente
    Escribir "=========================================="

    Escribir "¿El cliente acepta la cotización final? (Si/No)"
    Leer aceptaCotizacion

    Si aceptaCotizacion = "Si" Entonces
        // Cobro de la seña
        Repetir
            Escribir "Ingrese el dinero entregado para la seña ($", montoSena, "):"
            Leer dineroIngresado
            Si dineroIngresado < 0 Entonces
                Escribir "Ingrese un monto válido (0 o más)."
            FinSi
        Hasta Que dineroIngresado >= 0

        Si dineroIngresado >= montoSena Entonces
            // El dinero alcanza: se calcula el vuelto y el pedido pasa a producción
            vuelto <- dineroIngresado - montoSena
            estadoPedido <- "En producción"
            actualizarPedido(codigoPedido, cotizacionFinal, precioFinal, estadoPedido)
            Escribir "¡SEÑA CONFIRMADA!"
            Escribir "Vuelto a entregar: $", vuelto
            Escribir "Pedido en producción. Tiempo estimado: ", duracion, " día(s)."
            Escribir "Saldo a abonar en la entrega y colocación: $", saldoPendiente
        SiNo
            // El dinero no alcanza: el pedido queda aceptado pero sin iniciar la producción
            dineroFaltante <- montoSena - dineroIngresado
            estadoPedido <- "Aceptado - seña pendiente"
            actualizarPedido(codigoPedido, cotizacionFinal, precioFinal, estadoPedido)
            Escribir "ALERTA: Dinero insuficiente. Faltan $", dineroFaltante, " para cubrir la seña."
            Escribir "La producción comenzará cuando se complete el pago de la seña."
        FinSi
    SiNo
        estadoPedido <- "Cotización final rechazada"
        actualizarPedido(codigoPedido, cotizacionFinal, precioFinal, estadoPedido)
        Escribir "El pedido quedó cerrado sin producción."
    FinSi

FinAlgoritmo