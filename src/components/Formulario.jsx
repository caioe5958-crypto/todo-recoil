import { useState } from 'react';
import { useRecoilState } from 'recoil';
import styled from 'styled-components';
import { tarefasAtom } from '../atoms/tarefas';

const Form = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const Input = styled.input`
  flex: 1;
  padding: 14px 16px;
  border: 2px solid #bfdbfe;
  border-radius: 10px;
  font-size: 16px;
  outline: none;

  &:focus {
    border-color: #2563eb;
  }
`;

const BotaoAdicionar = styled.button`
  padding: 14px 20px;
  border: none;
  border-radius: 10px;
  background-color: #2563eb;
  color: white;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    background-color: #1d4ed8;
  }
`;

function Formulario() {
  const [texto, setTexto] = useState("");
  const [tarefas, setTarefas] = useRecoilState(tarefasAtom);

  function adicionarTarefa() {
    if (texto.trim() === "") return;

    setTarefas([
      ...tarefas,
      {
        id: Date.now(),
        texto,
        concluida: false
      }
    ]);

    setTexto("");
  }

  return (
    <Form>
      <Input
        type="text"
        placeholder="Digite uma tarefa..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <BotaoAdicionar onClick={adicionarTarefa}>
        Adicionar
      </BotaoAdicionar>
    </Form>
  );
}

export default Formulario;