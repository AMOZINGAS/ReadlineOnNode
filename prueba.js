const readline = require("readline-sync");

let numeros = [];
let numero;

do{

    numero = readline.questionInt("Introduce un numero (0 para cerrar)");
    if(numero > 0){

        numeros.push(numero);

    }

}while(numero !== 0);

if(numeros.length == 0){

    console.log("No se ingresaron numeros");

} else {

    let maximo = Math.max(...numeros);

    let repeticiones = numeros.filter(n => n == maximo).length;
    console.log("El valor maximo es " + maximo);
    console.log("El valor maximo aparece " + repeticiones + " veces");

}