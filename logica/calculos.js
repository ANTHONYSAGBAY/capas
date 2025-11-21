// logica/calculos.js

const IVA = 0.15;

function calcularPrecioFinal(precio) {
    return precio + precio * IVA;
}

module.exports = {
    calcularPrecioFinal
};
