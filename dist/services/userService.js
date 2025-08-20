"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUsers = void 0;
const data_source_1 = require("../configs/data-source");
const userEntity_1 = require("../entities/userEntity");
const getAllUsers = async () => {
    const userRepo = data_source_1.AppDataSource.getRepository(userEntity_1.UserEntity);
    return await userRepo.find();
};
exports.getAllUsers = getAllUsers;
