"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.conn = void 0;
const mysql2_1 = __importDefault(require("mysql2"));
exports.conn = mysql2_1.default.createConnection({
    host: "202.28.34.210",
    user: "66011212143",
    password: "66011212143",
    database: "db66011212143",
    port: 3309,
});
//# sourceMappingURL=dbconnect.js.map