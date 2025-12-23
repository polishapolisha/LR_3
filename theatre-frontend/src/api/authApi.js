import axios from "axios";

const API_URL = "http://localhost:5000";

export async function login(username, password) {
  const response = await axios.post(`${API_URL}/api/auth/login`, {
    username,
    password
  });

  // return response.data.token; // token
  return response.data; // ← это и есть строка с токеном!

}
