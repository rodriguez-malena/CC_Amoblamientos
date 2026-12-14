Algoritmo GestionCotizacionFinal
    Definir nombreUsuario, clave, tipoUsuario Como Caracter;
    Definir nombreCliente, servicioElegido, tipoHerrajes Como Caracter;
    Definir aceptaCotizacion, estadoPedido Como Caracter;
    Definir codigoPedido, cantidadCajones Como Entero;
    Definir precioBase, duracion, precioCajon, costoHerrajes, costoOtrosDetalles Como Real;
    Definir costoExtras, cotizacionFinal, descuento, precioFinal Como Real;
    Definir datosCorrectos, pedidoExiste, herrajeValido, tieneDescuento Como Logico;

    precioCajon <- 15000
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


    Escribir "=========================================="
    Escribir "COTIZACIÓN FINAL - Pedido ", codigoPedido
    Escribir "Cotización base: $", precioBase
    Escribir "Cajones (", cantidadCajones, "): $", cantidadCajones * precioCajon
    Escribir "Herrajes (", tipoHerrajes, "): $", costoHerrajes
    Escribir "Otros detalles: $", costoOtrosDetalles
    Escribir "Subtotal: $", cotizacionFinal
    Escribir "Descuento: $", descuento
    Escribir "TOTAL A PAGAR: $", precioFinal
    Escribir "=========================================="

    Escribir "¿El cliente acepta la cotización final? (Si/No)"
    Leer aceptaCotizacion

    Si aceptaCotizacion = "Si" Entonces
        estadoPedido <- "En producción"
        actualizarPedido(codigoPedido, cotizacionFinal, precioFinal, estadoPedido)
        Escribir "Pedido en producción. Tiempo estimado: ", duracion, " día(s)."
        Escribir "Luego se coordinará la entrega y colocación."
    SiNo
        estadoPedido <- "Cotización final rechazada"
        actualizarPedido(codigoPedido, cotizacionFinal, precioFinal, estadoPedido)
        Escribir "El pedido quedó cerrado sin producción."
    FinSi

FinAlgoritmo