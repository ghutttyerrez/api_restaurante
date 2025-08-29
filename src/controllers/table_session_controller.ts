import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { knex } from "../database/knex";
import { AppError } from "../utils/AppError";

class TableSessionController {
  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        table_id: z.number().int().gte(0),
      });

      const { table_id } = bodySchema.parse(request.body);

      const session = await knex<TableSessionRepository>("table_sessions")
        .where({ table_id })
        .whereNull("closed_at")
        .orderBy("opened_at", "desc")
        .first();

      if (session) {
        throw new AppError("Table is already in use", 400);
      }

      await knex<TableSessionRepository>("table_sessions").insert({
        table_id,
        opened_at: knex.fn.now(),
      });

      return response.status(201).json();
    } catch (error) {
      next(error);
    }
  }

  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const sessions = await knex<TableSessionRepository>(
        "table_sessions"
      ).orderBy("closed_at");

      return response.json(sessions);
    } catch (error) {
      next(error);
    }
  }

  async update(request: Request, response: Response, next: NextFunction) {
    try {
      const { id } = z
        .object({
          id: z.coerce.number().int().gte(0),
        })
        .parse(request.params);

      const session = await knex<TableSessionRepository>("table_sessions")
        .where({ id: Number(id) })
        .first();

      if (!session) {
        throw new AppError("Session Table not found", 400);
      }

      if (session.closed_at) {
        throw new AppError("Session Table already closed", 400);
      }

      await knex<TableSessionRepository>("table_sessions")
        .select("closed_at")
        .update({
          closed_at: knex.fn.now(),
        })
        .where({ id: Number(id) });

      return response.json();
    } catch (error) {
      next(error);
    }
  }
}

export { TableSessionController };
