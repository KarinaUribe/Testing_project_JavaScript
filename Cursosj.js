js
prompt("Hola Rancio"); -> no va a devolver una función nos va a devolver un valor, almacena un dato, se guarda, con las variable
let nombre = prompt("Decime tu nombre");
alert("Hola" + nombre)
("Decime tu nombre") lo que esta adentro es un parámetro de la función

OPERADORES
ASIGNACION
/*Un operador de asignación asigna un valor operando de la izquierda basado
en el valor del operando de la derecha
(Como es eso)*/

let numero = 10;
numero %= 5; //Resto, dividimos y nos da el resto de la división 

let numero = 10;
numero **= 5; //Exponencializacion

document.write(numero)


/*LOS ARITMETICOS
los operadores aritméticos toman valores numéricos(ya sean literales
o variables) como sus operandos y retornan un valor numérico único.*/


numero1 = 10;

numero2 = 10;

numero1 --

Reusltado = numero1;

alert(resultado)


/*CONCATENACION
Unir Strings - */

saludo = "¡Hola pedro!";
pregunta = "¿Como estas?";

frase = saludo + pregunta;

document.write(frase)

//Esto me va a mostrar un resultado de texto tipado dimamico (538)
numero1 = 53;

numero2 = 8;

frase = "" + numero1 + numero2

document.write(frase)


//Con Cant --> es una función (Método de cadena)
numero1 = 53;

numero2 = 8;

frase = numero1.concat(numero2)
document.write(frase)

//Concatenar un string
frase = "Pw lona";

frase = "Soy" + nombre + " y estoy caminando";

document.write(frase)

frase = "Pw lona";

frase =´Soy" ${nombre} 
y estoy caminando´;

document.write(frase)

//Podriamos colocar código de HTML ´´

frase = "Pw lona";

frase =´<div>
<h1> Titulo </h1>
</div>´

document.write(frase)


//El uso de las comillas
//Con backticks: ´´´´ linea


/*Operadores Intermedios
COMPARACION
los operadores de comparación, comparan dos expresiones y devuelven un 
valor boolean que representa la relación de sus valores.
*/

let numero = 2;
let numero = 13; //operador de igualdad; Compara los valores y determina si es verdadero o falso

document.write(numero1 == numero2)

let numero = 2;
let numero = 13; // Inigualdad, este valor es distinto

document.write(numero1 != numero2)

//(numero1 === numero2) --> compara si son estrictamente iguales los valores
//(numero1 !== numero2) --> Si no es estrictamente igual, no es el mismo tipo de valor
//(numero1 > numero2) --> mayor que
//(numero1 >= numero2) --> Mayor o igual
//(numero1 < numero2) --> menor que
//(numero1 <= numero2) --> menor o igual

let numero = 2;
let numero = 13;

let resultado (numero1 < numero2);

document.write(resultado)


/*OPERADORES LOGICOS
Nos devuelven un resultado a partir de que se cumpla (o no) una condición,
SU RESULTADO ES BOOLEANO , Y SUS OPERANDOS SON VALORES LOGICOS
O SIMILARES A ELLOS

AND && lógico = TRUE && TRUE = TRUE SI ES FALSE && TRUE = FALSE Y BIOCEVERSA 
OR || lógico = NOS DEVUELVERDADESRO SI ALGUNO DE LOS DOS ES VERDADERO
NOT ! lógico = VERDADERO NOS DEVUELVE UN FALSE
*/

let valor = true;
let valor2 = true;

let resultado = valor && valor2;
let resultado = valor || valor2;
let resultado = !valor;

document.write(resultado)


CAMELCASE
holaCosmo
document.getElemntById()


/*LOS CONDICIONALES
es una sentencia, validar algo, es un bloque, se ejecuntan, si una condición se
cumple*/

nombre = "lucas"

if (nombre == "Lucas"){ // si esta condición se cumple ejecutamos esta condicion
    alert("Hola");

}

else if (nombre == "dalto"){ // si no esta otra condicion se cumple, entonces ejecutamos 
    alert("tu nombre es " + nombre);
}

else {     // y si no es cumple ninguna de las anteriores vamos hacer lo que esta 
              //en el else.
alert ("tu nombre es otro");
}



//if se define solo 1 vez
//else if se puede definir varias veces
//else  se define solo una vez


/*Los arreglos Arrays
Son objetos
podemos guardar varios datos*/


let frutas = ["banana", "manzana", "pera"];

document.write(frutas)
document.write(frutas[1])


//Bucles e Interacion
//Definicion 
//usos
//Los bucles se repiten constatemente
//El while pregunta siempre
//nunca a va a ejecutar el codigo si la condicion es falsa

let numero = 0;

while (numero < 10){
    numero++;
    document.write(numero)
} //La condicion se cumple, si llega hasta el 6 termina la condiccion

//do while; primero se hace y luego se pregunta
//primero ejecut el codigo, despues pregunta si es
//falsa no lo ejecuta jamas, pero ya lo ejecuto una vez

let numero = 0;

do {
    numero++;
    document.write(numero)
}

while (numero < 10)

//break

let numero = 0;

while (numero < 1000){
    numero++;
    document.write(numero)
    if (numero !== 10){
        break;
    }
    
}
document.write("fin")

//for in - for on
//es un bucle determinado, se ejutan las veces que le indiquemos


for (let i = 0; i < 6; i++){
    document.write(i + "<br>"
    )
}
document.write(i)


for (let i = 0; i < 6; i++){
    if (i == 12) {
        continue;
    }
    document.write(i + "agregrar al diccionrio"
    )
}
document.write(i)

let animales = ["gato", "perro", "lobo"];

for(animal in animales){ //muestra la poisicion en que estan los elementos
    document.write(animales[animal] + "<br>");
}

document.write("<br>");

for(animal of animales){ //Nos muestra l valor de esos elementos
    document.write(animales[animal] + "<br>");
}

//sentencia label

array1 = ["maria", "felipe", "dalto", "Karina"];
array2 = ["pedro", "marcelo", array1, "josefina"];

forrancio: //sentanci label
for (let array in array2) {
    if (array == 2) {
        for (let array of array1) {
            document.write(array + "<br>");
            break forrancio; // tmbien puede utilizar continue;
        }
    }else {
        document.write(array2[array] + "<br>");
    }
    
}