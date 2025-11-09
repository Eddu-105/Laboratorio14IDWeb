const num = parseFloat(prompt("Ingresa un número:"));

  const cuadrado = Math.pow(num, 2);
  const cubo = Math.pow(num, 3);
  const raiz = num < 0 ? NaN : Math.sqrt(num);

  console.log(`Cuadrado: ${cuadrado}`);
  console.log(`Cubo: ${cubo}`);
  console.log(`Raíz cuadrada: ${raiz}`);