import './App.css';
import Contador from './Components/Contador';
import NomeUsuario from './Components/NomeUsuario';
import ListaTarefas from './Components/ListaTarefas';
import ModoEscuro from './components/ModoEscuro';
function App() {
    return (
        <div>
            <h1>Exercícios com useState</h1>

            <NomeUsuario />
            <Contador />
            <ListaTarefas />
            <ModoEscuro/>
        </div>
    );
}

export default App;
