const readline = require("readline");
const { calcularPrecioFinal } = require("../logica/calculos");
const { guardarProducto, obtenerProductos } = require("../datos/productosDB");

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function menu() {
    console.log("\n1) Nuevo producto\n2) Ver productos\n3) Salir");
    rl.question("Opción: ", (op) => {
        if (op === "1") return nuevo();
        if (op === "2") {
            const lista = obtenerProductos();
            if (!lista || lista.length === 0) {
                console.log("\n No hay productos registrados");
            } else {
                console.log("\n📦 PRODUCTOS:\n", lista);
            }
            return menu();
        }
        if (op === "3") return rl.close();
        console.log("Opción inválida"); 
        menu();
    });
}

function nuevo() {
    rl.question("Nombre: ", (n) => {
        if (/\d/.test(n)) {
            console.log(" El nombre NO puede contener números");
            return nuevo();
        }

        rl.question("Precio: ", (p) => {
            const precio = parseFloat(p);
            if (isNaN(precio)) {
                console.log(" Precio inválido");
                return nuevo();
            }

            const producto = { nombre: n, precio, precioFinal: calcularPrecioFinal(precio) };
            guardarProducto(producto);

            console.log("✔ Producto guardado:", producto);
            menu();
        });
    });
}

menu();
