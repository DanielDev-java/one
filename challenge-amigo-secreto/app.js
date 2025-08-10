let friends = []

function adicionarItem() {
    const nomeInput = document.getElementById("amigo");
    const nome = nomeInput.value;
    const lista = document.getElementById("listaAmigos");
    if (nome == "") {
        return
    }
    const novoItem = document.createElement("li");
    novoItem.textContent = nome;
    friends.push(nome)
    lista.appendChild(novoItem);
    nomeInput.value = "";
    nome.focus();
}

function sortearAmigo() {
    const lista = document.getElementById("resultado");
    if(friends.length == 0){
        return
    }
    let indice = Math.floor(Math.random() * friends.length);
    const friend = friends[indice];
    const novoItem = document.createElement("li");
    novoItem.style.color = "green"
    novoItem.textContent = `AMIGO SORTEADO = ${friend}`;
    lista.appendChild(novoItem);
}