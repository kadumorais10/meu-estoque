"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
console.log("ENV TESTE:", process.env.DATABASE_URL);
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const users_routes_1 = __importDefault(require("./routes/users.routes"));
const products_routes_1 = __importDefault(require("./routes/products.routes"));
const movements_routes_1 = __importDefault(require("./routes/movements.routes"));
const reports_routes_1 = __importDefault(require("./routes/reports.routes"));
const dashboard_routes_1 = __importDefault(require("./routes/dashboard.routes"));
const notifications_routes_1 = __importDefault(require("./routes/notifications.routes"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get("/", (_req, res) => res.json({ ok: true, msg: "API funcionando!" }));
// registrar rotas (iremos criar)
app.use("/users", users_routes_1.default);
app.use("/products", products_routes_1.default);
app.use("/movements", movements_routes_1.default);
app.use("/reports", reports_routes_1.default);
app.use("/dashboard", dashboard_routes_1.default);
app.use("/notifications", notifications_routes_1.default);
const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;
app.listen(PORT, () => {
    console.log(`Server rodando em http://localhost:${PORT}`);
});
