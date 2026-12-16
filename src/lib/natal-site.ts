import shareImage from "@/assets/hero-frango.jpg";
import logo from "@/assets/logo-principal.jpg";

/** Subdomínio próprio da campanha: nele a landing de Natal ocupa a raiz "/". */
export const NATAL_HOST = "natal.assadostiacida.com.br";
export const SITE_PRINCIPAL = "https://assadostiacida.com.br";

export const isNatalHost = (hostname: string) =>
  hostname.trim().toLowerCase() === NATAL_HOST;

export const CEIA_CANONICAL = `${SITE_PRINCIPAL}/`;

const TITULO = "Ceias de Natal e Ano Novo 2026 em Curitiba | Assados Tia Cida";
const DESCRICAO =
  "Encomende sua ceia de Natal ou Ano Novo com frango assado, acompanhamentos e sobremesas. Retirada no Lindóia, em Curitiba, nos dias 24 e 31/12.";
const DESCRICAO_SOCIAL =
  "A ceia da família, com o carinho de sempre. Monte seu pedido de Natal ou Ano Novo e envie pelo WhatsApp.";

/** Metadados da campanha; `url` é o endereço público da página que os exibe. */
export function natalHead(url: string) {
  const imagem = new URL(shareImage, SITE_PRINCIPAL).href;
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
      { property: "og:image:width", content: "1392" },
      { property: "og:image:height", content: "752" },
      {
        property: "og:image:alt",
        content:
          "Frango assado dourado da Assados Tia Cida",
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
          "@type": "Restaurant",
          "@id": `${SITE_PRINCIPAL}/#restaurant`,
          name: "Assados Tia Cida",
          url: `${SITE_PRINCIPAL}/`,
          image: imagem,
          logo: new URL(logo, SITE_PRINCIPAL).href,
          telephone: "+55 41 99111-8230",
          servesCuisine: "Brasileira",
          hasMenu: { "@id": `${url}#menu-ceias` },
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rua Roberto Koch, 418, Lindóia",
            addressLocality: "Curitiba",
            addressRegion: "PR",
            addressCountry: "BR",
          },
          sameAs: ["https://www.instagram.com/assadostiacida/"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Menu",
          "@id": `${url}#menu-ceias`,
          name: "Ceias de fim de ano — Assados Tia Cida",
          description:
            "Combos e itens avulsos para as ceias de Natal e Ano Novo, apenas para retirada na loja.",
          inLanguage: "pt-BR",
          url: `${url}#cardapio`,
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
