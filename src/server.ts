import "dotenv/config";
import express from "express";
import cors from "cors";
import { router } from "./routes";
import connectMongoDB from "./Database";

const app = express();
app.use(express.json());
app.use(cors());

// Garante a conexão com o MongoDB antes de processar as rotas na Vercel
app.use(async (req, res, next) => {
  await connectMongoDB();
  next();
});

app.use(router);

// Roda o servidor localmente, mas não na Vercel
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3333;
  app.listen(PORT, () => {
    console.log(`Server rodando na porta ${PORT}`);
  });
}

export default app;
