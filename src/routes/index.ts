import { Router } from "express";

import { productsRoutes } from "./products_routes";
import { tableRoutes } from "./table_routes";
import { tableSessionRoutes } from "./table_session_routes";
import { orderRoutes } from "./orders_routes";

const routes = Router();

routes.use("/products", productsRoutes);
routes.use("/tables", tableRoutes);
routes.use("/tables_sessions", tableSessionRoutes);
routes.use("/orders", orderRoutes);

export { routes };
