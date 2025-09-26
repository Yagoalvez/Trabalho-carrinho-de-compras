var carrinho = [];

var produtos = [
    { codigo: 1, nome: 'Ryzen 9 ', preco: 4777.00 },
    { codigo: 2, nome: 'Mouse sem Fio', preco: 120.85 },
    { codigo: 3, nome: 'Teclado Gamer', preco: 350.92 },
    { codigo: 4, nome: 'Monitor 29"', preco: 1280.00 }
];

function fazerLogin() {
    console.log("Iniciando verificação de login...");
    var usuarioCorreto = "Yago";
    var senhaCorreta = "007";

    var usuarioInput = document.getElementById("usuario").value;
    var senhaInput = document.getElementById("senha").value;

    if (usuarioInput === usuarioCorreto && senhaInput === senhaCorreta) {
        console.log("Login bem-sucedido! Redirecionando...");
        window.location.href = "carrinho.html";
    } else {
        console.warn("Falha no login! Usuário ou senha incorretos.");
        alert("Usuário ou senha inválidos!");
    }
}

function listarProdutos(lista) {
    console.log("Listando " + lista.length + " produtos na tela.");
    var container = document.getElementById('produtos-disponiveis');
    container.innerHTML = ''; 

    for (var i = 0; i < lista.length; i++) {
        var produto = lista[i];
        container.innerHTML += 
            '<p>' + produto.nome + ' - R$ ' + produto.preco.toFixed(2) +
            ' <button onclick="adicionarAoCarrinho(' + produto.codigo + ')">Adicionar</button>' +
            '</p>';
    }
}

function buscarProduto() {
    var termoBusca = document.getElementById('busca').value;
    console.log("Buscando por: '" + termoBusca + "'");
    var produtosFiltrados = [];

    for (var i = 0; i < produtos.length; i++) {
        if (produtos[i].nome.includes(termoBusca)) {
            produtosFiltrados.push(produtos[i]);
        }
    }
    
    listarProdutos(produtosFiltrados);
}

function adicionarAoCarrinho(codigoProduto) {
    console.log("Tentando adicionar produto com código: " + codigoProduto);
    for (var i = 0; i < produtos.length; i++) {
        if (produtos[i].codigo === codigoProduto) {
            var produtoAdicionado = produtos[i];
            carrinho.push(produtoAdicionado);
            console.log("Produto adicionado:", produtoAdicionado);
            break;
        }
    }
    console.log("Estado atual do carrinho:", carrinho);
    atualizarCarrinho();
}

function removerDoCarrinho(index) {
    var itemRemovido = carrinho[index];
    console.log("Removendo item do índice " + index + ":", itemRemovido);
    carrinho.splice(index, 1);
    console.log("Estado atual do carrinho:", carrinho);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    console.log("Atualizando a exibição do carrinho no HTML...");
    var containerCarrinho = document.getElementById('carrinho-itens');
    var valorTotal = 0;
    containerCarrinho.innerHTML = '';

    if (carrinho.length === 0) {
        containerCarrinho.innerHTML = '<p>O carrinho está vazio.</p>';
    } else {
        for (var i = 0; i < carrinho.length; i++) {
            var item = carrinho[i];
            containerCarrinho.innerHTML +=
                '<p>' + item.nome + ' - R$ ' + item.preco.toFixed(2) +
                ' <button onclick="removerDoCarrinho(' + i + ')">Remover</button>' +
                '</p>';
            valorTotal += item.preco;
        }
    }
    document.getElementById('valor-total').textContent = 'Total: R$ ' + valorTotal.toFixed(2);
}

function finalizarCompra() {
    console.log("Iniciando finalização da compra...");
    var resumoContainer = document.getElementById('resumo-pedido');
    
    if (carrinho.length === 0) {
        console.warn("O carrinho está vazio. Compra não finalizada.");
        alert("Seu carrinho está vazio!");
        return;
    }

    console.log("Itens no carrinho no momento da finalização:", carrinho);
    var total = 0;
    var resumoHTML = '<h3>Resumo do Pedido:</h3>';

    for (var i = 0; i < carrinho.length; i++) {
        var item = carrinho[i];
        resumoHTML += '<p>' + item.nome + ' - R$ ' + item.preco.toFixed(2) + '</p>';
        total += item.preco;
    }

    resumoHTML += '<h4>Total a Pagar: R$ ' + total.toFixed(2) + '</h4>';
    resumoContainer.innerHTML = resumoHTML;
    
    carrinho = [];
    console.log("Carrinho esvaziado após a compra.");
    atualizarCarrinho();
}

window.onload = function() {
    if (document.getElementById('produtos-disponiveis')) {
        console.log("Página do carrinho carregada. Iniciando funções...");
        listarProdutos(produtos);
        atualizarCarrinho();
    }
}