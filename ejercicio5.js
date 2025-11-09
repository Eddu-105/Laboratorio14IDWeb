const grados = parseFloat(prompt("Ingresa un ángulo en grados:"));

if (isNaN(grados)) {
  console.log("Grados no válidos.");
} 

else {
  const rad = grados * (Math.PI / 180);
  const sen = Math.sin(rad);
  const cos = Math.cos(rad);
  console.log(`${grados}° = ${rad} rad`);
  console.log(`Seno: ${sen}`);
  console.log(`Coseno: ${cos}`);
}

const radianes = parseFloat(prompt("Ingresa un ángulo en radianes:"));

if (isNaN(radianes)) {
  console.log("Radianes no válidos.");
} 

else {
  const grad = radianes * (180 / Math.PI);
  console.log(`${radianes} rad = ${grad}°`);
}