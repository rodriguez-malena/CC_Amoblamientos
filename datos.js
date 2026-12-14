
const CUPO_MAXIMO = 1; 

// ===== DATOS DE PRUEBA =====
let usuarios = [
    { nombre: "malena", clave: "1234", tipo: "Cliente", vip: false },
    { nombre: "cliente.vip", clave: "1234", tipo: "Cliente", vip: true },
    { nombre: "admin", clave: "admin", tipo: "Carpintero", vip: false }
];

let pedidos = [
    {
        codigo: 1001, usuario: "malena", nombreCliente: "Malena Rodriguez",
        telefono: "1122334455", direccion: "Av. Mitre 443",
        servicio: "Muebles de cocina", descripcion: "Alacena de 2 m",
        precioBase: 300000, duracion: 3,
        fecha: "2026-12-20", hora: "09:30",
        tieneDescuento: false, estado: "Visita de medición agendada"
    },
    {
        codigo: 1002, usuario: "cliente.vip", nombreCliente: "Mariana Rossi",
        telefono: "1155667788", direccion: "Belgrano 120",
        servicio: "Muebles de baño", descripcion: "Vanitory de 80 cm",
        precioBase: 200000, duracion: 2,
        fecha: "2026-12-21", hora: "10:00",
        tieneDescuento: true, estado: "Visita de medición agendada"
    }
];

function buscarUsuarioExistente(nombreUsuario) {
    for (let usuario of usuarios) {
        if (usuario.nombre === nombreUsuario) {
            return true;
        }
    }
    return false;
}

function validarDatosUsuario(nombreUsuario, clave) {
    for (let usuario of usuarios) {
        if (usuario.nombre === nombreUsuario && usuario.clave === clave) {
            return true;
        }
    }
    return false;
}

function crearCuenta(nombreUsuario, clave, tipoUsuario) {
    usuarios.push({ nombre: nombreUsuario, clave: clave, tipo: tipoUsuario, vip: false });
}

function obtenerTipoUsuario(nombreUsuario) {
    for (let usuario of usuarios) {
        if (usuario.nombre === nombreUsuario) {
            return usuario.tipo;
        }
    }
    return "";
}

function buscarClienteVip(nombreUsuario) {
    for (let usuario of usuarios) {
        if (usuario.nombre === nombreUsuario) {
            return usuario.vip;
        }
    }
    return false;
}

function calcularCupo(fechaTurno, horaTurno) {
    let ocupados = 0;
    for (let pedido of pedidos) {
        if (pedido.fecha === fechaTurno && pedido.hora === horaTurno) {
            ocupados++;
        }
    }
    return CUPO_MAXIMO - ocupados;
}

function registrarPedido(nombreUsuario, nombreCliente, telefonoCliente, direccionCliente,
    servicioElegido, descripcionTrabajo, precioBase, duracion,
    fechaTurno, horaTurno, tieneDescuento, estadoPedido) {
    let codigo = 1000 + pedidos.length + 1;
    pedidos.push({
        codigo: codigo, usuario: nombreUsuario, nombreCliente: nombreCliente,
        telefono: telefonoCliente, direccion: direccionCliente,
        servicio: servicioElegido, descripcion: descripcionTrabajo,
        precioBase: precioBase, duracion: duracion,
        fecha: fechaTurno, hora: horaTurno,
        tieneDescuento: tieneDescuento, estado: estadoPedido
    });
    return codigo;
}

function obtenerPedido(codigoPedido) {
    for (let pedido of pedidos) {
        if (pedido.codigo === codigoPedido) {
            return pedido;
        }
    }
    return null;
}

function buscarPedido(codigoPedido) {
    return obtenerPedido(codigoPedido) !== null;
}

function obtenerClientePedido(codigoPedido) {
    return obtenerPedido(codigoPedido).nombreCliente;
}

function obtenerServicioPedido(codigoPedido) {
    return obtenerPedido(codigoPedido).servicio;
}

function obtenerPrecioBasePedido(codigoPedido) {
    return obtenerPedido(codigoPedido).precioBase;
}

function obtenerDuracionPedido(codigoPedido) {
    return obtenerPedido(codigoPedido).duracion;
}

function obtenerDescuentoPedido(codigoPedido) {
    return obtenerPedido(codigoPedido).tieneDescuento;
}

function actualizarPedido(codigoPedido, cotizacionFinal, precioFinal, estadoPedido) {
    let pedido = obtenerPedido(codigoPedido);
    pedido.cotizacionFinal = cotizacionFinal;
    pedido.precioFinal = precioFinal;
    pedido.estado = estadoPedido;
}


module.exports = {
    buscarUsuarioExistente, validarDatosUsuario, crearCuenta,
    obtenerTipoUsuario, buscarClienteVip, calcularCupo,
    registrarPedido, buscarPedido, obtenerClientePedido,
    obtenerServicioPedido, obtenerPrecioBasePedido, obtenerDuracionPedido,
    obtenerDescuentoPedido, actualizarPedido
};