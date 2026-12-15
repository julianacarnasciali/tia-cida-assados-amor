import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingCart,
  Store,
} from "lucide-react";
import logoPrincipal from "@/assets/logo-principal.jpg";
import heroFrango from "@/assets/hero-frango.jpg";
import cardapioFrango from "@/assets/cardapio-frango.jpg";
import cardapioCoxa from "@/assets/cardapio-coxa.jpg";
import comboFamilia from "@/assets/combo-familia.jpg";
import acompanhaFarofa from "@/assets/acompanha-farofa.jpg";
import acompanhaMaionese from "@/assets/acompanha-maionese.jpg";
import acompanhaBatatinhas from "@/assets/acompanha-batatinhas.jpg";
import pudimAsset from "@/assets/cardapio-pudim.jpg.asset.json";
import arrozAsset from "@/assets/cardapio-porcao-arroz.jpg.asset.json";
import maioneseColoridaAsset from "@/assets/cardapio-maionese-colorida.jpg.asset.json";

export const Route = createFileRoute("/natal")({
  component: NatalPage,
  head: () => ({
    meta: [
      {
        title:
          "Ceia de Natal 2026 | Assados Tia Cida — retirada no Lindóia, Curitiba",
      },
      {
        name: "description",
        content:
          "Combos de Ceia de Natal 2026 da Assados Tia Cida: frango assado recheado com farofa, carnes, acompanhamentos e sobremesas. Encomendas até 22/12/2026, retirada em 24/12 das 14h às 18h na Rua Roberto Koch, 418, Lindóia, Curitiba/PR.",
      },
      {
        property: "og:title",
        content: "Ceia de Natal 2026 | Assados Tia Cida",
      },
      {
        property: "og:description",
        content:
          "Combos de Ceia de Natal com frango assado recheado com farofa, carnes, acompanhamentos e sobremesas. Encomendas até 22/12/2026, retirada na loja em 24/12.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      {
        name: "twitter:title",
        content: "Ceia de Natal 2026 | Assados Tia Cida",
      },
      {
        name: "twitter:description",
        content:
          "Monte sua Ceia de Natal 2026 com frango assado recheado com farofa. Retirada na loja em 24/12.",
      },
    ],
    links: [{ rel: "canonical", href: "/natal" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Menu",
          name: "Ceia de Natal 2026 — Assados Tia Cida",
          description:
            "Combos e itens avulsos para a Ceia de Natal 2026, apenas para retirada na loja.",
          inLanguage: "pt-BR",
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
  }),
});

const WHATSAPP_NUMBER = "5541991118230";
const PRAZO_ENCOMENDA = "22/12/2026";
const RETIRADA = "24/12/2026, das 14h às 18h";
const ENDERECO = "Rua Roberto Koch, 418, Lindóia, Curitiba/PR";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rua+Roberto+Koch+418+Lindoia+Curitiba+PR";

const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

type Opcao = { label: string; extra?: number };
type ComboOpcao = { id: string; label: string; options: Opcao[] };
type Combo = {
  id: string;
  nome: string;
  preco: number;
  serve: string;
  itens: string[];
  img: string;
  alt: string;
  opcoes: ComboOpcao[];
};

const SOBREMESAS_GRANDES: Opcao[] = [
  { label: "Mousse de maracujá" },
  { label: "Pudim" },
  { label: "Pavê de chocolate" },
];

const COMBOS: Combo[] = [
  {
    id: "individual",
    nome: "Combo Individual",
    preco: 46.9,
    serve: "1 pessoa",
    img: cardapioCoxa,
    alt: "Coxa com sobrecoxa assada do Combo Individual de Natal da Assados Tia Cida em Curitiba",
    itens: [
      "1 coxa com sobrecoxa assada",
      "1 arroz individual à escolha (branco ou à grega)",
      "1 maionese de batata 250 g",
      "1 farofinha 100 g",
      "1 sobremesa individual (mousse de maracujá ou pudim; pavê de chocolate acrescenta R$ 3,00)",
    ],
    opcoes: [
      {
        id: "arroz",
        label: "Arroz individual",
        options: [{ label: "Branco" }, { label: "À grega" }],
      },
      {
        id: "sobremesa",
        label: "Sobremesa individual",
        options: [
          { label: "Mousse de maracujá" },
          { label: "Pudim" },
          { label: "Pavê de chocolate", extra: 3 },
        ],
      },
    ],
  },
  {
    id: "familia",
    nome: "Combo Econômico Família",
    preco: 199.9,
    serve: "serve 4 a 6",
    img: comboFamilia,
    alt: "Combo Econômico Família de Natal com frango assado recheado com farofa da Assados Tia Cida em Curitiba",
    itens: [
      "1 frango assado recheado com farofa (aprox. 2,5 kg)",
      "2 arrozes grandes à escolha (branco ou à grega)",
      "1 maionese de batata grande",
      "2 batatas assadas grandes",
      "4 farofinhas",
      "2 sobremesas grandes à escolha (mousse de maracujá, pudim ou pavê de chocolate)",
    ],
    opcoes: [
      {
        id: "arroz",
        label: "Arroz grande (2 porções)",
        options: [{ label: "Branco" }, { label: "À grega" }],
      },
      {
        id: "sobremesa1",
        label: "Sobremesa grande 1",
        options: SOBREMESAS_GRANDES,
      },
      {
        id: "sobremesa2",
        label: "Sobremesa grande 2",
        options: SOBREMESAS_GRANDES,
      },
    ],
  },
  {
    id: "ceia",
    nome: "Combo Ceia Completa",
    preco: 349.9,
    serve: "serve em média 8",
    img: heroFrango,
    alt: "Frango assado recheado com farofa do Combo Ceia Completa de Natal da Assados Tia Cida em Curitiba",
    itens: [
      "Frango assado recheado com farofa (aprox. 2,5 kg)",
      "1 carne à escolha entre lombo suíno com abacaxi e bacon (880 g) ou lagarto ao molho madeira (800 g)",
      "3 porções grandes de arroz à escolha (à grega ou branco)",
      "2 porções grandes de maionese de batata",
      "2 porções de batata assada",
      "4 farofinhas",
      "2 sobremesas grandes à escolha (mousse de maracujá, pudim ou pavê de chocolate)",
    ],
    opcoes: [
      {
        id: "carne",
        label: "Carne à escolha",
        options: [
          { label: "Lombo suíno com abacaxi e bacon (880 g)" },
          { label: "Lagarto ao molho madeira (800 g)" },
        ],
      },
      {
        id: "arroz",
        label: "Arroz grande (3 porções)",
        options: [{ label: "À grega" }, { label: "Branco" }],
      },
      {
        id: "sobremesa1",
        label: "Sobremesa grande 1",
        options: SOBREMESAS_GRANDES,
      },
      {
        id: "sobremesa2",
        label: "Sobremesa grande 2",
        options: SOBREMESAS_GRANDES,
      },
    ],
  },
];

type Grupo = "Aves e carnes" | "Acompanhamentos" | "Sobremesas";
type Avulso = {
  id: string;
  nome: string;
  preco: number;
  grupo: Grupo;
  img?: string;
  alt?: string;
};

const AVULSOS: Avulso[] = [
  {
    id: "frango-sem-recheio",
    nome: "Frango assado aprox. 2,5 kg — sem recheio",
    preco: 68.9,
    grupo: "Aves e carnes",
    img: cardapioFrango,
    alt: "Frango assado aprox. 2,5 kg sem recheio da Assados Tia Cida em Curitiba",
  },
  {
    id: "frango-recheado",
    nome: "Frango assado aprox. 2,5 kg — recheado com farofa",
    preco: 71.9,
    grupo: "Aves e carnes",
    img: cardapioFrango,
    alt: "Frango assado aprox. 2,5 kg recheado com farofa da Assados Tia Cida em Curitiba",
  },
  {
    id: "lombo-440",
    nome: "Lombo suíno com abacaxi e bacon — 440 g",
    preco: 49.9,
    grupo: "Aves e carnes",
  },
  {
    id: "lombo-880",
    nome: "Lombo suíno com abacaxi e bacon — 880 g",
    preco: 94.9,
    grupo: "Aves e carnes",
  },
  {
    id: "lagarto-400",
    nome: "Lagarto ao molho madeira — 400 g",
    preco: 54.9,
    grupo: "Aves e carnes",
  },
  {
    id: "lagarto-800",
    nome: "Lagarto ao molho madeira — 800 g",
    preco: 104.9,
    grupo: "Aves e carnes",
  },

  {
    id: "arroz-branco-ind",
    nome: "Arroz branco individual 150 g",
    preco: 6.9,
    grupo: "Acompanhamentos",
    img: arrozAsset.url,
    alt: "Porção individual de arroz branco da Assados Tia Cida em Curitiba",
  },
  {
    id: "arroz-branco-grande",
    nome: "Arroz branco grande 350 g",
    preco: 11.9,
    grupo: "Acompanhamentos",
    img: arrozAsset.url,
    alt: "Porção grande de arroz branco da Assados Tia Cida em Curitiba",
  },
  {
    id: "arroz-grega-ind",
    nome: "Arroz à grega individual 160 g",
    preco: 7.9,
    grupo: "Acompanhamentos",
    img: arrozAsset.url,
    alt: "Porção individual de arroz à grega da Assados Tia Cida em Curitiba",
  },
  {
    id: "arroz-grega-grande",
    nome: "Arroz à grega grande 370 g",
    preco: 13.9,
    grupo: "Acompanhamentos",
    img: arrozAsset.url,
    alt: "Porção grande de arroz à grega da Assados Tia Cida em Curitiba",
  },
  {
    id: "maionese-trad-250",
    nome: "Maionese de batata tradicional 250 g",
    preco: 9.9,
    grupo: "Acompanhamentos",
    img: acompanhaMaionese,
    alt: "Maionese de batata tradicional 250 g da Assados Tia Cida em Curitiba",
  },
  {
    id: "maionese-trad-500",
    nome: "Maionese de batata tradicional 500 g",
    preco: 17.9,
    grupo: "Acompanhamentos",
    img: acompanhaMaionese,
    alt: "Maionese de batata tradicional 500 g da Assados Tia Cida em Curitiba",
  },
  {
    id: "maionese-colorida-250",
    nome: "Maionese de batata colorida 250 g",
    preco: 9.9,
    grupo: "Acompanhamentos",
    img: maioneseColoridaAsset.url,
    alt: "Maionese de batata colorida 250 g da Assados Tia Cida em Curitiba",
  },
  {
    id: "maionese-colorida-500",
    nome: "Maionese de batata colorida 500 g",
    preco: 17.9,
    grupo: "Acompanhamentos",
    img: maioneseColoridaAsset.url,
    alt: "Maionese de batata colorida 500 g da Assados Tia Cida em Curitiba",
  },
  {
    id: "batatinha",
    nome: "Batatinha assada aprox. 500 g",
    preco: 9.9,
    grupo: "Acompanhamentos",
    img: acompanhaBatatinhas,
    alt: "Batatinha assada aprox. 500 g da Assados Tia Cida em Curitiba",
  },
  {
    id: "farofinha",
    nome: "Farofinha 100 g",
    preco: 6.5,
    grupo: "Acompanhamentos",
    img: acompanhaFarofa,
    alt: "Farofinha 100 g da Assados Tia Cida em Curitiba",
  },

  {
    id: "pudim-ind",
    nome: "Pudim individual aprox. 120 g",
    preco: 10,
    grupo: "Sobremesas",
    img: pudimAsset.url,
    alt: "Pudim individual aprox. 120 g da Assados Tia Cida em Curitiba",
  },
  {
    id: "pudim-grande",
    nome: "Pudim grande 600 g",
    preco: 40,
    grupo: "Sobremesas",
    img: pudimAsset.url,
    alt: "Pudim grande 600 g da Assados Tia Cida em Curitiba",
  },
  {
    id: "mousse-ind",
    nome: "Mousse de maracujá individual aprox. 120 g",
    preco: 12,
    grupo: "Sobremesas",
  },
  {
    id: "mousse-grande",
    nome: "Mousse de maracujá grande 500 g",
    preco: 45,
    grupo: "Sobremesas",
  },
  {
    id: "pave-ind",
    nome: "Pavê de chocolate individual aprox. 150 g",
    preco: 15,
    grupo: "Sobremesas",
  },
  {
    id: "pave-grande",
    nome: "Pavê de chocolate grande 700 g",
    preco: 55,
    grupo: "Sobremesas",
  },
];

const GRUPOS: Grupo[] = ["Aves e carnes", "Acompanhamentos", "Sobremesas"];

const WHATSAPP_NATAL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá! Quero montar minha Ceia de Natal 2026 da Assados Tia Cida.",
)}`;

function QtyControl({
  qtd,
  onInc,
  onDec,
  nome,
}: {
  qtd: number;
  onInc: () => void;
  onDec: () => void;
  nome: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={onDec}
        disabled={qtd === 0}
        aria-label={`Remover um ${nome}`}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--wine)]/25 bg-background text-foreground disabled:opacity-40"
      >
        <Minus className="h-5 w-5" />
      </button>
      <span className="w-7 text-center text-base font-bold tabular-nums">
        {qtd}
      </span>
      <button
        type="button"
        onClick={onInc}
        aria-label={`Adicionar um ${nome}`}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}

function NatalPage() {
  const [comboQtd, setComboQtd] = useState<Record<string, number>>({});
  const [comboOp, setComboOp] = useState<
    Record<string, Record<string, number>>
  >({});
  const [avulsoQtd, setAvulsoQtd] = useState<Record<string, number>>({});
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [obs, setObs] = useState("");
  const [consent, setConsent] = useState(false);
  const [erros, setErros] = useState<string[]>([]);
  const [enviado, setEnviado] = useState(false);

  const incCombo = (id: string) =>
    setComboQtd((q) => ({ ...q, [id]: (q[id] ?? 0) + 1 }));
  const decCombo = (id: string) =>
    setComboQtd((q) => ({ ...q, [id]: Math.max(0, (q[id] ?? 0) - 1) }));

  const incAvulso = (id: string) =>
    setAvulsoQtd((q) => ({ ...q, [id]: (q[id] ?? 0) + 1 }));
  const decAvulso = (id: string) =>
    setAvulsoQtd((q) => ({ ...q, [id]: Math.max(0, (q[id] ?? 0) - 1) }));

  const setOpcao = (comboId: string, opId: string, idx: number) =>
    setComboOp((prev) => ({
      ...prev,
      [comboId]: { ...(prev[comboId] ?? {}), [opId]: idx },
    }));

  const total = useMemo(() => {
    let t = 0;
    COMBOS.forEach((c) => {
      const q = comboQtd[c.id] ?? 0;
      if (q === 0) return;
      t += c.preco * q;
      c.opcoes.forEach((op) => {
        const idx = comboOp[c.id]?.[op.id] ?? 0;
        t += (op.options[idx]?.extra ?? 0) * q;
      });
    });
    AVULSOS.forEach((a) => {
      t += a.preco * (avulsoQtd[a.id] ?? 0);
    });
    return t;
  }, [comboQtd, comboOp, avulsoQtd]);

  const totalItens = useMemo(() => {
    let n = 0;
    COMBOS.forEach((c) => {
      n += comboQtd[c.id] ?? 0;
    });
    AVULSOS.forEach((a) => {
      n += avulsoQtd[a.id] ?? 0;
    });
    return n;
  }, [comboQtd, avulsoQtd]);

  const enviar = () => {
    const lista: string[] = [];
    if (!nome.trim()) lista.push("Informe seu nome.");

    const fones = whatsapp.replace(/\D/g, "");
    if (fones.length < 10 || fones.length > 13) {
      lista.push("Informe um WhatsApp válido, com DDD.");
    }
    if (totalItens === 0) {
      lista.push("Escolha ao menos um combo ou item avulso.");
    }
    if (!consent) {
      lista.push(
        "É preciso aceitar que o pedido depende da confirmação da loja e do sinal de 50%.",
      );
    }

    setErros(lista);
    if (lista.length > 0) {
      setEnviado(false);
      return;
    }

    const linhas: string[] = [];
    linhas.push("*Ceia de Natal 2026 — Assados Tia Cida*");
    linhas.push("");
    linhas.push(`*Cliente:* ${nome.trim()}`);
    linhas.push(`*WhatsApp:* ${whatsapp.trim()}`);
    linhas.push("");

    const combosEscolhidos = COMBOS.filter((c) => (comboQtd[c.id] ?? 0) > 0);
    if (combosEscolhidos.length > 0) {
      linhas.push("*Combos:*");
      combosEscolhidos.forEach((c) => {
        const q = comboQtd[c.id] ?? 0;
        linhas.push(`• ${q}x ${c.nome} — ${brl(c.preco * q)}`);
        c.opcoes.forEach((op) => {
          const idx = comboOp[c.id]?.[op.id] ?? 0;
          const escolha = op.options[idx]?.label ?? op.options[0]?.label ?? "";
          linhas.push(`   ${op.label}: ${escolha}`);
        });
      });
      linhas.push("");
    }

    const avulsosEscolhidos = AVULSOS.filter((a) => (avulsoQtd[a.id] ?? 0) > 0);
    if (avulsosEscolhidos.length > 0) {
      linhas.push("*Itens avulsos:*");
      avulsosEscolhidos.forEach((a) => {
        const q = avulsoQtd[a.id] ?? 0;
        linhas.push(`• ${q}x ${a.nome} — ${brl(a.preco * q)}`);
      });
      linhas.push("");
    }

    if (obs.trim()) {
      linhas.push(`*Observações:* ${obs.trim()}`);
      linhas.push("");
    }

    linhas.push(`*Total estimado:* ${brl(total)}`);
    linhas.push("");
    linhas.push(`*Retirada:* ${RETIRADA}`);
    linhas.push(`*Endereço:* ${ENDERECO}`);
    linhas.push("");
    linhas.push(
      "Entendo que este pedido depende da confirmação da loja e do sinal de 50%.",
    );

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      linhas.join("\n"),
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setEnviado(true);
  };

  return (
    <main className="min-h-screen bg-background pb-28 sm:pb-16">
      {/* Top bar */}
      <header className="border-b border-gold/25 bg-wine text-wine-foreground">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2">
            <img
              src={logoPrincipal}
              alt="Logo da Assados Tia Cida"
              className="h-9 w-9 rounded-full object-cover ring-1 ring-gold/50"
            />
            <span className="font-serif text-base font-bold text-gold sm:text-lg">
              Ceia de Natal 2026
            </span>
          </div>
          <nav className="hidden items-center gap-5 text-sm font-semibold md:flex">
            <a href="#combos" className="hover:text-gold">
              Combos
            </a>
            <a href="#avulso" className="hover:text-gold">
              Itens avulsos
            </a>
            <a href="#regras" className="hover:text-gold">
              Como funciona
            </a>
            <a href="#pedido" className="hover:text-gold">
              Montar pedido
            </a>
          </nav>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-wine-foreground/85 hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao site
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-wine text-wine-foreground">
        <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-12 sm:py-16 md:grid-cols-2">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/40 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold">
              <CalendarDays className="h-3.5 w-3.5" />
              Encomendas até {PRAZO_ENCOMENDA}
            </p>
            <h1 className="font-serif text-4xl font-extrabold leading-tight sm:text-5xl">
              Sua Ceia de Natal pronta,
              <span className="block text-gold">feita na nossa cozinha.</span>
            </h1>
            <p className="mt-4 max-w-md text-base text-wine-foreground/85 sm:text-lg">
              Frango assado recheado com a farofa da família, carnes,
              acompanhamentos e sobremesas caseiras. Monte seu pedido aqui e
              finalize pelo WhatsApp.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#pedido"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-bold text-primary-foreground shadow-lg shadow-black/25 transition hover:scale-[1.02] hover:bg-primary/90 sm:px-8 sm:py-4 sm:text-lg"
              >
                <ShoppingCart className="h-5 w-5" />
                Montar meu pedido de Ceia
              </a>
              <a
                href={WHATSAPP_NATAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-gold/60 px-6 py-3 text-base font-bold text-gold transition hover:bg-gold hover:text-wine-deep sm:px-8 sm:py-4 sm:text-lg"
              >
                <MessageCircle className="h-5 w-5" />
                Falar no WhatsApp
              </a>
            </div>

            <p className="mt-4 text-sm font-semibold text-gold">
              Capacidade artesanal limitada • Retirada na loja em {RETIRADA}
            </p>
          </div>

          <div className="relative">
            <img
              src={heroFrango}
              alt="Frango assado recheado com farofa da Ceia de Natal 2026 da Assados Tia Cida em Curitiba"
              className="w-full rounded-3xl object-cover shadow-2xl shadow-black/40 ring-1 ring-gold/40"
            />
          </div>
        </div>
      </section>

      {/* Combos */}
      <section id="combos" className="mx-auto max-w-5xl px-4 pt-12">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-pine">
            Combos de Ceia
          </p>
          <h2 className="mt-1 font-serif text-3xl font-extrabold text-wine sm:text-4xl">
            Escolha o tamanho da sua mesa
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-foreground/75 sm:text-base">
            Toque em + para adicionar a quantidade. Os itens de cada combo já
            vêm descritos abaixo, com as opções à escolha.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {COMBOS.map((c) => {
            const q = comboQtd[c.id] ?? 0;
            return (
              <article
                key={c.id}
                className={
                  "flex flex-col rounded-3xl border bg-card p-4 shadow-sm transition " +
                  (q > 0
                    ? "border-primary shadow-md shadow-primary/20"
                    : "border-[var(--wine)]/15")
                }
              >
                <img
                  src={c.img}
                  alt={c.alt}
                  loading="lazy"
                  className="h-44 w-full rounded-2xl object-cover"
                />
                <h3 className="mt-4 font-serif text-xl font-extrabold text-wine">
                  {c.nome}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wide text-pine">
                  {c.serve}
                </p>
                <p className="mt-1 text-2xl font-extrabold text-primary">
                  {brl(c.preco)}
                </p>

                <ul className="mt-3 space-y-1.5 text-sm text-foreground/85">
                  {c.itens.map((it) => (
                    <li key={it} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 space-y-3">
                  {c.opcoes.map((op) => (
                    <label key={op.id} className="block text-sm">
                      <span className="font-semibold text-wine">
                        {op.label}
                      </span>
                      <select
                        value={String(comboOp[c.id]?.[op.id] ?? 0)}
                        onChange={(e) =>
                          setOpcao(c.id, op.id, Number(e.target.value))
                        }
                        className="mt-1 w-full rounded-lg border border-[var(--wine)]/25 bg-background px-3 py-2.5 text-sm text-foreground"
                      >
                        {op.options.map((o, i) => (
                          <option key={o.label} value={String(i)}>
                            {o.label}
                            {o.extra ? ` (+${brl(o.extra)})` : ""}
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--wine)]/10 pt-4">
                  <span className="text-sm font-semibold text-foreground/70">
                    Quantidade
                  </span>
                  <QtyControl
                    qtd={q}
                    onInc={() => incCombo(c.id)}
                    onDec={() => decCombo(c.id)}
                    nome={c.nome}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Itens avulsos */}
      <section id="avulso" className="mx-auto max-w-5xl px-4 pt-14">
        <div className="mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-pine">
            Cardápio avulso
          </p>
          <h2 className="mt-1 font-serif text-3xl font-extrabold text-wine sm:text-4xl">
            Monte do seu jeito
          </h2>
        </div>

        {GRUPOS.map((g) => (
          <div key={g} className="mb-8">
            <h3 className="mb-3 border-b border-gold/40 pb-1 font-serif text-lg font-bold text-wine">
              {g}
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {AVULSOS.filter((a) => a.grupo === g).map((a) => {
                const q = avulsoQtd[a.id] ?? 0;
                return (
                  <article
                    key={a.id}
                    className={
                      "flex items-center gap-3 rounded-2xl border bg-card p-3 shadow-sm transition " +
                      (q > 0
                        ? "border-primary shadow-md shadow-primary/20"
                        : "border-[var(--wine)]/15")
                    }
                  >
                    {a.img ? (
                      <img
                        src={a.img}
                        alt={a.alt ?? a.nome}
                        loading="lazy"
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden
                        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[var(--wine)]/8 text-2xl"
                      >
                        🍽️
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-foreground">
                        {a.nome}
                      </p>
                      <p className="text-lg font-extrabold text-primary">
                        {brl(a.preco)}
                      </p>
                    </div>
                    <QtyControl
                      qtd={q}
                      onInc={() => incAvulso(a.id)}
                      onDec={() => decAvulso(a.id)}
                      nome={a.nome}
                    />
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* Regras */}
      <section id="regras" className="mx-auto max-w-5xl px-4 pt-6">
        <div className="rounded-3xl border border-gold/40 bg-wine px-5 py-6 text-wine-foreground sm:px-8">
          <h2 className="font-serif text-2xl font-extrabold text-gold sm:text-3xl">
            Como funciona a sua encomenda
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="flex gap-3">
              <CalendarDays className="h-5 w-5 shrink-0 text-gold" />
              <p className="text-sm">
                <strong className="text-gold">Prazo:</strong> encomendas até{" "}
                {PRAZO_ENCOMENDA}, ou antes se a capacidade artesanal da loja se
                esgotar.
              </p>
            </div>
            <div className="flex gap-3">
              <Store className="h-5 w-5 shrink-0 text-gold" />
              <p className="text-sm">
                <strong className="text-gold">Retirada:</strong> {RETIRADA}, na{" "}
                {ENDERECO}. Esta campanha é apenas para retirada na loja.
              </p>
            </div>
            <div className="flex gap-3">
              <Check className="h-5 w-5 shrink-0 text-gold" />
              <p className="text-sm">
                <strong className="text-gold">Confirmação:</strong> a reserva só
                é confirmada depois que a loja valida a disponibilidade e
                recebe o sinal de 50%.
              </p>
            </div>
            <div className="flex gap-3">
              <MessageCircle className="h-5 w-5 shrink-0 text-gold" />
              <p className="text-sm">
                <strong className="text-gold">Pagamento:</strong> Pix ou cartão,
                com as instruções enviadas após a confirmação.
              </p>
            </div>
          </div>
          <p className="mt-5 rounded-xl bg-wine-deep px-4 py-3 text-sm font-semibold text-gold">
            Este formulário não reserva vaga e não confirma o pedido
            automaticamente. Ele monta o resumo e abre o WhatsApp da loja para
            você enviar.
          </p>
        </div>
      </section>

      {/* Formulário */}
      <section id="pedido" className="mx-auto max-w-3xl px-4 pt-14">
        <div className="rounded-3xl border border-[var(--wine)]/15 bg-card p-5 shadow-sm sm:p-8">
          <h2 className="font-serif text-2xl font-extrabold text-wine sm:text-3xl">
            Monte seu pedido
          </h2>
          <p className="mt-1 text-sm text-foreground/75">
            Preencha os dados, confira o resumo e envie pelo WhatsApp. A loja
            responde com a confirmação e as instruções do sinal de 50%.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-semibold text-wine">Seu nome *</span>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Como podemos te chamar?"
                className="mt-1 w-full rounded-lg border border-[var(--wine)]/25 bg-background px-3 py-2.5 text-foreground"
              />
            </label>
            <label className="block text-sm">
              <span className="font-semibold text-wine">WhatsApp *</span>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="Ex.: (41) 99111-8230"
                className="mt-1 w-full rounded-lg border border-[var(--wine)]/25 bg-background px-3 py-2.5 text-foreground"
              />
            </label>
          </div>

          <label className="mt-4 block text-sm">
            <span className="font-semibold text-wine">
              Observações (opcional)
            </span>
            <textarea
              value={obs}
              onChange={(e) => setObs(e.target.value)}
              rows={3}
              placeholder="Alguma preferência ou dúvida? Escreva aqui."
              className="mt-1 w-full rounded-lg border border-[var(--wine)]/25 bg-background px-3 py-2.5 text-foreground"
            />
          </label>

          {/* Resumo */}
          <div className="mt-5 rounded-2xl bg-[var(--wine)]/6 p-4">
            <h3 className="font-serif text-lg font-bold text-wine">
              Resumo do pedido
            </h3>
            {totalItens === 0 ? (
              <p className="mt-1 text-sm text-foreground/70">
                Nenhum item escolhido ainda. Use os botões + nos combos e nos
                itens avulsos.
              </p>
            ) : (
              <ul className="mt-2 space-y-1 text-sm text-foreground/85">
                {COMBOS.filter((c) => (comboQtd[c.id] ?? 0) > 0).map((c) => (
                  <li key={c.id}>
                    {comboQtd[c.id]}x {c.nome} — {brl(c.preco * (comboQtd[c.id] ?? 0))}
                  </li>
                ))}
                {AVULSOS.filter((a) => (avulsoQtd[a.id] ?? 0) > 0).map((a) => (
                  <li key={a.id}>
                    {avulsoQtd[a.id]}x {a.nome} — {brl(a.preco * (avulsoQtd[a.id] ?? 0))}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-3 flex items-center justify-between border-t border-[var(--wine)]/15 pt-3">
              <span className="text-sm font-semibold text-foreground/80">
                Total estimado
              </span>
              <span className="text-2xl font-extrabold text-primary">
                {brl(total)}
              </span>
            </div>
            <p className="mt-1 text-xs text-foreground/65">
              Valor estimado. O valor final é confirmado pela loja junto com o
              sinal de 50%.
            </p>
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--wine)]/20 bg-background p-3 text-sm">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--wine)]"
            />
            <span>
              Entendo que este pedido depende da confirmação da loja e do
              pagamento do sinal de 50%, e que o envio aqui não reserva vaga nem
              confirma o pedido automaticamente. *
            </span>
          </label>

          {erros.length > 0 && (
            <ul className="mt-4 space-y-1 rounded-xl bg-destructive/10 p-3 text-sm font-semibold text-destructive">
              {erros.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={enviar}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-4 text-base font-bold text-wine-deep shadow-lg transition hover:scale-[1.01] sm:text-lg"
          >
            <MessageCircle className="h-5 w-5" />
            Enviar pedido pelo WhatsApp
          </button>

          <p className="mt-3 text-center text-sm text-foreground/75">
            O WhatsApp abre com a mensagem pronta. <strong>Toque em Enviar</strong>{" "}
            no WhatsApp e aguarde a confirmação da loja.
          </p>

          {enviado && (
            <p className="mt-3 rounded-xl bg-pine/15 px-4 py-3 text-center text-sm font-semibold text-pine">
              Abrimos o WhatsApp com o seu resumo. Se a janela não abriu, use o
              botão fixo no canto da tela.
            </p>
          )}

          <p className="mt-4 text-center text-xs font-semibold text-foreground/70">
            Capacidade artesanal limitada • Encomendas até {PRAZO_ENCOMENDA} •
            Retirada {RETIRADA}
          </p>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="mt-14 border-t border-gold/25 bg-wine-deep px-4 py-8 text-wine-foreground">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-serif text-lg font-bold text-gold">
              Assados Tia Cida
            </p>
            <p className="mt-1 flex items-center justify-center gap-1.5 text-sm sm:justify-start">
              <MapPin className="h-4 w-4 text-gold" />
              {ENDERECO}
            </p>
            <p className="text-sm text-wine-foreground/80">
              Retirada em {RETIRADA}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2 text-sm font-semibold text-gold hover:bg-gold hover:text-wine-deep"
            >
              <MapPin className="h-4 w-4" />
              Ver no mapa
            </a>
            <Link
              to="/cardapio"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
            >
              Cardápio de domingo
            </Link>
          </div>
        </div>
      </footer>

      {/* Botão fixo de WhatsApp (celular) */}
      <a
        href={WHATSAPP_NATAL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Assados Tia Cida no WhatsApp"
        className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-wine-deep shadow-xl shadow-black/30 sm:hidden"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </main>
  );
}
