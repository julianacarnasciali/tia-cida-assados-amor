import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, MessageCircle, Navigation, Star } from "lucide-react";
import heroFrango from "@/assets/hero-frango.jpg";
import cardapioFrango from "@/assets/cardapio-frango.jpg";
import cardapioCostela from "@/assets/cardapio-costela.jpg";
import cardapioCoxa from "@/assets/cardapio-coxa.jpg";
import cardapioLinguica from "@/assets/cardapio-linguica.jpg";
import acompFarofa from "@/assets/acompanha-farofa.jpg";
import acompRisoto from "@/assets/acompanha-risoto.jpg";
import acompBatatinhas from "@/assets/acompanha-batatinhas.jpg";
import acompMaionese from "@/assets/acompanha-maionese.jpg";
import comboFamilia from "@/assets/combo-familia.jpg";
import logoPrincipal from "@/assets/logo-principal.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Melhor Frango Assado em Curitiba | Assados Tia Cida" },
      { name: "description", content: "Frango assado, costela e combos feitos com receita de família. Reserve pelo WhatsApp — entregamos em Curitiba. Poucas unidades por semana!" },
      { property: "og:title", content: "Melhor Frango Assado em Curitiba | Assados Tia Cida" },
      { property: "og:description", content: "Assados caseiros com farofa secreta da família. Reserve pelo WhatsApp antes que acabe!" },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["Restaurant", "LocalBusiness", "FoodEstablishment"],
          "@id": "https://assadostiacida.com.br/#restaurant",
          name: "Assados Tia Cida",
          alternateName: "Assados Tia Cida Lindoia",
          description:
            "Assados caseiros de domingo com receita de família em Curitiba. Frango assado, costela, coxa com sobrecoxa e linguiça toscana artesanal, com a famosa farofa secreta da Tia Cida.",
          slogan: "O melhor frango assado de Curitiba — feito com receita de família",
          url: "/",
          logo: "/src/assets/logo-principal.jpg",
          image: [
            "/src/assets/hero-frango.jpg",
            "/src/assets/combo-familia.jpg",
            "/src/assets/cardapio-frango.jpg",
          ],
          telephone: "+5541991118230",
          email: "contato@assadostiacida.com.br",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rua Roberto Koch, 418",
            addressLocality: "Curitiba",
            addressRegion: "PR",
            postalCode: "82120-160",
            addressCountry: "BR",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: -25.4060,
            longitude: -49.3100,
          },
          areaServed: [
            { "@type": "City", name: "Curitiba" },
            { "@type": "AdministrativeArea", name: "Região Metropolitana de Curitiba" },
          ],
          sameAs: [
            "https://instagram.com/assadostiacida",
            "https://www.ifood.com.br/delivery/curitiba-pr/assados-tia-cida-lindoia/64e53525-279e-425a-8d62-d6d599e4c55c",
          ],
          priceRange: "$$",
          currenciesAccepted: "BRL",
          paymentAccepted: "Cash, Credit Card, Debit Card, Pix",
          servesCuisine: ["Brasileira", "Caseira", "Assados"],
          acceptsReservations: "True",
          hasMap: "https://maps.google.com/?q=Rua+Roberto+Koch+418+Curitiba+PR",
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Sunday",
              opens: "09:00",
              closes: "15:00",
            },
          ],
          potentialAction: {
            "@type": "OrderAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate:
                "https://www.ifood.com.br/delivery/curitiba-pr/assados-tia-cida-lindoia/64e53525-279e-425a-8d62-d6d599e4c55c",
              inLanguage: "pt-BR",
              actionPlatform: [
                "http://schema.org/DesktopWebPlatform",
                "http://schema.org/MobileWebPlatform",
              ],
            },
            deliveryMethod: ["http://purl.org/goodrelations/v1#DeliveryModeOwnFleet"],
          },
          hasMenu: {
            "@type": "Menu",
            name: "Cardápio Assados Tia Cida",
            hasMenuSection: [
              {
                "@type": "MenuSection",
                name: "Assados",
                hasMenuItem: [
                  { "@type": "MenuItem", name: "Frango Assado Inteiro", description: "Frango assado dourado, suculento e temperado com ervas frescas." },
                  { "@type": "MenuItem", name: "Costela Assada", description: "Costela caramelizada, macia e caindo do osso." },
                  { "@type": "MenuItem", name: "Coxa com Sobrecoxa", description: "Coxa e sobrecoxa assadas, douradas e suculentas." },
                  { "@type": "MenuItem", name: "Linguiça Toscana Artesanal", description: "Linguiça artesanal grelhada no ponto certo." },
                ],
              },
              {
                "@type": "MenuSection",
                name: "Acompanhamentos",
                hasMenuItem: [
                  { "@type": "MenuItem", name: "Farofa Secreta da Tia Cida" },
                  { "@type": "MenuItem", name: "Risoto" },
                  { "@type": "MenuItem", name: "Batatinhas Assadas" },
                  { "@type": "MenuItem", name: "Maionese da Casa" },
                ],
              },
            ],
          },
        }),
      },
    ],
  }),
});

const WHATSAPP_URL =
  "https://wa.me/5541991118230?text=Ol%C3%A1!%20Tudo%20bem%3F%20Vi%20o%20site%20da%20Assados%20Tia%20Cida%20e%20quero%20fazer%20um%20pedido%20para%20o%20domingo.%20";
const IFOOD_URL =
  "https://www.ifood.com.br/delivery/curitiba-pr/assados-tia-cida-lindoia/64e53525-279e-425a-8d62-d6d599e4c55c?utm_medium=share";
const INSTAGRAM_URL = "https://instagram.com/assadostiacida";

function BtnPrimary({
  href,
  to,
  children,
  className = "",
}: {
  href?: string;
  to?: "/cardapio";
  children: React.ReactNode;
  className?: string;
}) {
  const cls =
    "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-bold text-primary-foreground shadow-lg shadow-primary/30 transition hover:scale-[1.02] hover:bg-primary/90 sm:px-8 sm:py-4 sm:text-lg " +
    className;

  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
    </a>
  );
}

function BtnGhost({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        "inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary bg-transparent px-6 py-3 text-base font-bold text-primary transition hover:bg-primary hover:text-primary-foreground sm:px-8 sm:py-4 sm:text-lg " +
        className
      }
    >
      {children}
    </a>
  );
}

function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold text-[var(--mustard)] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-foreground/80 sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}

function Index() {
  const cardapio = [
    {
      img: cardapioFrango,
      nome: "Frango Assado",
      alt: "Frango assado dourado e suculento do Assados Tia Cida em Curitiba, temperado com ervas frescas",
      unidade: "unidade",
      desc: "Frango assado douradinho, temperado com ervas frescas. Acompanha FAROFA SECRETA DA FAMÍLIA — grátis!",
    },
    {
      img: cardapioCostela,
      nome: "Costela Assada",
      alt: "Costela assada caramelizada e caindo do osso do Assados Tia Cida em Curitiba",
      unidade: "kg",
      desc: "Costela assada no ponto, caramelizada, caindo do osso.",
    },
    {
      img: cardapioCoxa,
      nome: "Coxa com Sobrecoxa",
      alt: "Coxa com sobrecoxa suculenta assada do Assados Tia Cida em Curitiba",
      unidade: "unidade",
      desc: "Coxa com sobrecoxa suculenta, assada até dourar com ervas.",
    },
    {
      img: cardapioLinguica,
      nome: "Espeto de Linguiça Toscana",
      alt: "Espeto de linguiça toscana artesanal na grelha do Assados Tia Cida em Curitiba",
      unidade: "3 unidades",
      desc: "Linguiça toscana artesanal na grelha. Sabor de churrasco de domingo.",
    },
  ];

  const acomp = [
    { img: acompFarofa, nome: "Farofa Especial", alt: "Farofa especial secreta da família do Assados Tia Cida em Curitiba", desc: "A famosa farofa da Tia Cida. Receita secreta da família!" },
    { img: acompRisoto, nome: "Risoto de Frango", alt: "Risoto cremoso de frango do Assados Tia Cida em Curitiba", desc: "Risoto cremoso com frango desfiado, ervilha e milho." },
    { img: acompBatatinhas, nome: "Mini Batatinhas Assadas", alt: "Mini batatinhas assadas douradas com alecrim do Assados Tia Cida em Curitiba", desc: "Batatinhas com casca, douradas no forno com alecrim." },
    { img: acompMaionese, nome: "Maionese de Batatas", alt: "Maionese de batatas caseira tradicional do Assados Tia Cida em Curitiba", desc: "Maionese caseira tradicional, batatas selecionadas." },
  ];

  const depoimentos = [
    {
      nome: "Adriana",
      texto:
        "O frango assado da Tia Cida é o melhor que já comi! A farofa então... minha nossa, é segredo de família mesmo. Já estou na terceira reserva seguida!",
    },
    {
      nome: "Roberto",
      texto:
        "Comprei o Combo Família no domingo passado e foi sucesso absoluto. A costela desmanchava. Chegou tudo certinho nas embalagens. Virei cliente!",
    },
    {
      nome: "Mariana",
      texto:
        "Descobri pelo Instagram e já virei fã. A maionese de batatas é igual da minha avó. Comida feita com amor, dá pra sentir no gosto. Super recomendo!",
    },
  ];

  return (
    <main className="overflow-x-hidden">
      {/* HERO */}
      <section className="relative isolate flex min-h-[92vh] items-center justify-center px-4 py-16 text-center">
        <Link
          to="/cardapio"
          className="absolute right-4 top-4 z-10 rounded-full border border-[var(--cream)]/40 bg-[#3a1d0c]/60 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--cream)] backdrop-blur transition hover:bg-[var(--cream)] hover:text-primary sm:text-sm"
        >
          Ver Cardápio
        </Link>
        <img
          src={heroFrango}
          alt="Frango assado dourado e suculento do Assados Tia Cida em Curitiba, temperado com ervas frescas em prato de barro"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          width={1400}
          height={780}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#3a1d0c]/85 via-[#3a1d0c]/60 to-[#3a1d0c]/85" />
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <img
            src={logoPrincipal}
            alt="Assados Tia Cida"
            className="mb-6 w-40 rounded-full border-4 border-[var(--cream)] shadow-2xl sm:w-52"
            width={208}
            height={208}
          />
          <h1 className="text-4xl font-extrabold leading-tight text-[var(--cream)] drop-shadow-lg sm:text-5xl md:text-6xl">
            Melhor Frango Assado em Curitiba <span className="text-[var(--gold)]">|</span> Assados Tia Cida
          </h1>
          <p className="mt-5 max-w-xl text-base text-[var(--cream)]/90 sm:text-lg">
            Assados caseiros feitos com receita de família. Poucas unidades por
            domingo — reserve antecipado e garanta a sua.
          </p>
          <div className="mt-8 flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <BtnPrimary href={WHATSAPP_URL}>🍗 Faça sua reserva pelo WhatsApp</BtnPrimary>
            <a
              href={IFOOD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[var(--cream)] bg-[var(--cream)]/10 px-6 py-3 text-base font-bold text-[var(--cream)] backdrop-blur transition hover:bg-[var(--cream)] hover:text-primary sm:px-8 sm:py-4 sm:text-lg"
            >
              📱 Pedir pelo iFood
            </a>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-foreground">
            ✓ Poucas unidades por semana
          </p>
        </div>
      </section>

      {/* NOSSA HISTÓRIA */}
      <section className="bg-[var(--earth)] px-4 py-20 text-[var(--cream)]">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[var(--mustard)]">
              Nossa História
            </p>
            <h2 className="text-3xl font-bold text-[var(--cream)] sm:text-4xl md:text-5xl">
              O Segredo da Farofa e a Tradição
            </h2>
          </div>
          <article className="space-y-6 text-[var(--cream)]/90 sm:text-lg">
            <p className="font-bold text-[var(--mustard)]">
              De geração em geração: O segredo por trás do nosso tempero
            </p>
            <p>
              Tudo começou na cozinha da nossa família, onde o domingo não era
              apenas um dia da semana, mas um ritual de afeto. A nossa Avó sempre
              acreditou que comida de verdade precisa de tempo, fogo baixo e,
              acima de tudo, carinho.
            </p>
            <p>
              Muita gente pergunta qual o segredo da nossa farofa crocante,
              considerada por muitos a melhor do mundo. A verdade é que ela
              nasceu de um improviso de tirar o fôlego! Há décadas, em um almoço
              de batizado, nossa avó percebeu na última hora que a farinha de
              mandioca e a de milho tinham acabado. Sem tempo para ir buscar
              mais, ela decidiu usar a criatividade com o que tinha na despensa
              da fazenda. O resultado foi uma surpresa tão maravilhosa e um
              sabor tão único que a receita original foi deixada de lado para
              sempre.
            </p>
            <p>
              Hoje, trazemos essa mesma comida de vó para a sua mesa. Não somos
              uma linha de produção industrial; somos uma cozinha artesanal que
              preserva o tempero caseiro e a dedicação em cada unidade
              produzida. Quando você reserva um assado conosco, está levando
              para casa três décadas de história e o verdadeiro sabor da
              tradição.
            </p>
          </article>

          {/* DESTAQUES DA TRADIÇÃO */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--mustard)]/20 bg-[var(--cream)]/10 p-6 backdrop-blur-sm transition hover:bg-[var(--cream)]/15">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--mustard)] text-lg font-bold text-[var(--earth)]">
                1
              </div>
              <h3 className="mb-2 text-xl font-bold text-[var(--mustard)]">
                O Improviso que Virou Legado
              </h3>
              <p className="text-sm leading-relaxed text-[var(--cream)]/85">
                A farofa secreta nasceu na última hora de um almoço de família,
                quando a avó teve que criar com o que tinha na despensa. O sabor
                foi tão inesquecível que virou receita oficial.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--mustard)]/20 bg-[var(--cream)]/10 p-6 backdrop-blur-sm transition hover:bg-[var(--cream)]/15">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--mustard)] text-lg font-bold text-[var(--earth)]">
                2
              </div>
              <h3 className="mb-2 text-xl font-bold text-[var(--mustard)]">
                Receita Secreta da Família
              </h3>
              <p className="text-sm leading-relaxed text-[var(--cream)]/85">
                Passada de geração em geração, o tempero artesanal e a farofa
                crocante seguem à risca os ensinamentos da nossa Avó, sem
                atalhos industriais.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--mustard)]/20 bg-[var(--cream)]/10 p-6 backdrop-blur-sm transition hover:bg-[var(--cream)]/15">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--mustard)] text-lg font-bold text-[var(--earth)]">
                3
              </div>
              <h3 className="mb-2 text-xl font-bold text-[var(--mustard)]">
                Cozinha Artesanal, Não Industrial
              </h3>
              <p className="text-sm leading-relaxed text-[var(--cream)]/85">
                Cada assado é preparado individualmente com fogo baixo, tempo e
                dedicação. Não usamos linha de produção: usamos paciência e
                carinho, como fazia a vó.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--mustard)]/20 bg-[var(--cream)]/10 p-6 backdrop-blur-sm transition hover:bg-[var(--cream)]/15">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--mustard)] text-lg font-bold text-[var(--earth)]">
                4
              </div>
              <h3 className="mb-2 text-xl font-bold text-[var(--mustard)]">
                Mais de 3 Décadas de Tradição
              </h3>
              <p className="text-sm leading-relaxed text-[var(--cream)]/85">
                Há mais de 30 anos levando o verdadeiro sabor da tradição para
                as mesas de Curitiba. Cada pedido carrega história, afeto e o
                tempero caseiro que só o tempo ensina.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CARDÁPIO */}
      <section id="cardapio" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="Cardápio"
            title="Nosso Cardápio"
            subtitle="Tudo feito com tempero artesanal, como comida de vó"
          />
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
            {cardapio.map((item) => (
              <article
                key={item.nome}
                className="group overflow-hidden rounded-2xl bg-card shadow-md ring-1 ring-border transition hover:shadow-xl"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-2xl font-bold text-[var(--mustard)]">{item.nome}</h3>
                    <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent">
                      {item.unidade}
                    </span>
                  </div>
                  <p className="mt-3 text-foreground/85">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACOMPANHAMENTOS */}
      <section className="bg-[var(--cream)]/60 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="À parte"
            title="Acompanhamentos"
            subtitle="Para deixar seu almoço ainda mais completo"
          />
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
            {acomp.map((a) => (
              <article
                key={a.nome}
                className="overflow-hidden rounded-2xl bg-card shadow-md ring-1 ring-border"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={a.img}
                    alt={a.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-[var(--mustard)]">{a.nome}</h3>
                  <p className="mt-1 text-sm text-foreground/80">{a.desc}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm italic text-foreground/70">
            Todos os produtos são entregues em embalagem para viagem.
          </p>
        </div>
      </section>

      {/* COMBOS */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="Destaque"
            title="💡 Economize com nossos Combos!"
            subtitle="Garanta a refeição completa sem sujar a cozinha!"
          />
          <div className="grid items-stretch gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src={comboFamilia}
                alt="Combo Família do Assados Tia Cida em Curitiba — mesa farta com frango assado, acompanhamentos e farofa secreta"
                loading="lazy"
                className="h-full max-h-[480px] w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-6">
              <article className="relative rounded-3xl bg-card p-6 shadow-md ring-1 ring-border sm:p-8">
                <span className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground shadow">
                  Economia
                </span>
                <h3 className="text-2xl font-bold text-[var(--mustard)] sm:text-3xl">
                  Combo Família Tia Cida
                </h3>
                <p className="mt-3 text-foreground/85">
                  Frango Assado + Maionese + Risoto e Farofa secreta inclusa. Tudo
                  pronto pra mesa.
                </p>
                <BtnPrimary href={WHATSAPP_URL} className="mt-5 w-full sm:w-auto">
                  Quero esse combo!
                </BtnPrimary>
              </article>

              <article className="relative rounded-3xl bg-card p-6 shadow-md ring-1 ring-border sm:p-8">
                <span className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground shadow">
                  Economia
                </span>
                <h3 className="text-2xl font-bold text-[var(--mustard)] sm:text-3xl">
                  Combo Churrasco de Domingo
                </h3>
                <p className="mt-3 text-foreground/85">
                  Costela Assada + 3 acompanhamentos. Pra quem quer caprichar
                  no almoço de domingo.
                </p>
                <BtnPrimary href={WHATSAPP_URL} className="mt-5 w-full sm:w-auto">
                  Quero esse combo!
                </BtnPrimary>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* DICAS PARA O ALMOÇO DE DOMINGO PERFEITO */}
      <section className="bg-[var(--cream)]/60 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="Guia prático"
            title="Dicas para o Almoço de Domingo Perfeito"
            subtitle="Planeje um almoço inesquecível e aproveite o melhor da nossa região"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <article className="rounded-2xl bg-card p-6 shadow-md ring-1 ring-border transition hover:shadow-xl">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                1
              </div>
              <h3 className="mb-2 text-xl font-bold text-[var(--mustard)]">
                Reserve com Antecedência
              </h3>
              <p className="text-sm leading-relaxed text-foreground/85">
                Trabalhamos com poucas unidades para manter o padrão de comida
                feita com carinho, por isso nossos assados esgotam rapidamente.
                Se você mora no Lindóia, Fanny, Guaíra ou Novo Mundo, recomendamos
                garantir sua reserva via WhatsApp até sábado à tarde.
              </p>
            </article>

            <article className="rounded-2xl bg-card p-6 shadow-md ring-1 ring-border transition hover:shadow-xl">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                2
              </div>
              <h3 className="mb-2 text-xl font-bold text-[var(--mustard)]">
                O Acompanhamento que Não Pode Faltar
              </h3>
              <p className="text-sm leading-relaxed text-foreground/85">
                Nosso frango assado é o par perfeito para uma maionese caseira
                bem gelada. Mas, se a sua escolha for a costela que desmancha, é
                obrigatório pedir uma porção extra da nossa farofa secreta —
                aquela que nasceu do improviso da vovó e conquistou o mundo.
              </p>
            </article>

            <article className="rounded-2xl bg-card p-6 shadow-md ring-1 ring-border transition hover:shadow-xl">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                3
              </div>
              <h3 className="mb-2 text-xl font-bold text-[var(--mustard)]">
                Retirada e Delivery Local
              </h3>
              <p className="text-sm leading-relaxed text-foreground/85">
                Para quem busca frango assado perto de casa na região do Hauer,
                Portão ou Xaxim, oferecemos um sistema de retirada rápida. Isso
                garante que sua refeição chegue à mesa com aquele aroma irresistível
                de tempero de família.
              </p>
            </article>

            <article className="rounded-2xl bg-card p-6 shadow-md ring-1 ring-border transition hover:shadow-xl">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                4
              </div>
              <h3 className="mb-2 text-xl font-bold text-[var(--mustard)]">
                Preserve a Suculência
              </h3>
              <p className="text-sm leading-relaxed text-foreground/85">
                Se não for consumir o assado imediatamente, mantenha-o fechado na
                embalagem térmica. Isso preserva o calor e a textura, garantindo
                que a experiência de um almoço tradicional seja completa, não
                importa em qual bairro você esteja.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-[var(--earth)] px-4 py-20 text-[var(--cream)]">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[var(--mustard)]">
              Simples assim
            </p>
            <h2 className="text-3xl font-bold text-[var(--cream)] sm:text-4xl md:text-5xl">
              Como funciona
            </h2>
            <p className="mt-3 text-[var(--cream)]/80">
              Escolha, reserve, retire no domingo ou faça seu pedido pelo iFood.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { e: "🍗", t: "Escolha", d: "Navegue pelo cardápio e escolha seus pratos" },
              { e: "📱", t: "Reserve", d: "Envie uma mensagem no WhatsApp ou peça pelo iFood" },
              { e: "🏠", t: "Retire no domingo", d: "Passe na loja e pegue tudo fresquinho" },
            ].map((s, i) => (
              <div
                key={s.t}
                className="rounded-2xl border border-[var(--cream)]/15 bg-[var(--cream)]/5 p-6 text-center backdrop-blur"
              >
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl">
                  {s.e}
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--mustard)]">
                  Passo {i + 1}
                </p>
                <h3 className="mt-1 text-xl font-bold text-[var(--cream)]">{s.t}</h3>
                <p className="mt-2 text-sm text-[var(--cream)]/80">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POUCAS UNIDADES */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl border-2 border-dashed border-accent bg-card p-8 text-center sm:p-12">
          <p className="text-sm font-bold uppercase tracking-widest text-accent">
            Atenção
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[var(--mustard)] sm:text-3xl">
            Poucas unidades por domingo
          </h2>
          <p className="mt-4 text-foreground/85 sm:text-lg">
            Produzimos poucas unidades por domingo. Cada pedido é feito com
            cuidado artesanal, por isso as reservas são essenciais.{" "}
            <strong>Não deixe para última hora!</strong>
          </p>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="bg-[var(--cream)]/60 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle eyebrow="Depoimentos" title="Quem já provou, recomenda" />
          <div className="grid gap-6 md:grid-cols-3">
            {depoimentos.map((d) => (
              <article
                key={d.nome}
                className="flex flex-col rounded-2xl bg-card p-6 shadow-md ring-1 ring-border"
              >
                <div className="mb-3 flex gap-0.5 text-[var(--mustard)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="flex-1 italic text-foreground/85">"{d.texto}"</p>
                <p className="mt-4 font-bold text-[var(--mustard)]">— {d.nome}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="px-4 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[auto_1fr]">
          <img
            src={logoPrincipal}
            alt="Assados Tia Cida"
            className="mx-auto w-48 rounded-full shadow-xl ring-4 ring-accent/30 sm:w-60"
          />
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-accent">
              Sobre a Tia Cida
            </p>
            <h2 className="text-3xl font-bold text-[var(--mustard)] sm:text-4xl">
              Receita que passou de geração em geração
            </h2>
            <p className="mt-4 text-foreground/85 sm:text-lg">
              Tudo começou com a receita de farofa que passou de geração em
              geração. Cada frango é temperado à mão, cada acompanhamento é
              preparado com carinho. Aqui não tem industrializado — tem comida
              de verdade, em poucas unidades, pra você e sua família.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <SectionTitle
            eyebrow="Tire suas dúvidas"
            title="Perguntas Frequentes"
          />
          <div className="space-y-6">
            <article className="border-b border-[var(--mustard)]/15 pb-6">
              <h3 className="text-xl font-bold text-[var(--mustard)]">
                Quais bairros vocês atendem?
              </h3>
              <p className="mt-2 text-foreground/85">
                Atendemos o <strong>Lindóia</strong> e região, abrangendo bairros
                como <strong>Fanny, Guaíra, Hauer, Novo Mundo, Portão, Xaxim,
                Capão Raso e Água Verde</strong>. Se você busca o melhor
                <strong> frango assado perto de mim</strong> nestas localidades,
                a Tia Cida é a sua melhor escolha.
              </p>
            </article>

            <article className="border-b border-[var(--mustard)]/15 pb-6">
              <h3 className="text-xl font-bold text-[var(--mustard)]">
                Como funcionam as reservas?
              </h3>
              <p className="mt-2 text-foreground/85">
                Para garantir o padrão de <strong>comida feita com carinho</strong>{" "}
                e a máxima suculência, trabalhamos com <strong>poucas unidades</strong>.
                Recomendamos que sua reserva seja feita via WhatsApp até sábado às 18h.
              </p>
            </article>

            <article className="border-b border-[var(--mustard)]/15 pb-6">
              <h3 className="text-xl font-bold text-[var(--mustard)]">
                A comida chega quentinha?
              </h3>
              <p className="mt-2 text-foreground/85">
                Sim! Utilizamos embalagens térmicas especiais que preservam o{" "}
                <strong>tempero caseiro</strong> e o calor do assado. Seja para
                retirada ou delivery na região do <strong>Hauer ou Portão</strong>,
                sua refeição chega pronta para servir.
              </p>
            </article>

            <article className="border-b border-[var(--mustard)]/15 pb-6">
              <h3 className="text-xl font-bold text-[var(--mustard)]">
                Qual o segredo da farofa?
              </h3>
              <p className="mt-2 text-foreground/85">
                Nossa famosa farofa nasceu de um improviso da vovó e hoje é
                considerada a melhor da região. É o acompanhamento indispensável
                para quem não abre mão de um <strong>almoço de domingo tradicional</strong>.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* RESERVA / CONTATO */}
      <section className="bg-[var(--earth)] px-4 py-20 text-[var(--cream)]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-[var(--mustard)] sm:text-5xl">
            Faça sua reserva
          </h2>
          <p className="mt-4 text-[var(--cream)]/85 sm:text-lg">
            Garanta o seu domingo. Receita de família, em poucas unidades.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <BtnPrimary href={WHATSAPP_URL}>🍗 Reservar agora pelo WhatsApp</BtnPrimary>
            <a
              href={IFOOD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[var(--cream)] px-6 py-3 text-base font-bold text-[var(--cream)] transition hover:bg-[var(--cream)] hover:text-primary sm:px-8 sm:py-4 sm:text-lg"
            >
              📱 Pedir no iFood
            </a>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-[var(--cream)]/90 hover:text-[var(--mustard)]"
          >
            <Instagram className="h-5 w-5" />
            <span>📸 Siga no Instagram: @assadostiacida</span>
          </a>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#3a1d0c] px-4 py-12 text-[var(--cream)]/80">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
          <img
            src={logoPrincipal}
            alt="Assados Tia Cida"
            className="w-24 rounded-full opacity-90 grayscale"
            style={{ filter: "grayscale(1) brightness(1.1) contrast(0.9)" }}
          />
          <p className="font-serif text-lg text-[var(--cream)]">
            Assados Tia Cida — Comida caseira feita com amor
          </p>
          <p className="text-sm">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--mustard)]"
            >
              Instagram: @assadostiacida
            </a>
            {"  |  "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--mustard)]"
            >
              WhatsApp: (41) 99111-8230
            </a>
          </p>
          <p className="flex items-center justify-center gap-1 text-sm">
            <MapPin className="h-4 w-4 text-[var(--mustard)]" />
            <a
              href="https://maps.google.com/?q=Rua+Roberto+Koch,+418,+Lindóia,+Curitiba+-+PR"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--mustard)]"
            >
              Rua Roberto Koch, 418 — Lindóia, Curitiba/PR
            </a>
          </p>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Rua+Roberto+Koch,+418,+Lindóia,+Curitiba+-+PR"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-2 rounded-full border border-[var(--mustard)] px-4 py-1.5 text-sm font-semibold text-[var(--mustard)] transition hover:bg-[var(--mustard)] hover:text-[#3a1d0c]"
          >
            <Navigation className="h-4 w-4" />
            Como chegar
          </a>
          <p className="text-xs uppercase tracking-widest text-[var(--mustard)]">
            Poucas unidades por domingo
          </p>
        </div>
      </footer>

      {/* WhatsApp flutuante */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-black/30 transition hover:scale-110 sm:h-16 sm:w-16"
      >
        <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8" />
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-40" />
      </a>
    </main>
  );
}
