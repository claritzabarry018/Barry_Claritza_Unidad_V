// Función para calcular el promedio
function calcularPromedio(nota1, nota2, nota3) {
    let promedio = (nota1 + nota2 + nota3) / 3;
    return promedio;
}

// Función para determinar la condición académica
function determinarEstado(promedio) {
    if (promedio >= 70) {
        return "Aprobado";
    } else {
        return "Reprobado";
    }
}

// Evento del botón calcular
document.getElementById("btnCalcular").addEventListener("click", function() {

    // Obtener los datos del formulario
    let nombre = document.getElementById("nombre").value.trim();
    let nota1 = document.getElementById("nota1").value;
    let nota2 = document.getElementById("nota2").value;
    let nota3 = document.getElementById("nota3").value;

    let resultado = document.getElementById("resultado");

    // Validar que el nombre no esté vacío
    if (nombre === "") {
        resultado.innerHTML = "Por favor, escribe el nombre del estudiante.";
        return;
    }

    // Validar que las calificaciones sean numéricas
    if (nota1 === "" || nota2 === "" || nota3 === "") {
        resultado.innerHTML = "Debes completar las tres calificaciones.";
        return;
    }

    // Convertir las calificaciones a números
    nota1 = Number(nota1);
    nota2 = Number(nota2);
    nota3 = Number(nota3);

    // Validar el rango de las calificaciones
    if (
        !Number.isFinite(nota1) || !Number.isFinite(nota2) || !Number.isFinite(nota3) ||
        nota1 < 0 || nota1 > 100 ||
        nota2 < 0 || nota2 > 100 ||
        nota3 < 0 || nota3 > 100
    ) {
        resultado.innerHTML = "Las calificaciones deben estar entre 0 y 100.";
        return;
    }

    // Calcular el promedio y determinar el estado
    let promedio = calcularPromedio(nota1, nota2, nota3);
    let estado = determinarEstado(promedio);

    // Mostrar los resultados
    resultado.innerHTML = `
        Estudiante: ${nombre}<br>
        Promedio: ${promedio.toFixed(2)}<br>
        Estado académico: ${estado}
    `;

    if (estado === "Aprobado") {
        resultado.style.color = "green";
    } else {
        resultado.style.color = "red";
    }
});