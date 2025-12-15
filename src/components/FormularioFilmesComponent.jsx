import { useEffect, useState } from "react";

const FormularioFilmesComponent = ({ filme, usuarios, onSubmit, onCancel }) => {
  const [titulo, setTitulo] = useState("");
  const [sinopse, setSinopse] = useState("");
  const [status, setStatus] = useState("");
  const [lancamento, setLancamento] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    if (filme) {
      setTitulo(filme.titulo);
      setSinopse(filme.sinopse);
      setStatus(filme.status);
      setLancamento(filme.data_de_lancamento?.substr(0, 10)); // yyyy-mm-dd
      setUserId(filme.id_users);
    } else {
      setTitulo("");
      setSinopse("");
      setStatus("");
      setLancamento("");
      setUserId("");
    }
  }, [filme]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      titulo,
      sinopse,
      status,
      data_de_lancamento: lancamento,
      id_users: parseInt(userId)
    });
  };

  return (
    <div style={{ marginTop: 20, border: "1px solid #ccc", padding: 20 }}>
      <h2>{filme ? "Editar Filme" : "Cadastrar Filme"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />

        <textarea
          placeholder="Sinopse"
          value={sinopse}
          onChange={(e) => setSinopse(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Status (Ex: lançado, produção)"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          required
        />

        <input
          type="date"
          value={lancamento}
          onChange={(e) => setLancamento(e.target.value)}
          required
        />

        <select value={userId} onChange={(e) => setUserId(e.target.value)} required>
          <option value="">Selecione o usuário</option>
          {usuarios.map((u) => (
            <option key={u.id} value={u.id}>
              {u.nome}
            </option>
          ))}
        </select>

        <button type="submit">{filme ? "Atualizar" : "Cadastrar"}</button>

        <button type="button" onClick={onCancel} style={{ marginLeft: 10 }}>
          Cancelar
        </button>
      </form>
    </div>
  );
};

export default FormularioFilmesComponent;
