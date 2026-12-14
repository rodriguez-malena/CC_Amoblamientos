Algoritmo GestionCotizacionYVisita
    Definir nombreCliente, telefonoCliente, direccionCliente Como Caracter;
    Definir nombreUsuario, clave, tipoUsuario, tieneCuenta, deseaConsultar Como Caracter;
    Definir servicioElegido, descripcionTrabajo, aceptaCotizacion, estadoPedido Como Caracter;
    Definir fechaTurno, horaTurno, codigoCupon Como Caracter;
    Definir cupoDisponible, codigoPedido Como Entero;
    Definir duracion, precioBase Como Real;
    Definir esClienteVIP, turnoConfirmado, usuarioExiste, datosCorrectos, servicioValido, tieneDescuento Como Logico;

    // Acceso libre: cualquiera ve el catálogo sin cuenta
    Escribir "=========================================="
    Escribir "   BIENVENIDO A CC AMOBLAMIENTOS"
    Escribir "   Muebles a medida y carpintería"
    Escribir "=========================================="
    Escribir "=== CATÁLOGO DE SERVICIOS ==="
    Escribir "Muebles de cocina       | 3 días de producción | Desde $300000"
    Escribir "Muebles de baño         | 2 días de producción | Desde $200000"
    Escribir "Muebles dormitorio      | 4 días de producción | Desde $400000"
    Escribir "=== ¿CÓMO TRABAJAMOS? ==="
    Escribir "1. Cotización base  2. Visita de medición  3. Cotización final"
    Escribir "4. Producción artesanal  5. Entrega y colocación"
    Escribir "=========================================="

    Escribir "¿Desea solicitar una cotización? (Si/No)"
    Leer deseaConsultar

    Si deseaConsultar = "Si" Entonces

        // Recién acá se exige cuenta
        Escribir "Para solicitar una cotizacion necesita una cuenta."
        Escribir "¿Tiene cuenta? (Si/No)"
        Leer tieneCuenta

        Si tieneCuenta = "No" Entonces
            // Registro
            Repetir
                Escribir "=== REGISTRO - CC AMOBLAMIENTOS ==="
                Escribir "Ingrese un usuario:"
                Leer nombreUsuario
                usuarioExiste <- buscarUsuarioExistente(nombreUsuario)
                
                Si usuarioExiste Entonces
                    Escribir "Ese usuario ya existe. Elija otro."
                FinSi

            Hasta Que usuarioExiste = Falso
            Escribir "Ingrese una clave:"
            Leer clave
            tipoUsuario <- "Cliente"
            crearCuenta(nombreUsuario, clave, tipoUsuario)
            Escribir "¡Cuenta creada con éxito!"
        SiNo
            // Inicio de sesión
            Repetir
                Escribir "=== INICIO DE SESIÓN - CC AMOBLAMIENTOS ==="
                Escribir "Ingrese su usuario y clave:"
                Leer nombreUsuario, clave
                datosCorrectos <- validarDatosUsuario(nombreUsuario, clave)
                Si datosCorrectos = Verdadero Entonces
                    tipoUsuario <- obtenerTipoUsuario(nombreUsuario)
                    Si tipoUsuario <> "Cliente" Entonces
                        Escribir "Esta sección es solo para clientes."
                        datosCorrectos <- Falso
                    FinSi
                SiNo
                    Escribir "Usuario o clave incorrectos."
                FinSi
            Hasta Que datosCorrectos = Verdadero
        FinSi

        // Datos del cliente
        Escribir "Ingrese su nombre, teléfono y dirección (para la visita de medición):"
        Leer nombreCliente, telefonoCliente, direccionCliente

        // Elección del servicio
        Repetir
            Escribir "Ingrese un servicio (Muebles de cocina/Muebles de baño/Muebles dormitorio):"
            Leer servicioElegido
            servicioValido <- Verdadero
            Si servicioElegido = "Muebles de cocina" Entonces
                precioBase <- 300000
                duracion <- 3
            SiNo
                Si servicioElegido = "Muebles de baño" Entonces
                    precioBase <- 200000
                    duracion <- 2
                SiNo
                    Si servicioElegido = "Muebles dormitorio" Entonces
                        precioBase <- 400000
                        duracion <- 4
                    SiNo
                        Escribir "Servicio inválido"
                        servicioValido <- Falso
                    FinSi
                FinSi
            FinSi
        Hasta Que servicioValido = Verdadero

        Escribir "Describa el trabajo que necesita (medidas aproximadas, materiales, etc.):"
        Leer descripcionTrabajo

        // Etapa 1: cotización base
        Escribir "=========================================="
        Escribir "COTIZACIÓN BASE"
        Escribir "Servicio: ", servicioElegido
        Escribir "Precio orientativo: $", precioBase
        Escribir "El precio final se define en la visita de medición,"
        Escribir "según medidas, herrajes y detalles adicionales."
        Escribir "=========================================="
        Escribir "¿Acepta la cotización base y desea agendar la visita de medición? (Si/No)"
        Leer aceptaCotizacion

        Si aceptaCotizacion = "Si" Entonces
            // Etapa 2: reserva de la visita de medición
            Repetir
                Escribir "Ingrese la fecha deseada para la visita (YYYY-MM-DD):"
                Leer fechaTurno
                Escribir "Ingrese la hora deseada (HH:MM):"
                Leer horaTurno
                cupoDisponible <- calcularCupo(fechaTurno, horaTurno)
                Si cupoDisponible = 0 Entonces
                    Escribir "No hay disponibilidad para ese horario. Elija otro."
                FinSi
            Hasta Que cupoDisponible > 0

            Escribir "Ingrese código de cupón (o deje vacío):"
            Leer codigoCupon
            
            esClienteVIP <- buscarClienteVip(nombreUsuario)
            Si (codigoCupon = "PROMO20") O (esClienteVIP = Verdadero) Entonces
                tieneDescuento <- Verdadero
                Escribir "¡Tiene un 20% de descuento! Se aplicará sobre la cotización final."
                SiNo 
                    tieneDescuento <- Falso
            FinSi

            turnoConfirmado <- Verdadero
            estadoPedido <- "Visita de medición agendada"
            codigoPedido <- registrarPedido(nombreUsuario, nombreCliente, telefonoCliente, direccionCliente, servicioElegido, descripcionTrabajo, precioBase, duracion, fechaTurno, horaTurno, tieneDescuento, estadoPedido)

            Escribir "=========================================="
            Escribir "¡VISITA DE MEDICIÓN CONFIRMADA!"
            Escribir "Código de pedido: ", codigoPedido
            Escribir "Cliente: ", nombreCliente
            Escribir "Dirección: ", direccionCliente
            Escribir "Servicio: ", servicioElegido
            Escribir "Visita: ", fechaTurno, " a las ", horaTurno, " hs."
            Escribir "Estado: ", estadoPedido
            Escribir "=========================================="
        SiNo
            turnoConfirmado <- Falso
            Escribir "Puede volver a solicitar una cotización cuando quiera."
        FinSi

    SiNo
        Escribir "Gracias por visitar CC Amoblamientos. ¡Lo esperamos pronto!"
    FinSi

FinAlgoritmo