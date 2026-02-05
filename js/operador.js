function sumar() {
    // NUMEROS INGRESADOS
    let n1 = parseFloat(document.getElementById("n1").value);
    let n2 = parseFloat(document.getElementById("n2").value);
    
    let resultado = n1 + n2;
}


function ejecutarAlgoritmo() {
    // 1. Obtener los valores de los cuadros de texto
    const input1 = document.getElementById('n1').value;
    const input2 = document.getElementById('n2').value;
    const display = document.getElementById('resultado_pantalla');

    // 2. Convertir a números
    let n1 = parseFloat(input1);
    let n2 = parseFloat(input2);

    // 3. Validación: Si no son números, mostrar error y salir
    if (isNaN(n1) || isNaN(n2)) {
        display.innerText = "Error: Por favor ingresa números válidos.";
        display.style.color = "red";
        return;
    }

    // 4. Lógica del algoritmo (Operaciones)
    let s = n1 + n2;
    let r = n1 - n2;
    let m = n1 * n2;
    let d = n1 / n2;

    // 5. Preparar la salida 
    let salida = "";
    salida += `numero1: ${n1}\n`;
    salida += `numero2: ${n2}\n`;
    salida += `${n1} + ${n2} = ${s}\n`;
    salida += `${n1} - ${n2} = ${r}\n`;
    salida += `${n1} * ${n2} = ${m}\n`;
    salida += `${n1} / ${n2} = ${d}`;

    // 6. Mostrar en la pantalla
    display.innerText = salida;
    display.style.color = "blue";
}

function ejecutarAlgoritmo() {
    // 1. Obtener los valores de los cuadros de texto
    const input1 = document.getElementById('n1').value;
    const input2 = document.getElementById('n2').value;
    const display = document.getElementById('resultado_pantalla');

    // 2. Convertir a números
    let n1 = parseFloat(input1);
    let n2 = parseFloat(input2);

    // 3. Validación: Si no son números, mostrar error y salir
    if (isNaN(n1) || isNaN(n2)) {
        display.innerText = "Error: Por favor ingresa números válidos.";
        display.style.color = "red";
        return;
    }

    // 4. Lógica del algoritmo (Operaciones)
    let s = n1 + n2;
    let r = n1 - n2;
    let m = n1 * n2;
    let d = n1 / n2;

    // 5. Preparar la salida 
    let salida = "";
    salida += `numero1: ${n1}\n`;
    salida += `numero2: ${n2}\n`;
    salida += `${n1} + ${n2} = ${s}\n`;
    salida += `${n1} - ${n2} = ${r}\n`;
    salida += `${n1} * ${n2} = ${m}\n`;
    salida += `${n1} / ${n2} = ${d}`;

    // 6. Mostrar en la pantalla
    display.innerText = salida;
    display.style.color = "blue";
}