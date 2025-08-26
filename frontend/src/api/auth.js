import axios from "axios";

const API_URL = "http://localhost:3000/users";  //  matches backend "users" route

export const loginUser = async (email, password) => {
  const res = await axios.post(`${API_URL}/login`, { email, password });
  return res.data; // will be { role, name }
};

// Signup (for normal users only)
export const signupUser = async (name, email, password) => {
  const res = await axios.post(`${API_URL}/signup`, { name, email, password });
  return res.data;
};