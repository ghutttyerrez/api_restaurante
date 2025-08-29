import Routes from "express";
import { TableSessionController } from "../controllers/table_session_controller";

const tableSessionRoutes = Routes();
const tableSessionController = new TableSessionController();

tableSessionRoutes.post("/", tableSessionController.create);
tableSessionRoutes.get("/", tableSessionController.index);
tableSessionRoutes.patch("/:id", tableSessionController.update);

export { tableSessionRoutes };
