window.alert("A continuación deberá ingresar 3 notas para calcular el promedio del alumno");
var nota1 = parseFloat(window.prompt("Ingrese la primera nota:"));
var nota2 = parseFloat(window.prompt("Ingrese la segunda nota:"));
var nota3 = parseFloat(window.prompt("Ingrese la tercera nota:"));

promedio = (nota1 + nota2 + nota3) / 3;

if(promedio >= 6.0 ){
    window.alert("Excelente! Tienes promedio: " + promedio);
} else if(promedio <6.0 && promedio >= 5.0 ){
    window.alert("Tienes promedio: " + promedio + ". Sigue así! Puedes mejorar.");
} else if(promedio >=4.0 && promedio < 5.0 ){
    window.alert("Tienes promedio: " + promedio + ". Debes esforzarte más.");
} else{
    window.alert("Has reprobado con promedio: " + promedio + ". Continúa intentándolo.");
}