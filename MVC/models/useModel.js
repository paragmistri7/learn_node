const users = [
  {
    id: 1,
    name: "Parag",
    age: 30,
    title: "MVC Architech",
    message: "This is MVC Structure",
  },
  {
    id: 2,
    name: "Rahul",
    age: 25,
    title: "MVC Architech",
    message: "This is MVC Structure",
  },
];

export const getAllUsers = () => {
  return users;
};

export const getUserById = (id) => {
  return users.find((user) => user.id === id);
};
