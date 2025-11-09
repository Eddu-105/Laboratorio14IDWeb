const precio = parseFloat(prompt("Ingresa el precio:"));

if (isNaN(precio)) { //para validar
  console.log("Entrada no válida.");
} 

else {
  const abajo = Math.floor(precio);
  const arriba = Math.ceil(precio);
  const normal = Math.round(precio);
  console.log(`Precio: ${precio}`);
  console.log(`Redondeo hacia abajo: ${abajo}`);
  console.log(`Redondeo hacia arriba: ${arriba}`);
  console.log(`Redondeo normal: ${normal}`);
}