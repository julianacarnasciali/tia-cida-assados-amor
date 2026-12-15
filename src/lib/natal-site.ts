import shareAsset from "@/assets/natal-compartilhar.jpg.asset.json";

/** Subdomínio próprio da campanha: nele a landing de Natal ocupa a raiz "/". */
export const NATAL_HOST = "natal.assadostiacida.com.br";
export const SITE_PRINCIPAL = "https://assadostiacida.com.br";

export const isNatalHost = (hostname: string) =>
  hostname.trim().toLowerCase() === NATAL_HOST;

const TITULO = "Ceias de fim de ano em Curitiba | Assados Tia Cida";
const DESCRICAO =
  "Ceias de Natal e Ano Novo por encomenda. Natal: peça até 22/12, retirada em 24/12. Ano Novo: peça até 29/12, retirada em 31/12. Produção artesanal limitada.";
const DESCRICAO_SOCIAL =
  "A ceia da família, com o carinho de sempre. Monte seu pedido de Natal ou Ano Novo e envie pelo WhatsApp.";

/** Metadados da campanha; `url` é o endereço público da página que os exibe. */
export function natalHead(url: string) {
  const imagem = `${SITE_PRINCIPAL}${shareAsset.url}`;
  return {
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRICAO },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRICAO_SOCIAL },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "Assados Tia Cida" },
      { property: "og:image", content: imagem },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "Frango assado dourado com risoto, maionese e farofa da Assados Tia Cida",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITULO },
      { name: "twitter:description", content: DESCRICAO_SOCIAL },
      { name: "twitter:image", content: imagem },
    ],
    links: [
      { rel: "canonical", href: url },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Menu",
          name: "Ceias de fim de ano — Assados Tia Cida",
          description:
            "Combos e itens avulsos para as ceias de Natal e Ano Novo, apenas para retirada na loja.",
          inLanguage: "pt-BR",
          url,
          hasMenuSection: [
            {
              "@type": "MenuSection",
              name: "Combos de Ceia",
              hasMenuItem: [
                {
                  "@type": "MenuItem",
                  name: "Combo Individual",
                  description:
                    "1 coxa com sobrecoxa assada, 1 arroz individual à escolha, 1 maionese de batata 250 g, 1 farofinha 100 g e 1 sobremesa individual.",
                  offers: {
                    "@type": "Offer",
                    price: "46.90",
                    priceCurrency: "BRL",
                  },
                },
                {
                  "@type": "MenuItem",
                  name: "Combo Econômico Família",
                  description:
                    "Serve 4 a 6: frango assado recheado com farofa, 2 arrozes grandes, maionese de batata grande, 2 batatas assadas grandes, 4 farofinhas e 2 sobremesas grandes.",
                  offers: {
                    "@type": "Offer",
                    price: "199.90",
                    priceCurrency: "BRL",
                  },
                },
                {
                  "@type": "MenuItem",
                  name: "Combo Ceia Completa",
                  description:
                    "Serve em média 8: frango assado recheado com farofa, 1 carne à escolha, 3 porções grandes de arroz, 2 porções grandes de maionese de batata, 2 porções de batata assada, 4 farofinhas e 2 sobremesas grandes.",
                  offers: {
                    "@type": "Offer",
                    price: "349.90",
                    priceCurrency: "BRL",
                  },
                },
              ],
            },
          ],
        }),
      },
    ],
  };
}
