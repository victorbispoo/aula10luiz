const input = document.getElementById("druidNameInput");
const botao = document.getElementById("awakenButton");
const resposta = document.getElementById("forestResponse");

botao.addEventListener("click", () => {
    const nome = input.value.trim();

    if (nome === "") {
        resposta.textContent = "O Espírito do Timão aguarda um nome verdadeiro.";
        resposta.classList.remove("awakened");
        return;
    }

    // Desafio de Bronze incorporado
    if (nome.toLowerCase() === "corinthians" || nome.toLowerCase() === "timão") {
        resposta.textContent = "O Espírito desperta forte! As arquibancadas tremem com seu chamado!";
    } else {
        resposta.textContent = `O Espírito ouviu você, ${nome}. O Bando de Loucos saúda sua coragem!`;
    }

    resposta.classList.add("awakened");
});
