import mongoose from "mongoose";

const MONGO_URI = 
  "mongodb+srv://vf_db_user:senhabemfacil@clusterfree.5qzdi5h.mongodb.net/"

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Conectado com sucesso!");
  } catch (err) {
    console.error("Erro ao conectar com o banco de dados", err);
  }
};
