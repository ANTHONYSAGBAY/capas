// datos/productosDB.js
const fs = require("fs");
const ruta = "./datos/productos.txt";

// Guarda un producto en el archivo
function guardarProducto(producto) {
    const linea = `${producto.nombre},${producto.precio},${producto.precioFinal}\n`;
    fs.appendFileSync(ruta, linea, "utf8");
}

// Lee todos los productos del archivo
function obtenerProductos() {
    if (!fs.existsSync(ruta)) return [];

    const contenido = fs.readFileSync(ruta, "utf8");
    const lineas = contenido.trim().split("\n");

    return lineas.map(linea => {
        const [nombre, precio, precioFinal] = linea.split(",");
        return {
            nombre,
            precio: Number(precio),
            precioFinal: Number(precioFinal)
        };
    });
}

module.exports = {
    guardarProducto,
    obtenerProductos
};
