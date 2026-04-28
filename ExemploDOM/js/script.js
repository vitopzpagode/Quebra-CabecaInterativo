// ================================
// CAPTURA DOS ELEMENTOS
// ================================

const botao = document.getElementById("btnAtivar");
const statusTexto = document.getElementById("statusTexto");
const peca = document.getElementById("peca");
const icone = document.getElementById("iconePeca");
const titulo = document.getElementById("tituloPeca");
const texto = document.getElementById("textoPeca");

// ================================
// ESTADO
// ================================

let ativada = false;

// ================================
// EVENTO DO BOTÃO
// ================================

botao.addEventListener("click", function () {

  statusTexto.textContent = "Peça Ativada";
  statusTexto.style.color = "#22c55e";

  peca.classList.remove("bloqueada");
  peca.classList.add("ativa");

  icone.textContent = "🧩";
  titulo.textContent = "Peça Ativada";
  texto.textContent = "Clique na peça para continuar";

  botao.disabled = true;

  ativada = true;
});

// ================================
// EVENTO NA PEÇA (REDIRECIONAMENTO)
// ================================

peca.addEventListener("click", function () {

  if (ativada === true) {
    window.location.href = "aula.html";
  }

});