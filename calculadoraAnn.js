const display = document.querySelector("#display"); 
const buttons = document.querySelectorAll("button");

let primerNumero = "";
let operacion = ""; 
let segundoNumero = "";
let resultado = "";


function procesarEntrada(idBoton) {
    if(idBoton === "=") {
        switch(operacion){
            case "+":
                resultado = parseFloat(primerNumero) + parseFloat(segundoNumero); 
                break;
            case "-":
                resultado = parseFloat(primerNumero) - parseFloat(segundoNumero);
                break;
            case "*":
                resultado = parseFloat(primerNumero) * parseFloat(segundoNumero);
                break;
            case "/":
                resultado = parseFloat(primerNumero) / parseFloat(segundoNumero);
                break;
        }
        
        display.value = resultado;
        primerNumero = resultado;
        segundoNumero = "";
        operacion = ""; 
    }
    else if(idBoton === "ac") {
        display.value = "";
        primerNumero = "";
        segundoNumero = "";
        operacion = "";
        resultado = "";
    }
    else if(idBoton === "de") {
        display.value = display.value.slice(0,-1);
        segundoNumero = segundoNumero.slice(0, -1);
    }
    else if(idBoton === "+" || idBoton === "-" || idBoton === "/" || idBoton === "*") {
        operacion = idBoton;
        
        if(segundoNumero !== ""){
            primerNumero = segundoNumero;
            segundoNumero = "";
            display.value = primerNumero + operacion;
        } else if (primerNumero !== "") {
            display.value = primerNumero + operacion;
        }
    }
    else { 
        if(primerNumero !== "" && operacion === ""){
            primerNumero = "";
        }
        segundoNumero += idBoton;
        display.value = primerNumero + operacion + segundoNumero;
    } 
}

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        procesarEntrada(btn.id);
    });
});

// 3. Añadimos el evento para capturar el teclado
document.addEventListener("keydown", (event) => {
    const tecla = event.key;

    // Teclas permitidas directamente (números y operadores)
    const permitidos = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "+", "-", "*", "/"];

    if (permitidos.includes(tecla)) {
        procesarEntrada(tecla);
    } 
    // Mapeamos teclas especiales a los IDs de tus botones
    else if (tecla === "Enter") {
        procesarEntrada("=");
    } 
    else if (tecla === "Backspace") {
        procesarEntrada("de");
    } 
    else if (tecla === "Escape") {
        procesarEntrada("ac");
    }
});