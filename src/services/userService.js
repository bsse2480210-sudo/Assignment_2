const BASE_URL = "https://dummyjson.com/users";

export const getUsers = async () => {
  const response = await fetch(BASE_URL);

  const data = await response.json();
  return data.users;
};