console.log("Filter:")

const produtos = [
    { nome: "Notebook", preco: 3500, categoria: "Eletrônicos" },
    { nome: "Mouse", preco: 45.90, categoria: "Eletrônicos" },
    { nome: "Teclado", preco: 120, categoria: "Eletrônicos" },
    { nome: "Camiseta", preco: 39.90, categoria: "Roupas" },
    { nome: "Calça Jeans", preco: 89.90, categoria: "Roupas" },
    { nome: "Tênis", preco: 199.90, categoria: "Calçados" },
    { nome: "Meia", preco: 15, categoria: "Roupas" },
    { nome: "Fone de Ouvido", preco: 75, categoria: "Eletrônicos" }
];

let abaixo50 = produtos.filter(produto => produto.preco < 50) 

console.log(abaixo50);
console.log("=".repeat(50))

console.log("Reduce:")

let somaTotal = produtos.reduce(function (soma, produto) {
    return soma + produto.preco;
}, 0)

console.log(somaTotal.toFixed(2));
console.log("=".repeat(50))

console.log("Map:")

let nomesMaiusculos = produtos.map(function (produto) {
    return produto.nome.toUpperCase();
});

console.log(nomesMaiusculos);

console.log("=".repeat(50))

const porCategoria = produtos.reduce((grupos, produto) => {
    // 1. se grupos[produto.categoria] ainda não existe, crie como lista vazia []
    if (!(produto.categoria in grupos)) {
        grupos[produto.categoria] = [];
    }
    // 2. adicione o produto nessa lista
    grupos[produto.categoria].push(produto);
    return grupos;
}, {});

console.log(porCategoria);