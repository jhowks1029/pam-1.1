function calcularIMC() {
    const linhas = document.querySelectorAll("tbody tr");

    linhas.forEach(linha => {
        let altura = parseFloat(linha.children[2].textContent);
        let peso = parseFloat(linha.children[3].textContent);

        let imc = peso / (altura * altura);
        imc = imc.toFixed(2);

        linha.children[4].textContent = imc;

        let classificacao = "";

        if (imc < 18.5) {
            classificacao = "Abaixo do peso";
        } else if (imc < 25) {
            classificacao = "Peso normal";
        } else if (imc < 30) {
            classificacao = "Sobrepeso";
        } else if (imc < 35) {
            classificacao = "Obesidade grau I";
        } else if (imc < 40) {
            classificacao = "Obesidade grau II";
        } else {
            classificacao = "Obesidade grau III";
        }

        linha.children[5].textContent = classificacao;
    });
}

calcularIMC();