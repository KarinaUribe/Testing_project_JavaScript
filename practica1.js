/*Un joven muy afortunadologro ganr el primer premio
de la loteria... exacto, estamos hablando del pobre al cofla le dio
la mano, este pobre decide hcer una fiesta para festejar que 
salio de la pobreza con este millonario compro una maquina
que deja pasar solamente a los mayores de edad, entre otras

-dejar pasar solo a los mayores de edad.
-la primera persona que entre despues de las 2 am, no paga.
*/

let free = false;

const validarCliente = (time)=> {
    let edd = prompt("Cual es tu edad?");
    if (edad > 18) {
        if(time >= 2 && time < 7 && free == false) {
            alert("poder passar gratis");
            free = true;
        }else{
            alert(`Son las ${time}hs y podes pasar, pero tienes que pagar la entrada`);

        }
    }else {
        alert("Señor, sos menor de edad por ende podes pasar, Freki");
    }
}

validarCliente(23);
validarCliente(24);
validarCliente(0.2);
validarCliente(0.6);
validarCliente(1);
validarCliente(2.4);
