let lista_nome = ["Maria", "Gabryele", "Yasmina"];

function renderizar() {
  const lista_pagina = document.getElementById("lista");
  lista_pagina.innerHTML = "";

  for (let item of lista_nome) {
    let elemento = document.createElement("li");
    elemento.innerText = item;
    lista_pagina.appendChild(elemento);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderizar();
});

const input = document.getElementById("inputNome");

document.getElementById("btnAdicionarFinal").onclick = () => {
  if (input.value.trim() !== "") {
    lista_nome.push(input.value);
    input.value = "";
    renderizar();
  }
};

document.getElementById("btnAdicionarInicio").onclick = () => {
  if (input.value.trim() !== "") {
    lista_nome.unshift(input.value);
    input.value = "";
    renderizar();
  }
};

document.getElementById("btnRemoverUltimo").onclick = () => {
  lista_nome.pop();
  renderizar();
};

document.getElementById("btnRemoverPrimeiro").onclick = () => {
  lista_nome.shift();
  renderizar();
};

document.getElementById("btnContar").onclick = () => {
  let contador = 0;

  for (let nome of lista_nome) {
    if (nome.length > 5) {
      contador++;
    }
  }

  document.getElementById("resultado").innerText =
    "Quantidade: " + contador;
};

document.getElementById("btnForEach").onclick = () => {
  const lista_pagina = document.getElementById("lista");
  lista_pagina.innerHTML = "";

  lista_nome.forEach(nome => {
    let elemento = document.createElement("li");
    elemento.innerText = nome.toUpperCase();
    lista_pagina.appendChild(elemento);
  });
};

document.getElementById("btnFiltrar").onclick = () => {
  const filtrados = lista_nome.filter(nome => nome.length > 5);
  renderizarFiltrado(filtrados);
};

document.getElementById("btnMaiusculo").onclick = () => {
  const maiusculos = lista_nome.map(nome => nome.toUpperCase());
  renderizarFiltrado(maiusculos);
};

function renderizarFiltrado(lista) {
  const lista_pagina = document.getElementById("lista");
  lista_pagina.innerHTML = "";

  for (let item of lista) {
    let elemento = document.createElement("li");
    elemento.innerText = item;
    lista_pagina.appendChild(elemento);
  }
}



