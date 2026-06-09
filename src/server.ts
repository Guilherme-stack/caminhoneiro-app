import express from "express";
import { webhookRouter } from "./routes/webhook.routes.ts";

const app = express();

// A Meta manda o webhook como raw body — precisa antes do express.json()
app.use("/webhook", express.raw({ type: "application/json" }));

app.use(express.json());

app.use("/webhook", webhookRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
