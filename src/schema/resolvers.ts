import { userController } from "../controllers/user.controller";

export const resolvers = {
  allUsers: () => userController.fetchAllUsers(),
  getUser: (_: any, args: { id: string }) =>
    userController.fetchUserById(args.id),
  createUser: (_: any, args: { name: string; email: string }) =>
    userController.addUser(args),
};
