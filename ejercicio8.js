const notas = [12, 20, 18, 13, 12, 9, 10, 20, 2, 4, 7, 9];

const conversorCalificaciones = (notasArray) => {
    const notaMayor = Math.max(...notasArray);
    const notasNormalizadas = [];

    for (const nota of notasArray) {
        notasNormalizadas.push(Math.round(nota / notaMayor));
    }

    return notasNormalizadas;
};

const notasNormalizadas = conversorCalificaciones(notas);

console.log("Notas originales:     " + notas.join(", "));
console.log("Notas normalizadas:   " + notasNormalizadas.join(", "));