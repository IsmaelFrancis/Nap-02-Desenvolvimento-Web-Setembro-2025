<html>
<head>
    <script type="text/javascript">
        function calcular(operacao){
            let num1 = Number(document.getElementById("num1").value);
            let num2 = Number(document.getElementById("num2").value);
            let resultado;

            if(operacao === "somar"){
                resultado = num1 + num2;
            } 
            else if(operacao === "subtrair"){
                resultado = num1 - num2;
            } 
            else if(operacao === "multiplicar"){
                resultado = num1 * num2;
            } 
            else if(operacao === "dividir"){
                if(num2 === 0){
                    resultado = "Erro: divisão por zero!";
                } else {
                    resultado = num1 / num2;
                }
            }

            document.getElementById("resultado").innerText = "Resultado: " + resultado;
        }
    </script>
</head>
<body>
    <h1>Calculadora</h1>

    <label>Primeiro número:</label>
    <input type="number" id="num1">
    <br/><br>
    <label>Segundo número:</label>
    <input type="number" id="num2">
    <br/><br>

    <button onclick="calcular('somar')">Somar</button>
    <button onclick="calcular('subtrair')">Subtrair</button>
    <button onclick="calcular('multiplicar')">Multiplicar</button>
    <button onclick="calcular('dividir')">Dividir</button>

    <h2 id="resultado"></h2>
</body>
</html>
