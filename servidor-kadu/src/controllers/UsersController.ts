import { Request, Response } from "express";
import { userService } from "../services/UsersService";

class UserController {
  async register(req: Request, res: Response) {
    const { name, email, password, type } = req.body;

    const user = await userService.register(
      name,
      email,
      password,
      type
    );

    return res.status(201).json(user);
  }

  async login(req: Request, res: Response) {
    const { email, password } = req.body;

    const result = await userService.login(email, password);

    return res.json(result);
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;

    await userService.deleteUser(Number(id));

    return res.status(204).send();
  }
}

export const userController = new UserController();
