import './App.css'
import { useState, useEffect } from 'react'

import { userServices } from './services/userServices'
import { filmeServices } from './services/filmeServices'

import ListarUsuariosComponent from './components/ListarUsuariosComponent'
import FormularioUsuariosComponent from './components/FormularioUsuariosComponent'

import ListarFilmesComponent from './components/ListarFilmesComponent'
import FormularioFilmesComponent from './components/FormularioFilmesComponent'

function normalizarDataParaISO(data) {
  if (!data) return null
  return new Date(`${data}T00:00:00.000Z`).toISOString()
}


function App() {
  const [usuarios, setUsuarios] = useState([])
  const [usuarioEditando, setUsuarioEditando] = useState(null)
  const [modoCadastroUsuario, setModoCadastroUsuario] = useState(false)

  async function buscarUsuarios() {
    const res = await userServices.listar()
    setUsuarios(res.data)
  }

  const handleCadastrarUsuario = async (dados) => {
    await userServices.cadastrar(dados)
    buscarUsuarios()
    setModoCadastroUsuario(false)
    alert('Usuário cadastrado!')
  }

  const handleAtualizarUsuario = async (dados) => {
    await userServices.atualizar(usuarioEditando.id, dados)
    buscarUsuarios()
    setUsuarioEditando(null)
    alert('Usuário atualizado!')
  }

  const handleDeleteUsuario = async (id) => {
    await userServices.deletar(id)
    buscarUsuarios()
  }

  const [filmes, setFilmes] = useState([])
  const [filmeEditando, setFilmeEditando] = useState(null)
  const [modoCadastroFilme, setModoCadastroFilme] = useState(false)

  async function buscarFilmes() {
    const res = await filmeServices.listar()
    setFilmes(res.data)
  }

const handleCadastrarFilme = async (dados) => {
  await filmeServices.cadastrar({
    ...dados,
    id_users: Number(dados.id_users),
    data_de_lancamento: normalizarDataParaISO(dados.data_de_lancamento),
  })
  buscarFilmes()
  setModoCadastroFilme(false)
  alert('Filme cadastrado!')
}


  const handleAtualizarFilme = async (dados) => {
  await filmeServices.atualizar(filmeEditando.id, {
    ...dados,
    id_users: Number(dados.id_users),
    data_de_lancamento: normalizarDataParaISO(dados.data_de_lancamento),
  })
  buscarFilmes()
  setFilmeEditando(null)
  alert('Filme atualizado!')
}


  const handleDeleteFilme = async (id) => {
    await filmeServices.deletar(id)
    buscarFilmes()
  }

  useEffect(() => {
    buscarUsuarios()
    buscarFilmes()
  }, [])

  return (
    <>
      <h1>Gerenciamento de Usuários</h1>

      <button onClick={() => setModoCadastroUsuario(true)}>
        Cadastrar novo usuário
      </button>

      {(modoCadastroUsuario || usuarioEditando) && (
        <FormularioUsuariosComponent
          user={usuarioEditando}
          onSubmit={usuarioEditando ? handleAtualizarUsuario : handleCadastrarUsuario}
          onCancel={() => {
            setModoCadastroUsuario(false)
            setUsuarioEditando(null)
          }}
        />
      )}

      <ListarUsuariosComponent
        usuarios={usuarios}
        onEditar={setUsuarioEditando}
        onDeletar={handleDeleteUsuario}
      />

      <hr />

      <h1>Gerenciamento de Filmes</h1>

      <button onClick={() => setModoCadastroFilme(true)}>
        Cadastrar filme
      </button>

      {(modoCadastroFilme || filmeEditando) && (
        <FormularioFilmesComponent
          filme={filmeEditando}
          usuarios={usuarios}
          onSubmit={filmeEditando ? handleAtualizarFilme : handleCadastrarFilme}
          onCancel={() => {
            setModoCadastroFilme(false)
            setFilmeEditando(null)
          }}
        />
      )}

      <ListarFilmesComponent
        filmes={filmes}
        onEditar={setFilmeEditando}
        onDeletar={handleDeleteFilme}
      />
    </>
  )
}

export default App
