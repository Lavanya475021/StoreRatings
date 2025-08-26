import axios from "axios";
const API_URL = "http://localhost:3000/stores";

// Get all stores owned by a specific owner
export const getStoresByOwner = async (ownerId) => {
  const res = await axios.get(`${API_URL}/owner/${ownerId}`);
  return res.data;
};

// Add a new store
export const addStore = async (storeData) => {
  const res = await axios.post(`${API_URL}/add`, storeData);
  return res.data;
};