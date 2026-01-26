import mongoose, { Schema, Document } from "mongoose";

export interface IAluno extends Document {
  nome: string;
  idade: number;
  ra: string;
  cpf: string;
  createdAt: Date;
  updatedAt: Date;
}

const AlunoSchema = new Schema<IAluno>({
  nome: { type: String, required: true },
  idade: { type: Number, required: true },
  ra: { type: String, required: true },
  cpf: { type: String, required: true },
  createdAt: { type: Date },
  updatedAt: { type: Date }
});

export default mongoose.model<IAluno>("Aluno", AlunoSchema);
