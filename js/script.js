//Cadastro de produtos

const produtos = [];

const formulario = document.getElementById("formProduto");
const tabela = document.getElementById("listaProdutos");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const descricao = document.getElementById("descricao").value;
    const valor = Number(document.getElementById("valor").value);
    const quantidade = Number(document.getElementById("quantidade").value);

    const valorTotal = valor * quantidade;

    let adicional;

    if (valorTotal <= 3000) {
        adicional = 0;
    } else if (valorTotal <= 8000) {
        adicional = valorTotal * 0.05;
    } else if (valorTotal <= 12000) {
        adicional = valorTotal * 0.10;
    } else if (valorTotal <= 20000) {
        adicional = valorTotal * 0.15;
    } else {
        adicional = valorTotal * 0.20;
    }

    produtos.push({
        descricao,
        valor,
        quantidade,
        valorTotal,
        adicional
    });

    atualizarLista();

    formulario.reset();
});

function atualizarLista() {
    tabela.innerHTML = "";

    produtos.forEach(produto => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produto.descricao}</td>
            <td>R$ ${produto.valor.toFixed(2)}</td>
            <td>${produto.quantidade}</td>
            <td>R$ ${produto.valorTotal.toFixed(2)}</td>
            <td>${produto.adicional === 0 ? "Isento" : "R$ " + produto.adicional.toFixed(2)}</td>
        `;

        tabela.appendChild(linha);
    });
}
