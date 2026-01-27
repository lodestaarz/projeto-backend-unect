import { Router } from "express";
import { AlunoController } from "../controller/alunoController";

const router = Router();

router.get("/alunos", AlunoController.index);
router.get("/alunos/create", AlunoController.createForm);
router.post("/alunos/create", AlunoController.create);
router.get("/alunos/edit/:id", AlunoController.edit);
router.post("/alunos/edit/:id", AlunoController.update);
router.post("/alunos/delete/:id", AlunoController.delete);

export default router;
