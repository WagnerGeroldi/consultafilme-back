import "dotenv/config";
import dns from "node:dns";
import mongoose from "mongoose";

// Usa DNS externo apenas no ambiente local (na Vercel o DNS já resolve o Atlas)
if (process.env.NODE_ENV !== "production") {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

const mongoUrl = process.env.MONGOURL;

if (!mongoUrl) {
  throw new Error("A variável de ambiente MONGOURL não está definida.");
}

const connectMongoDB = async (): Promise<void> => {
  // Se já estiver conectado ou conectando, reaproveita a conexão (essencial na Vercel)
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  try {
    await mongoose.connect(mongoUrl);
    console.log("Conectado ao MongoDB!");
  } catch (error) {
    console.error("Erro ao conectar ao MongoDB:", error);
    throw error; // Lança o erro sem derrubar o container serverless com process.exit(1)
  }
};

export default connectMongoDB;
