function somarDoisNumeros(valor1, valor2) {
    const resultado = valor1 + valor2;
    return resultado; // Retorna a soma dos dois números
}

function calcularMediaDoisNumeros(valor1, valor2) {
    const resultadoSomaDeDoisValores = somarDoisNumeros(valor1 + valor2);

    const resultadoDaMediaDeDoisValores = resultadoSomaDeDoisValores / 2;
    
    return resultadoDaMediaDeDoisValores; // Retorna a soma dos dois números
}


    module.exports = {
    somarDoisNumeros
}
