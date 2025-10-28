"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const user_1 = require("./controller/user");
const purchases_1 = require("./controller/purchases");
const game_1 = require("./controller/game");
const body_parser_1 = __importDefault(require("body-parser"));
const cors_1 = __importDefault(require("cors"));
exports.app = (0, express_1.default)();
exports.app.use(body_parser_1.default.json());
exports.app.use((0, cors_1.default)());
exports.app.use("/user", user_1.router);
exports.app.use("/game", game_1.router);
exports.app.use("/purchases", purchases_1.router);
exports.app.use("/uploads", express_1.default.static("uploads"));
//# sourceMappingURL=app.js.map