export type OrigemPedido = {
  canal: string;
  rede: string;
  origem: string;
  meio: string;
  campanha: string;
};

const SEM_ORIGEM: OrigemPedido = {
  canal: "Direto ou não identificado",
  rede: "",
  origem: "",
  meio: "",
  campanha: "",
};
const CHAVE_SESSAO = "tia-cida:origem-pedido:v1";

function etiqueta(valor: string | null) {
  // UTMs da loja são identificadores curtos, nunca URLs, telefones ou e-mails.
  return valor?.toLowerCase().trim().match(/^[a-z0-9_-]{1,80}$/)?.[0] ?? "";
}

function redeDaOrigem(origem: string) {
  if (/^(instagram|insta|ig)([._-]|$)/.test(origem)) return "Instagram";
  if (/^(facebook|fb)([._-]|$)/.test(origem)) return "Facebook";
  if (/^meta([._-]|$)/.test(origem)) return "Meta";
  if (/^google([._-]|$)/.test(origem)) return "Google";
  if (/^tiktok([._-]|$)/.test(origem)) return "TikTok";
  if (/^whatsapp([._-]|$)/.test(origem)) return "WhatsApp";
  return "";
}

export function identificarOrigem(endereco: string, referencia: string): OrigemPedido {
  const pagina = new URL(endereco);
  const p = pagina.searchParams;
  const googleAds = ["gclid", "gbraid", "wbraid"].some((id) => p.get(id));
  const origem = etiqueta(p.get("utm_source"));
  const meio = etiqueta(p.get("utm_medium"));
  const campanha = etiqueta(p.get("utm_campaign"));

  if (googleAds) return { canal: "Anúncio", rede: "Google", origem: "google", meio: "cpc", campanha };
  if (origem || meio || campanha) {
    const rede = redeDaOrigem(origem);
    const pago = /^(cpc|ppc|cpm|cpa|paid|paid_search|paid_social|paid-search|paid-social|ads)(_|-|$)/.test(meio);
    const canal = pago
      ? "Anúncio"
      : meio === "organic" ? "Orgânico" : "Link identificado";
    return { canal, rede, origem, meio, campanha };
  }

  if (!referencia) return SEM_ORIGEM;

  try {
    const host = new URL(referencia).hostname;
    const mesmoSite = host === pagina.hostname || host === "assadostiacida.com.br" ||
      host.endsWith(".assadostiacida.com.br");
    if (mesmoSite) return SEM_ORIGEM;
    const dominio = host.replace(/^(www|l|m|lm)\./, "");
    const rede = redeDaOrigem(dominio);
    if (rede === "Google") {
      return { ...SEM_ORIGEM, canal: "Google (sem marca de anúncio)", rede, origem: "google" };
    }
    if (rede) return { ...SEM_ORIGEM, canal: "Referência de rede", rede, origem: rede.toLowerCase() };
    return { ...SEM_ORIGEM, canal: "Indicação de outro site" };
  } catch {
    return SEM_ORIGEM;
  }
}

export function origemDaSessao() {
  const atual = identificarOrigem(window.location.href, document.referrer);
  try {
    if (atual !== SEM_ORIGEM) {
      window.sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify(atual));
      return atual;
    }
    const anterior = window.sessionStorage.getItem(CHAVE_SESSAO);
    return anterior ? JSON.parse(anterior) as OrigemPedido : atual;
  } catch {
    return atual;
  }
}
