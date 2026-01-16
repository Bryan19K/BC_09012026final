document.addEventListener('DOMContentLoaded', () => {
    
    // --- Lógica de Multiplicación ---
    const btnMultiplicar = document.getElementById('btnMultiplicar');
    const resMult = document.getElementById('resultadoMult');
    const resFecha = document.getElementById('fechaActual');

    btnMultiplicar.addEventListener('click', () => {
        const n1 = parseFloat(document.getElementById('num1').value);
        const n2 = parseFloat(document.getElementById('num2').value);
 if (!isNaN(n1) && !isNaN(n2)) {
            resMult.innerText = n1 * n2;
            // Actualizar fecha al procesar
            const hoy = new Date();
            resFecha.innerText = hoy.toLocaleDateString();
        } else {
            alert('Por favor, ingresa números válidos');
        }
    });

    // --- Lógica de Registro ---
    const btnRegistrar = document.getElementById('btnRegistrar');
    const resNombreComp = document.getElementById('nombreCompleto');

    btnRegistrar.addEventListener('click', () => {
        const nombre = document.getElementById('regNombre').value.trim();
        const apellido = document.getElementById('regApellido').value.trim();

        if (nombre !== "" && apellido !== "") {
            resNombreComp.innerText = `${nombre} ${apellido}`;
        } else {
            alert('Por favor, completa nombre y apellido');
        }
    });
});