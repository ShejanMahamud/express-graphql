import { userService } from "../services/user.service";

async function fetchAllUsers() {
  return await userService.getAllUsers();
}

async function fetchUserById(id: string) {
  return await userService.getUserById(id);
}

async function addUser(data: { name: string; email: string }) {
  return await userService.createUser(data);
}

export const userController = {
  fetchAllUsers,
  fetchUserById,
  addUser,
};
