import { users } from "../data/users.js";
export const addUserService = (name, email) => {
  console.log("ADDING USER IN SERVICE LAYER");
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
  };

  users.push(newUser);
  return newUser;
};

export const updateUserService = (id, name, email) => {
  console.log("UPDATING USER IN SERVICE LAYER");
  const user = users.find((u) => u.id === id);
  if (!user)
    throw new Error("User not found");
  
  if (name) user.name = name;
  if (email) user.email = email;
  return user;
};

export const deleteUserService = (id)=>{
    console.log("DELETING USER IN SERVICE LAYER");
    const userIndex = users.findIndex((u) => u.id === id);
    if (userIndex === -1)
      throw new Error("User not found");

    const deletedUser = users.splice(userIndex, 1);
    return deletedUser[0];
}