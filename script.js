let tarefas = JSON.parse(localStorage.getItem('minhasTarefas')) || [];

window.onload = () => {
    renderizarTarefas();
};

function adicionarTarefa() {
    const mat = document.getElementById('materia').value;
    const desc = document.getElementById('tarefa').value;
    const data = document.getElementById('dataEntrega').value;

    if (!mat || !data) return alert("Preencha a matéria e a data de entrega!");

    tarefas.push({ 
        materia: mat, 
        descricao: desc, 
        data: data, 
        id: Date.now(), 
        concluida: false 
    });

    salvarERenderizar();
    
    // Limpar campos
    document.getElementById('materia').value = '';
    document.getElementById('tarefa').value = '';
    document.getElementById('dataEntrega').value = '';
}

function alternarTarefa(id) {
    const t = tarefas.find(x => x.id === id);
    if(t) t.concluida = !t.concluida;
    salvarERenderizar();
}

function excluirTarefa(id) {
    if(confirm("Deseja apagar essa tarefa?")) {
        tarefas = tarefas.filter(t => t.id !== id);
        salvarERenderizar();
    }
}

function salvarERenderizar() {
    // Ordena por data (mais próximas primeiro)
    tarefas.sort((a, b) => new Date(a.data) - new Date(b.data));
    localStorage.setItem('minhasTarefas', JSON.stringify(tarefas));
    renderizarTarefas();
}

function renderizarTarefas() {
    const listas = { 
        urg: document.getElementById('lista-urgente'), 
        ate: document.getElementById('lista-atencao'), 
        lem: document.getElementById('lista-lembrar') 
    };

    // Limpa as listas antes de desenhar
    Object.values(listas).forEach(l => l.innerHTML = '');

    const hoje = new Date(); 
    hoje.setHours(0,0,0,0);

    tarefas.forEach(t => {
        const dataTarefa = new Date(t.data + "T00:00:00");
        const diffDias = Math.ceil((dataTarefa - hoje) / (1000 * 60 * 60 * 24));

        let listaAlvo = diffDias <= 3 ? listas.urg : (diffDias <= 7 ? listas.ate : listas.lem);
        let classeCor = diffDias <= 3 ? 'card-urgente' : (diffDias <= 7 ? 'card-atencao' : 'card-lembrar');

        listaAlvo.innerHTML += `
            <div class="card ${classeCor} ${t.concluida ? 'concluida' : ''}">
                <input type="checkbox" class="checkbox-tarefa" ${t.concluida ? 'checked' : ''} onclick="alternarTarefa(${t.id})">
                <div style="flex: 1;">
                    <strong>${t.materia}</strong>
                    <p>${t.descricao}</p>
                    <small>📅 ${dataTarefa.toLocaleDateString('pt-BR')}</small>
                </div>
                <button onclick="excluirTarefa(${t.id})" style="background:none; color:#ff4d4d; padding:0; font-size:12px;">✖</button>
            </div>`;
    });
}