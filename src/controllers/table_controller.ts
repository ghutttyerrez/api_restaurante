import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { knex } from "../database/knex";
import { AppError } from "../utils/AppError";
import { TableRepository } from "../database/type/table_repository";
import { table } from "console";

class TableController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const { table_number } = request.query;

      const tables = await knex<TableRepository>("tables")
        .select()
        .whereLike("table_number", `%${table_number ?? ""}%`)
        .orderBy("table_number");

      return response.json(tables);
    } catch (error) {
      next(error);
    }
  }
}
export { TableController };
