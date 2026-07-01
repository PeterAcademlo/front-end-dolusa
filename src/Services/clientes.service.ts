import api from "./api";

export const clientesService = {
  getAll: () => api.get("/api/clientes"),
  getById: (id: number) => api.get(`/api/clientes/${id}`),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  create: (data: any) => api.post("/api/clientes", data),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  update: (id: number, data: any) => api.put(`/api/clientes/${id}`, data),
  delete: (id: number) => api.delete(`/api/clientes/${id}`),
};