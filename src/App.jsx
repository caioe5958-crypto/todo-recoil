import styled from "styled-components";

import Filtro from "./components/Filtro";
import Formulario from "./components/Formulario";
import ListaTarefas from "./components/ListaTarefas";

const Pagina = styled.main`
  min-height: 100vh;
  padding: 32px;

  background: linear-gradient(
    160deg,
    #7dd3fc 0%,
    #3b82f6 45%,
    #1d4ed8 75%,
    #172554 100%
);

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const Container = styled.div`
  max-width: 960px;
  margin: 0 auto;
`;

const Cabecalho = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const Titulo = styled.h1`
  color: #172b4d;
  font-size: 32px;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

function App() {
  return (
    <Pagina>
      <Container>
        <Cabecalho>
            <Titulo>📋To-do List</Titulo>
          <Filtro />
        </Cabecalho>

        <Formulario />

        <ListaTarefas />
      </Container>
    </Pagina>
  );
}

export default App;