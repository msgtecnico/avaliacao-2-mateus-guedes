// Os eventos e as seleções iniciais já estão conectados. ok 
// Investigue os comportamentos indicados nas pistas e complete a rotina. ok 
const botaoDesenvolvimento = document.querySelector("#modo-desenvolvimento");
const botaoProducao = document.querySelector("#modo-producao");
const mensagem = document.querySelector("#mensagem-modo");
const imagem = document.querySelector("#imagem-modo");

function alterarModo(modo) {
  let texto; // Variável para armazenar o texto da mensagem ok 
  let botaoSelecionado; // Variável para armazenar o botão selecionado ok

  if (modo === "desenvolvimento") {
    texto =
      "Desenvolvimento: experimente e teste alterações antes de publicar.";
    botaoSelecionado = botaoDesenvolvimento;
  } else {
    texto = "Produção: disponibilize a versão aprovada para os usuários.";
    botaoSelecionado = botaoProducao;
  }

  mensagem.textContent += " " + texto;
  botaoSelecionado.classList.add("ativo");
    // Seleciona o elemento da imagem (ajuste o seletor se ela tiver um id ou classe específica) ok
  const imagem = document.querySelector("img");

  if (modo === "desenvolvimento") {
    imagem.setAttribute("src", "img/desenvolvimento.svg");
    imagem.setAttribute("alt", "Ilustração do modo de desenvolvimento");
  } else {
    imagem.setAttribute("src", "img/producao.svg");
    imagem.setAttribute("alt", "Ilustração do modo de produção");
  }
}

botaoDesenvolvimento.addEventListener("click", function () {
  alterarModo("desenvolvimento");
});

botaoProducao.addEventListener("click", function () {
  alterarModo("producao");
});
