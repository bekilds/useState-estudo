import { useState } from 'react';

function ListaTarefas() {
    const [tarefas, setTarefas] = useState(['Estudar React']);
    const [novaTarefa, setNovaTarefa] = useState('');

    const adicionarTarefa = () => {
        if (novaTarefa.trim() === '') return;

        setTarefas([...tarefas, novaTarefa]);
        setNovaTarefa('');
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Minhas Tarefas</h2>

            <input
                type="text"
                placeholder="Digite uma tarefa"
                value={novaTarefa}
                onChange={(e) => setNovaTarefa(e.target.value)}
            />

            <button onClick={adicionarTarefa} style={{ marginLeft: '10px' }}>
                Adicionar
            </button>

            <ul>
                {tarefas.map((tarefa, index) => (
                    <li key={index}>{tarefa}</li>
                ))}
            </ul>
        </div>
    );
}

export default ListaTarefas;
