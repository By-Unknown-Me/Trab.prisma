import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000"
});

export const filmeServices = {
  listar: () => API.get("/Filmes"),
  cadastrar: (filme) => API.post("/Filmes", filme),
  atualizar: (id, filme) => API.put(`/Filmes/${id}`, filme),
  deletar: (id) => API.delete(`/Filmes/${id}`),
  listarPorUsuario: (userId) => API.get(`/Filmes/user/${userId}`)
};
