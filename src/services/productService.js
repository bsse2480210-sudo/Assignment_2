const BASE_URL = "https://dummyjson.com/products";

export const getProducts = async () => {
  const response = await fetch(BASE_URL);

  const data = await response.json();
  return data.products; 
};