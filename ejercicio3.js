const generarDado = () => {return Math.floor((Math.random()*6)+1)};

let dado1 = generarDado();
let dado2 = generarDado();

console.log("Dado1: "+dado1+"\nDado2: "+dado2+"\nSuma: "+(dado1+dado2));