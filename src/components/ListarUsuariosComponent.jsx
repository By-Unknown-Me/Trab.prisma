const ListarUsuariosComponent = ({ usuarios, onDeletar, onEditar }) => {
    return (
      <div>
        <h1>Lista de Usuários</h1>
  
        {usuarios.length === 0 ? (
          <p>Nenhum usuário cadastrado</p>
        ) : (
          usuarios.map((u) => (
            <div key={u.id}>
              <h2>{u.nome}</h2>
              <p>Idade: {u.idade}</p>
  
              <button onClick={() => onEditar(u)}>Editar</button>
              <button onClick={() => onDeletar(u.id)}>Deletar</button>
            </div>
          ))
        )}
      </div>
    );
  };
  
  export default ListarUsuariosComponent;
  