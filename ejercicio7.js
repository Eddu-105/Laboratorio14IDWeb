const x1 = parseFloat(prompt("x1:"));
const y1 = parseFloat(prompt("y1:"));
const x2 = parseFloat(prompt("x2:"));
const y2 = parseFloat(prompt("y2:"));

  const difx = x2 - x1;
  const dify = y2 - y1;
  const distancia = Math.sqrt(difx**2 + dify**2);
  const dist1Origen = Math.sqrt(x1**2 + y1**2);
  const dist2Origen = Math.sqrt(x2**2 + y2**2);
  console.log(`Distancia entre puntos: ${distancia}`);
  console.log(`Distancia de (x1,y1) al origen: ${dist1Origen}`);
  console.log(`Distancia de (x2,y2) al origen: ${dist2Origen}`);
  console.log(`Suma de distancias al origen: ${dist1Origen + dist2Origen}`);