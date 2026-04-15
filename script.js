let listaAtual = "compras";

function trocarLista(nome) {
    listaAtual = nome;

    document.getElementById("compras").classList.add("escondido");
    document.getElementById("viagem").classList.add("escondido");
    document.getElementById("filmes").classList.add("escondido");

    document.getElementById(nome).classList.remove("escondido");
}

let botao = document.getElementById("botao-add");
let input = document.getElementById("input-tarefa");

botao.addEventListener("click", function () {
    let texto = input.value;

    if (texto === "") return;

    let li = document.createElement("li");
    li.textContent = texto;

    let btn = document.createElement("button");
    btn.textContent = "✔";

    btn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(btn);

    let lista = document.getElementById(listaAtual);
    lista.appendChild(li);

    input.value = "";
});