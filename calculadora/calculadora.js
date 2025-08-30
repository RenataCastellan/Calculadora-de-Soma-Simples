function calcularSoma(){
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;

    if (n1 == "" || n2 === ""){
        alert("Por favor, informe os dois números antes de calcular!")
        return;
    }

    n1 = Number(n1);
    n2 = Number(n2)

    let resultado = n1 + n2;

    alert("O resultado da soma é: " + resultado);
}