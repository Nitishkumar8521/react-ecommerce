import axios from "axios";

const BASE_URL = "https://dummyjson.com/products";

export const getProducts = async () => {
  return await axios.get(BASE_URL);
};

export const getProductById = async (id) => {
  return await axios.get(`${BASE_URL}/${id}`);
};
