import { useRecoilState } from 'recoil';
import styled from 'styled-components';
import { tarefasAtom } from '../atoms/tarefas';

const Card = styled.div`
    background-color: ${(props) =>
    props.$concluida ? '#f0fdf4' : '#ffffff'};
    border-radius: 16px;
    border: 2px solid ${(props) =>
    props.$concluida ? '#bbf7d0' : '#e5e7eb'};
    padding: 20px;
    margin-bottom: 16px;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
    transition: all 0.2s ease;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
    }
`;

const Badge = styled.span`
    display: inline-block;
    margin-bottom: 12px;
    padding: 6px 10px;
    border-radius: 999px;
    border: 1px solid ${(props) =>
    props.$concluida ? '#bbf7d0' : '#e5e7eb'};
    font-size: 13px;
    font-weight: bold;
    background-color: ${(props) =>
    props.$concluida ? '#dcfce7' : '#dbeafe'};
    color: ${(props) =>
    props.$concluida ? '#166534' : '#1d4ed8'};
`;

const Texto = styled.p`
    margin-bottom: 18px;
    color: #172b4d;
    font-size: 18px;
    text-decoration: ${(props) =>
        props.$concluida ? 'line-through' : 'none'};
    font-style: ${(props) =>
        props.$concluida ? 'italic' : 'normal'};
`;

const ContainerBotoes = styled.div`
    display: flex;
    gap: 10px;

    @media (max-width: 768px) {
        flex-direction: column;
    }
`;

    const BotaoConcluir = styled.button`
    padding: 10px 14px;
    border: none;
    border-radius: 10px;
    background-color: #2563eb;
    color: white;
    font-weight: bold;
    cursor: pointer;

    &:hover {
        background-color: ${(props) =>
        props.$concluida ? '#ef4444' : '#1d4ed8'};
  }
`;

const BotaoRemover = styled.button`
    padding: 10px 14px;
    border: none;
    border-radius: 10px;
    background-color: #ef4444;
    color: white;
    font-weight: bold;
    cursor: pointer;

    &:hover {
        background-color: #dc2626;
  }
`;

function ItemTarefa({ tarefa }) {
        
    const [tarefas, setTarefas] = useRecoilState(tarefasAtom);

    function concluirTarefa() {
        setTarefas(
        tarefas.map((t) => {
            if (t.id === tarefa.id) {
            return {
                ...t,
                concluida: !t.concluida
            };
            }

            return t;
        })
        );
    }

    function excluirTarefa() {
        setTarefas(
        tarefas.filter((e) => e.id !== tarefa.id)
        );
    }

    return (
        <Card $concluida={tarefa.concluida}>
        <Badge $concluida={tarefa.concluida}>
            {tarefa.concluida ? '🟢 Concluída' : '🔵 Em andamento'}
        </Badge>

        <Texto $concluida={tarefa.concluida}>
            {tarefa.texto}
        </Texto>

        <ContainerBotoes>
            <BotaoConcluir
            $concluida={tarefa.concluida}
            onClick={concluirTarefa}
            >
            {tarefa.concluida ? 'Desfazer' : 'Concluir'}
            </BotaoConcluir>

            <BotaoRemover onClick={excluirTarefa}>
            Remover
            </BotaoRemover>
        </ContainerBotoes>
        </Card>
    );
}

export default ItemTarefa;