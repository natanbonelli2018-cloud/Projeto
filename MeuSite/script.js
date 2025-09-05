function mostrarTabuada() {
    let num = document.etElementById("numero").value;
    let resultado = document.getElementById("resultado");

    if (num === "") {
        resultado.innerHTML = "<p>Digite um número válido!</p>";
        return;
    }

    let tabuada = "<h2>Tabuada do " + num + "</h2><ul>";

    for (let i = 1; i <= 10; i++) {
        tabuada += "<li>" + num + " x " + i + " = " + (num * i) + "</li>";
    }

    tabuada += "</ul>";

    resultado.innerHTML = tabuada;
}


function calcular(event) {
  event.preventDefault(); // Evita recarregar a página

  let n1 = parseFloat(document.getElementById("num1").value);
  let n2 = parseFloat(document.getElementById("num2").value);
  let op = document.getElementById("operador").value;
  let res = 0;

  switch(op) {
    case "+": res = n1 + n2; break;
    case "-": res = n1 - n2; break;
    case "*": res = n1 * n2; break;
    case "/": res = n2 !== 0 ? n1 / n2 : "Erro: divisão por zero"; break;
  }

  // Exibe o resultado dentro do <p id="resultado">
  document.getElementById("resultado").innerText = "Resultado: " + res;
}
