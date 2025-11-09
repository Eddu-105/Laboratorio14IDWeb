let min = parseInt(prompt("Ingresa el mínimo (entero):"));
let max = parseInt(prompt("Ingresa el máximo (entero):"));

if (isNaN(min) || isNaN(max)) { //para validar 
  console.log("Debes ingresar enteros válidos.");
} 

else {
  if (min > max) [min, max] = [max, min];
  const aleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
  console.log(`Número aleatorio en [${min}, ${max}]: ${aleatorio}`);
}