import { useEffect, useMemo, useRef, useState } from "react";
import { Close, Content } from "@radix-ui/react-dialog";
import {
  ArrowRight,
  ArrowUpRight,
  Instagram,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Utensils,
  X,
  ZoomIn,
} from "lucide-react";
import { Dialog, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { origemDaSessao, type OrigemPedido } from "@/lib/origem-pedido";
import { SITE_PRINCIPAL } from "@/lib/natal-site";
import logoPrincipal from "@/assets/logo-principal.jpg";
import mesaAsset from "@/assets/acompanhamentos-caseiros.jpg";
import arrozBrancoFoto from "@/assets/ceia-arroz-branco.jpg";
import arrozGregaFoto from "@/assets/ceia-arroz-grega.jpg";
import maioneseTradicionalFoto from "@/assets/ceia-maionese-tradicional.jpg";
import maioneseColoridaFoto from "@/assets/ceia-maionese-colorida.jpg";
import batatinhasFoto from "@/assets/ceia-batatinhas.jpg";
import farofinhaFoto from "@/assets/ceia-farofinha.jpg";
import frangoMesaAsset from "@/assets/frango-assado-recheado-farofa.jpg";
import frangoAssadoAsset from "@/assets/frango-assado-sem-recheio.jpg";
import coxaAsset from "@/assets/coxa-sobrecoxa-assada.jpg";
import pudimGrandeAsset from "@/assets/pudim-leite-condensado.jpg";
import frangoSemRecheioFoto from "@/assets/frango-assado-sem-recheio.jpg";
import frangoRecheadoFoto from "@/assets/frango-assado-recheado-farofa.jpg";
import lomboFoto from "@/assets/lombo-suino-abacaxi-bacon.jpg";
import lagartoFoto from "@/assets/lagarto-molho-madeira.jpg";
import mousseFoto from "@/assets/mousse-maracuja.jpg";
import paveFoto from "@/assets/pave-chocolate.jpg";

const WHATSAPP_NUMBER = "5541991118230";
const TELEFONE = "(41) 99111-8230";
const PRAZO_ENCOMENDA = "22/12/2026";
const RETIRADA = "24/12/2026, das 14h às 18h";
const PRAZO_ANO_NOVO = "29/12/2026";
const RETIRADA_ANO_NOVO = "31/12/2026";
const ENDERECO = "Rua Roberto Koch, 418, Lindóia, Curitiba/PR";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rua+Roberto+Koch+418+Lindoia+Curitiba+PR";
const GOOGLE_BUSINESS_URL =
  "https://www.google.com/maps/place/Assados+Tia+Cida/data=!4m2!3m1!1s0x0:0xbb098b35778d527b";
const INSTAGRAM_URL = "https://instagram.com/assadostiacida";

const wa = (texto: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
const WHATSAPP_CEIA = wa(
  "Olá! Quero montar minha ceia de fim de ano da Assados Tia Cida.",
);
const WHATSAPP_ANO_NOVO = wa(
  "Olá! Quero consultar a Ceia de Ano Novo da Assados Tia Cida.",
);

const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

type Ocasiao = "natal" | "ano-novo";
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
  destaque?: boolean;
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
    img: coxaAsset,
    alt: "Coxa com sobrecoxa assada do Combo Individual da Assados Tia Cida em Curitiba",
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
    img: frangoMesaAsset,
    alt: "Frango assado do Combo Econômico Família da Assados Tia Cida em Curitiba",
    itens: [
      "1 frango assado recheado com farofa (aprox. 2,2 a 2,5 kg)",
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
    img: mesaAsset,
    alt: "Acompanhamentos caseiros do Combo Ceia Completa da Assados Tia Cida em Curitiba",
    destaque: true,
    itens: [
      "Frango assado recheado com farofa (aprox. 2,2 a 2,5 kg)",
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
};

const AV = "Aves e carnes" as const;
const AC = "Acompanhamentos" as const;
const SO = "Sobremesas" as const;
const a = (
  id: string,
  nome: string,
  preco: number,
  grupo: Grupo,
  img?: string,
): Avulso => (img ? { id, nome, preco, grupo, img } : { id, nome, preco, grupo });

const AVULSOS: Avulso[] = [
  a("frango-sem-recheio", "Frango assado aprox. 2,2 a 2,5 kg — sem recheio", 68.9, AV, frangoSemRecheioFoto),
  a("frango-recheado", "Frango assado aprox. 2,2 a 2,5 kg — recheado com farofa", 71.9, AV, frangoRecheadoFoto),
  a("lombo-440", "Lombo suíno com abacaxi e bacon — 440 g", 49.9, AV, lomboFoto),
  a("lombo-880", "Lombo suíno com abacaxi e bacon — 880 g", 94.9, AV, lomboFoto),
  a("lagarto-400", "Lagarto ao molho madeira — 400 g", 54.9, AV, lagartoFoto),
  a("lagarto-800", "Lagarto ao molho madeira — 800 g", 104.9, AV, lagartoFoto),

  a("arroz-branco-ind", "Arroz branco individual 150 g", 6.9, AC, arrozBrancoFoto),
  a("arroz-branco-grande", "Arroz branco grande 350 g", 11.9, AC, arrozBrancoFoto),
  a("arroz-grega-ind", "Arroz à grega individual 160 g", 7.9, AC, arrozGregaFoto),
  a("arroz-grega-grande", "Arroz à grega grande 370 g", 13.9, AC, arrozGregaFoto),
  a("maionese-trad-250", "Maionese de batata tradicional 250 g", 9.9, AC, maioneseTradicionalFoto),
  a("maionese-trad-500", "Maionese de batata tradicional 500 g", 17.9, AC, maioneseTradicionalFoto),
  a("maionese-colorida-250", "Maionese de batata colorida 250 g", 9.9, AC, maioneseColoridaFoto),
  a("maionese-colorida-500", "Maionese de batata colorida 500 g", 17.9, AC, maioneseColoridaFoto),
  a("batatinha", "Batatinha assada aprox. 500 g", 9.9, AC, batatinhasFoto),
  a("farofinha", "Farofinha 100 g", 6.5, AC, farofinhaFoto),

  a("pudim-ind", "Pudim individual aprox. 120 g", 10, SO, pudimGrandeAsset),
  a("pudim-grande", "Pudim grande 600 g", 40, SO, pudimGrandeAsset),
  a("mousse-ind", "Mousse de maracujá individual aprox. 120 g", 12, SO, mousseFoto),
  a("mousse-grande", "Mousse de maracujá grande 500 g", 45, SO, mousseFoto),
  a("pave-ind", "Pavê de chocolate individual aprox. 150 g", 15, SO, paveFoto),
  a("pave-grande", "Pavê de chocolate grande 700 g", 55, SO, paveFoto),
];

const GRUPOS: Grupo[] = [AV, AC, SO];

const FATOS = [
  "Feito por encomenda",
  "Produção artesanal limitada",
  "Retirada na loja: 24/12 e 31/12",
];

const PASSOS = [
  {
    titulo: "Monte o pedido",
    texto:
      "Escolha os combos e os itens avulsos aqui na página, diga se é para o Natal ou o Ano Novo e envie o resumo pelo WhatsApp.",
  },
  {
    titulo: "Aguarde a confirmação da loja",
    texto:
      "A loja confere a disponibilidade e responde pelo WhatsApp com as instruções do sinal.",
  },
  {
    titulo: "Pague o sinal de 50% e retire",
    texto:
      "Sinal de 50% via Pix ou cartão, depois da confirmação. Retirada na loja: no Natal, em 24/12/2026, das 14h às 18h; no Ano Novo, em 31/12/2026, com horário confirmado pela loja.",
  },
];

const FAQ = [
  {
    p: "Até quando posso encomendar?",
    r: `Para o Natal, até ${PRAZO_ENCOMENDA} ou até atingirmos o limite artesanal da cozinha — o que acontecer primeiro. Para o Ano Novo, até ${PRAZO_ANO_NOVO} ou até o mesmo limite.`,
  },
  {
    p: "Como funciona o pagamento?",
    r: "Depois que a loja confirma a disponibilidade, você paga um sinal de 50% via Pix ou cartão. As instruções chegam pelo WhatsApp.",
  },
  {
    p: "Como é a retirada?",
    r: `No Natal, apenas na loja, em ${RETIRADA}, na ${ENDERECO}. No Ano Novo, a retirada é em ${RETIRADA_ANO_NOVO}, e a loja confirma o horário pelo WhatsApp. Não há entrega nesta campanha.`,
  },
  {
    p: "Enviar o formulário já garante o meu pedido?",
    r: "Não. O formulário monta o resumo e abre o WhatsApp da loja para você enviar. O pedido só é confirmado depois que a loja valida a disponibilidade e recebe o sinal de 50%.",
  },
  {
    p: "O cardápio do Ano Novo é o mesmo?",
    r: "Sim, os combos e itens avulsos são os mesmos. Escolha “Ano Novo” no formulário: encomendas até 29/12/2026, retirada em 31/12/2026 e horário confirmado pela loja no WhatsApp.",
  },
];

const btnPrimario =
  "inline-flex items-center justify-center gap-2 rounded-full bg-wine px-7 py-4 text-base font-bold text-wine-foreground shadow-lg shadow-wine/20 transition hover:bg-wine-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine";
const btnSecundario =
  "inline-flex items-center justify-center gap-2 rounded-full border border-cocoa/35 px-7 py-4 text-base font-bold text-cocoa transition hover:border-cocoa hover:bg-cocoa/5";
const campo =
  "mt-1.5 w-full rounded-sm border border-cocoa/25 bg-ivory px-3.5 py-3 text-base text-cocoa placeholder:text-cocoa/45 focus:border-wine focus:outline-hidden focus:ring-2 focus:ring-wine/25";
const rotulo =
  "text-xs font-bold uppercase tracking-[0.14em] text-cocoa/75";

function Sobretitulo({
  children,
  claro = false,
}: {
  children: React.ReactNode;
  claro?: boolean;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em]",
        claro ? "text-gold" : "text-terracotta-deep",
      )}
    >
      <span aria-hidden className="h-px w-8 bg-gold" />
      {children}
    </p>
  );
}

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
    <div className="flex shrink-0 items-center gap-1.5">
      <button
        type="button"
        onClick={onDec}
        disabled={qtd === 0}
        aria-label={`Remover um ${nome}`}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/30 text-cocoa transition hover:bg-cocoa/5 disabled:opacity-35"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-7 text-center text-base font-extrabold tabular-nums">
        {qtd}
      </span>
      <button
        type="button"
        onClick={onInc}
        aria-label={`Adicionar um ${nome}`}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-wine text-wine-foreground shadow transition hover:bg-wine-deep"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

function FotoDoPrato({ nome, imagem }: { nome: string; imagem: string }) {
  return (
    <Dialog>
      <DialogTrigger
        type="button"
        aria-label={`Ampliar foto: ${nome}`}
        className="group relative block size-16 cursor-zoom-in rounded-md bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine sm:size-[4.5rem]"
      >
        <img
          src={imagem}
          alt=""
          loading="lazy"
          width={72}
          height={72}
          className="size-full rounded-md object-cover"
        />
        <span className="absolute bottom-1 right-1 rounded-full bg-ivory p-1 text-wine shadow-sm">
          <ZoomIn aria-hidden="true" className="size-3.5" />
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-full top-1/2 z-20 hidden w-56 -translate-y-1/2 pl-2 opacity-0 group-hover:opacity-100 group-data-[state=open]:invisible lg:block motion-safe:scale-95 motion-safe:transition-[opacity,scale] motion-safe:duration-200 motion-safe:group-hover:scale-100"
        >
          <img
            src={imagem}
            alt=""
            loading="lazy"
            width={216}
            height={192}
            className="aspect-square w-full rounded-lg border border-cocoa/15 bg-ivory object-cover shadow-xl"
          />
        </span>
      </DialogTrigger>

      <DialogPortal>
        <DialogOverlay className="motion-reduce:animate-none" />
        <Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 m-auto flex h-fit max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-2xl flex-col overflow-auto rounded-xl bg-ivory text-cocoa shadow-2xl focus:outline-none motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95 motion-safe:duration-200"
        >
          <header className="flex items-center justify-between gap-3 px-4 py-2 sm:px-5">
            <DialogTitle className="font-natal text-lg font-semibold sm:text-xl">
              {nome}
            </DialogTitle>
            <Close
              aria-label="Fechar foto"
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-wine hover:bg-wine/10 focus-visible:outline-2 focus-visible:outline-wine"
            >
              <X aria-hidden="true" className="size-5" />
            </Close>
          </header>
          <img
            src={imagem}
            alt=""
            className="max-h-[min(70dvh,42rem)] w-full object-contain"
          />
        </Content>
      </DialogPortal>
    </Dialog>
  );
}

/**
 * Landing "Ceias de fim de ano". `standalone` = servida na raiz do subdomínio
 * da campanha, onde os links para o site de domingo saem para o domínio principal.
 */
export function NatalLanding({ standalone = false }: { standalone?: boolean }) {
  const [ocasiao, setOcasiao] = useState<Ocasiao>("natal");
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
  const [registrando, setRegistrando] = useState(false);
  const [registroFalhou, setRegistroFalhou] = useState(false);
  const origem = useRef<OrigemPedido | null>(null);
  const ultimoRegistro = useRef<{ resumo: string; id: string } | null>(null);
  const envioEmAndamento = useRef(false);
  const ultimoLeadRegistrado = useRef<string | null>(null);

  useEffect(() => {
    origem.current = origemDaSessao();
  }, []);

  const natal = ocasiao === "natal";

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
    AVULSOS.forEach((av) => {
      t += av.preco * (avulsoQtd[av.id] ?? 0);
    });
    return t;
  }, [comboQtd, comboOp, avulsoQtd]);

  const totalItens = useMemo(() => {
    let n = 0;
    COMBOS.forEach((c) => {
      n += comboQtd[c.id] ?? 0;
    });
    AVULSOS.forEach((av) => {
      n += avulsoQtd[av.id] ?? 0;
    });
    return n;
  }, [comboQtd, avulsoQtd]);

  const combosEscolhidos = COMBOS.filter((c) => (comboQtd[c.id] ?? 0) > 0);
  const avulsosEscolhidos = AVULSOS.filter((av) => (avulsoQtd[av.id] ?? 0) > 0);

  const textoConsentimento =
    "Entendo que este pedido depende da confirmação da loja e do sinal de 50%.";

  const enviar = async () => {
    if (envioEmAndamento.current) return;
    const lista: string[] = [];
    if (!nome.trim()) lista.push("Informe seu nome.");
    if (nome.trim().length > 100) lista.push("Seu nome deve ter até 100 caracteres.");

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
    linhas.push(
      natal
        ? "*Ceia de Natal 2026 — Assados Tia Cida*"
        : "*Ceia de Ano Novo — Assados Tia Cida*",
    );
    linhas.push("");
    linhas.push(`*Ocasião:* ${natal ? "Natal" : "Ano Novo"}`);
    linhas.push(`*Cliente:* ${nome.trim()}`);
    linhas.push(`*WhatsApp:* ${whatsapp.trim()}`);
    linhas.push("");

    const inicioItens = linhas.length;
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

    if (avulsosEscolhidos.length > 0) {
      linhas.push("*Itens avulsos:*");
      avulsosEscolhidos.forEach((av) => {
        const q = avulsoQtd[av.id] ?? 0;
        linhas.push(`• ${q}x ${av.nome} — ${brl(av.preco * q)}`);
      });
      linhas.push("");
    }

    const itens = linhas.slice(inicioItens).join("\n").trim();

    if (obs.trim()) {
      linhas.push(`*Observações:* ${obs.trim()}`);
      linhas.push("");
    }

    linhas.push(`*Total estimado:* ${brl(total)}`);
    linhas.push("");
    if (natal) {
      linhas.push(`*Retirada:* ${RETIRADA}`);
      linhas.push(`*Endereço:* ${ENDERECO}`);
    } else {
      linhas.push(
        `*Retirada:* ${RETIRADA_ANO_NOVO} (horário a confirmar com a loja)`,
      );
      linhas.push(`*Endereço:* ${ENDERECO}`);
    }
    linhas.push("");
    linhas.push(textoConsentimento);

    const resumo = {
      cliente: nome.trim(),
      whatsapp: fones,
      ocasiao,
      itens,
      valor: Math.round(total * 100) / 100,
      origem: origem.current ?? origemDaSessao(),
    };
    const assinatura = JSON.stringify(resumo);
    if (ultimoRegistro.current?.resumo !== assinatura) {
      ultimoRegistro.current = { resumo: assinatura, id: crypto.randomUUID() };
    }
    const id = ultimoRegistro.current.id;
    linhas.push("", `*Referência do pedido:* ${id}`);

    // A janela é aberta no clique para permitir o encaminhamento depois da gravação.
    const janela = window.open("", "_blank");
    if (janela) janela.opener = null;
    envioEmAndamento.current = true;
    setRegistrando(true);
    setRegistroFalhou(false);
    setEnviado(false);
    try {
      const resposta = await fetch("/api/pedidos/ceia", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id, ...resumo }),
        signal: AbortSignal.timeout(8000),
      });
      setRegistroFalhou(!resposta.ok);
      if (resposta.ok && ultimoLeadRegistrado.current !== id) {
        ultimoLeadRegistrado.current = id;
        window.dispatchEvent(new Event("tia-cida:pedido-registrado"));
      }
    } catch {
      setRegistroFalhou(true);
    } finally {
      setRegistrando(false);
      envioEmAndamento.current = false;
    }

    setEnviado(true);
    const destino = wa(linhas.join("\n"));
    window.dispatchEvent(new Event("tia-cida:whatsapp-aberto"));
    if (janela && !janela.closed) janela.location.replace(destino);
    else window.location.assign(destino);
  };

  const destinoPedido = totalItens > 0 ? "#pedido" : "#ceia";

  return (
    <div
      id="topo"
      className="natal-paper min-h-screen pb-[calc(5.5rem_+_env(safe-area-inset-bottom))] font-sans text-cocoa lg:pb-0"
    >
      {/* 1. Faixa de capacidade */}
      <p className="bg-wine-deep px-4 py-2.5 text-center text-[11px] font-bold uppercase leading-snug tracking-[0.16em] text-wine-foreground sm:text-xs">
        Encomendas: Natal até 22/12 · Ano Novo até 29/12 — ou até atingirmos o
        limite artesanal
      </p>

      {/* 2. Cabeçalho */}
      <header className="sticky top-0 z-40 border-b border-cocoa/15 bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <a href="#topo" className="flex min-w-0 items-center gap-3">
            <img
              src={logoPrincipal}
              alt="Logo da Assados Tia Cida"
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 rounded-full border border-cocoa/20 object-cover"
            />
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-natal text-base font-semibold sm:text-lg">
                Assados Tia Cida
              </span>
              <span className="block truncate text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta-deep sm:text-[11px]">
                Ceias de fim de ano
              </span>
            </span>
          </a>
          <nav
            aria-label="Seções da página"
            className="hidden items-center gap-8 text-sm font-bold md:flex"
          >
            <a href="#ceia" className="hover:text-wine">
              A ceia
            </a>
            <a href="#cardapio" className="hover:text-wine">
              Cardápio
            </a>
            <a href="#como-encomendar" className="hover:text-wine">
              Como encomendar
            </a>
          </nav>
          <a
            href={destinoPedido}
            className="shrink-0 rounded-full bg-wine px-4 py-2.5 text-sm font-bold text-wine-foreground transition hover:bg-wine-deep sm:px-5"
          >
            Montar minha ceia
          </a>
        </div>
      </header>

      <main>
        {/* 3. Hero */}
        <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:pb-28 lg:pt-20">
          <div className="lg:col-span-5 lg:pt-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-wine/30 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-wine">
              Natal e Ano Novo 2026 · Curitiba
            </p>
            <h1 className="mt-6 font-natal text-[2.7rem] font-medium leading-[1.03] tracking-tight sm:text-6xl lg:text-[4.1rem]">
              A ceia da família,{" "}
              <em className="text-wine">com o carinho de sempre.</em>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-cocoa/80">
              Encomende sua ceia de Natal ou Ano Novo em Curitiba. A gente
              prepara frango assado, acompanhamentos e sobremesas com receita
              de família. Você retira na loja, no Lindóia.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#ceia" className={btnPrimario}>
                Escolher minha ceia
                <ArrowRight className="h-5 w-5" />
              </a>
              <a href="#cardapio" className={btnSecundario}>
                Ver o cardápio
              </a>
            </div>
            <a
              href={GOOGLE_BUSINESS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-wine underline decoration-wine/40 underline-offset-4 hover:decoration-wine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine"
            >
              Ver avaliações no Google
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>

          <figure className="relative lg:col-span-7 lg:pl-10">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -right-3 -top-3 hidden h-full w-full border border-gold lg:block"
              />
              <img
                src={mesaAsset}
                alt="Arroz, maionese, batatas e farofa caseiros da Assados Tia Cida"
                width={1248}
                height={832}
                fetchPriority="high"
                className="relative aspect-[4/3] w-full object-cover shadow-2xl shadow-cocoa/25 lg:aspect-[5/4]"
              />
              <img
                src={pudimGrandeAsset}
                alt="Fatia de pudim de leite da Assados Tia Cida"
                width={700}
                height={700}
                className="absolute -bottom-8 left-4 aspect-square w-28 border-[5px] border-ivory object-cover shadow-xl sm:w-40 lg:-left-2 lg:w-52"
              />
            </div>
            <figcaption className="mt-4 pl-36 text-right font-natal text-sm italic text-cocoa/65 sm:pl-48 lg:pl-56">
              Frango douradinho e acompanhamentos, da cozinha da Tia Cida.
            </figcaption>
          </figure>
        </section>

        {/* 4. Faixa de confiança */}
        <section aria-label="Como trabalhamos" className="border-y border-cocoa/15">
          <ul className="mx-auto grid max-w-6xl divide-y divide-cocoa/15 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
            {FATOS.map((f) => (
              <li
                key={f}
                className="flex items-center gap-3 py-4 text-[13px] font-bold uppercase tracking-[0.14em] sm:justify-center sm:px-4 sm:py-6 sm:text-center"
              >
                <span aria-hidden className="text-terracotta-deep">
                  ✦
                </span>
                {f}
              </li>
            ))}
          </ul>
        </section>

        {/* 5. Combos */}
        <section
          id="ceia"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 lg:py-28"
        >
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Sobretitulo>A ceia</Sobretitulo>
              <h2 className="mt-4 font-natal text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                Escolha o tamanho <em className="text-wine">da sua mesa</em>
              </h2>
            </div>
            <p className="text-base leading-relaxed text-cocoa/75 lg:col-span-4 lg:col-start-9">
              Três combos, o mesmo cardápio para o Natal e para o Ano Novo.
              Toque em + para somar ao pedido e escolha as opções de cada um.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:items-start lg:gap-6">
            {COMBOS.map((c) => {
              const q = comboQtd[c.id] ?? 0;
              return (
                <article
                  key={c.id}
                  className={cn(
                    "relative flex flex-col border bg-natal-card transition",
                    c.destaque
                      ? "border-wine/45 shadow-xl shadow-wine/10"
                      : "border-cocoa/15 shadow-sm",
                    q > 0 && "ring-2 ring-wine",
                  )}
                >
                  {c.destaque && (
                    <p className="bg-wine px-5 py-2 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-wine-foreground">
                      A mais completa
                    </p>
                  )}
                  <img
                    src={c.id === "ceia" ? (comboOp.ceia?.carne === 1 ? lagartoFoto : lomboFoto) : c.img}
                    alt={c.id === "ceia" ? (comboOp.ceia?.carne === 1 ? "Lagarto ao molho madeira da Assados Tia Cida" : "Lombo suíno com abacaxi e bacon da Assados Tia Cida") : c.alt}
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-pine">
                      {c.serve}
                    </p>
                    <h3 className="mt-2 font-natal text-[1.7rem] font-medium leading-tight">
                      {c.nome}
                    </h3>
                    <p className="mt-2 text-3xl font-extrabold tabular-nums text-terracotta-deep">
                      {brl(c.preco)}
                    </p>

                    <ul className="mt-5 divide-y divide-cocoa/10 border-y border-cocoa/10 text-[15px] leading-snug text-cocoa/85">
                      {c.itens.map((it) => (
                        <li key={it} className="py-2.5">
                          {it}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 space-y-4">
                      {c.opcoes.map((op) => (
                        <label key={op.id} className="block">
                          <span className={rotulo}>{op.label}</span>
                          <select
                            value={String(comboOp[c.id]?.[op.id] ?? 0)}
                            onChange={(e) =>
                              setOpcao(c.id, op.id, Number(e.target.value))
                            }
                            className={campo}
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

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-cocoa/15 pt-5 lg:mt-auto">
                      <span className="text-sm font-bold text-cocoa/70">
                        Quantidade
                      </span>
                      <QtyControl
                        qtd={q}
                        onInc={() => incCombo(c.id)}
                        onDec={() => decCombo(c.id)}
                        nome={c.nome}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 6. Avulsos */}
        <section
          id="cardapio"
          className="scroll-mt-20 border-y border-cocoa/15 bg-cream/45"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-28">
            <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <Sobretitulo>Cardápio avulso</Sobretitulo>
                <h2 className="mt-4 font-natal text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                  Monte <em className="text-wine">do seu jeito</em>
                </h2>
              </div>
              <p className="text-base leading-relaxed text-cocoa/75 lg:col-span-4 lg:col-start-9">
                Complete um combo ou componha a ceia inteira item a item. Toque
                ou clique na foto para ampliar.
              </p>
            </div>

            <div className="mt-12 space-y-14">
              {GRUPOS.map((g, gi) => (
                <div key={g}>
                  <div className="flex items-baseline gap-4 border-b border-cocoa/30 pb-3">
                    <span
                      aria-hidden
                      className="font-natal text-base italic text-terracotta-deep"
                    >
                      0{gi + 1}
                    </span>
                    <h3 className="font-natal text-2xl font-medium sm:text-3xl">
                      {g}
                    </h3>
                  </div>
                  <ul className="grid lg:grid-cols-2 lg:gap-x-14">
                    {AVULSOS.filter((av) => av.grupo === g).map((av) => {
                      const q = avulsoQtd[av.id] ?? 0;
                      return (
                        <li
                          key={av.id}
                          data-item={av.id}
                          className={cn(
                            "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-cocoa/12 py-3.5 transition",
                            q > 0 && "bg-natal-card",
                          )}
                        >
                          {av.img ? (
                            <FotoDoPrato nome={av.nome} imagem={av.img} />
                          ) : (
                            <div
                              aria-hidden
                              className="flex size-16 items-center justify-center rounded-md border border-cocoa/20 text-cocoa/45 sm:size-[4.5rem]"
                            >
                              <Utensils className="h-5 w-5" strokeWidth={1.5} />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-[15px] font-semibold leading-snug">
                              {av.nome}
                            </p>
                            <p className="mt-0.5 text-lg font-extrabold tabular-nums text-terracotta-deep">
                              {brl(av.preco)}
                            </p>
                          </div>
                          <QtyControl
                            qtd={q}
                            onInc={() => incAvulso(av.id)}
                            onDec={() => decAvulso(av.id)}
                            nome={av.nome}
                          />
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Formulário do pedido */}
        <section
          id="pedido"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 lg:py-28"
        >
          <div className="max-w-2xl">
            <Sobretitulo>Seu pedido</Sobretitulo>
            <h2 className="mt-4 font-natal text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Confira e envie <em className="text-wine">pelo WhatsApp</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cocoa/75">
              O envio não confirma nem reserva o pedido sozinho: a loja confere a
              disponibilidade e responde com as instruções do sinal de 50%.
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6">
              <fieldset>
                <legend className={rotulo}>Para qual ocasião? *</legend>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {(
                    [
                      ["natal", "Natal", "Retirada em 24/12"],
                      ["ano-novo", "Ano Novo", "Retirada em 31/12"],
                    ] as const
                  ).map(([valor, titulo, apoio]) => (
                    <label
                      key={valor}
                      className={cn(
                        "cursor-pointer border px-4 py-3 transition",
                        ocasiao === valor
                          ? "border-wine bg-wine text-wine-foreground"
                          : "border-cocoa/25 bg-natal-card hover:border-cocoa/50",
                      )}
                    >
                      <input
                        type="radio"
                        name="ocasiao"
                        value={valor}
                        checked={ocasiao === valor}
                        onChange={() => setOcasiao(valor)}
                        className="sr-only"
                      />
                      <span className="block font-natal text-xl font-medium">
                        {titulo}
                      </span>
                      <span className="block text-xs font-semibold opacity-85">
                        {apoio}
                      </span>
                    </label>
                  ))}
                </div>
                <p
                  data-testid="regra-ocasiao"
                  className="mt-3 border-l-2 border-gold pl-3 text-sm leading-relaxed text-cocoa/80"
                >
                  {natal
                    ? `Encomendas até ${PRAZO_ENCOMENDA} ou até o limite artesanal. Retirada na loja em ${RETIRADA}.`
                    : `Encomendas até ${PRAZO_ANO_NOVO} ou até o limite artesanal. Retirada na loja em ${RETIRADA_ANO_NOVO}; a loja confirma o horário no WhatsApp.`}
                </p>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className={rotulo}>Seu nome *</span>
                  <input
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Como podemos te chamar?"
                    className={campo}
                  />
                </label>
                <label className="block">
                  <span className={rotulo}>WhatsApp *</span>
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Ex.: (41) 99111-8230"
                    className={campo}
                  />
                </label>
              </div>

              <label className="block">
                <span className={rotulo}>Observações (opcional)</span>
                <textarea
                  value={obs}
                  onChange={(e) => setObs(e.target.value)}
                  rows={3}
                  placeholder="Alguma preferência ou dúvida? Escreva aqui."
                  className={campo}
                />
              </label>

              <label className="flex cursor-pointer items-start gap-3 border border-cocoa/25 bg-natal-card p-4 text-sm leading-relaxed">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--wine)]"
                />
                <span>
                  Entendo que este pedido depende da confirmação da loja e do
                  pagamento do sinal de 50%, e que o envio aqui não reserva vaga
                  nem confirma o pedido automaticamente. *
                </span>
              </label>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-cocoa/30 p-1 lg:sticky lg:top-24">
                <div className="border border-cocoa/15 bg-natal-card p-5 sm:p-7">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-natal text-2xl font-medium">
                      Resumo do pedido
                    </h3>
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-pine">
                      {natal ? "Natal" : "Ano Novo"}
                    </span>
                  </div>

                  {totalItens === 0 ? (
                    <p className="mt-4 text-sm leading-relaxed text-cocoa/75">
                      Nenhum item escolhido ainda. Volte aos{" "}
                      <a href="#ceia" className="font-bold text-wine underline">
                        combos
                      </a>{" "}
                      ou ao{" "}
                      <a
                        href="#cardapio"
                        className="font-bold text-wine underline"
                      >
                        cardápio avulso
                      </a>{" "}
                      e use os botões +.
                    </p>
                  ) : (
                    <ul
                      data-testid="resumo-itens"
                      className="mt-4 divide-y divide-dashed divide-cocoa/20 text-sm"
                    >
                      {combosEscolhidos.map((c) => {
                        const q = comboQtd[c.id] ?? 0;
                        return (
                          <li key={c.id} className="py-3">
                            <div className="flex justify-between gap-4 font-bold">
                              <span>
                                {q}x {c.nome}
                              </span>
                              <span className="shrink-0 tabular-nums">
                                {brl(c.preco * q)}
                              </span>
                            </div>
                            <ul className="mt-1 space-y-0.5 text-cocoa/70">
                              {c.opcoes.map((op) => {
                                const esc =
                                  op.options[comboOp[c.id]?.[op.id] ?? 0];
                                return (
                                  <li
                                    key={op.id}
                                    className="flex justify-between gap-4"
                                  >
                                    <span>
                                      {op.label}: {esc?.label}
                                    </span>
                                    {esc?.extra ? (
                                      <span className="shrink-0 tabular-nums">
                                        +{brl(esc.extra * q)}
                                      </span>
                                    ) : null}
                                  </li>
                                );
                              })}
                            </ul>
                          </li>
                        );
                      })}
                      {avulsosEscolhidos.map((av) => {
                        const q = avulsoQtd[av.id] ?? 0;
                        return (
                          <li
                            key={av.id}
                            className="flex justify-between gap-4 py-3 font-bold"
                          >
                            <span>
                              {q}x {av.nome}
                            </span>
                            <span className="shrink-0 tabular-nums">
                              {brl(av.preco * q)}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  <div className="mt-4 flex items-end justify-between gap-4 border-t border-cocoa/30 pt-4">
                    <span className="text-sm font-bold uppercase tracking-[0.14em] text-cocoa/75">
                      Total estimado
                    </span>
                    <span
                      data-testid="total-estimado"
                      className="text-3xl font-extrabold tabular-nums text-terracotta-deep"
                    >
                      {brl(total)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-cocoa/65">
                    Valor estimado. O valor final é confirmado pela loja junto
                    com o sinal de 50%.
                  </p>

                  {erros.length > 0 && (
                    <ul
                      role="alert"
                      className="mt-5 space-y-1 border-l-2 border-destructive bg-destructive/10 p-3 text-sm font-bold text-destructive"
                    >
                      {erros.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                  )}

                  <button
                    type="button"
                    onClick={enviar}
                    disabled={registrando}
                    className="mt-5 disabled:cursor-wait disabled:opacity-70 inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-4 text-base font-extrabold text-wine-deep shadow-lg transition hover:brightness-95 sm:text-lg"
                  >
                    <MessageCircle className="h-5 w-5" />
                    {registrando ? "Preparando pedido…" : "Enviar pedido pelo WhatsApp"}
                  </button>
                  <p className="mt-3 text-center text-sm leading-relaxed text-cocoa/75">
                    Ao continuar, a loja registra seu nome, WhatsApp, itens escolhidos
                    e a origem do acesso para acompanhar o pedido.
                  </p>
                  <p className="mt-2 text-center text-sm leading-relaxed text-cocoa/75">
                    O WhatsApp abre com a mensagem pronta.{" "}
                    <strong>Toque em Enviar</strong> na conversa e aguarde a
                    confirmação da loja.
                  </p>

                  {enviado && (
                    <p
                      role="status"
                      className="mt-4 border-l-2 border-pine bg-pine/10 px-4 py-3 text-sm font-bold text-pine"
                    >
                      {registroFalhou
                        ? "Não conseguimos guardar o resumo no site. Você pode enviar seu pedido pelo WhatsApp normalmente."
                        : "Seu resumo foi registrado. Envie a mensagem no WhatsApp para a loja receber seu pedido."}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Origem */}
        <section className="relative isolate overflow-hidden bg-cocoa text-ivory">
          <img
            src={frangoAssadoAsset}
            alt="Frango assado dourado saindo do forno da Assados Tia Cida"
            loading="lazy"
            width={1392}
            height={752}
            className="h-64 w-full object-cover object-right sm:h-96 lg:absolute lg:inset-0 lg:-z-10 lg:h-full"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 hidden bg-linear-to-r from-cocoa via-cocoa/75 to-transparent lg:block"
          />
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-40">
            <div className="max-w-md">
              <Sobretitulo claro>Da cozinha da Tia Cida</Sobretitulo>
              <h2 className="mt-5 font-natal text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">
                Receita de família,{" "}
                <em className="text-gold">feita com tempo e cuidado</em>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ivory/85">
                Cada item é preparado em pequenos lotes na cozinha da Tia Cida.
              </p>
            </div>
          </div>
        </section>

        {/* 8. Como encomendar + 9. Regras */}
        <section
          id="como-encomendar"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 lg:py-28"
        >
          <Sobretitulo>Como encomendar</Sobretitulo>
          <h2 className="mt-4 max-w-2xl font-natal text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Três passos, <em className="text-wine">sem surpresa</em>
          </h2>

          <ol className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-8">
            {PASSOS.map((p, i) => (
              <li key={p.titulo} className="border-t border-cocoa/30 pt-6">
                <span
                  aria-hidden
                  className="font-natal text-6xl font-normal italic leading-none text-terracotta-deep"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 font-natal text-2xl font-medium leading-snug">
                  {p.titulo}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-cocoa/80">
                  {p.texto}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-10 border-l-2 border-gold bg-cream/60 px-5 py-4 text-base leading-relaxed">
            <strong>Importante:</strong> o formulário abre o WhatsApp com o seu
            resumo. Ele não confirma nem reserva o pedido sozinho — a loja
            confirma a disponibilidade e envia as instruções do sinal.
          </p>

          <div id="regras" className="mt-14 grid gap-6 lg:grid-cols-12">
            <div className="border border-cocoa/30 p-1 lg:col-span-7">
              <div className="h-full border border-cocoa/15 bg-natal-card p-6 sm:p-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-wine">
                  Ceia de Natal
                </p>
                <h3 className="mt-2 font-natal text-3xl font-medium">
                  Prazo, retirada e sinal
                </h3>
                <dl className="mt-6 divide-y divide-cocoa/12 text-base">
                  <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                    <dt className={rotulo}>Encomendas</dt>
                    <dd>
                      Até <strong>{PRAZO_ENCOMENDA}</strong> ou até a capacidade
                      artesanal acabar.
                    </dd>
                  </div>
                  <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                    <dt className={rotulo}>Retirada</dt>
                    <dd>
                      Apenas em <strong>24/12/2026, das 14h às 18h</strong>, na
                      loja. Não há entrega.
                    </dd>
                  </div>
                  <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                    <dt className={rotulo}>Sinal</dt>
                    <dd>
                      <strong>50%</strong> via Pix ou cartão, depois que a loja
                      confirma o pedido.
                    </dd>
                  </div>
                  <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                    <dt className={rotulo}>Endereço</dt>
                    <dd>
                      {ENDERECO}
                      <a
                        href={MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 flex w-fit items-center gap-1.5 text-sm font-bold text-wine underline underline-offset-4"
                      >
                        <MapPin className="h-4 w-4" />
                        Ver no mapa
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="flex flex-col bg-wine p-7 text-wine-foreground sm:p-9 lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                Ceia de Ano Novo
              </p>
              <h3 className="mt-2 font-natal text-3xl font-medium">
                Mesmo cardápio, outra data
              </h3>
              <dl className="mt-5 divide-y divide-wine-foreground/20 text-base">
                <div className="py-3.5">
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                    Encomendas
                  </dt>
                  <dd className="mt-1">
                    Até <strong>{PRAZO_ANO_NOVO}</strong> ou até a capacidade
                    artesanal acabar.
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                    Retirada
                  </dt>
                  <dd className="mt-1">
                    Em <strong>{RETIRADA_ANO_NOVO}</strong>, na loja. O horário é
                    confirmado pela loja no WhatsApp.
                  </dd>
                </div>
              </dl>
              <a
                href={WHATSAPP_ANO_NOVO}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-ivory px-6 py-3.5 text-base font-bold text-wine-deep transition hover:bg-white lg:mt-auto"
              >
                <MessageCircle className="h-5 w-5" />
                Falar com a loja sobre o Ano Novo
              </a>
            </div>
          </div>
        </section>

        {/* 10. FAQ */}
        <section className="border-t border-cocoa/15 bg-cream/45">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-28">
            <div className="lg:col-span-4">
              <Sobretitulo>Dúvidas</Sobretitulo>
              <h2 className="mt-4 font-natal text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                Antes de <em className="text-wine">encomendar</em>
              </h2>
            </div>
            <div className="border-t border-cocoa/30 lg:col-span-7 lg:col-start-6">
              {FAQ.map((f) => (
                <details key={f.p} className="group border-b border-cocoa/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-natal text-xl font-medium [&::-webkit-details-marker]:hidden">
                    {f.p}
                    <Plus
                      aria-hidden
                      className="h-5 w-5 shrink-0 text-terracotta-deep transition group-open:rotate-45"
                    />
                  </summary>
                  <p className="pb-6 pr-8 text-base leading-relaxed text-cocoa/80">
                    {f.r}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 11. CTA final */}
        <section className="bg-wine text-wine-foreground">
          <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-28">
            <span aria-hidden className="text-gold">
              ✦
            </span>
            <h2 className="mt-5 font-natal text-[2.6rem] font-medium leading-[1.05] tracking-tight sm:text-6xl">
              Deixe a ceia <em className="text-gold">por nossa conta.</em>
            </h2>
            <a
              href={destinoPedido}
              className="mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-ivory px-8 py-4 text-base font-extrabold text-wine-deep shadow-xl shadow-black/20 transition hover:bg-white sm:text-lg"
            >
              <MessageCircle className="h-5 w-5" />
              Monte seu pedido pelo WhatsApp
            </a>
            <p className="mt-5 text-sm font-semibold text-wine-foreground/85">
              Natal: encomendas até 22/12, retirada em 24/12 · Ano Novo:
              encomendas até 29/12, retirada em 31/12 · ou até o limite
              artesanal
            </p>
          </div>
        </section>
      </main>

      {/* 12. Rodapé */}
      <footer className="bg-wine-deep text-wine-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12">
          <div className="flex items-start gap-4 md:col-span-5">
            <img
              src={logoPrincipal}
              alt="Logo da Assados Tia Cida"
              loading="lazy"
              width={88}
              height={88}
              className="h-22 w-22 shrink-0 rounded-full object-cover"
            />
            <div>
              <p className="font-natal text-2xl font-medium">Assados Tia Cida</p>
              <p className="mt-1 text-sm leading-relaxed text-wine-foreground/80">
                Assados artesanais com receita de família, em Curitiba.
              </p>
            </div>
          </div>

          <div className="space-y-3 text-sm md:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
              Onde estamos
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 hover:text-gold"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {ENDERECO}
            </a>
            <a
              href={WHATSAPP_CEIA}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-gold"
            >
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              {TELEFONE} (WhatsApp)
            </a>
          </div>

          <nav
            aria-label="Links úteis"
            className="space-y-3 text-sm md:col-span-3"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
              Links úteis
            </p>
            <a
              href={`${SITE_PRINCIPAL}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-gold"
            >
              Site da Tia Cida <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={`${SITE_PRINCIPAL}/cardapio`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-gold"
            >
              Cardápio de domingo <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-gold"
            >
              <Instagram className="h-4 w-4" /> Instagram
            </a>
          </nav>
        </div>
      </footer>

      {/* CTA fixo no celular */}
      <nav
        aria-label="Acesso ao pedido"
        data-testid="pedido-fixo"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-cocoa/20 bg-ivory px-4 pt-3 pb-[calc(0.75rem_+_env(safe-area-inset-bottom))] lg:hidden"
      >
        <a
          href={destinoPedido}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-wine px-4 py-3 text-base font-extrabold leading-6 text-wine-foreground shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine"
        >
          <span className="min-w-0 text-center text-wine-foreground">
            {totalItens > 0
              ? `Ver meu pedido · ${brl(total)}`
              : "Montar minha ceia"}
          </span>
          <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
        </a>
      </nav>
    </div>
  );
}
