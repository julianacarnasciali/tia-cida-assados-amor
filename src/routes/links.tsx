import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ChevronRight,
  Globe2,
  MapPin,
  MessageCircle,
  Star,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import logo from "@/assets/logo-principal.jpg";

const endereco = "Rua Roberto Koch, 418 · Lindóia, Curitiba";
const titulo = "Links e contato | Assados Tia Cida";
const descricao =
  "Encomende com a Assados Tia Cida, fale pelo WhatsApp, veja como chegar à loja no Lindóia e confira as avaliações no Google.";
const pagina = "https://assadostiacida.com.br/links";
const fimDasEncomendas = Date.parse("2026-12-30T00:00:00-03:00");

const contatos = [
  {
    titulo: "Falar pelo WhatsApp",
    detalhe: "(41) 99111-8230",
    href: "https://wa.me/5541991118230",
    icone: MessageCircle,
  },
  {
    titulo: "Como chegar à loja",
    detalhe: "Rua Roberto Koch, 418 · Lindóia",
    href: "https://www.google.com/maps/search/?api=1&query=Rua+Roberto+Koch+418+Lindoia+Curitiba+PR",
    icone: MapPin,
  },
  {
    titulo: "Ver avaliações no Google",
    detalhe: "O que dizem nossos clientes",
    href: "https://www.google.com/maps/place/Assados+Tia+Cida/data=!4m2!3m1!1s0x0:0xbb098b35778d527b",
    icone: Star,
  },
];

function etiqueta(valor: unknown) {
  return typeof valor === "string" && /^[a-z0-9_-]{1,80}$/i.test(valor) ? valor : undefined;
}

export const Route = createFileRoute("/links")({
  validateSearch: (search: Record<string, unknown>) => ({
    utm_source: etiqueta(search.utm_source),
    utm_medium: etiqueta(search.utm_medium),
    utm_campaign: etiqueta(search.utm_campaign),
  }),
  loader: () => ({ ceiasAbertas: Date.now() < fimDasEncomendas }),
  head: () => ({
    meta: [
      { title: titulo },
      { name: "description", content: descricao },
      { property: "og:title", content: titulo },
      { property: "og:description", content: descricao },
      { property: "og:url", content: pagina },
      { property: "og:site_name", content: "Assados Tia Cida" },
      { property: "og:image", content: new URL(logo, pagina).href },
    ],
    links: [{ rel: "canonical", href: pagina }],
  }),
  component: PaginaDeLinks,
});

const baseBotao =
  "group flex min-h-[4.5rem] w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine-deep sm:gap-4 sm:px-5";
const botaoClaro = `${baseBotao} border-cocoa/15 bg-ivory/75 text-cocoa hover:border-wine-deep/40 hover:bg-white/65`;

function RotuloLink({
  icone: Icone,
  titulo,
  detalhe,
  externo = false,
}: {
  icone: LucideIcon;
  titulo: string;
  detalhe: string;
  externo?: boolean;
}) {
  const Seta = externo ? ArrowUpRight : ChevronRight;

  return (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-current/8">
        <Icone aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base leading-snug font-extrabold">{titulo}</span>
        <span className="mt-0.5 block text-sm leading-snug opacity-85">{detalhe}</span>
      </span>
      <Seta
        aria-hidden="true"
        className="size-4 shrink-0 opacity-80 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
      />
    </>
  );
}

function PaginaDeLinks() {
  const { ceiasAbertas } = Route.useLoaderData();
  const origem = Route.useSearch();

  return (
    <main className="natal-paper min-h-svh border-t-4 border-wine-deep px-5 py-9 text-cocoa sm:py-14">
      <div className="mx-auto max-w-md">
        <header className="mb-7 text-center sm:mb-9">
          <img
            src={logo}
            alt=""
            width={96}
            height={96}
            className="mx-auto mb-5 size-24 rounded-full border border-cocoa/15 object-cover shadow-sm"
          />
          <h1 className="font-serif text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
            Assados Tia Cida
          </h1>
          <p className="mt-2 text-base">Assados artesanais com receita de família.</p>
        </header>

        <nav aria-label="Site e contatos da Assados Tia Cida" className="grid gap-2.5">
          {ceiasAbertas && (
            <Link
              to="/natal"
              hash="ceia"
              search={origem}
              className={`${baseBotao} border-wine-deep bg-wine-deep text-ivory shadow-sm hover:bg-wine`}
            >
              <RotuloLink
                icone={Utensils}
                titulo="Encomendar minha ceia"
                detalhe="Natal e Ano Novo · Retirada na loja"
              />
            </Link>
          )}
          {contatos.map(({ href, icone, titulo, detalhe }) => (
            <a key={href} href={href} className={botaoClaro}>
              <RotuloLink icone={icone} titulo={titulo} detalhe={detalhe} externo />
            </a>
          ))}
          <Link to="/" search={origem} className={botaoClaro}>
            <RotuloLink icone={Globe2} titulo="Visitar o site" detalhe="assadostiacida.com.br" />
          </Link>
        </nav>

        <footer className="mt-7 text-center text-sm text-cocoa/80 sm:mt-8">{endereco}</footer>
      </div>
    </main>
  );
}
