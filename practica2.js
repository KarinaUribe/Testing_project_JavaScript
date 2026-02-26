/*cofla quiere ser programador y se inscribio en 
la facultad de ingenieria para  estudiaar desarrollo
de software).
EN SU CURSO, en total son 19 alumnos; pero surgio un 
problema que complico un poco a la faacultad:
se rompio el sistema de registro de asistencias y durante los proximos
dias no se podran hacer regisros de datoos de nungun tipo, por ende 
las clases no podran comenzar hastaa que esto este solucionado
*/
/*-Crear mini-sistema que nos permita registrar los alumnos que estan
presentes(P) y ausentes (A) en clase.
-pasados los 30 dias mostrar la situcion final de los datos a los 
alumnos (Nro total de presentes y ausentes).
-se puede tener un maximo de 10% de ausencias por semestre, si se tienen mas aclarar que esta reprobado.
*/

let cantidad = promt('¿Cuantos alumnos son?');
let alumnosTotales = [];

for (let i = 0; < cantidad; i++) {
    alumnosTotales[i] = [prompt("Nombre del alumno " + (i+1)), 0];
}

const tomarAsistencia = (nombre,p)=>{
    let presencia = prompt(nombre);
    if (presencia == "p" || presencia == "P") {
        alumnosTotales[i][1]++;
    }
}

for (let i = 0; i < 30; i++) {
    for(alumno in alumnosTotales) {
        tomarAsistencia(alumnosTotales[])
    }
    
}