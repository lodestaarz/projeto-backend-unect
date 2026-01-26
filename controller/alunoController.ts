import { Request, Response } from "express";
import Aluno from "../models/Aluno";
import dayjs from "dayjs";

export default class AlunoController {
  static async index(req: Request, res: Response) {
    const alunos = await Aluno.find().lean();
    res.render("alunos/all", { alunos });
  }

  static createForm(req: Request, res: Response) {
    res.render("alunos/create");
  }

  static async create(req: Request, res: Response) {
    await Aluno.create({
      ...req.body,
      createdAt: dayjs().toDate(),
      updatedAt: dayjs().toDate(),
    }); 

    res.redirect("/alunos");
  }

  static async editForm(req: Request, res: Response) {
    const aluno = await Aluno.findById(req.params.id).lean();
    res.render("alunos/edit", { aluno });
  }

  static async update(req: Request, res: Response) {
    await Aluno.findByIdAndUpdate(
      req.params.id,{
        ...req.body,
        updatedAt: dayjs().toDate(),
     }
    );

    res.redirect("/alunos");
  }

  static async delete(req: Request, res: Response) {
    await Aluno.findByIdAndDelete(req.params.id);
    res.redirect("/alunos");
  }

}

