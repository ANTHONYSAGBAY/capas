// presentacion/app.js

const readline = require("readline");
const { calcularPrecioFinal } = require("../logica/calculos");
const { guardarProducto, obtenerProductos } = require("../datos/productosDB");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=== SISTEMA DE PRODUCTOS (TXT DB) ===");

function mostrarMenu() {
    console.log("\n1. Ingresar producto");
    console.log("2. Ver productos");
    console.log("3. Salir");
    rl.question("\nSeleccione una opción: ", manejarMenu);
}

function manejarMenu(opcion) {
    switch (opcion) {
        case "1":
            ingresarProducto();
            break;
        case "2":
            console.log("\nProductos registrados:");
            console.log(obtenerProductos());
            mostrarMenu();
            break;
        case "3":
            console.log("\nSaliendo del sistema...");
            rl.close();
            break;
        default:
            console.log("Opción no válida");
            mostrarMenu();
    }
}

function ingresarProducto() {
    rl.question("Nombre del producto: ", (nombre) => {
        rl.question("Precio: ", (precioInput) => {

            const precio = parseFloat(precioInput);
            const precioFinal = calcularPrecioFinal(precio);

            const producto = { nombre, precio, precioFinal };

            guardarProducto(producto);

            console.log("\nProducto guardado en productos.txt !");
            console.log(producto);

            mostrarMenu();
        });
    });
}

mostrarMenu();
