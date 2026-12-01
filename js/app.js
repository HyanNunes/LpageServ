const servicos = [
  {
    nome: "Corte masculino",
    descricao: "Do clássico ao contemporâneo, com acabamento feito para o seu estilo.",
    imagem: "src/imagens/corte masculino.jpg"
  },
  {
    nome: "Barba",
    descricao: "Desenho, toalha quente e cuidado para deixar a barba no capricho.",
    imagem: "src/imagens/barba.jpg"
  },
  {
    nome: "Corte + barba",
    descricao: "Um cuidado completo para renovar o visual da cabeça ao rosto.",
    imagem: "src/imagens/cabelo+barba.jpeg"
  },
  {
    nome: "Acabamento",
    descricao: "Contornos e detalhes em dia para manter o visual sempre alinhado.",
    imagem: "src/imagens/acabamento.jpg"
  }
];

function criarCard(servico, indice) {
  const card = document.createElement("article");
  card.className = "service-card";
  card.style.backgroundImage =
    'linear-gradient(rgba(23, 23, 20, .68), rgba(23, 23, 20, .88)), url("' +
    servico.imagem +
    '")';
  card.style.backgroundPosition = "center";
  card.style.backgroundSize = "cover";
  card.style.color = "#fff";

  const numero = document.createElement("span");
  numero.className = "service-number";
  numero.setAttribute("aria-hidden", "true");
  numero.textContent = String(indice + 1).padStart(2, "0");

  const nome = document.createElement("h3");
  nome.textContent = servico.nome;

  const descricao = document.createElement("p");
  descricao.textContent = servico.descricao;
  descricao.style.color = "rgba(255, 255, 255, .78)";

  card.append(numero, nome, descricao);
  return card;
}

function mostrarServicos() {
  const lista = document.getElementById("lista-servicos");

  if (!lista) {
    throw new Error('Elemento "#lista-servicos" não encontrado.');
  }

  servicos.forEach(function(servico, indice) {
    lista.appendChild(criarCard(servico, indice));
  });
}

mostrarServicos();
