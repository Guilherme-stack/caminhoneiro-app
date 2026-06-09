import { Router } from "express";
import { WebhookController } from "../controllers/webhook.controller.ts";

const router = Router();
const webhookController = new WebhookController();

// Meta usa GET para verificar o webhook
router.get("/", webhookController.verificar);

// Meta usa POST para mandar mensagens recebidas
router.post("/", webhookController.receber);

export { router as webhookRouter };
