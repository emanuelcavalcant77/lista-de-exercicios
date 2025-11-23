function clique() {
    let numero1 = parseFloat(document.getElementById("numero1").value);

    if (isNaN(numero1)) {
        alert("Por favor, digite um número!");
        return;
    }

    let resultado = "";
    for (let i = 1; i<11; i++) {
        resultado +=  i+ " = " + (numero1 * i) + "<br>";
    }

    document.getElementById("total").innerHTML = resultado;
}