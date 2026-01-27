import { Request, Response } from "express";
import { AlunoService } from "../services/alunoServices";

export class AlunoController {
  static async index(req: Request, res: Response) {
    const alunos = await AlunoService.findAll();
    res.render("alunos/all", { alunos });
  }

  static createForm(req: Request, res: Response) {
    res.render("alunos/create");
  }


  static async create(req: Request, res: Response) {
    await AlunoService.create(req.body);
    res.redirect("/alunos");
  }

  static async edit(req: Request, res: Response<{ id: string }>) {
    const id = req.params.id as string;
    const aluno = await AlunoService.findById(id);
    res.render("alunos/edit", { aluno });
  }

  static async update(req: Request, res: Response) {
    const id = req.params.id as string;
    await AlunoService.update(id, req.body);
    res.redirect("/alunos");
  }



  static async delete(req: Request<{ id: string }>, res: Response) {
    const id = req.params.id;
    await AlunoService.delete(id);
    res.redirect("/alunos");
  }
}
