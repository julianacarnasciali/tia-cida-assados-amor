import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Minus, Plus, ShoppingCart, ArrowLeft, MessageCircle } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import frangoAsset from "@/assets/cardapio-frango.png.asset.json";
import costelaAsset from "@/assets/cardapio-costela.png.asset.json";
import coxaAsset from "@/assets/cardapio-coxa.png.asset.json";
import linguicaAsset from "@/assets/cardapio-linguica.png.asset.json";
import farofaAsset from "@/assets/acompanha-farofa.png.asset.json";
import risotoAsset from "@/assets/acompanha-risoto.png.asset.json";
import batatinhasAsset from "@/assets/acompanha-batatinhas.png.asset.json";
import maioneseAsset from "@/assets/acompanha-maionese.png.asset.json";

export const Route = createFileRoute("/cardapio")({
  component: CardapioPage,
  head: () => ({
    meta: [
      { title: "Cardápio Digital | Assados Tia Cida" },
      { name: "description", content: "Monte seu pedido no cardápio digital da Assados Tia Cida e reserve com antecedência pelo WhatsApp." },
      { property: "og:title", content: "Cardápio Digital | Assados Tia Cida" },
      { property: "og:description", content: "Monte seu pedido e reserve seu assado de domingo pelo WhatsApp." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/cardapio" }],
  }),
});

const WHATSAPP_NUMBER = "5541991118230";

type Produto = {
  id: string;
  nome: string;
  desc: string;
  preco: number;
  categoria: "Pratos Principais" | "Acompanhamentos" | "Bebidas" | "Sobremesas";
  img: string;
};

const PRODUTOS: Produto[] = [
  {
    id: "frango-inteiro",
    nome: "Frango Assado Inteiro",
    desc: "Frango douradinho temperado com ervas frescas. Acompanha farofa secreta da família.",
    preco: 79.9,
    categoria: "Pratos Principais",
    img: frangoAsset.url,
  },
  {
    id: "costela-kg",
    nome: "Costela Assada (kg)",
    desc: "Costela bovina caramelizada, no ponto, caindo do osso.",
    preco: 119.9,
    categoria: "Pratos Principais",
    img: costelaAsset.url,
  },
  {
    id: "coxa-sobrecoxa",
    nome: "Coxa com Sobrecoxa",
    desc: "Coxa suculenta assada até dourar com ervas e tempero caseiro.",
    preco: 32.9,
    categoria: "Pratos Principais",
    img: coxaAsset.url,
  },
  {
    id: "linguica-toscana",
    nome: "Espeto de Linguiça Toscana",
    desc: "Linguiça artesanal na grelha. 3 unidades. Aquele sabor de churrasco.",
    preco: 28.0,
    categoria: "Pratos Principais",
    img: linguicaAsset.url,
  },
  {
    id: "farofa-secreta",
    nome: "Farofa Secreta da Família",
    desc: "A famosa farofa crocante feita com a receita da Tia Cida.",
    preco: 18.0,
    categoria: "Acompanhamentos",
    img: farofaAsset.url,
  },
  {
    id: "risoto-frango",
    nome: "Risoto de Frango",
    desc: "Risoto cremoso com frango desfiado, ervilha e milho.",
    preco: 24.0,
    categoria: "Acompanhamentos",
    img: risotoAsset.url,
  },
  {
    id: "batatinhas",
    nome: "Mini Batatas Assadas",
    desc: "Batatinhas com casca, douradas no forno com alecrim.",
    preco: 22.0,
    categoria: "Acompanhamentos",
    img: batatinhasAsset.url,
  },
  {
    id: "maionese-batata",
    nome: "Maionese de Batatas",
    desc: "Maionese caseira tradicional com batatas selecionadas.",
    preco: 20.0,
    categoria: "Acompanhamentos",
    img: maioneseAsset.url,
  },
  {
    id: "guarana-2l",
    nome: "Guaraná 2L",
    desc: "Refrigerante gelado para acompanhar o almoço de domingo.",
    preco: 12.0,
    categoria: "Bebidas",
    img: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "suco-laranja",
    nome: "Suco de Laranja Natural 1L",
    desc: "Suco natural feito na hora, sem açúcar adicionado.",
    preco: 16.0,
    categoria: "Bebidas",
    img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "pudim",
    nome: "Pudim de Leite Condensado",
    desc: "Pudim cremoso com calda de caramelo. Receita da vovó.",
    preco: 14.0,
    categoria: "Sobremesas",
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "brigadeirao",
    nome: "Brigadeirão",
    desc: "Sobremesa de chocolate cremosa, fatia generosa.",
    preco: 14.0,
    categoria: "Sobremesas",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
  },
];

const CATEGORIAS = ["Todos", "Pratos Principais", "Acompanhamentos", "Bebidas", "Sobremesas"] as const;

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
      <header className="sticky top-0 z-30 border-b border-[var(--mustard)]/20 bg-[var(--cream)]/95 backdrop-blur">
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
                <img
                  src={p.img}
                  alt={p.nome}
                  loading="lazy"
                  className="h-28 w-28 shrink-0 rounded-xl object-cover sm:h-32 sm:w-32"
                />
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
                      <img src={p.img} alt="" className="h-12 w-12 rounded-md object-cover" />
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
