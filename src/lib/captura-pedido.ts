import { z } from "zod";

const etiqueta = z.string().max(80).regex(/^[a-z0-9_-]*$/);

const pedido = z.object({
  id: z.string().uuid(),
  cliente: z.string().trim().min(1).max(100),
  whatsapp: z.string().regex(/^\d{10,13}$/),
  ocasiao: z.enum(["natal", "ano-novo"]),
  itens: z.string().trim().min(1).max(7000),
  valor: z.number().finite().nonnegative().max(100000),
  origem: z.object({
    canal: z.enum([
      "Anúncio",
      "Orgânico",
      "Google (sem marca de anúncio)",
      "Referência de rede",
      "Link identificado",
      "Indicação de outro site",
      "Direto ou não identificado",
    ]),
    rede: z.enum(["", "Google", "Instagram", "Facebook", "Meta", "TikTok", "WhatsApp"]),
    origem: etiqueta,
    meio: etiqueta,
    campanha: etiqueta,
  }),
});

export async function receberPedido(request: Request): Promise<Response> {
  const responder = (ok: boolean, status: number) =>
    Response.json({ ok }, { status, headers: { "cache-control": "no-store" } });

  if (request.method !== "POST") return responder(false, 405);
  if (request.headers.get("origin") !== new URL(request.url).origin) return responder(false, 403);

  const destino = process.env.PEDIDOS_PLANILHA_URL;
  const segredo = process.env.PEDIDOS_PLANILHA_SEGREDO;
  if (!destino || !segredo || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(destino)) {
    return responder(false, 503);
  }

  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return responder(false, 415);
  }

  try {
    const tamanhoMaximo = 16000;
    if (Number(request.headers.get("content-length")) > tamanhoMaximo) {
      return responder(false, 413);
    }
    const corpo = await request.text();
    if (corpo.length > tamanhoMaximo) return responder(false, 413);
    const validado = pedido.safeParse(JSON.parse(corpo));
    if (!validado.success) return responder(false, 400);

    const resposta = await fetch(destino, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ segredo, pedido: validado.data }),
      signal: AbortSignal.timeout(6500),
    });
    if (!resposta.ok) return responder(false, 502);
    const confirmacao = await resposta.json() as { ok?: boolean };
    return confirmacao.ok === true ? responder(true, 200) : responder(false, 502);
  } catch {
    return responder(false, 502);
  }
}
