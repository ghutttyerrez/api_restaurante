import express from "express";
import { errorHanddling } from "./middlewares/error_handdling";

const PORT = 3333;

const app = express();
import { routes } from "./routes";

app.use(express.json());
app.use(routes);
app.use(errorHanddling);

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
