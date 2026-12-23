// CATÁLOGO DA VINTADUO SWIM
// Este é o único arquivo que muda quando entra ou sai uma peça.
//
// Adicionar: copie um bloco { ... }, cole no lugar desejado e coloque a foto na pasta "fotos".
// Retirar:   apague o bloco, ou use  situacao: "oculta"  para guardar sem mostrar.
// Esgotou:   situacao: "esgotada"
// Preço:     preco: "R$ 000,00" (vazio mostra "Preço e tamanhos no WhatsApp")   |   Tamanhos: tamanhos: "P, M e G"
// Iara está "oculta" até ter foto da peça inteira.
// Closes:   legendas das fotos fotos/close-<nome da foto>-1.jpg, -2, -3 e -4. Sem closes: [].
// Deixe "" no que ainda não souber: não aparece no site.

const WHATSAPP = "5521996495579";   // só números, com 55 e DDD. Exemplo de formato: 5521000000000
const INSTAGRAM = "vintaduo";  // sem o @

// Tabela de medidas: tamanho, sutiã, calcinha. Deixe "" quando não houver.
const MEDIDAS = [
  ["PP", "34", ""],
  ["P", "36", "40"],
  ["M", "38/40", "42/44"],
  ["G", "42/44", "46"],
  ["GG", "46", "48/50"],
];

const PECAS = [
  { nome: "Lola", descricao: "Poá vermelho", foto: "lola.jpg", detalhes: ["Estampa de bolinhas","Alça regulável","Calcinha de amarrar"], closes: ["Busto","Alça","Laço","Tecido"], preco: "R$ 177,77", tamanhos: "", situacao: "disponivel" },
  { nome: "Ceci", descricao: "Marrom com azul", foto: "ceci.jpg", detalhes: ["Nó central","Tiras duplas na lateral"], closes: ["Busto","Nó central","Tiras","Tecido"], preco: "R$ 147,77", tamanhos: "", situacao: "disponivel" },
  { nome: "Nara", descricao: "Azul com verde-limão", foto: "azul-limao.jpg", detalhes: ["Nó central", "Tiras duplas na lateral"], closes: ["Busto", "Nó central", "Tiras", "Tecido"], preco: "R$ 147,77", tamanhos: "", situacao: "disponivel" },
  { nome: "Madalena", descricao: "Azul com branco", foto: "azul-marinho-aro-branco.jpg", detalhes: ["Contorno branco", "Calcinha de amarrar"], closes: ["Busto", "Alça", "Laço", "Tecido"], preco: "R$ 177,77", tamanhos: "", situacao: "disponivel" },
  { nome: "Serena", descricao: "Branco com contas verdes", foto: "creme-contas-verdes.jpg", detalhes: ["Cortininha", "Contas verdes", "Calcinha de amarrar"], closes: ["Busto", "Contas", "Laço", "Tecido"], preco: "R$ 137,77", tamanhos: "", situacao: "disponivel" },
  { nome: "Capri", descricao: "Amarelo com listras azuis", foto: "amarelo-borda-listrada.jpg", detalhes: ["Torção no busto", "Borda listrada"], closes: ["Busto", "Torção", "Lateral", "Tecido"], preco: "R$ 157,77", tamanhos: "", situacao: "disponivel" },
  { nome: "Maia", descricao: "Oncinha com branco", foto: "oncinha-aro-branco.jpg", detalhes: ["Contorno branco", "Calcinha de amarrar"], closes: ["Busto", "Alça", "Laço", "Tecido"], preco: "R$ 177,77", tamanhos: "", situacao: "disponivel" },
  { nome: "Celina", descricao: "Rosa com branco", foto: "rosa-aro-branco.jpg", detalhes: ["Contorno branco", "Calcinha de amarrar"], closes: ["Busto", "Contorno", "Laço", "Tecido"], preco: "R$ 177,77", tamanhos: "", situacao: "disponivel" },
  { nome: "Mia", descricao: "Preto com contas peroladas", foto: "preto-contas-peroladas.jpg", detalhes: ["Cortininha", "Contas peroladas", "Calcinha de amarrar"], closes: ["Busto", "Contas", "Laço", "Tecido"], preco: "R$ 137,77", tamanhos: "", situacao: "disponivel" },
  { nome: "Jade", descricao: "Preto texturizado com branco", foto: "preto-aro-branco.jpg", detalhes: ["Contorno branco", "Tecido texturizado", "Calcinha de amarrar"], closes: ["Busto", "Alça", "Laço", "Tecido"], preco: "R$ 177,77", tamanhos: "", situacao: "disponivel" },
  { nome: "Gabrielle", descricao: "Amarelo com contas marrons", foto: "amarelo-contas-marrons.jpg", detalhes: ["Cortininha", "Contas marrons", "Calcinha de amarrar"], closes: ["Busto", "Contas", "Laço", "Tecido"], preco: "R$ 137,77", tamanhos: "", situacao: "disponivel" },
  { nome: "Iara", descricao: "Zebra", foto: "zebra.jpg", detalhes: [], closes: [], preco: "", tamanhos: "", situacao: "oculta" },
];
