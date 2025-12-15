import { useEffect, useState } from "react";

const FormularioUsuariosComponent = ({ user, onSubmit, onCancel }) => {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");

  useEffect(() => {
    if (user) {
      setNome(user.nome);
      setIdade(user.idade);
    } else {
      setNome("");
      setIdade("");
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ nome, idade: parseInt(idade) });
  };

  return (
    <div style={{ marginTop: "20px", padding: "20px", border: "1px solid #ccc" }}>
      <h2>{user ? "Editar usuário" : "Cadastrar usuário"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Idade"
          value={idade}
          onChange={(e) => setIdade(e.target.value)}
          required
        />

        <button type="submit">{user ? "Atualizar" : "Cadastrar"}</button>

        <button type="button" onClick={onCancel} style={{ marginLeft: "10px" }}>
          Cancelar
        </button>
      </form>
    </div>
  );
};

export default FormularioUsuariosComponent;
