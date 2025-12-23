import api from "./axios";

// GET — доступен всем
export const getTheatres = async () => {
  const res = await api.get("/theatres");
  return res.data;
};

// POST — только авторизованный
export const createTheatre = async (theatre) => {
  const res = await api.post("/theatres", theatre);
  return res.data;
};

// DELETE — только авторизованный
export const deleteTheatre = async (id) => {
  await api.delete(`/theatres/${id}`);
};

export const updateTheatre = async (id, theatreData) => {
  const response = await api.put(`/theatres/${id}`, theatreData);
  return response.data;
};
