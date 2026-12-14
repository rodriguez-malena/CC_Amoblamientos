# CC Amoblamientos

## Definición del Producto y Modelo de Negocio


## Ficha del emprendimiento


- **Nombre de la plataforma / marca ->** CC Amoblamientos 
- **Sector / Rubro ->** Carpintería 


### Propuesta de valor

Plataforma web que permite a los clientes conocer los servicios de la carpintería, solicitar presupuestos personalizados, reservar turnos para visitas de medición y realizar un seguimiento del estado de sus trabajos. Además, facilita la administración de clientes, turnos, presupuestos y proyectos desde un único sistema.

### Cliente ideal

- **Edad aproximada y hábitos:** Personas de 25 a 60 años que necesiten muebles a medida, reparaciones o trabajos de carpintería. Utilizan internet para buscar servicios, comparar opciones y prefieren realizar consultas y reservar turnos desde su casa.
- **Necesidad principal:** Conseguir turnos y consultar la disponibilidad de horarios, solicitar presupuestos para trabajos personalizados y conocer el avance de sus pedidos sin tener que comunicarse constantemente con la carpintería.

### Catálogo inicial de servicios

| # | Servicio | Días de producción | Precio base |
|---|---|---|---|
| 1 | Muebles de cocina | 3 días | $300000 |
| 2 | Muebles de baño | 2 días | $200000 |
| 3 | Muebles dormitorio | 4 días | $400000 |

## Diccionario de Datos y Variables del Sistema

| Nombre de la variable | Tipo de dato | Valor de ejemplo | Descripción y función en el sistema |
|---|---|---|---|
| `nombreCliente` | Texto (String) | `"Malena Rodriguez"` | Nombre y apellido del cliente. |
| `telefonoCliente` | Texto (String) | `"1122334455"` | Número de contacto para enviar confirmaciones y recordatorios. |
| `direccionCliente` | Texto (String) | `"Av. Mitre 443"` | Dirección para la visita de medición o instalación. |
| `servicioElegido` | Texto (String) | `"Muebles de cocina"` | Servicio elegido por el cliente. |
| `precioBase` | Número (Number) | `300000` | Precio orientativo del servicio, antes de sumar extras y aplicar descuentos. |
| `duracion` | Número (Number) | `3` | Días estimados de producción. |
| `fechaTurno` | Texto (String) | `"2026-12-20"` | Día solicitado para la visita de medición. |
| `horaTurno` | Texto (String) | `"09:30"` | Horario solicitado para la visita de medición. |
| `turnoConfirmado` | Booleano (Boolean) | `true` | Indica si la visita de medición quedó confirmada. |
| `nombreUsuario` | Texto (String) | `"malena"` | Nombre de usuario utilizado para iniciar sesión. |
| `clave` | Texto (String) | `"1234"` | Contraseña ingresada por el usuario para acceder a su cuenta. |
| `tieneCuenta` | Texto (String) | `"Si"` | Respuesta del usuario a si ya tiene una cuenta. |
| `tipoUsuario` | Texto (String) | `"Cliente"` | Identifica el tipo de usuario: cliente o carpintero. |
| `codigoCupon` | Texto (String) | `"PROMO20"` | Código de descuento ingresado por el cliente. |
| `esClienteVIP` | Booleano (Boolean) | `true` | Indica si el cliente tiene beneficio VIP. |
| `descuento` | Número (Number) | `60000` | Monto que se aplica a la cotización final si el cliente tiene el cupón PROMO20 o es VIP. |
| `cupoDisponible` | Número (Number) | `1` | Cantidad de lugares libres en la fecha y hora solicitadas. |
| `precioFinal` | Número (Number) | `240000` | Cotización final después de aplicar el descuento. |
| `usuarioExiste` | Booleano (Boolean) | `true` | Indica si el nombre de usuario elegido ya está registrado. |
| `datosCorrectos` | Booleano (Boolean) | `true` | Indica si el usuario y la clave ingresados al iniciar sesión son válidos. |
| `deseaConsultar` | Texto (String) | `"Si"` | Indica si el visitante, después de ver el catálogo, quiere solicitar una cotización. |
| `descripcionTrabajo` | Texto (String) | `"Alacena de 2 m"` | Lo que pide el cliente: medidas aproximadas, materiales, etc. |
| `servicioValido` | Booleano (Boolean) | `true` | Indica si el servicio ingresado existe. |
| `aceptaCotizacion` | Texto (String) | `"Si"` | Si el cliente acepta la cotización. |
| `tieneDescuento` | Booleano (Boolean) | `true` | Indica si el cliente posee un descuento aplicable. |
| `codigoPedido` | Número (Number) | `1001` | Identifica el pedido. |
| `estadoPedido` | Texto (String) | `"En producción"` | Etapa actual del pedido. |
| `pedidoExiste` | Booleano (Boolean) | `true` | Indica si el código de pedido ingresado existe. |
| `cantidadCajones` | Número (Number) | `4` | Opción de cajones agregados en la cotización final. |
| `precioCajon` | Número (Number) | `15000` | Precio fijo por cajón. |
| `tipoHerrajes` | Texto (String) | `"Cierre suave"` | Tipo de herrajes elegidos. |
| `herrajeValido` | Booleano (Boolean) | `true` | Indica si el tipo de herraje ingresado es válido. |
| `costoHerrajes` | Número (Number) | `40000` | Costo según el tipo de herraje. |
| `costoOtrosDetalles` | Número (Number) | `20000` | Monto libre por detalles o ajustes de medidas. |
| `costoExtras` | Número (Number) | `120000` | Suma de los extras. |
| `cotizacionFinal` | Número (Number) | `420000` | Precio base más los extras. |
