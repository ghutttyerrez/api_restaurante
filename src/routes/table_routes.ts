import Routes from "express";
import { TableController } from "../controllers/table_controller";

const tableRoutes = Routes();
const tableControler = new TableController();

tableRoutes.get("/", tableControler.index);

export { tableRoutes };
