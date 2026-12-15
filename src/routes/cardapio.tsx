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
						310 container
							311 text import { createFileRoute ,  Link } from "@tanstack/react-router" ;
						312 container
							313 text import { useMemo ,  useState } from "react" ;
						314 container
							315 text import { Minus ,  Plus ,  ShoppingCart ,  ArrowLeft ,  MessageCircle } from "lucide-react" ;
						316 container
							317 text import { Sheet ,  SheetContent ,  SheetHeader ,  SheetTitle ,  SheetTrigger } from "@/components/ui/sheet" ;
						318 container
							319 text import { Input } from "@/components/ui/input" ;
						320 container
							321 text import { Label } from "@/components/ui/label" ;
						322 container
							323 text import frangoAsset from "@/assets/frango-assado-recheado-farofa.jpg" ;
						324 container
							325 text import costelaAsset from "@/assets/cardapio-costela.png.asset.json" ;
						232 container
							233 text import coxaAsset from "@/assets/coxa-sobrecoxa-assada.jpg" ; import linguicaAsset from "@/assets/cardapio-linguica.png.asset.json" ;
						248 container
							326 text import farofaAsset from "@/assets/acompanha-farofa.jpg" ;
						327 container
							328 text import risotoAsset from "@/assets/acompanha-risoto.jpg" ;
						329 container
							330 text import batatinhasAsset from "@/assets/acompanha-batatinhas.jpg" ;
						331 container
							332 text import maioneseAsset from "@/assets/acompanha-maionese.jpg" ;
						333 container
							334 text import costelaSuinaAsset from "@/assets/cardapio-costela-suina.jpg.asset.json" ;
						335 container
							336 text import comboIndividualAsset from "@/assets/coxa-sobrecoxa-assada.jpg" ;
						337 container
							338 text import comboFamiliaAsset from "@/assets/combo-familia.jpg" ;
						339 container
							340 text import pudimAsset from "@/assets/pudim-leite-condensado.jpg" ;
						341 container
							342 text import porcaoArrozAsset from "@/assets/cardapio-porcao-arroz.jpg.asset.json" ;
						343 container
							344 text import maioneseColoridaAsset from "@/assets/cardapio-maionese-colorida.jpg.asset.json" ;
						345 container
							346 text export const Route  =  createFileRoute ( "/cardapio" ) ( {
						347 container
							348 text component : CardapioPage,
						349 container
							350 text head :  ( )  =>  ( {
						351 container
							352 text meta :  [
						353 container
							354 text { title :  "Cardápio Digital | Assados Tia Cida" } ,
						355 container
							356 text { name :  "description" ,  content :  "Monte seu pedido no cardápio digital da Assados Tia Cida e reserve com antecedência pelo WhatsApp." } ,
						357 container
							358 text { property :  "og:title" ,  content :  "Cardápio Digital | Assados Tia Cida" } ,
						359 container
							360 text { property :  "og:description" ,  content :  "Monte seu pedido e reserve seu assado de domingo pelo WhatsApp." } ,
						361 container
							362 text { property :  "og:type" ,  content :  "website" } ,
						363 container
							364 text ] ,
						365 container
							366 text links :  [ { rel :  "canonical" ,  href :  "/cardapio" } ] ,
						367 container
							368 text } ) ,
						369 container
							370 text } ) ;
						371 container
							372 text const WHATSAPP_NUMBER  =  "5541991118230" ;
						373 container
							374 text type  Produto =  {
						375 container
							376 text id : string;
						377 container
							378 text nome : string;
						379 container
							380 text desc : string;
						381 container
							382 text preco : number;
						383 container
							384 text categoria :  "Assados de Domingo"  |  "Acompanhamentos"  |  "Bebidas"  |  "Sobremesas" ;
						385 container
							386 text img ?: string;
						387 container
							388 text } ;
						389 container
							390 text const A  =  "Assados de Domingo" as const ;
						391 container
							392 text const C  =  "Acompanhamentos" as const ;
						393 container
							394 text const B  =  "Bebidas" as const ;
						395 container
							396 text const S  =  "Sobremesas" as const ;
						397 container
							398 text const p  =  ( id : string,  nome : string,  preco : number,  categoria : Produto [ "categoria" ] ,  desc  =  "" ,  img ?: string ) : Produto =>  ( { id ,  nome ,  desc ,  preco ,  categoria ,  img } ) ;
						399 container
							400 text const PRODUTOS : Produto [ ]  =  [
						401 container
							402 text p ( "frango-assado-farofa" ,  "Frango assado com farofa" ,  59.9 , A,  "Unidade aprox. 2,2 a 2,5 kg. Frango douradinho temperado com ervas, acompanha a farofa secreta da família." , frangoAsset ) ,
						403 container
							404 text p ( "costela-boi" ,  "Costela assada (boi)" ,  72.9 , A,  "Preço por kg." , costelaAsset.url ) ,
						405 container
							406 text p ( "costela-suina" ,  "Costela suína assada" ,  72.9 , A,  "Preço por kg." , costelaSuinaAsset. url ) ,
						407 container
							408 text p ( "coxa-sobrecoxa" ,  "Coxa com sobrecoxa assada" ,  12.9 , A,  "Unidade." , coxaAsset ) ,
						409 container
							410 text p ( "linguica-espeto" ,  "Linguiça no espeto (2 unidades)" ,  9.9 , A,  "Porção." , linguicaAsset.url ) ,
						411 container
							412 text p ( "combo-familia" ,  "Combo Família" ,  89.9 , A,  "Frango assado com farofa a parte, risoto e maionese." , comboFamiliaAsset.url ) ,
						413 container
							414 text p ( "combo-individual" ,  "Combo individual" ,  29.9 , A,  "Coxa com sobrecoxa, risoto 250 g e maionese 250 g." , comboIndividualAsset ) ,
						415 container
							416 text p ( "farofinha" ,  "Farofinha Tia Cida" ,  6.5 , C,  "" , farofaAsset.url ) ,
						417 container
							418 text p ( "risoto-250" ,  "Risoto de frango cremoso – 250 g" ,  9.9 , C,  "" , risotoAsset.url ) ,
						419 container
							420 text p ( "risoto-500" ,  "Risoto de frango cremoso – 500 g" ,  19.9 , C,  "" , risotoAsset.url ) ,
						421 container
							422 text p ( "maionese-branca-250" ,  "Maionese branca caseira – 250 g" ,  8.9 , C,  "" , maioneseAsset.url ) ,
						423 container
							424 text p ( "maionese-branca-500" ,  "Maionese branca caseira – 500 g" ,  17.9 , C,  "" , maioneseAsset.url ) ,
						425 container
							426 text p ( "maionese-colorida-250" ,  "Maionese colorida caseira – 250 g" ,  8.9 , C,  "" , maioneseColoridaAsset. url ) ,
						427 container
							428 text p ( "maionese-colorida-500" ,  "Maionese colorida caseira – 500 g" ,  17.9 , C,  "" , maioneseColoridaAsset. url ) ,
						429 container
							430 text p ( "arroz-individual" ,  "Porção de arroz – individual" ,  6.9 , C,  "" , porcaoArrozAsset. url ) ,
				300 container focus-trap-help-panel
					301 text Use 
					302 text Control + Shift + m
					303 text  to toggle the 
					304 text tab
					305 text  key moving focus. Alternatively, use 
					306 text esc
					307 text  then 
					308 text tab
					309 text  to move to the next interactive element on the page.
