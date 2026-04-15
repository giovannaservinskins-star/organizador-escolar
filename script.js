let tarefas = JSON.parse(localStorage.getItem('minhasTarefas')) || [];

// Renderiza as tarefas assim que a página carrega
window.onload = renderizarTarefas;

function adicionarTarefa() {
    const materia = document.getElementById('materia').value;
    const descricao = document.getElementById('tarefa').value;
    const dataInput = document.getElementById('dataEntrega').value;

    if (!materia || !dataInput) {
        alert("Ops! Preencha a matéria e a data de entrega.");
        return;
    }

    const novaTarefa = {
        materia,
        descricao,
        data: new Date(dataInput + "T00:00:00"),
        id: Date.now(),
        concluida: false
    };

    tarefas.push(novaTarefa);
    salvarERenderizar();
    
    document.getElementById('materia').value = '';
    document.getElementById('tarefa').value = '';
    document.getElementById('dataEntrega').value = '';
}

function alternarTarefa(id) {
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
        salvarERenderizar();
    }
}

function salvarERenderizar() {
    tarefas.sort((a, b) => new Date(a.data) - new Date(b.data));
    localStorage.setItem('minhasTarefas', JSON.stringify(tarefas));
    renderizarTarefas();
}

function renderizarTarefas() {
    document.getElementById('lista-urgente').innerHTML = '';
    document.getElementById('lista-atencao').innerHTML = '';
    document.getElementById('lista-lembrar').innerHTML = '';

    const hoje = new Date();
    hoje.setHours(0,0,0,0);

    tarefas.forEach(t => {
        const dataTarefa = new Date(t.data);
        const diffTempo = dataTarefa - hoje;
        const diffDias = Math.ceil(diffTempo / (1000 * 60 * 60 * 24));

        let categoria = diffDias <= 3 ? 'lista-urgente' : (diffDias <= 7 ? 'lista-atencao' : 'lista-lembrar');
        let classeCard = diffDias <= 3 ? 'card-urgente' : (diffDias <= 7 ? 'card-atencao' : 'card-lembrar');

        const div = document.createElement('div');
        div.className = `card ${classeCard} ${t.concluida ? 'concluida' : ''}`;
        
        div.innerHTML = `
            <input type="checkbox" class="checkbox-tarefa" 
                   ${t.concluida ? 'checked' : ''} 
                   onclick="alternarTarefa(${t.id})">
            <div>
                <strong>${t.materia}</strong>
                <p>${t.descricao}</p>
                <span>Entrega: ${dataTarefa.toLocaleDateString('pt-BR')}</span>
            </div>
        `;

        document.getElementById(categoria).appendChild(div);
    });
}