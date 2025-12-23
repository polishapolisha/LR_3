import api from "./axios";

// GET — всем
export const getPerformances = async () => {
  const res = await api.get("/performances");
  return res.data;
};

// DELETE
export const deletePerformance = async (id) => {
  await api.delete(`/performances/${id}`);
};

// PUT — перенос времени
export const updatePerformanceTime = async (id, startTime) => {
  await api.put(`/performances/${id}`, startTime, {
    headers: {
      "Content-Type": "application/json"
    }
  });
};

// PUT — количество людей
export const updateRegisteredCount = async (id, count) => {
  await api.put(`/performances/${id}/register`, {
    registeredCount: count
  });
};

export const createPerformance = async (performance) => {
  const res = await api.post("/performances", performance);
  return res.data;
};
