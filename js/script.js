// capturamos el formulario
 let  formulario = document.getElementById("formulario");

 // escuchar lo que suceda  cuando se genere el evento submit
 formulario.addEventListener("submit", function (e){
    e.preventDefault();

    //recuperar el valor del input

    let edad = document.getElementById("edad").value;

    //recuperar el parrafo

    let resultado = document.getElementById("resultados");



    // voy a trabajar con condicionales
    if(edad >=18){
        resultado.textContent="Eres mayor de edad";
    }else{
        resultado.textContent="Eres menos de edad";
    }
 })



