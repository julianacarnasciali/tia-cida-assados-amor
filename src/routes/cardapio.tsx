import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Minus, Plus, ShoppingCart, ArrowLeft, MessageCircle } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import frangoAsset from "@/assets/frango-assado-recheado-farofa.jpg";
import costelaAsset from "@/assets/cardapio-costela.png.asset.json";
import coxaAsset from "@/assets/coxa-sobrecoxa-assada.jpg";
import linguicaAsset from "@/assets/cardapio-linguica.png.asset.json";
import farofaAsset from "@/assets/acompanha-farofa.png.asset.json";
import risotoAsset from "@/assets/acompanha-risoto.png.asset.json";
import batatinhasAsset from "@/assets/acompanha-batatinhas.png.asset.json";
import maioneseAsset from "@/assets/acompanha-maionese.png.asset.json";
import costelaSuinaAsset from "@/assets/cardapio-costela-suina.jpg.asset.json";
import comboIndividualAsset from "@/assets/coxa-sobrecoxa-assada.jpg";
import comboFamiliaAsset from "@/assets/cardapio-combo-familia.png.asset.json";
import pudimAsset from "@/assets/pudim-leite-condensado.jpg";
import porcaoArrozAsset from "@/assets/cardapio-porcao-arroz.jpg.asset.json";
import maioneseColoridaAsset from "@/assets/cardapio-maionese-colorida.jpg.asset.json";

const cardapioUrl = "https://assadostiacida.com.br/cardapio";
const cardapioTitulo = "Cardápio de domingo em Curitiba | Assados Tia Cida";
const cardapioDescricao =
  "Veja preços de frango assado, costela, combos e acompanhamentos da Assados Tia Cida no Lindóia, em Curitiba. Monte seu pedido e reserve pelo WhatsApp.";

export const Route = createFileRoute("/cardapio")({
  component: CardapioPage,
  head: () => ({
    meta: [
      { title: cardapioTitulo },
      { name: "description", content: cardapioDescricao },
      { property: "og:title", content: cardapioTitulo },
      { property: "og:description", content: cardapioDescricao },
      { property: "og:type", content: "website" },
      { property: "og:url", content: cardapioUrl },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "Assados Tia Cida" },
      { property: "og:image", content: new URL(frangoAsset, cardapioUrl).href },
    ],
    links: [{ rel: "canonical", href: cardapioUrl }],
  }),
});

const WHATSAPP_NUMBER = "5541991118230";

type Produto = {
  id: string;
  nome: string;
  desc: string;
  preco: number;
  categoria: "Assados de Domingo" | "Acompanhamentos" | "Bebidas" | "Sobremesas";
  img?: string;
};

const A = "Assados de Domingo" as const;
const C = "Acompanhamentos" as const;
const B = "Bebidas" as const;
const S = "Sobremesas" as const;
const p = (id: string, nome: string, preco: number, categoria: Produto["categoria"], desc = "", img?: string): Produto => ({ id, nome, desc, preco, categoria, img });

const PRODUTOS: Produto[] = [
  p("frango-assado-farofa", "Frango assado com farofa", 59.9, A, "Unidade aprox. 2,2 a 2,5 kg. Frango douradinho temperado com ervas, acompanha a farofa secreta da família.", frangoAsset),
  p("costela-boi", "Costela assada (boi)", 72.9, A, "Preço por kg.", costelaAsset.url),
  p("costela-suina", "Costela suína assada", 72.9, A, "Preço por kg.", costelaSuinaAsset.url),
  p("coxa-sobrecoxa", "Coxa com sobrecoxa assada", 12.9, A, "Unidade.", coxaAsset),
  p("linguica-espeto", "Linguiça no espeto (2 unidades)", 9.9, A, "Porção.", linguicaAsset.url),
  p("combo-familia", "Combo Família", 89.9, A, "Frango assado com farofa a parte, risoto e maionese.", comboFamiliaAsset.url),
  p("combo-individual", "Combo individual", 29.9, A, "Coxa com sobrecoxa, risoto 250 g e maionese 250 g.", comboIndividualAsset),


  p("farofinha", "Farofinha Tia Cida", 6.5, C, "", farofaAsset.url),
  p("risoto-250", "Risoto de frango cremoso – 250 g", 9.9, C, "", risotoAsset.url),
  p("risoto-500", "Risoto de frango cremoso – 500 g", 19.9, C, "", risotoAsset.url),
  p("maionese-branca-250", "Maionese branca caseira – 250 g", 8.9, C, "", maioneseAsset.url),
  p("maionese-branca-500", "Maionese branca caseira – 500 g", 17.9, C, "", maioneseAsset.url),
  p("maionese-colorida-250", "Maionese colorida caseira – 250 g", 8.9, C, "", maioneseColoridaAsset.url),
  p("maionese-colorida-500", "Maionese colorida caseira – 500 g", 17.9, C, "", maioneseColoridaAsset.url),
  p("arroz-individual", "Porção de arroz – individual", 6.9, C, "", porcaoArrozAsset.url),
  p("arroz-grande", "Porção de arroz – grande", 11.9, C, "", porcaoArrozAsset.url),
  p("batata-assada", "Batata assada – 500 g", 9.9, C, "", batatinhasAsset.url),

  p("coca-2l", "Coca-Cola Original ou Zero – 2 L", 15.9, B),
  p("coca-600", "Coca-Cola Original ou Zero – 600 ml", 10.0, B),
  p("coca-200", "Coca-Cola Original ou Zero – 200 ml", 4.0, B),
  p("guarana-200", "Guaraná – 200 ml", 3.5, B),
  p("guarana-zero-200", "Guaraná Zero – 200 ml", 4.4, B),
  p("cini-200", "Cini Sabores – 200 ml", 3.5, B),
  p("cini-2l", "Cini Sabores – 2 L", 9.9, B),
  p("fanta-laranja-200", "Fanta Laranja – 200 ml", 3.5, B),
  p("agua-mineral", "Água mineral", 3.5, B),
  p("agua-serra-abacaxi", "Água da Serra abacaxi – 2 L", 9.9, B),
  p("brahma-350", "Brahma ou Brahma Zero – 350 ml", 5.5, B),
  p("heineken-350", "Heineken – 350 ml", 8.0, B),
  p("amstel-350", "Amstel – 350 ml", 6.0, B),

  p("pudim-inteiro", "Pudim de leite – inteiro", 35.0, S, "", pudimAsset),
  p("pudim-medio", "Pudim de leite – médio", 10.0, S, "", pudimAsset),
  p("pudim-mini", "Pudim de leite – mini", 4.9, S, "", pudimAsset),
  p("brownie", "Brownie", 8.0, S, "Brigadeiro, ninho com Nutella ou prestígio."),
  p("pe-de-moleque", "Pé de moleque", 3.5, S, "Ao leite ou branco."),
  p("trento", "Trento", 3.5, S),
  p("freegels", "Freegels", 2.5, S),
  p("pacoca", "Paçoca", 1.0, S),
];

const CATEGORIAS = ["Todos", "Assados de Domingo", "Acompanhamentos", "Bebidas", "Sobremesas"] as const;

const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function CardapioPage() {
  const [categoria, setCategoria] = useState<(typeof CATEGORIAS)[number]>("Todos");
  const [qtd, setQtd] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [nome, setNome] = useState("");
  const [dataHora, setDataHora] = useState("");
  const [erro, setErro] = useState("");

  const itens = useMemo(
    () => PRODUTOS.filter((p) => categoria === "Todos" || p.categoria === categoria),
    [categoria],
  );

  const selecionados = useMemo(
    () => PRODUTOS.filter((p) => (qtd[p.id] ?? 0) > 0),
    [qtd],
  );

  const totalItens = selecionados.reduce((s, p) => s + (qtd[p.id] ?? 0), 0);
  const total = selecionados.reduce((s, p) => s + p.preco * (qtd[p.id] ?? 0), 0);

  const inc = (id: string) => setQtd((q) => ({ ...q, [id]: (q[id] ?? 0) + 1 }));
  const dec = (id: string) =>
    setQtd((q) => ({ ...q, [id]: Math.max(0, (q[id] ?? 0) - 1) }));

  const confirmar = () => {
    if (!nome.trim() || !dataHora.trim()) {
      setErro("Preencha seu nome e a data/hora desejada.");
      return;
    }
    if (selecionados.length === 0) {
      setErro("Adicione ao menos um item ao carrinho.");
      return;
    }
    setErro("");

    const linhas: string[] = [];
    linhas.push("*Nova reserva — Assados Tia Cida*");
    linhas.push("");
    linhas.push(`*Cliente:* ${nome}`);
    linhas.push(`*Data/Hora desejada:* ${dataHora}`);
    linhas.push("");
    linhas.push("*Itens:*");
    selecionados.forEach((p) => {
      const q = qtd[p.id] ?? 0;
      linhas.push(`• ${q}x ${p.nome} — ${brl(p.preco * q)}`);
    });
    linhas.push("");
    linhas.push(`*Total:* ${brl(total)}`);

    const mensagem = linhas.join("\n");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen bg-background pb-32">
      {/* Top bar */}
      <header className="border-b border-[var(--mustard)]/15 bg-[var(--cream)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/80 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao site
          </Link>
          <h1 className="font-serif text-lg font-bold text-[var(--mustard)] sm:text-xl">
            Cardápio Digital
          </h1>
          <div className="w-[100px]" />
        </div>
      </header>

      {/* Categorias */}
      <div className="sticky top-0 z-30 border-b border-[var(--mustard)]/20 bg-[var(--cream)]/95 backdrop-blur">
        <div className="mx-auto max-w-5xl overflow-x-auto px-4 py-3">
          <div className="flex gap-2">
            {CATEGORIAS.map((c) => {
              const ativo = c === categoria;
              return (
                <button
                  key={c}
                  onClick={() => setCategoria(c)}
                  className={
                    "shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold transition " +
                    (ativo
                      ? "border-primary bg-primary text-primary-foreground shadow"
                      : "border-[var(--mustard)]/30 bg-card text-foreground/80 hover:border-primary/60")
                  }
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lista de produtos */}
      <section className="mx-auto max-w-5xl px-4 pt-6">
        <p className="mb-4 text-sm text-foreground/70">
          Monte seu pedido e finalize a reserva pelo WhatsApp. Poucas unidades por semana.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {itens.map((p) => {
            const q = qtd[p.id] ?? 0;
            return (
              <article
                key={p.id}
                className="flex gap-3 rounded-2xl border border-[var(--mustard)]/15 bg-card p-3 shadow-sm"
              >
                {p.img ? (
                  <img
                    src={p.img}
                    alt={p.nome}
                    loading="lazy"
                    className="h-28 w-28 shrink-0 rounded-xl object-cover sm:h-32 sm:w-32"
                  />
                ) : (
                  <div aria-hidden className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl bg-[var(--mustard)]/10 text-3xl sm:h-32 sm:w-32">🍽️</div>
                )}
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="text-base font-bold text-[var(--mustard)] sm:text-lg">
                    {p.nome}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-foreground/75 sm:text-sm">
                    {p.desc}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-xl font-extrabold text-primary sm:text-2xl">{brl(p.preco)}</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => dec(p.id)}
                        disabled={q === 0}
                        aria-label={`Remover um ${p.nome}`}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--mustard)]/30 bg-background text-foreground disabled:opacity-40"
                      >
                        <Minus className="h-5 w-5" />
                      </button>
                      <span className="w-7 text-center text-base font-bold">{q}</span>
                      <button
                        onClick={() => inc(p.id)}
                        aria-label={`Adicionar um ${p.nome}`}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow"
                      >
                        <Plus className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Carrinho flutuante */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button
            disabled={totalItens === 0}
            className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full bg-primary px-5 py-3 text-primary-foreground shadow-2xl shadow-primary/40 transition disabled:opacity-50 sm:px-6"
          >
            <div className="relative">
              <ShoppingCart className="h-5 w-5" />
              {totalItens > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--mustard)] px-1 text-[10px] font-bold text-[#3a1d0c]">
                  {totalItens}
                </span>
              )}
            </div>
            <span className="text-sm font-bold sm:text-base">
              Ver carrinho · {brl(total)}
            </span>
          </button>
        </SheetTrigger>
        <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="text-[var(--mustard)]">Resumo da reserva</SheetTitle>
          </SheetHeader>

          <div className="mt-4 flex-1 overflow-y-auto">
            {selecionados.length === 0 ? (
              <p className="text-sm text-foreground/70">Seu carrinho está vazio.</p>
            ) : (
              <ul className="divide-y divide-[var(--mustard)]/15">
                {selecionados.map((p) => {
                  const q = qtd[p.id] ?? 0;
                  return (
                    <li key={p.id} className="flex items-center gap-3 py-3">
                      {p.img ? <img src={p.img} alt="" className="h-12 w-12 rounded-md object-cover" /> : <div aria-hidden className="flex h-12 w-12 items-center justify-center rounded-md bg-[var(--mustard)]/10">🍽️</div>}
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-foreground">{p.nome}</p>
                        <p className="text-xs text-foreground/70">
                          {q} × {brl(p.preco)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => dec(p.id)}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--mustard)]/30"
                          aria-label="Diminuir"
                        >
                          <Minus className="h-5 w-5" />
                        </button>
                        <span className="w-6 text-center text-base font-bold">{q}</span>
                        <button
                          onClick={() => inc(p.id)}
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground"
                          aria-label="Aumentar"
                        >
                          <Plus className="h-5 w-5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="mt-4 flex items-center justify-between rounded-lg bg-[var(--cream)]/60 px-3 py-2">
              <span className="text-sm font-semibold text-foreground/80">Subtotal</span>
              <span className="text-lg font-bold text-foreground">{brl(total)}</span>
            </div>

            <div className="mt-5 space-y-3">
              <div>
                <Label htmlFor="nome">Seu nome *</Label>
                <Input
                  id="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Como podemos te chamar?"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="datahora">Data e hora da reserva *</Label>
                <Input
                  id="datahora"
                  value={dataHora}
                  onChange={(e) => setDataHora(e.target.value)}
                  placeholder="Ex.: Domingo 14/12 às 12h"
                  className="mt-1"
                />
              </div>
              {erro && <p className="text-sm font-semibold text-destructive">{erro}</p>}
            </div>
          </div>

          <button
            onClick={confirmar}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-base font-bold text-white shadow-lg transition hover:bg-[#1ebe5d] disabled:opacity-50"
            disabled={selecionados.length === 0}
          >
            <MessageCircle className="h-5 w-5" />
            Confirmar Reserva via WhatsApp
          </button>
        </SheetContent>
      </Sheet>
    </main>
  );
}
