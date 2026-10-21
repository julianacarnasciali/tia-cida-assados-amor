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

const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

const IMG = {
  espetinhos: u("1555939594-58d7cb561ad1"),
  jantinhaSimples: u("1547592180-85f173990554"),
  jantinha1: u("1600891964092-4316c288032e"),
  jantinha2: u("1504674900247-0877df9cc836"),
  comboIndividual: u("1544025162-d76694265947"),
  comboCompleto: u("1600891964092-4316c288032e"),
  arroz: u("1512058564366-18510be2db19"),
  paoDeAlho: u("1547592180-85f173990554"),
  coca2l: u("1622483767028-3f66f32aef97"),
  coca: u("1554866585-cd94860890b7"),
  guarana: u("1581636625402-29b2a704ef13"),
  refriLata: u("1548839140-29a749e1cf4d"),
  agua: u("1548839140-29a749e1cf4d"),
  cervejaMug: u("1608270586620-248524c67de9"),
  cervejaTaps: u("1567696911980-2eed69a46042"),
  pudim: u("1551024506-0bccd828d307"),
  brownieBrigadeiro: u("1606313564200-e75d5e30476c"),
  brownie: u("1607920591413-4ec007e70023"),
  guloseimas: u("1558961363-fa8fdf82db35"),
  freegels: u("1582058091505-f87a2e55a40f"),
};

type Produto = {
  id: string;
  nome: string;
  desc: string;
  preco: number;
  categoria:
    | "Assados de Domingo"
    | "Espetinhos"
    | "Jantinhas e Combos"
    | "Acompanhamentos"
    | "Bebidas"
    | "Sobremesas";
  img: string;
};

const PRODUTOS: Produto[] = [
  // ── ASSADOS DE DOMINGO ─────────────────────────────────────────────
  {
    id: "frango-assado-farofa",
    nome: "Frango Assado com Farofa",
    desc: "Frango douradinho e suculento, temperado com ervas e servido com a farofinha da casa.",
    preco: 59.9,
    categoria: "Assados de Domingo",
    img: frangoAsset.url,
  },
  {
    id: "costela-boi-kg",
    nome: "Costela de Boi (kg)",
    desc: "Costela bovina assada lentamente, caramelizada e caindo do osso.",
    preco: 72.9,
    categoria: "Assados de Domingo",
    img: costelaAsset.url,
  },
  {
    id: "costela-suina-kg",
    nome: "Costela Suína (kg)",
    desc: "Costela suína suculenta, assada até aquele dourado perfeito de domingo.",
    preco: 72.9,
    categoria: "Assados de Domingo",
    img: costelaAsset.url,
  },
  {
    id: "coxa-sobrecoxa",
    nome: "Coxa com Sobrecoxa",
    desc: "Coxinha suculenta assada até dourar com ervas e tempero caseiro.",
    preco: 12.9,
    categoria: "Assados de Domingo",
    img: coxaAsset.url,
  },
  {
    id: "linguica-espeto-2un",
    nome: "Linguiça no Espeto (2 un)",
    desc: "Linguiça artesanal na grelha, porção com 2 unidades. Aquele sabor de churrasco.",
    preco: 9.9,
    categoria: "Assados de Domingo",
    img: linguicaAsset.url,
  },

  // ── ESPETINHOS ─────────────────────────────────────────────────────
  {
    id: "espetinho-carne",
    nome: "Espetinho de Carne",
    desc: "Carne macia e suculenta direto da grelha, no ponto certo.",
    preco: 10.5,
    categoria: "Espetinhos",
    img: IMG.espetinhos,
  },
  {
    id: "espetinho-frango",
    nome: "Espetinho de Frango",
    desc: "Frango grelhado no espeto, dourado e bem temperado.",
    preco: 8.5,
    categoria: "Espetinhos",
    img: IMG.espetinhos,
  },
  {
    id: "espetinho-coracao",
    nome: "Espetinho de Coração",
    desc: "Coração de galinha no espeto, o clássico que nunca sai de moda.",
    preco: 9.5,
    categoria: "Espetinhos",
    img: IMG.espetinhos,
  },
  {
    id: "espetinho-queijo-coalho",
    nome: "Espetinho de Queijo Coalho",
    desc: "Queijo coalho na brasa, dourado por fora e cremoso por dentro.",
    preco: 9.0,
    categoria: "Espetinhos",
    img: IMG.espetinhos,
  },
  {
    id: "espetinho-copa-lombo",
    nome: "Espetinho de Copa Lombo",
    desc: "Copa e lombo suculentos no espeto, com o tempero da casa.",
    preco: 8.5,
    categoria: "Espetinhos",
    img: IMG.espetinhos,
  },
  {
    id: "espetinho-xixo",
    nome: "Espetinho Xixo",
    desc: "O clássico xixo direto da grelha, no ponto e bem dourado.",
    preco: 9.5,
    categoria: "Espetinhos",
    img: IMG.espetinhos,
  },
  {
    id: "espetinho-linguica-toscana",
    nome: "Espetinho de Linguiça Toscana",
    desc: "Linguiça toscana artesanal na grelha, suculenta e douradinha.",
    preco: 9.9,
    categoria: "Espetinhos",
    img: linguicaAsset.url,
  },

  // ── JANTINHAS E COMBOS ─────────────────────────────────────────────
  {
    id: "jantinha-simples",
    nome: "Jantinha Simples",
    desc: "Porção individual da casa, servida quentinha e caprichada.",
    preco: 9.9,
    categoria: "Jantinhas e Combos",
    img: IMG.jantinhaSimples,
  },
  {
    id: "jantinha-1-espetinho",
    nome: "Jantinha + 1 Espetinho",
    desc: "A jantinha da casa acompanhada de 1 espetinho da sua preferência.",
    preco: 19.9,
    categoria: "Jantinhas e Combos",
    img: IMG.jantinha1,
  },
  {
    id: "jantinha-2-espetinhos",
    nome: "Jantinha + 2 Espetinhos",
    desc: "A jantinha da casa acompanhada de 2 espetinhos da sua preferência.",
    preco: 24.9,
    categoria: "Jantinhas e Combos",
    img: IMG.jantinha2,
  },
  {
    id: "combo-individual",
    nome: "Combo Individual",
    desc: "Combo individual completo, perfeito pra uma pessoa sair satisfeita.",
    preco: 29.9,
    categoria: "Jantinhas e Combos",
    img: IMG.comboIndividual,
  },
  {
    id: "combo-churrasco-domingo-completo",
    nome: "Combo Churrasco de Domingo Completo",
    desc: "O combo completo pra mesa de domingo: churrasco e acompanhamentos pra família toda.",
    preco: 126.9,
    categoria: "Jantinhas e Combos",
    img: IMG.comboCompleto,
  },

  // ── ACOMPANHAMENTOS ────────────────────────────────────────────────
  {
    id: "farofinha-tia-cida",
    nome: "Farofinha Tia Cida",
    desc: "A famosa farofa crocante feita com a receita secreta da família.",
    preco: 6.5,
    categoria: "Acompanhamentos",
    img: farofaAsset.url,
  },
  {
    id: "risoto-250g",
    nome: "Risoto 250g",
    desc: "Risoto cremoso da casa em porção de 250g.",
    preco: 9.9,
    categoria: "Acompanhamentos",
    img: risotoAsset.url,
  },
  {
    id: "risoto-500g",
    nome: "Risoto 500g",
    desc: "Risoto cremoso da casa em porção de 500g.",
    preco: 19.9,
    categoria: "Acompanhamentos",
    img: risotoAsset.url,
  },
  {
    id: "maionese-branca-250g",
    nome: "Maionese Branca 250g",
    desc: "Maionese caseira tradicional em porção de 250g.",
    preco: 8.9,
    categoria: "Acompanhamentos",
    img: maioneseAsset.url,
  },
  {
    id: "maionese-branca-500g",
    nome: "Maionese Branca 500g",
    desc: "Maionese caseira tradicional em porção de 500g.",
    preco: 17.9,
    categoria: "Acompanhamentos",
    img: maioneseAsset.url,
  },
  {
    id: "maionese-colorida-250g",
    nome: "Maionese Colorida 250g",
    desc: "Maionese colorida da casa em porção de 250g.",
    preco: 8.9,
    categoria: "Acompanhamentos",
    img: maioneseAsset.url,
  },
  {
    id: "maionese-colorida-500g",
    nome: "Maionese Colorida 500g",
    desc: "Maionese colorida da casa em porção de 500g.",
    preco: 17.9,
    categoria: "Acompanhamentos",
    img: maioneseAsset.url,
  },
  {
    id: "arroz-individual",
    nome: "Arroz Individual",
    desc: "Arroz soltinho e bem temperado, porção individual.",
    preco: 6.9,
    categoria: "Acompanhamentos",
    img: IMG.arroz,
  },
  {
    id: "arroz-grande",
    nome: "Arroz Grande",
    desc: "Arroz soltinho e bem temperado, porção grande.",
    preco: 11.9,
    categoria: "Acompanhamentos",
    img: IMG.arroz,
  },
  {
    id: "batata-assada-500g",
    nome: "Batata Assada 500g",
    desc: "Batatinhas com casca, douradas no forno com alecrim. 500g.",
    preco: 9.9,
    categoria: "Acompanhamentos",
    img: batatinhasAsset.url,
  },
  {
    id: "pao-de-alho",
    nome: "Pão de Alho",
    desc: "Pão de alho douradinho, direto da grelha pra mesa.",
    preco: 7.0,
    categoria: "Acompanhamentos",
    img: IMG.paoDeAlho,
  },

  // ── BEBIDAS ────────────────────────────────────────────────────────
  {
    id: "coca-2l",
    nome: "Coca-Cola Original ou Zero 2L",
    desc: "Refrigerante gelado pra acompanhar o almoço de domingo.",
    preco: 15.9,
    categoria: "Bebidas",
    img: IMG.coca2l,
  },
  {
    id: "coca-600ml",
    nome: "Coca-Cola Original ou Zero 600ml",
    desc: "Refrigerante gelado no tamanho ideal pro seu combo.",
    preco: 10.0,
    categoria: "Bebidas",
    img: IMG.coca,
  },
  {
    id: "coca-200ml",
    nome: "Coca-Cola Original ou Zero 200ml",
    desc: "Aquele gostinho de coca geladinha em porção individual.",
    preco: 4.0,
    categoria: "Bebidas",
    img: IMG.coca,
  },
  {
    id: "guarana-200ml",
    nome: "Guaraná 200ml",
    desc: "Guaraná gelado, o clássico brasileiro do almoço de domingo.",
    preco: 3.5,
    categoria: "Bebidas",
    img: IMG.guarana,
  },
  {
    id: "guarana-zero-200ml",
    nome: "Guaraná Zero 200ml",
    desc: "Guaraná gelado sem açúcar, sabor completo.",
    preco: 4.4,
    categoria: "Bebidas",
    img: IMG.guarana,
  },
  {
    id: "cini-200ml",
    nome: "Cini 200ml",
    desc: "Guaraná Cini gelado em porção individual.",
    preco: 3.5,
    categoria: "Bebidas",
    img: IMG.guarana,
  },
  {
    id: "cini-2l",
    nome: "Cini 2L",
    desc: "Guaraná Cini gelado pra mesa toda compartilhar.",
    preco: 9.9,
    categoria: "Bebidas",
    img: IMG.guarana,
  },
  {
    id: "sprite-zero-200ml",
    nome: "Sprite Zero 200ml",
    desc: "Refrigerante de limão gelado, sem açúcar.",
    preco: 3.5,
    categoria: "Bebidas",
    img: IMG.refriLata,
  },
  {
    id: "fanta-laranja-200ml",
    nome: "Fanta Laranja 200ml",
    desc: "Refrigerante de laranja gelado e refrescante.",
    preco: 3.5,
    categoria: "Bebidas",
    img: IMG.refriLata,
  },
  {
    id: "agua-mineral",
    nome: "Água Mineral",
    desc: "Água mineral geladinha pra acompanhar.",
    preco: 3.5,
    categoria: "Bebidas",
    img: IMG.agua,
  },
  {
    id: "agua-serra-abacaxi-2l",
    nome: "Água da Serra Abacaxi 2L",
    desc: "Água com gás sabor abacaxi, refrescante e diferente.",
    preco: 9.9,
    categoria: "Bebidas",
    img: IMG.agua,
  },
  {
    id: "brahma-350ml",
    nome: "Brahma 350ml",
    desc: "Cerveja gelada pra brindar o domingo.",
    preco: 5.5,
    categoria: "Bebidas",
    img: IMG.cervejaMug,
  },
  {
    id: "spaten-473ml",
    nome: "Spaten 473ml",
    desc: "Cerveja artesanal lager gelada, 473ml.",
    preco: 15.9,
    categoria: "Bebidas",
    img: IMG.cervejaTaps,
  },
  {
    id: "heineken-350ml",
    nome: "Heineken 350ml",
    desc: "Cerveja premium gelada pra acompanhar os espetinhos.",
    preco: 8.0,
    categoria: "Bebidas",
    img: IMG.cervejaTaps,
  },
  {
    id: "amstel-350ml",
    nome: "Amstel 350ml",
    desc: "Cerveja gelada de sabor marcante, 350ml.",
    preco: 6.0,
    categoria: "Bebidas",
    img: IMG.cervejaMug,
  },

  // ── SOBREMESAS ─────────────────────────────────────────────────────
  {
    id: "pudim-inteiro",
    nome: "Pudim Inteiro",
    desc: "Pudim de leite condensado cremoso com calda de caramelo, inteiro. Receita da vovó.",
    preco: 35.0,
    categoria: "Sobremesas",
    img: IMG.pudim,
  },
  {
    id: "pudim-medio",
    nome: "Pudim Médio",
    desc: "Pudim de leite condensado cremoso, porção média.",
    preco: 10.0,
    categoria: "Sobremesas",
    img: IMG.pudim,
  },
  {
    id: "pudim-mini",
    nome: "Pudim Mini",
    desc: "Pudim de leite condensado cremoso, tamanho mini pra fechar com chave de ouro.",
    preco: 4.9,
    categoria: "Sobremesas",
    img: IMG.pudim,
  },
  {
    id: "brownie-brigadeiro",
    nome: "Brownie Brigadeiro",
    desc: "Brownie cremoso de brigadeiro, feito na hora.",
    preco: 8.0,
    categoria: "Sobremesas",
    img: IMG.brownieBrigadeiro,
  },
  {
    id: "brownie-ninho",
    nome: "Brownie Ninho",
    desc: "Brownie cremoso com leite Ninho, simplesmente delicioso.",
    preco: 8.0,
    categoria: "Sobremesas",
    img: IMG.brownie,
  },
  {
    id: "brownie-prestigio",
    nome: "Brownie Prestígio",
    desc: "Brownie cremoso de chocolate com coco, sabores que combinam.",
    preco: 8.0,
    categoria: "Sobremesas",
    img: IMG.brownie,
  },
  {
    id: "pe-de-moleque",
    nome: "Pé de Moleque",
    desc: "Doce de amendoim caseiro, crocante e caramelizado.",
    preco: 3.5,
    categoria: "Sobremesas",
    img: IMG.guloseimas,
  },
  {
    id: "trento",
    nome: "Trento",
    desc: "Bombom de chocolate gelado pra fechar o almoço.",
    preco: 3.5,
    categoria: "Sobremesas",
    img: IMG.brownieBrigadeiro,
  },
  {
    id: "freegels",
    nome: "Freegels",
    desc: "Geladinho cremoso pra refrescar o domingo.",
    preco: 2.5,
    categoria: "Sobremesas",
    img: IMG.freegels,
  },
  {
    id: "pacoca",
    nome: "Paçoca",
    desc: "Paçoca de amendoim caseira, doce de feira.",
    preco: 1.0,
    categoria: "Sobremesas",
    img: IMG.guloseimas,
  },
];

const CATEGORIAS = [
  "Todos",
  "Assados de Domingo",
  "Espetinhos",
  "Jantinhas e Combos",
  "Acompanhamentos",
  "Bebidas",
  "Sobremesas",
] as const;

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
