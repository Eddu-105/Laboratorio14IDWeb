let pass = "";
for (let i = 0; i < 6; i++) {
  pass += Math.floor(Math.random() * 10);
}
console.log(`Contraseña generada: ${pass}`);