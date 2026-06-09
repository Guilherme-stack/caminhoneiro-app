import type { Request, Response } from "express";

export class WebhookController {
  // Meta chama esse endpoint para verificar que o servidor é seu
  verificar(req: Request, res: Response) {
    const VERIFY_TOKEN = process.env.WEBHOOK_VERIFY_TOKEN;

    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      console.log("Webhook verificado com sucesso");
      return res.status(200).send(challenge);
    }

    return res.status(403).json({ error: "Token inválido" });
  }

  // Meta chama esse endpoint quando alguém manda mensagem
  receber(req: Request, res: Response) {
    const body = JSON.parse(req.body.toString());

    console.log("Webhook recebido:", JSON.stringify(body, null, 2));

    // Meta exige que você responda 200 imediatamente
    // senão ela fica tentando reenviar
    return res.status(200).send("OK");
  }
}
