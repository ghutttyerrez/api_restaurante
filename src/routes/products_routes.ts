import Routes from "express";
import { ProductController } from "../controllers/products_controllers";

const productsRoutes = Routes();
const productControler = new ProductController();

productsRoutes.get("/", productControler.index);
productsRoutes.post("/", productControler.create);
productsRoutes.put("/:id", productControler.update);
productsRoutes.delete("/:id", productControler.remove);

export { productsRoutes };
