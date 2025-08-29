import Routes from "express";
import { OrderController } from "../controllers/orders_controller";

const orderRoutes = Routes();
const orderController = new OrderController();

orderRoutes.post("/", orderController.create);
orderRoutes.get("/table_sessions/:table_session_id", orderController.index);
orderRoutes.get(
  "/table_sessions/:table_session_id/total",
  orderController.show
);

export { orderRoutes };
