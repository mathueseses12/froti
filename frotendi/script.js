const btnTema = document.getElementById('btn-tema');
const inputTarefa = document.getElementById('input-tarefa');
const btnAdicionar = document.getElementById('btn-adicionar');
const listaTarefas = document.getElementById('lista-tarefas');
const totalTarefas = document.getElementById('total-tarefas');

btnTema.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        btnTema.textContent = '☀️ Modo Claro';
    } else {
        btnTema.textContent = '🌙 Modo Escuro';
    }
});

function atualizarContador() {
    totalTarefas.textContent = listaTarefas.children.length;
}

function adicionarTarefa() {
    const texto = inputTarefa.value.trim();

    if (texto === '') {
        alert('Por favor, digite uma tarefa antes de adicionar!');
        return;
    }

    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = texto;

    const divAcoes = document.createElement('div');
    divAcoes.classList.add('acoes');

    const btnConcluir = document.createElement('button');
    btnConcluir.textContent = '✓';
    btnConcluir.classList.add('btn-concluir');
    btnConcluir.title = 'Concluir tarefa';
    btnConcluir.addEventListener('click', () => {
        li.classList.toggle('concluida');
    });

    const btnExcluir = document.createElement('button');
    btnExcluir.textContent = '✕';
    btnExcluir.classList.add('btn-excluir');
    btnExcluir.title = 'Excluir tarefa';
    btnExcluir.addEventListener('click', () => {
        li.remove();
        atualizarContador();
    });

    divAcoes.appendChild(btnConcluir);
    divAcoes.appendChild(btnExcluir);
    li.appendChild(span);
    li.appendChild(divAcoes);
    listaTarefas.appendChild(li);
    
    inputTarefa.value = '';
    inputTarefa.focus();
    atualizarContador();
}

btnAdicionar.addEventListener('click', adicionarTarefa);

inputTarefa.addEventListener('keypress', (evento) => {
    if (evento.key === 'Enter') {
        adicionarTarefa();
    }
});
