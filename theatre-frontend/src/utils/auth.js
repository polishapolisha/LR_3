export const isAuthorized = () =>
  Boolean(localStorage.getItem("token"));

export const logout = () => {
  localStorage.removeItem("token");
};
