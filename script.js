let tarefas = [];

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
    
    // Organiza por ordem de urgência (data mais próxima primeiro)
    tarefas.sort((a, b) => a.data - b.data);
    
    renderizarTarefas();
    
    // Limpa os campos após adicionar
    document.getElementById('materia').value = '';
    document.getElementById('tarefa').value = '';
    document.getElementById('dataEntrega').value = '';
}

function alternarTarefa(id) {
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
        renderizarTarefas();
    }
}

function renderizarTarefas() {
    document.getElementById('lista-urgente').innerHTML = '';
    document.getElementById('lista-atencao').innerHTML = '';
    document.getElementById('lista-lembrar').innerHTML = '';

    const hoje = new Date();
    hoje.setHours(0,0,0,0);

    tarefas.forEach(t => {
        const diffTempo = t.data - hoje;
        const diffDias = Math.ceil(diffTempo / (1000 * 60 * 60 * 24));

        let categoria = '';
        let classeCard = '';

        if (diffDias <= 3) {
            categoria = 'lista-urgente';
            classeCard = 'card-urgente';
        } else if (diffDias <= 7) {
            categoria = 'lista-atencao';
            classeCard = 'card-atencao';
        } else {
            categoria = 'lista-lembrar';
            classeCard = 'card-lembrar';
        }

        const div = document.createElement('div');
        div.className = `card ${classeCard} ${t.concluida ? 'concluida' : ''}`;
        
        div.innerHTML = `
            <input type="checkbox" class="checkbox-tarefa" 
                   ${t.concluida ? 'checked' : ''} 
                   onclick="alternarTarefa(${t.id})">
            <div>
                <strong>${t.materia}</strong>
                <p>${t.descricao}</p>
                <span>Entrega: ${t.data.toLocaleDateString('pt-BR')}</span>
            </div>
        `;

        document.getElementById(categoria).appendChild(div);
    });
}