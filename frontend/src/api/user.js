import axios from "axios";

// Get user profile
export const getUserProfile = async (userId) => {
  const res = await axios.get(`http://localhost:3000/users/profile/${userId}`);
  return res.data;
};

// Add rating
export const addRating = async (ratingData) => {
  const res = await axios.post("http://localhost:3000/ratings/add", ratingData);
  return res.data;
};