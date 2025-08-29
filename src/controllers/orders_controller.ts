import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { knex } from "../database/knex";
import { AppError } from "../utils/AppError";
import { ProductRepository } from "../database/type/product_repository";

class OrderController {
  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const orderSchema = z.object({
        table_session_id: z.number().int().gte(0),
        product_id: z.number().int().gte(0),
        quantity: z.number().int().min(1),
      });

      const { table_session_id, product_id, quantity } = orderSchema.parse(
        request.body
      );

      const session = await knex<TableSessionRepository>("table_sessions")
        .where({ id: table_session_id })
        .first();

      if (!session) {
        throw new AppError("Table session not found");
      }

      if (session.closed_at) {
        throw new AppError("Table session is closed");
      }

      const product = await knex<ProductRepository>("products")
        .where({ id: product_id })
        .first();

      if (!product) {
        throw new AppError("Product not found");
      }

      if (product.stock < quantity) {
        throw new AppError("Insufficient product stock", 400);
      }

      const order = await knex<OrderRepository>("orders").insert({
        table_session_id,
        product_id,
        quantity,
        price: product.price,
        created_at: knex.fn.now(),
        updated_at: knex.fn.now(),
      });

      return response.status(201).json();
    } catch (error) {
      next(error);
    }
  }

  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const { table_session_id } = request.params;

      const order = await knex("orders")
        .select(
          "orders.id",
          "orders.table_session_id",
          "orders.product_id",
          "products.name",
          "orders.price",
          "orders.quantity",
          knex.raw("orders.price * orders.quantity AS total"),
          "orders.created_at",
          "orders.updated_at"
        )
        .join("products", "products.id", "orders.product_id")
        .where({ table_session_id })
        .orderBy("orders.created_at", "desc");

      return response.json(order);
    } catch (error) {
      next(error);
    }
  }

  async show(request: Request, response: Response, next: NextFunction) {
    try {
      const { table_session_id } = request.params;

      const total = await knex("orders")
        .select(knex.raw("COALESCE(SUM(price * quantity), 0) AS total"))
        .select(knex.raw("COALESCE(SUM(quantity), 0) AS quantity"))
        .where({ table_session_id })
        .first();

      return response.json(total);
    } catch (error) {
      next(error);
    }
  }
}

export { OrderController };
