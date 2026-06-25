import ItemTarefa from "./ItemTarefa";
import { useRecoilValue } from 'recoil';
import { tarefasFiltradasSelector } from '../selectors/tarefasFiltradas';

function ListaTarefas() {

    const tarefas = useRecoilValue(tarefasFiltradasSelector);

    return (
        <>
            {tarefas.map((tarefa) => (
                <ItemTarefa 
                    key={tarefa.id}
                    tarefa={tarefa}
                    />
            ))}
        </>
    );
}

export default ListaTarefas;