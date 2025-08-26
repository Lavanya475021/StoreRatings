import axios from "axios";

// Users
export const getAllUsers = async () => {
  const res = await axios.get("http://localhost:3000/users");
  return res.data;
};

// Stores
export const getAllStores = async () => {
  const res = await axios.get("http://localhost:3000/stores");
  return res.data;
};

// Ratings
export const getAllRatings = async () => {
  const res = await axios.get("http://localhost:3000/ratings");
  return res.data;
};