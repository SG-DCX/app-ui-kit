import { createFileRoute } from "@tanstack/react-router";
import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { RAAM_INSTRUCTIONS, validateAuditInput } from "@/lib/raam-audit";

export const Route = createFileRoute("/api/audit-raam")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json().catch(() => null)) as { input?: unknown } | null;
        const error = validateAuditInput(body?.input);
        if (error) return Response.json({ error }, { status: 400 });
        const input = body!.input as string;
        let stream;
        try {
          stream = await streamResponse({
            model: "openai/gpt-6.1-sol",
            instructions: RAAM_INSTRUCTIONS,
            input: `Composant à auditer :\n\n${input}`,
          });
        } catch (e) {
          const status = e instanceof GatewayError && e.httpStatus === 402 ? 402 : e instanceof GatewayError && e.httpStatus === 429 ? 429 : 502;
          const message = status === 402 ? "Crédits IA épuisés : rechargez l'espace de travail." : status === 429 ? "Trop de demandes en ce moment : réessayez dans un instant." : "L'analyse n'a pas pu démarrer. Réessayez.";
          console.error("audit-raam", e);
          return Response.json({ error: message }, { status });
        }
        const encoder = new TextEncoder();
        const body2 = new ReadableStream({
          async start(controller) {
            try {
              for await (const event of stream) {
                if (event.type === "response.output_text.delta") controller.enqueue(encoder.encode(event.delta));
              }
            } catch (e) {
              console.error("audit-raam stream", e);
              controller.enqueue(encoder.encode("\n\n⚠ L'analyse s'est interrompue. Relancez-la."));
            }
            controller.close();
          },
        });
        return new Response(body2, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
      },
    },
  },
});
