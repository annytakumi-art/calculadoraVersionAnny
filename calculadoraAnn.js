const display = document.querySelector("#display"); 
const buttons = document.querySelectorAll("button");

let primerNumero = "";
let operacion = ""; 
let segundoNumero = "";
let resultado = "";


buttons.forEach((btn) => {
    btn.addEventListener("click", () =>{


       if(btn.id === "=")
        {
            switch(operacion){

                case "+":
                   resultado =  parseFloat(primerNumero) + parseFloat(segundoNumero); 
                    break;
                case "-":
                    resultado =  parseFloat(primerNumero) - parseFloat(segundoNumero);
                    break;
                case "*":
                    resultado =  parseFloat(primerNumero) * parseFloat(segundoNumero);
                    break;
                case "/":
                resultado =  parseFloat(primerNumero) / parseFloat(segundoNumero);
                    break;
            }

            
            display.value = resultado;
            primerNumero = resultado;

            segundoNumero = "";
            
        }
        else if(btn.id === "ac")
        {
            display.value = "";

            primerNumero = "";

            segundoNumero = "";

            operacion = "";

            resultado = "";
           
        }
        else if(btn.id == "de")
        {
            display.value = display.value.slice(0,-1);
            segundoNumero = segundoNumero.slice(0, -1);
        }
       else if(btn.id === "+" || btn.id === "-" || btn.id === "/" || btn.id === "*")
        {
        operacion = btn.id;
       
        
        if(segundoNumero !== ""){
            
        primerNumero = segundoNumero;
        segundoNumero = "";

         display.value = primerNumero + operacion;
        }
    }
        else{ 
            if(primerNumero !== "" && operacion === ""){

                primerNumero = "";

            }
            segundoNumero += btn.id;
           display.value = primerNumero + operacion + segundoNumero;
           
        } 

})
})