# 🎬 Catálogo de Filmes

Projeto desenvolvido para a disciplina de Desenvolvimento de Interfaces Web.

## Aluno
- Nome: Juan
- Repositório: https://github.com/Rhuamm/atividade-semana11

## Descrição
Catálogo de filmes com home-page dinâmica e página de detalhes. Os dados são carregados via JavaScript a partir de uma estrutura JSON.

## Funcionalidades
- Home-page com cards de filmes gerados dinamicamente
- Página de detalhes com informações completas do filme selecionado
- Navegação entre páginas via query string (`?id=`)

## Estrutura do Projeto
```
atividade-semana11/
├── index.html
├── detalhes.html
├── styles.css
├── app.js
├── img/
└── README.md
```

## Dados JSON (app.js)
```json
[
  {
    "id": 1,
    "titulo": "Interestelar",
    "descricao": "Uma equipe de astronautas viaja além da galáxia em busca de um novo lar para a humanidade.",
    "sinopse": "Com a Terra à beira do colapso, um ex-piloto da NASA lidera uma missão através de um buraco de minhoca em busca de planetas habitáveis.",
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
    "sinopse": "Vito Corleone é o chefe de uma das mais poderosas famílias da máfia de Nova York.",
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
    "sinopse": "A família Kim começa a trabalhar para a rica família Park, com resultados sombrios.",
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
    "sinopse": "Arthur Fleck descende à loucura e se transforma no Coringa.",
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
    "sinopse": "Uma batalha épica pelo destino do universo.",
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
    "sinopse": "Dom Cobb precisa plantar uma ideia na mente de alguém através dos sonhos.",
    "genero": "Ficção Científica",
    "diretor": "Christopher Nolan",
    "ano": 2010,
    "duracao": "148 min",
    "imagem": "img/a_origem.png"
  }
]
```

## Screenshots
![alt text](img/image.png)
![alt text](img/image-1.png)