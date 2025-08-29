import { NextFunction, Request, Response } from "express";
import { string, z } from "zod";
import { knex } from "../database/knex";
import { ProductRepository } from "../database/type/product_repository";
import { AppError } from "../utils/AppError";

class ProductController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const { name } = request.query;
      const products = await knex<ProductRepository>("products")
        .select()
        .whereLike("name", `%${name ?? ""}%`)
        .orderBy("name");

      return response.json(products);
    } catch (error) {
      next(error);
    }
  }

  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        name: z.string().trim().min(5),
        price: z.number().gt(0),
        stock: z.number().int().gte(0),
      });

      const { name, price, stock } = bodySchema.parse(request.body);

      await knex<ProductRepository>("products").insert({ name, price, stock });

      return response.status(201).json();
    } catch (error) {
      next(error);
    }
  }

  async update(request: Request, response: Response, next: NextFunction) {
    try {
      const paramsSchema = z.object({
        id: z.coerce.number().int().gte(0),
      });

      const bodySchema = z.object({
        name: z.string().trim().min(5).optional(),
        price: z.number().gt(0).optional(),
        stock: z.number().int().gte(0).optional(),
      });

      const { id } = paramsSchema.parse(request.params);
      const { name, price, stock } = bodySchema.parse(request.body);

      const product = await knex<ProductRepository>("products")
        .select()
        .where({ id: Number(id) })
        .first();

      if (!product) {
        throw new AppError("Product not found", 400);
      }

      await knex<ProductRepository>("products")
        .update({ name, price, stock, updated_at: knex.fn.now() })
        .where({ id: Number(id) });

      return response.json();
    } catch (error) {
      next(error);
    }
  }

  async remove(request: Request, response: Response, next: NextFunction) {
    try {
      const paramsSchema = z.object({
        id: z.coerce.number().int().gte(0),
      });

      const { id } = paramsSchema.parse(request.params);

      const product = await knex<ProductRepository>("products")
        .select()
        .where({ id: Number(id) })
        .first();

      if (!product) {
        throw new AppError("Product not found", 400);
      }

      await knex<ProductRepository>("products")
        .delete()
        .where({ id: Number(id) });

      return response
        .status(204)
        .json({ message: "Product deleted successfully" });
    } catch (error) {
      next(error);
    }
  }
}

export { ProductController };
