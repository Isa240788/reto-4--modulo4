'use strict';

// =======================
// Referencias
// =======================
const cantidadInput = document.getElementById("cantidad");
const btnIniciar = document.getElementById("iniciar");
const btnReiniciar = document.getElementById("reiniciar");
const divFormularios = document.getElementById("formularios");
const divMatrices = document.getElementById("matrices");

// =======================
// Variables
// =======================
let sueldosBruto = [];
let sueldosLiquido = [];

// =======================
// Iniciar registro
// =======================
btnIniciar.addEventListener("click", () => {
    const cantidad = Number(cantidadInput.value);

    if (!cantidad || cantidad <= 0) {
        mostrarMensaje("Ingresa una cantidad válida de empleados");
        return;
    }

    btnIniciar.disabled = true;
    btnReiniciar.disabled = false;
    cantidadInput.disabled = true;

    crearFormularios(cantidad);
});

// =======================
// Crear formularios
// =======================
function crearFormularios(cantidad) {
    divFormularios.innerHTML = "";

    for (let i = 0; i < cantidad; i++) {
        divFormularios.innerHTML += `
            <div class="card">
                <h3>Empleado ${i + 1}</h3>
                <input type="text" placeholder="Nombre" class="nombre">
                <input type="number" placeholder="Sueldo bruto" class="sueldo">
            </div>
        `;
    }

    divFormularios.innerHTML += `
        <div class="acciones">
            <button id="calcular">Calcular sueldos</button>
        </div>
    `;


    document.getElementById("calcular").addEventListener("click", calcularSueldos);
}

// =======================
// Calcular sueldos
// =======================
function calcularSueldos() {
    sueldosBruto = [];
    sueldosLiquido = [];

    const nombres = document.querySelectorAll(".nombre");
    const sueldos = document.querySelectorAll(".sueldo");

    for (let i = 0; i < nombres.length; i++) {
        const nombre = nombres[i].value.trim();
        const sueldoBruto = Number(sueldos[i].value);

        if (!nombre || sueldoBruto <= 0) {
            mostrarMensaje("Completa todos los datos correctamente");
            return;
        }

        const descuento = sueldoBruto * 0.17;
        const sueldoLiquido = sueldoBruto - descuento;

        sueldosBruto.push([nombre, sueldoBruto]);
        sueldosLiquido.push([nombre, sueldoLiquido]);
    }

    mostrarTablas();
}

// =======================
// Mostrar tablas
// =======================
function mostrarTablas() {
    divMatrices.innerHTML =
        crearTabla(sueldosBruto, "Sueldos Brutos") +
        crearTabla(sueldosLiquido, "Sueldos Líquidos (10% + 7%)");
}

function crearTabla(matriz, titulo) {
    let html = `<h2>${titulo}</h2>
    <table>
        <tr><th>Empleado</th><th>Sueldo</th></tr>`;

    matriz.forEach(fila => {
        html += `<tr><td>${fila[0]}</td><td>$${fila[1].toFixed(2)}</td></tr>`;
    });

    html += `</table>`;
    return html;
}

// =======================
// Mensaje simple
// =======================
function mostrarMensaje(texto) {
    Swal.fire({
        icon: "warning",
        title: "Atención",
        text: texto,
        confirmButtonText: "Entendido"
    });
}


// =======================
// Reiniciar
// =======================
btnReiniciar.addEventListener("click", () => {
    sueldosBruto = [];
    sueldosLiquido = [];
    divFormularios.innerHTML = "";
    divMatrices.innerHTML = "";
    cantidadInput.value = "";
    cantidadInput.disabled = false;
    btnIniciar.disabled = false;
    btnReiniciar.disabled = true;
});
