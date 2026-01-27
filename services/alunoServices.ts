import { prisma } from "../db/prisma";

export class AlunoService {
  static create(data: any) {
    return prisma.aluno.create({
      data: {
        nome: data.nome,
        idade: Number(data.idade), 
        ra: data.ra,
        cpf: data.cpf,
      },
    });
  }



  static findAll() {
    return prisma.aluno.findMany();
  }

  static findById(id: string) {
    return prisma.aluno.findUnique({ where: { id } });
  }

  static update(id: string, data: any) {
    return prisma.aluno.update({
     where: { id },
     data: {
       nome: data.nome,
        idade: Number(data.idade), 
       ra: data.ra,
        cpf: data.cpf,
     },
   });
  }



  static delete(id: string) {
    return prisma.aluno.delete({ where: { id } });
  }
}
