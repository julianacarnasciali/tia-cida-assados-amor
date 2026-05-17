import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, MapPin, MessageCircle, Navigation, Phone, Star } from "lucide-react";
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
import ifoodLogo from "@/assets/ifood-logo.png";
import logoPrincipal from "@/assets/logo-principal.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Assados Tia Cida — Reserve seu domingo 🍗" },
      { name: "description", content: "Assados caseiros de domingo com receita de família. Frango, costela, coxa e linguiça toscana artesanal. Reserve pelo WhatsApp — poucas unidades!" },
      { property: "og:title", content: "Assados Tia Cida — Reserve seu domingo 🍗" },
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
          "@type": "Restaurant",
          name: "Assados Tia Cida",
          description:
            "Assados caseiros de domingo com receita de família. Frango assado, costela, coxa com sobrecoxa e linguiça toscana artesanal.",
          url: "/",
          telephone: "+5541991118230",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rua Roberto Koch, 418",
            addressLocality: "Curitiba",
            addressRegion: "PR",
            addressCountry: "BR",
          },
          sameAs: ["https://instagram.com/assadostiacida"],
          priceRange: "$$",
          servesCuisine: "Brasileira",
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Sunday",
              opens: "09:00",
              closes: "15:00",
            },
          ],
        }),
      },
    ],
  }),
});

const WHATSAPP_URL =
  "https://wa.me/5541991118230?text=Ol%C3%A1!%20Tudo%20bem%3F%20Vi%20o%20site%20da%20Assados%20Tia%20Cida%20e%20quero%20fazer%20um%20pedido%20para%20o%20domingo.%20";
const IFOOD_URL = "LINK_DO_IFOOD_AQUI";
const INSTAGRAM_URL = "https://instagram.com/assadostiacida";

function BtnPrimary({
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
        "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-bold text-primary-foreground shadow-lg shadow-primary/30 transition hover:scale-[1.02] hover:bg-primary/90 sm:px-8 sm:py-4 sm:text-lg " +
        className
      }
    >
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
      unidade: "unidade",
      desc: "Frango assado douradinho, temperado com ervas frescas. Acompanha FAROFA SECRETA DA FAMÍLIA — grátis!",
    },
    {
      img: cardapioCostela,
      nome: "Costela Assada",
      unidade: "kg",
      desc: "Costela assada no ponto, caramelizada, caindo do osso.",
    },
    {
      img: cardapioCoxa,
      nome: "Coxa com Sobrecoxa",
      unidade: "unidade",
      desc: "Coxa com sobrecoxa suculenta, assada até dourar com ervas.",
    },
    {
      img: cardapioLinguica,
      nome: "Espeto de Linguiça Toscana",
      unidade: "3 unidades",
      desc: "Linguiça toscana artesanal na grelha. Sabor de churrasco de domingo.",
    },
  ];

  const acomp = [
    { img: acompFarofa, nome: "Farofa Especial", desc: "A famosa farofa da Tia Cida. Receita secreta da família!" },
    { img: acompRisoto, nome: "Risoto de Frango", desc: "Risoto cremoso com frango desfiado, ervilha e milho." },
    { img: acompBatatinhas, nome: "Mini Batatinhas Assadas", desc: "Batatinhas com casca, douradas no forno com alecrim." },
    { img: acompMaionese, nome: "Maionese de Batatas", desc: "Maionese caseira tradicional, batatas selecionadas." },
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
        <img
          src={heroFrango}
          alt="Frango assado dourado em prato de barro"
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
            Reserve seu domingo com a gente <span className="inline-block">🍗</span>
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
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[var(--cream)] bg-[var(--cream)]/10 px-4 py-2.5 backdrop-blur transition hover:bg-[var(--cream)] hover:text-primary sm:px-5 sm:py-3"
            >
              <img
                src={ifoodLogo}
                alt="iFood"
                className="h-7 w-auto sm:h-8"
                width={120}
                height={40}
              />
            </a>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-foreground">
            ✓ Poucas unidades por semana
          </p>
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
                    alt={item.nome}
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
                    alt={a.nome}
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
                alt="Combo Família — mesa farta"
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
                  Combo Família
                </h3>
                <p className="mt-3 text-foreground/85">
                  Frango Assado + 2 acompanhamentos + Farofa secreta inclusa +
                  Maionese. Tudo pronto pra mesa.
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
                  Combo Plus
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

      {/* PEDIR PELO IFOOD */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-accent">
              Delivery
            </p>
            <h2 className="text-3xl font-bold text-[var(--mustard)] sm:text-4xl md:text-5xl">
              Peça pelo iFood
            </h2>
            <p className="mt-3 text-base text-foreground/80 sm:text-lg">
              Receba os assados da Tia Cida no conforto da sua casa. Rápido, fácil e com entrega segura.
            </p>
          </div>

          <div className="grid items-center gap-8 md:grid-cols-2">
            {/* QR Code */}
            <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-[#EA1D2C]/30 bg-card p-8 text-center shadow-md">
              <p className="mb-4 text-sm font-bold uppercase tracking-widest text-foreground/60">
                Aponte a câmera do celular
              </p>
              <div className="rounded-2xl bg-white p-3 shadow-inner">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(IFOOD_URL)}`}
                  alt="QR Code para pedir pelo iFood"
                  className="h-48 w-48"
                  width={200}
                  height={200}
                />
              </div>
              <p className="mt-4 text-sm text-foreground/70">
                ou clique no botão ao lado
              </p>
            </div>

            {/* Botão + passos */}
            <div className="flex flex-col gap-6">
              <a
                href={IFOOD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#EA1D2C] px-8 py-4 text-lg font-bold text-white shadow-lg shadow-[#EA1D2C]/30 transition hover:scale-[1.02] hover:bg-[#c91927]"
              >
                <img
                  src={ifoodLogo}
                  alt="iFood"
                  className="h-7 w-auto invert"
                  width={120}
                  height={40}
                />
                Abrir no iFood
              </a>

              <div className="flex flex-col gap-4">
                {[
                  { n: "1", t: "Abra o app iFood", d: "No celular ou computador" },
                  { n: "2", t: "Busque \"Assados Tia Cida\"", d: "Encontre nosso restaurante" },
                  { n: "3", t: "Escolha e peça", d: "Receba em casa com carinho" },
                ].map((p) => (
                  <div key={p.n} className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EA1D2C] text-sm font-bold text-white">
                      {p.n}
                    </span>
                    <div>
                      <p className="font-bold text-foreground">{p.t}</p>
                      <p className="text-sm text-foreground/70">{p.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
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

      {/* CONTATO */}
      <section className="bg-[var(--earth)] px-4 py-20 text-[var(--cream)]">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[var(--mustard)]">
              Contato
            </p>
            <h2 className="text-3xl font-bold text-[var(--cream)] sm:text-4xl md:text-5xl">
              Fale com a gente
            </h2>
            <p className="mt-3 text-[var(--cream)]/80">
              Reserve seu domingo ou tire suas dúvidas. Estamos aqui para você!
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center rounded-2xl border border-[var(--cream)]/15 bg-[var(--cream)]/5 p-6 text-center backdrop-blur transition hover:bg-[var(--cream)]/10"
            >
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white">
                <MessageCircle className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-[var(--cream)]">WhatsApp</h3>
              <p className="mt-1 text-sm text-[var(--cream)]/70">(41) 99111-8230</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--mustard)]">
                <Phone className="h-3.5 w-3.5" />
                Enviar mensagem
              </span>
            </a>

            {/* Endereço */}
            <a
              href="https://maps.google.com/?q=Rua+Roberto+Koch,+418,+Lindóia,+Curitiba+-+PR"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center rounded-2xl border border-[var(--cream)]/15 bg-[var(--cream)]/5 p-6 text-center backdrop-blur transition hover:bg-[var(--cream)]/10"
            >
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--mustard)] text-[#3a1d0c]">
                <MapPin className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-[var(--cream)]">Endereço</h3>
              <p className="mt-1 text-sm text-[var(--cream)]/70">
                Rua Roberto Koch, 418
                <br />
                Lindóia, Curitiba/PR
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--mustard)]">
                <Navigation className="h-3.5 w-3.5" />
                Ver no mapa
              </span>
            </a>

            {/* Horário */}
            <div className="flex flex-col items-center rounded-2xl border border-[var(--cream)]/15 bg-[var(--cream)]/5 p-6 text-center backdrop-blur">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Clock className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-[var(--cream)]">Horário</h3>
              <p className="mt-1 text-sm text-[var(--cream)]/70">
                Domingo
                <br />
                09:00 — 15:00
              </p>
              <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-accent/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
                Poucas unidades
              </span>
            </div>
          </div>

          {/* CTA principal */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <BtnPrimary href={WHATSAPP_URL}>
              <MessageCircle className="h-5 w-5" />
              Reservar pelo WhatsApp
            </BtnPrimary>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Rua+Roberto+Koch,+418,+Lindóia,+Curitiba+-+PR"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[var(--cream)] px-6 py-3 text-base font-bold text-[var(--cream)] transition hover:bg-[var(--cream)] hover:text-primary sm:px-8 sm:py-4 sm:text-lg"
            >
              <Navigation className="h-5 w-5" />
              Como chegar
            </a>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-center justify-center gap-2 text-[var(--cream)]/90 hover:text-[var(--mustard)]"
          >
            <Instagram className="h-5 w-5" />
            <span>@assadostiacida</span>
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
