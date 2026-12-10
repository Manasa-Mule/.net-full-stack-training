"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(userId, name, email, role) {
        this.userId = userId;
        this.name = name;
        this.email = email;
        this.role = role;
    }
    login() {
        console.log(`${this.name} logged in successfully.`);
    }
}
exports.User = User;
