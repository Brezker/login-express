"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUsersTable = void 0;
class CreateUsersTable {
    constructor() {
        this.name = 'CreateUsersTable';
    }
    async up(queryRunner) {
        await queryRunner.query(`
      CREATE TABLE "users" (
        "id" SERIAL PRIMARY KEY,
        "email" VARCHAR NOT NULL,
        "password" VARCHAR NOT NULL,
        "role" TEXT[] NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "users";`);
    }
}
exports.CreateUsersTable = CreateUsersTable;
