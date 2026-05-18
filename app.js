const dados = [
  {
    "id": 1,
    "titulo": "Interestelar",
    "descricao": "Uma equipe de astronautas viaja além da galáxia em busca de um novo lar para a humanidade.",
    "sinopse": "Com a Terra à beira do colapso, um ex-piloto da NASA lidera uma missão através de um buraco de minhoca em busca de planetas habitáveis. Uma jornada épica que desafia os limites do tempo e do espaço.",
    "genero": "Ficção Científica",
    "diretor": "Christopher Nolan",
    "ano": 2014,
    "duracao": "169 min",
    "imagem": "img/interestelar.png"
  },
  {
    "id": 2,
    "titulo": "O Poderoso Chefão",
    "descricao": "A saga da família Corleone, uma das mais poderosas famílias da máfia americana.",
    "sinopse": "Vito Corleone é o chefe de uma das mais poderosas famílias da máfia de Nova York. Quando recusa uma proposta de negócios de um rival, desencadeia uma guerra entre as famílias que mudará sua dinastia para sempre.",
    "genero": "Drama",
    "diretor": "Francis Ford Coppola",
    "ano": 1972,
    "duracao": "175 min",
    "imagem": "img/poderoso_chefao.png"
  },
  {
    "id": 3,
    "titulo": "Parasita",
    "descricao": "Uma família pobre se infiltra na vida de uma família rica com consequências imprevisíveis.",
    "sinopse": "A família Kim, vivendo na pobreza, começa a trabalhar para a rica família Park. O que começa como uma oportunidade de ascensão social rapidamente se transforma em algo muito mais sombrio e imprevisível.",
    "genero": "Thriller",
    "diretor": "Bong Joon-ho",
    "ano": 2019,
    "duracao": "132 min",
    "imagem": "img/parasita.png"
  },
  {
    "id": 4,
    "titulo": "Coringa",
    "descricao": "A origem do vilão mais icônico dos quadrinhos em uma história sombria e perturbadora.",
    "sinopse": "Arthur Fleck é um comediante fracassado que vive em Gotham City. Após uma série de eventos traumáticos, ele começa uma descida à loucura que o transforma no Coringa, símbolo do caos e da anarquia.",
    "genero": "Drama",
    "diretor": "Todd Phillips",
    "ano": 2019,
    "duracao": "122 min",
    "imagem": "img/coringa.png"
  },
  {
    "id": 5,
    "titulo": "Vingadores: Ultimato",
    "descricao": "Os heróis restantes se unem em uma última tentativa de reverter os estragos causados por Thanos.",
    "sinopse": "Após Thanos eliminar metade de todos os seres vivos, os Vingadores sobreviventes se reúnem para tentar desfazer o que foi feito. Uma batalha épica pelo destino do universo começa.",
    "genero": "Ação",
    "diretor": "Anthony e Joe Russo",
    "ano": 2019,
    "duracao": "181 min",
    "imagem": "img/ultimato.png"
  },
  {
    "id": 6,
    "titulo": "A Origem",
    "descricao": "Um ladrão especializado em roubar segredos do subconsciente recebe uma missão impossível.",
    "sinopse": "Dom Cobb possui a habilidade de entrar nos sonhos das pessoas e roubar seus segredos. Quando lhe oferecem a chance de ter sua vida de volta, ele precisa realizar o impossível: plantar uma ideia na mente de alguém.",
    "genero": "Ficção Científica",
    "diretor": "Christopher Nolan",
    "ano": 2010,
    "duracao": "148 min",
    "imagem": "img/a_origem.png"
  }
];

// ---- HOME PAGE ----
const cardsContainer = document.getElementById('cards-container');
if (cardsContainer) {
  dados.forEach(filme => {
    const card = document.createElement('a');
    card.href = `detalhes.html?id=${filme.id}`;
    card.classList.add('card');

    card.innerHTML = `
      <img src="${filme.imagem}" alt="${filme.titulo}" onerror="this.src='img/placeholder.jpg'">
      <div class="card-info">
        <h2>${filme.titulo}</h2>
        <p>${filme.descricao}</p>
        <span class="genero">${filme.genero}</span>
      </div>
    `;

    cardsContainer.appendChild(card);
  });
}

// ---- PÁGINA DE DETALHES ----
const detalhesContainer = document.getElementById('detalhes-container');
if (detalhesContainer) {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const filme = dados.find(f => f.id === id);

  if (filme) {
    detalhesContainer.innerHTML = `
      <img src="${filme.imagem}" alt="${filme.titulo}" onerror="this.src='img/placeholder.jpg'">
      <div class="detalhes-info">
        <h2>${filme.titulo}</h2>
        <span class="genero">${filme.genero}</span>
        <p class="meta">🎬 Diretor: ${filme.diretor}</p>
        <p class="meta">📅 Ano: ${filme.ano}</p>
        <p class="meta">⏱ Duração: ${filme.duracao}</p>
        <p class="sinopse">${filme.sinopse}</p>
      </div>
    `;
  } else {
    detalhesContainer.innerHTML = '<p>Filme não encontrado.</p>';
  }
}
