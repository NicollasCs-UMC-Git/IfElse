function Verificar () {

    var idade = parseInt(document.getElementById("idade").value);
    var tempo = parseInt(document.getElementById("tempoContribuicao").value);

    if (idade >= 65 || tempo >= 30 ) { 
      resultado.innerHTML = "Você foi aprovado para se aposentar, sua idade é: " + idade + ".  E seu tempo contribuido: " + tempo;
    } 

    else {
        resultado.innerHTML = "Você não foi aprovado";
    }
}
