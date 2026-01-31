"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const UsersService_1 = require("../services/UsersService");
class UserController {
    async register(req, res) {
        const { name, email, password, type } = req.body;
        const user = await UsersService_1.userService.register(name, email, password, type);
        return res.status(201).json(user);
    }
    async login(req, res) {
        const { email, password } = req.body;
        const result = await UsersService_1.userService.login(email, password);
        return res.json(result);
    }
    async delete(req, res) {
        const { id } = req.params;
        await UsersService_1.userService.deleteUser(Number(id));
        return res.status(204).send();
    }
}
exports.userController = new UserController();
