import "./App.css";
import { useEffect, useState } from "react";
import { filmeServices } from "./services/filmeServices";
import { userServices } from "./services/userServices";
import ListarFilmesComponent from "./components/ListarFilmesComponent";
import FormularioFilmesComponent from "./components/FormularioFilmesComponent";

function AppFilmes() {
  const [filmes, setFilmes] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [filmeEditando, setFilmeEditando] = useState(null);
  const [modoCadastro, setModoCadastro] = useState(false);

  async function carregarFilmes() {
    const res = await filmeServices.listar();
    setFilmes(res.data);
  }

  async function carregarUsuarios() {
    const res = await userServices.listar();
    setUsuarios(res.data);
  }

  useEffect(() => {
    carregarFilmes();
    carregarUsuarios();
  }, []);

  const handleCadastrar = async (dados) => {
    await filmeServices.cadastrar(dados);
    carregarFilmes();
    setModoCadastro(false);
    alert("Filme cadastrado!");
  };

  const handleAtualizar = async (dados) => {
    await filmeServices.atualizar(filmeEditando.id, dados);
    carregarFilmes();
    setFilmeEditando(null);
    alert("Filme atualizado!");
  };

  const handleDelete = async (id) => {
    await filmeServices.deletar(id);
    carregarFilmes();
  };

  return (
    <>
      <h1>Gerenciamento de Filmes</h1>

      <button onClick={() => setModoCadastro(true)}>
        Cadastrar filme
      </button>

      {(modoCadastro || filmeEditando) && (
        <FormularioFilmesComponent
          filme={filmeEditando}
          usuarios={usuarios}
          onSubmit={filmeEditando ? handleAtualizar : handleCadastrar}
          onCancel={() => {
            setModoCadastro(false);
            setFilmeEditando(null);
          }}
        />
      )}

      <ListarFilmesComponent
        filmes={filmes}
        onEditar={setFilmeEditando}
        onDeletar={handleDelete}
      />
    </>
  );
}

export default AppFilmes;
