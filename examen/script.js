
const puestos = {};


const filas = "ABCDEFGHIJKL".split("");
const cantidadPorFila = 12;


const seleccionInicial = ["C8", "H8", "H11", "I10", "J6", "L5"];


const ocupados = [
    "H2", "H3", "H4", "H5", "H6",
    "I2", "I3", "I4", "I5", "I6",
    "J2", "J3", "J4", "J5", "J6"
];



const barras = ["L12"];

let seleccionados = [];


filas.forEach(fila => {
    for (let numero = 1; numero <= cantidadPorFila; numero++) {
        const codigo = fila + numero;

        puestos[codigo] = {
            codigo: codigo,
            fila: fila,
            numero: numero,
            estado: "disponible"
        };

        if (ocupados.includes(codigo)) {
            puestos[codigo].estado = "ocupado";
        }

        if (barras.includes(codigo)) {
            puestos[codigo].estado = "bar";
        }

        if (seleccionInicial.includes(codigo)) {
            puestos[codigo].estado = "seleccionado";
            seleccionados.push(codigo);
        }
    }
});

function mostrarPuestos() {
    const sala = document.getElementById("sala");
    sala.innerHTML = "";

    Object.values(puestos).forEach(puesto => {
        const boton = document.createElement("button");

        boton.textContent = puesto.codigo;
        boton.className = "silla " + puesto.estado;

        if (puesto.estado === "disponible" ||
            puesto.estado === "seleccionado") {
            boton.addEventListener("click", () => seleccionarPuesto(puesto.codigo));
        }

        sala.appendChild(boton);
    });

    actualizarResumen();
}

function seleccionarPuesto(codigo) {
    const puesto = puestos[codigo];

    if (puesto.estado === "ocupado" || puesto.estado === "bar") {
        return;
    }

    if (puesto.estado === "seleccionado") {
        puesto.estado = "disponible";
        seleccionados = seleccionados.filter(id => id !== codigo);
    } else {
        if (seleccionados.length >= 6) {
            alert("Solo puedes seleccionar máximo 6 puestos.");
            return;
        }

        puesto.estado = "seleccionado";
        seleccionados.push(codigo);
    }

    mostrarPuestos();
}

function actualizarResumen() {
    const lista = document.getElementById("seleccionados");
    const total = document.getElementById("total");

    if (seleccionados.length === 0) {
        lista.textContent = "Ninguno";
    } else {
        lista.textContent = seleccionados.join("  -  ");
    }

    total.textContent = seleccionados.length;
}

document.getElementById("comprar").addEventListener("click", () => {
    if (seleccionados.length === 0) {
        alert("Debes seleccionar al menos un puesto.");
        return;
    }

    alert(
        "Compra realizada correctamente.\n\n" +
        "Puestos: " + seleccionados.join(", ") +
        "\nTotal: " + seleccionados.length
    );

   
    seleccionados.forEach(codigo => {
        puestos[codigo].estado = "ocupado";
    });

    seleccionados = [];
    mostrarPuestos();
});

mostrarPuestos();
