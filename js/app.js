const servicos = [
  {
    nome: "Corte masculino",
    descricao: "Do clássico ao contemporâneo, com acabamento feito para o seu estilo."
  },
  {
    nome: "Barba",
    descricao: "Desenho, toalha quente e cuidado para deixar a barba no capricho."
  },
  {
    nome: "Corte + barba",
    descricao: "Um cuidado completo para renovar o visual da cabeça ao rosto."
  },
  {
    nome: "Acabamento",
    descricao: "Contornos e detalhes em dia para manter o visual sempre alinhado."
  }
];

function criarCard(servico, indice) {
  const card = document.createElement("article");
  card.className = "service-card";

  const numero = document.createElement("span");
  numero.className = "service-number";
  numero.setAttribute("aria-hidden", "true");
  numero.textContent = String(indice + 1).padStart(2, "0");

  const nome = document.createElement("h3");
  nome.textContent = servico.nome;

  const descricao = document.createElement("p");
  descricao.textContent = servico.descricao;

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
