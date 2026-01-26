import express from "express";
import path from "path";
import { engine } from "express-handlebars";
import alunoRoutes from "./routes/alunoRoutes";
import { connectDB } from "./db/conn";

const app = express();

connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

app.use(alunoRoutes);

app.get("/", (req, res) => {
    res.render("home");
});

export default app;
