import { useRecoilState } from 'recoil';
import styled from 'styled-components';
import { filtroAtom } from '../atoms/filtro';

const ContainerFiltro = styled.div`
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
`;

const BotaoFiltro = styled.button`
    padding: 10px 14px;
    border: 2px solid ${(props) =>
        props.$ativo ? '#2563eb' : '#bfdbfe'};
    border-radius: 999px;
    background-color: ${(props) =>
        props.$ativo ? '#2563eb' : '#ffffff'};
    color: ${(props) =>
        props.$ativo ? '#ffffff' : '#172b4d'};
    font-weight: bold;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        background-color: ${(props) =>
        props.$ativo ? '#1d4ed8' : '#eff6ff'};
        transform: translateY(-2px);
    }
`;

function Filtro() {
    const [filtro, setFiltro] = useRecoilState(filtroAtom);

    return (
        <ContainerFiltro>
        <BotaoFiltro
            $ativo={filtro === 'todas'}
            onClick={() => setFiltro('todas')}
        >
            Todas
        </BotaoFiltro>

        <BotaoFiltro
            $ativo={filtro === 'concluidas'}
            onClick={() => setFiltro('concluidas')}
        >
            Concluídas
        </BotaoFiltro>

        <BotaoFiltro
            $ativo={filtro === 'pendentes'}
            onClick={() => setFiltro('pendentes')}
        >
            Pendentes
        </BotaoFiltro>
        </ContainerFiltro>
    );
}

export default Filtro;