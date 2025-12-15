import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000"
});

export const userServices = {
  listar: () => API.get("/Users"),
  cadastrar: (user) => API.post("/Users", user),
  atualizar: (id, user) => API.put(`/Users/${id}`, user),
  deletar: (id) => API.delete(`/Users/${id}`)
};
