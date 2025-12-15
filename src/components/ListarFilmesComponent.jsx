const ListarFilmesComponent = ({ filmes, onDeletar, onEditar }) => {
    return (
      <div>
        <h1>Lista de Filmes</h1>
  
        {filmes.length === 0 ? (
          <p>Nenhum filme cadastrado</p>
        ) : (
          filmes.map((f) => (
            <div key={f.id} style={{ border: "1px solid #555", padding: 10, margin: 10 }}>
              <h2>{f.titulo}</h2>
              <p>Sinopse: {f.sinopse}</p>
              <p>Status: {f.status}</p>
              <p>Lançamento: {new Date(f.data_de_lancamento).toLocaleDateString()}</p>
              <p>ID do usuário: {f.id_users}</p>
  
              <button onClick={() => onEditar(f)}>Editar</button>
              <button onClick={() => onDeletar(f.id)} style={{ marginLeft: 10 }}>
                Deletar
              </button>
            </div>
          ))
        )}
      </div>
    );
  };
  
  export default ListarFilmesComponent;

  