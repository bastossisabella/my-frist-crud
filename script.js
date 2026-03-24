// Pegando os elementos do DOM
const form = document.getElementById("formCadastro");
const inputNome = document.getElementById("nome");
const listaAlunos = document.getElementById("listaAlunos");

// Array para armazenar os alunos e índice de edição
let alunos = [];
let indiceEdicao = null;

// Evento ao enviar o formulário
form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Pega o valor do input
    const nomeDigitado = inputNome.value.trim();

    // Validação
    if (nomeDigitado === "") {
        alert("Digite um nome válido");
        return;
    }

    // Se estiver adicionando novo aluno
    if (indiceEdicao === null) {
        alunos.push(nomeDigitado);
    } else {
        // Se estiver editando
        alunos[indiceEdicao] = nomeDigitado;
        indiceEdicao = null;
    }

    // Limpa o input
    inputNome.value = "";

    // Atualiza a lista
    renderizarLista();
});

// Função para renderizar a lista de alunos
function renderizarLista() {
    listaAlunos.innerHTML = "";

    alunos.forEach(function(aluno, indice) {
        listaAlunos.innerHTML += `
        <li>
            <span>${aluno}</span>
            <div class="acoes">
                <button onclick="editarAluno(${indice})">Editar</button>
                <button onclick="excluirAluno(${indice})">Excluir</button>
            </div>
        </li>
        `;
    });
}

// Função para editar um aluno
function editarAluno(indice) {
    inputNome.value = alunos[indice];
    indiceEdicao = indice;
}

// Função para excluir um aluno
function excluirAluno(indice) {
    alunos.splice(indice, 1);
    renderizarLista();
}