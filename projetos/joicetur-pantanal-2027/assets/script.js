/* ============================================================
   Joicetur — Pantanal Sul · comportamento da página
   ------------------------------------------------------------
   Módulos: 01 cabeçalho · 02 menu mobile · 03 reveal no scroll
   04 vídeos em loop · 05 carrossel do Anzol Rosa
   06 contadores da hero · 07 formulário → WhatsApp
   Sem parallax na hero: o vídeo fica estável, sem tremor.
   ============================================================ */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 00 · Idiomas PT · EN · ES
     O português é o texto original do HTML; inglês e espanhol entram
     por dicionário (texto visível, alt, aria-label, placeholder,
     mensagens do WhatsApp e do formulário). Sem recarregar a página.
     Aceita ?lang=en ou ?lang=es no link para abrir já traduzido. */
  var I18N = {
    en: {
      "Pular para o conteúdo": "Skip to content",
      "A Joicetur": "About Joicetur",
      "Pesca esportiva": "Sport fishing",
      "Cruzeiro 2027": "Cruise 2027",
      "Barcos": "Boats",
      "Receitas": "Recipes",
      "Contato": "Contact",
      "Reservar pelo WhatsApp": "Book on WhatsApp",
      "Desde 2000 · Porto Geral, Corumbá-MS": "Since 2000 · Porto Geral, Corumbá-MS",
      "O Pantanal Sul,": "The Southern Pantanal,",
      "navegando": "sailing",
      "em outro nível.": "on another level.",
      "Barcos-hotéis, pesca esportiva e o Cruzeiro Pantanal 2027 pelo Rio Paraguai — da Serra do Amolar ao Parque Nacional, com tudo incluído.": "Houseboats, sport fishing and the 2027 Pantanal Cruise along the Paraguay River — from Serra do Amolar to the National Park, all included.",
      "Conhecer o Cruzeiro 2027": "Discover the 2027 Cruise",
      "+ anos": "+ years",
      "navegando o Pantanal Sul, desde 2000": "sailing the Southern Pantanal since 2000",
      "barcos": "boats",
      "barcos-hotéis na frota, do clássico ao luxo": "houseboats in the fleet, from classic to luxury",
      "dias": "days",
      "e 5 noites de Cruzeiro all inclusive em 2027": "and 5 nights of all-inclusive cruising in 2027",
      "mil": "k",
      "seguidores acompanhando o @joicetur": "followers following @joicetur",
      "Role": "Scroll",
      "Pacotes completos nos melhores pontos do Pantanal Sul, com barco de apoio, guia e toda a estrutura do barco-hotel.": "Complete packages at the best spots in the Southern Pantanal, with support boats, a guide and the full comfort of the houseboat.",
      "Ver a experiência →": "See the experience →",
      "Cruzeiro Pantanal 2027": "Pantanal Cruise 2027",
      "Seis dias all inclusive pelo Rio Paraguai: Serra do Amolar, Parque Nacional, safáris fluviais e banho de rio.": "Six all-inclusive days on the Paraguay River: Serra do Amolar, the National Park, river safaris and a swim in the river.",
      "Ver roteiro e valores →": "See itinerary & prices →",
      "O maior encontro de pesca esportiva feminina do Pantanal, criado pela Joicetur em 2021. Centenas de mulheres a bordo.": "The largest women's sport-fishing gathering in the Pantanal, created by Joicetur in 2021. Hundreds of women on board.",
      "Conhecer o Anzol Rosa →": "Discover Anzol Rosa →",
      "Barcos-hotéis": "Houseboats",
      "Rio Paraguai": "Paraguay River",
      "Sobre a empresa": "About the company",
      "Desde 2000, o Pantanal": "Since 2000, the Pantanal",
      "é a nossa casa": "has been our home",
      "Operadora receptiva de pesca esportiva e ecoturismo desde 2000, em Corumbá, no Pantanal Sul-Mato-Grossense.": "A receptive operator for sport fishing and ecotourism since 2000, in Corumbá, in the Southern Pantanal of Mato Grosso do Sul.",
      "Barcos-hotéis sob medida para cada viagem — e uma equipe que transforma a pescaria em experiência inesquecível.": "Houseboats tailored to each trip — and a team that turns a fishing trip into an unforgettable experience.",
      "Missão": "Mission",
      "“Conquistar não só clientes, mas grandes amigos.”": "“To win not just clients, but great friends.”",
      "Visão": "Vision",
      "“Ser referência pela qualidade dos produtos, serviços e relacionamentos.”": "“To be a benchmark for the quality of our products, services and relationships.”",
      "Pôr do sol no Rio Paraguai · Corumbá-MS": "Sunset on the Paraguay River · Corumbá-MS",
      "Sua família no": "Your family in the",
      "Pantanal Sul": "Southern Pantanal",
      "Você pesca durante o dia nos barcos de apoio e volta para o conforto do barco-hotel: cabine, refeições e convés para o pôr do sol.": "You fish during the day from the support boats and return to the comfort of the houseboat: cabin, meals and a deck for the sunset.",
      "Pacotes completos de pesca esportiva em Corumbá-MS": "Complete sport-fishing packages in Corumbá-MS",
      "Barcos de alumínio com guia para os pontos de pesca": "Aluminum boats with a guide to the fishing spots",
      "Estrutura para casais, famílias e grupos": "Set up for couples, families and groups",
      "Embarque no Porto Geral, no coração de Corumbá": "Boarding at Porto Geral, in the heart of Corumbá",
      "Consultar datas e valores": "Check dates & prices",
      "Seis dias pelo Rio Paraguai,": "Six days on the Paraguay River,",
      "tudo incluído": "all included",
      "De Corumbá à Serra do Amolar e ao Parque Nacional: safáris fluviais, inscrições rupestres, comunidades ribeirinhas e banho de rio. Embarque no Porto Geral a partir das 14h.": "From Corumbá to Serra do Amolar and the National Park: river safaris, rock inscriptions, riverside communities and a swim in the river. Boarding at Porto Geral from 2 p.m.",
      "Serra do Amolar · Rio Paraguai": "Serra do Amolar · Paraguay River",
      "Dia 1": "Day 1", "Dia 2": "Day 2", "Dia 3": "Day 3",
      "Dia 4": "Day 4", "Dia 5": "Day 5", "Dia 6": "Day 6",
      "Embarque no Porto Geral e início da navegação pelo Rio Paraguai.": "Boarding at Porto Geral and the start of the voyage on the Paraguay River.",
      "Baía do Castelo": "Castelo Bay",
      "Safári fluvial e observação da fauna pantaneira.": "River safari and wildlife watching in the Pantanal.",
      "A paisagem mais imponente do Pantanal Sul, com inscrições rupestres.": "The most striking landscape in the Southern Pantanal, with ancient rock inscriptions.",
      "Parque Nacional do Pantanal": "Pantanal National Park",
      "Navegação pela área de preservação e comunidades ribeirinhas.": "Cruising through the protected area and past riverside communities.",
      "Banho de rio e o ritmo tranquilo da vida ribeirinha.": "A swim in the river and the unhurried rhythm of riverside life.",
      "Retorno ao Porto Geral e desembarque.": "Return to Porto Geral and disembark.",
      "A partir de": "From",
      "R$ 7.800": "R$ 7,800",
      "/ pessoa": "/ person",
      "6 dias e 5 noites all inclusive, em cabine tripla.": "6 days and 5 nights, all inclusive, in a triple cabin.",
      "Hospedagem a bordo e transfer aeroporto/hotel": "Onboard lodging and airport/hotel transfer",
      "Refeições e bebidas especificadas no pacote": "Meals and drinks specified in the package",
      "Guia, barcos de alumínio 40HP e equipamentos": "Guide, 40HP aluminum boats and equipment",
      "18 saídas ao longo de 2027, em 5 barcos": "18 departures throughout 2027, on 5 boats",
      "Sinal de 30% e saldo em até 5 parcelas": "30% deposit, balance in up to 5 installments",
      "Ver datas e reservar na página oficial": "See dates & book on the official page",
      "Falar com a equipe do Cruzeiro": "Talk to the Cruise team",
      "Valores e disponibilidade confirmados na página oficial do Cruzeiro Pantanal.": "Prices and availability confirmed on the official Pantanal Cruise page.",
      "A frota": "The fleet",
      "Cinco barcos-hotéis,": "Five houseboats,",
      "um só rio": "one river",
      "Do clássico ao mais luxuoso. Escolha o seu e consulte datas e cabines com a equipe.": "From the classic to the most luxurious. Choose yours and check dates and cabins with our team.",
      "O queridinho dos pescadores, com frota de barcos de apoio pronta para sair.": "The anglers' favorite, with a fleet of support boats ready to head out.",
      "Consultar este barco →": "Ask about this boat →",
      "Conforto e atendimento premium para quem quer pescar sem abrir mão de nada.": "Comfort and premium service for those who want to fish without giving up anything.",
      "Tradição e estrutura completa para grupos e famílias no Pantanal Sul.": "Tradition and a complete setup for groups and families in the Southern Pantanal.",
      "Amplo e elegante, também recebe o Cruzeiro Pantanal 2027.": "Spacious and elegant, it also hosts the 2027 Pantanal Cruise.",
      "O gigante da frota: presença imponente e o máximo de espaço a bordo.": "The giant of the fleet: an imposing presence and maximum space on board.",
      "Elas dominam": "They rule",
      "o rio.": "the river.",
      "Criado pela Joicetur em 2021, virou fenômeno: centenas de mulheres e dezenas de barcos-hotéis pescando pelo Rio Paraguai. Entre para a lista de interesse e saiba das próximas datas em primeira mão.": "Created by Joicetur in 2021, it became a phenomenon: hundreds of women and dozens of houseboats fishing the Paraguay River. Join the interest list and hear about the next dates first.",
      "ano da primeira edição": "year of the first edition",
      "mulheres e 15 barcos em 2022": "women and 15 boats in 2022",
      "mulheres e 20 barcos em 2024": "women and 20 boats in 2024",
      "Direto do @anzolrosa": "Straight from @anzolrosa",
      "Dois momentos do encontro — no segundo, arraste para o lado.": "Two moments from the gathering — swipe through the second one.",
      "Rio Paraguai · Pantanal Sul": "Paraguay River · Southern Pantanal",
      "Ela fisgou, posou e soltou. É assim que se faz no Anzol Rosa.": "She hooked it, posed and released it. That's how it's done at Anzol Rosa.",
      "#AnzolRosa #PesqueESolte #PantanalSul": "#AnzolRosa #CatchAndRelease #SouthernPantanal",
      "Centenas de mulheres, um só rio. Arrasta pro lado e sente a energia do Anzol Rosa.": "Hundreds of women, one river. Swipe through and feel the energy of Anzol Rosa.",
      "#AnzolRosa #MulheresNaPesca #CorumbáMS": "#AnzolRosa #WomenWhoFish #CorumbáMS",
      "Entrar para a lista de interesse": "Join the interest list",
      "@anzolrosa no Instagram": "@anzolrosa on Instagram",
      "O sabor pantaneiro,": "The taste of the Pantanal,",
      "na sua casa": "at your home",
      "Receitas fáceis dos barcos-hotéis, do café da manhã à sobremesa.": "Easy recipes from the houseboats, from breakfast to dessert.",
      "Clássico da fronteira, direto da cozinha de bordo.": "A border classic, straight from the onboard kitchen.",
      "Para acompanhar o café passado na hora, a bordo ou em casa.": "To go with freshly brewed coffee, on board or at home.",
      "O prato forte do peão pantaneiro, como servido no barco.": "The Pantanal cowboy's hearty staple, as served on the boat.",
      "A sobremesa que fecha o almoço a bordo com chave de ouro.": "The dessert that ends lunch on board on a high note.",
      "Ver todas as receitas": "See all recipes",
      "Dicas de pesca": "Fishing tips",
      "A bordo": "On board",
      "Dias que ficam": "Days that stay",
      "na memória": "with you",
      "Convés, salão, caiaque ao amanhecer e banho de rio: a vida a bordo, de verdade.": "Deck, lounge, kayaking at dawn and a swim in the river: life on board, for real.",
      "Convés do Comodoro": "Comodoro deck",
      "Salão a bordo": "Onboard lounge",
      "Navegando o Paraguai": "Sailing the Paraguay",
      "Convés superior": "Upper deck",
      "Caiaque nas lagoas": "Kayaking on the lagoons",
      "Banho de rio": "River swim",
      "Inscrições rupestres": "Rock inscriptions",
      "O peixe da foto": "The catch of the day",
      "Vídeos & Instagram": "Videos & Instagram",
      "O Pantanal,": "The Pantanal,",
      "todos os dias": "every day",
      "Pesca, natureza e vida a bordo nos canais oficiais.": "Fishing, nature and life on board on the official channels.",
      "A pesca no Pantanal Sul, todos os dias": "Fishing in the Southern Pantanal, every day",
      "O encontro de pesca esportiva feminina do Pantanal": "The Pantanal's women's sport-fishing gathering",
      "O Cruzeiro Pantanal 2027 pelo Rio Paraguai": "The 2027 Pantanal Cruise on the Paraguay River",
      "Joicetur no YouTube": "Joicetur on YouTube",
      "Conheça os barcos e assista às pescarias completas": "Tour the boats and watch full fishing trips",
      "Joicetur no Facebook": "Joicetur on Facebook",
      "Novidades, datas e últimas vagas das pescarias": "News, dates and last spots on fishing trips",
      "Perguntas frequentes": "Frequently asked questions",
      "Antes de": "Before you",
      "embarcar": "board",
      "De onde saem os barcos?": "Where do the boats depart from?",
      "Do Porto Geral, em Corumbá-MS (Rua Manoel Cavassa, 215). No Cruzeiro Pantanal 2027, o embarque acontece a partir das 14h do primeiro dia.": "From Porto Geral, in Corumbá-MS (Rua Manoel Cavassa, 215). On the 2027 Pantanal Cruise, boarding starts at 2 p.m. on the first day.",
      "O que está incluído no Cruzeiro Pantanal 2027?": "What is included in the 2027 Pantanal Cruise?",
      "Hospedagem a bordo, transfer aeroporto/hotel, refeições, bebidas especificadas no pacote, guia, barcos de alumínio 40HP para até 4 pessoas e equipamentos. O kit de pesca é alugado à parte. Detalhes completos na": "Onboard lodging, airport/hotel transfer, meals, drinks specified in the package, a guide, 40HP aluminum boats for up to 4 people and equipment. The fishing kit is rented separately. Full details on the",
      "página oficial do Cruzeiro": "official Cruise page",
      "Quanto custa o Cruzeiro 2027?": "How much does the 2027 Cruise cost?",
      "A partir de R$ 7.800 por pessoa em cabine tripla, com sinal de 30% e saldo em até 5 parcelas. Crianças de 0 a 10 anos têm cortesia acompanhadas dos pais. Valores por barco e cabine estão na página oficial.": "From R$ 7,800 per person in a triple cabin, with a 30% deposit and the balance in up to 5 installments. Children aged 0 to 10 stay free when accompanied by their parents. Prices by boat and cabin are on the official page.",
      "Como consulto datas da pesca esportiva?": "How do I check sport-fishing dates?",
      "Pelo WhatsApp (67) 99912-0265. Conte o tamanho do grupo e o período pretendido que a equipe monta a melhor opção de barco e pacote.": "On WhatsApp at +55 (67) 99912-0265. Tell us your group size and preferred dates and our team will put together the best boat and package option.",
      "Quando é o próximo Anzol Rosa?": "When is the next Anzol Rosa?",
      "As datas são anunciadas nos canais oficiais do evento, como o @anzolrosa no Instagram. Você também pode entrar para a lista de interesse pelo WhatsApp e ser avisada em primeira mão.": "Dates are announced on the event's official channels, such as @anzolrosa on Instagram. You can also join the interest list on WhatsApp and be notified first.",
      "Pronto para": "Ready to",
      "navegar?": "set sail?",
      "Preencha e a conversa abre no WhatsApp da Joicetur, já pronta. Ou fale pelos canais oficiais:": "Fill this in and the conversation opens on Joicetur's WhatsApp, ready to send. Or reach us through the official channels:",
      "· Cruzeiro:": "· Cruise:",
      "Telefone": "Phone",
      "Horário de atendimento": "Opening hours",
      "Segunda a sexta, 8h às 18h · Sábado, 8h às 12h": "Monday to Friday, 8 a.m.–6 p.m. · Saturday, 8 a.m.–12 p.m.",
      "Monte sua viagem": "Plan your trip",
      "Leva menos de um minuto — e já chega pronto no WhatsApp da equipe.": "It takes less than a minute — and arrives ready on our team's WhatsApp.",
      "Seu nome": "Your name",
      "O que você procura?": "What are you looking for?",
      "Anzol Rosa — lista de interesse": "Anzol Rosa — interest list",
      "Grupo / evento a bordo": "Group / event on board",
      "Outro assunto": "Something else",
      "Quantas pessoas?": "How many people?",
      "1 pessoa": "1 person",
      "2 pessoas": "2 people",
      "3 pessoas": "3 people",
      "4 pessoas": "4 people",
      "5 a 10 pessoas": "5 to 10 people",
      "Grupo com mais de 10": "Group of more than 10",
      "Quando pretende ir?": "When do you plan to go?",
      "Mensagem (opcional)": "Message (optional)",
      "Enviar pelo WhatsApp": "Send via WhatsApp",
      "Você será direcionado ao WhatsApp (67) 99912-0265 com a mensagem pronta.": "You'll be taken to WhatsApp +55 (67) 99912-0265 with your message ready.",
      "Galeria": "Gallery",
      "Vídeos": "Videos",
      "Marques & Esquivel LTDA · CNPJ 04.424.028/0001-07 · Rua Manoel Cavassa, 215, Porto Geral, Corumbá-MS · (67) 3232-4048 · contato@joicetur.com.br — Conceito de redesign 2027. Valores, datas e disponibilidade do Cruzeiro Pantanal 2027 confirmados na página oficial.": "Marques & Esquivel LTDA · CNPJ 04.424.028/0001-07 · Rua Manoel Cavassa, 215, Porto Geral, Corumbá-MS · +55 (67) 3232-4048 · contato@joicetur.com.br — 2027 redesign concept. Prices, dates and availability for the 2027 Pantanal Cruise are confirmed on the official page.",
      "Joice Pesca & Tur Pantanal — início": "Joice Pesca & Tur Pantanal — home",
      "Abrir menu": "Open menu",
      "Vista aérea de barco-hotel da Joicetur navegando pelo Rio Paraguai, no Pantanal Sul": "Aerial view of a Joicetur houseboat sailing the Paraguay River in the Southern Pantanal",
      "A Joicetur em números": "Joicetur in numbers",
      "Barco-hotel da Joicetur ao pôr do sol no Rio Paraguai, com o sol se pondo atrás da ponte de Corumbá e barcos de apoio ao lado": "Joicetur houseboat at sunset on the Paraguay River, with the sun setting behind the Corumbá bridge and support boats alongside",
      "Casal sorrindo a bordo durante pescaria com a Joicetur no Pantanal Sul": "Couple smiling on board during a fishing trip with Joicetur in the Southern Pantanal",
      "Barco-hotel da Joicetur navegando pelo Rio Paraguai diante da Serra do Amolar": "Joicetur houseboat sailing the Paraguay River in front of Serra do Amolar",
      "Barco-hotel Coração de Pescador com barcos de apoio no Rio Paraguai": "Coração de Pescador houseboat with support boats on the Paraguay River",
      "Barco-hotel VIP da Joicetur navegando no Pantanal Sul": "Joicetur VIP houseboat sailing in the Southern Pantanal",
      "Barco-hotel Netuno da Joicetur no Rio Paraguai": "Joicetur Netuno houseboat on the Paraguay River",
      "Barco-hotel Comodoro da Joicetur inteiro, refletido nas águas calmas do Rio Paraguai": "Joicetur Comodoro houseboat in full, reflected in the calm waters of the Paraguay River",
      "Barco-hotel Kayamã, o maior da frota Joicetur, às margens do Rio Paraguai": "Kayamã houseboat, the largest in the Joicetur fleet, on the banks of the Paraguay River",
      "Post do Anzol Rosa no Instagram": "Anzol Rosa post on Instagram",
      "Avatar do perfil @anzolrosa": "@anzolrosa profile avatar",
      "Pescadora do Anzol Rosa segurando um dourado e devolvendo o peixe ao rio": "Anzol Rosa angler holding a golden dorado and releasing it back into the river",
      "Abrir o @anzolrosa no Instagram": "Open @anzolrosa on Instagram",
      "Carrossel de fotos do Anzol Rosa — arraste para o lado": "Anzol Rosa photo carousel — swipe sideways",
      "Centenas de mulheres de camisa e boné rosa comemorando juntas no Anzol Rosa": "Hundreds of women in pink shirts and caps celebrating together at Anzol Rosa",
      "Pescadora do Anzol Rosa segurando um peixe no barco de apoio, com as companheiras ao lado": "Anzol Rosa angler holding a fish on the support boat, with her companions beside her",
      "Grupo de pescadoras do Anzol Rosa comemorando juntas, de camiseta branca e rosa": "Group of Anzol Rosa anglers celebrating together in white and pink shirts",
      "Foto anterior": "Previous photo",
      "Próxima foto": "Next photo",
      "Escolher foto do carrossel": "Choose a carousel photo",
      "Foto 1": "Photo 1", "Foto 2": "Photo 2", "Foto 3": "Photo 3",
      "Saltenha pantaneira": "Pantanal saltenha",
      "Chipa pantaneira": "Pantanal chipa",
      "Arroz carreteiro pantaneiro": "Pantanal arroz carreteiro",
      "Banana real, sobremesa dos barcos-hotéis": "Banana real, the houseboats' dessert",
      "Convés do barco-hotel Comodoro com mesas, cadeiras e o Rio Paraguai ao lado": "Comodoro houseboat deck with tables, chairs and the Paraguay River alongside",
      "Passageiros reunidos no salão a bordo do barco-hotel, com a equipe da Joicetur": "Passengers gathered in the houseboat lounge with the Joicetur team",
      "Barco-hotel da Joicetur navegando pelo Rio Paraguai ao entardecer": "Joicetur houseboat sailing the Paraguay River at dusk",
      "Convés superior do barco-hotel com bandeira do Brasil e a ponte de Corumbá ao fundo": "Houseboat upper deck with the Brazilian flag and the Corumbá bridge in the background",
      "Duas pessoas remando caiaques laranja em lagoa do Pantanal com a serra ao fundo": "Two people paddling orange kayaks on a Pantanal lagoon with the hills in the background",
      "Passageiros relaxando em cadeiras e guarda-sóis durante banho de rio": "Passengers relaxing in chairs under umbrellas during a river swim",
      "Grupo em trilha visitando inscrições rupestres na Serra do Amolar": "Group on a trail visiting rock inscriptions in Serra do Amolar",
      "Casal segurando um peixe dourado durante pescaria no Pantanal": "Couple holding a golden dorado during a fishing trip in the Pantanal",
      "Ver o @joicetur no Instagram": "See @joicetur on Instagram",
      "Barco-hotel da Joicetur ao pôr do sol no Rio Paraguai, com a ponte de Corumbá ao fundo": "Joicetur houseboat at sunset on the Paraguay River, with the Corumbá bridge in the background",
      "Como podemos te chamar?": "What should we call you?",
      "Ex.: julho de 2027": "E.g.: July 2027",
      "Conte um pouco do que você imagina para a viagem…": "Tell us a little about the trip you have in mind…",
      "Conversar com a Joicetur no WhatsApp": "Chat with Joicetur on WhatsApp"
    },
    es: {
      "Pular para o conteúdo": "Saltar al contenido",
      "A Joicetur": "Nosotros",
      "Pesca esportiva": "Pesca deportiva",
      "Cruzeiro 2027": "Crucero 2027",
      "Receitas": "Recetas",
      "Contato": "Contacto",
      "Reservar pelo WhatsApp": "Reservar por WhatsApp",
      "O Pantanal Sul,": "El Pantanal Sur,",
      "navegando": "navegando",
      "em outro nível.": "en otro nivel.",
      "Barcos-hotéis, pesca esportiva e o Cruzeiro Pantanal 2027 pelo Rio Paraguai — da Serra do Amolar ao Parque Nacional, com tudo incluído.": "Barcos-hoteles, pesca deportiva y el Crucero Pantanal 2027 por el río Paraguay — de la Serra do Amolar al Parque Nacional, todo incluido.",
      "Conhecer o Cruzeiro 2027": "Conocer el Crucero 2027",
      "+ anos": "+ años",
      "navegando o Pantanal Sul, desde 2000": "navegando el Pantanal Sur desde 2000",
      "barcos-hotéis na frota, do clássico ao luxo": "barcos-hoteles en la flota, del clásico al lujo",
      "dias": "días",
      "e 5 noites de Cruzeiro all inclusive em 2027": "y 5 noches de crucero all inclusive en 2027",
      "seguidores acompanhando o @joicetur": "seguidores siguiendo a @joicetur",
      "Role": "Desliza",
      "Pacotes completos nos melhores pontos do Pantanal Sul, com barco de apoio, guia e toda a estrutura do barco-hotel.": "Paquetes completos en los mejores puntos del Pantanal Sur, con barco de apoyo, guía y toda la estructura del barco-hotel.",
      "Ver a experiência →": "Ver la experiencia →",
      "Cruzeiro Pantanal 2027": "Crucero Pantanal 2027",
      "Seis dias all inclusive pelo Rio Paraguai: Serra do Amolar, Parque Nacional, safáris fluviais e banho de rio.": "Seis días all inclusive por el río Paraguay: Serra do Amolar, Parque Nacional, safaris fluviales y baño de río.",
      "Ver roteiro e valores →": "Ver itinerario y precios →",
      "O maior encontro de pesca esportiva feminina do Pantanal, criado pela Joicetur em 2021. Centenas de mulheres a bordo.": "El mayor encuentro de pesca deportiva femenina del Pantanal, creado por Joicetur en 2021. Cientos de mujeres a bordo.",
      "Conhecer o Anzol Rosa →": "Conocer Anzol Rosa →",
      "Barcos-hotéis": "Barcos-hoteles",
      "Rio Paraguai": "Río Paraguay",
      "Sobre a empresa": "Sobre la empresa",
      "Desde 2000, o Pantanal": "Desde 2000, el Pantanal",
      "é a nossa casa": "es nuestra casa",
      "Operadora receptiva de pesca esportiva e ecoturismo desde 2000, em Corumbá, no Pantanal Sul-Mato-Grossense.": "Operadora receptiva de pesca deportiva y ecoturismo desde 2000, en Corumbá, en el Pantanal Sur de Mato Grosso do Sul.",
      "Barcos-hotéis sob medida para cada viagem — e uma equipe que transforma a pescaria em experiência inesquecível.": "Barcos-hoteles a medida para cada viaje — y un equipo que convierte la pesca en una experiencia inolvidable.",
      "Missão": "Misión",
      "“Conquistar não só clientes, mas grandes amigos.”": "“Conquistar no solo clientes, sino grandes amigos.”",
      "Visão": "Visión",
      "“Ser referência pela qualidade dos produtos, serviços e relacionamentos.”": "“Ser referencia por la calidad de los productos, servicios y relaciones.”",
      "Pôr do sol no Rio Paraguai · Corumbá-MS": "Atardecer en el río Paraguay · Corumbá-MS",
      "Sua família no": "Tu familia en el",
      "Pantanal Sul": "Pantanal Sur",
      "Você pesca durante o dia nos barcos de apoio e volta para o conforto do barco-hotel: cabine, refeições e convés para o pôr do sol.": "Pescas durante el día en los barcos de apoyo y vuelves al confort del barco-hotel: cabina, comidas y cubierta para el atardecer.",
      "Pacotes completos de pesca esportiva em Corumbá-MS": "Paquetes completos de pesca deportiva en Corumbá-MS",
      "Barcos de alumínio com guia para os pontos de pesca": "Barcos de aluminio con guía a los puntos de pesca",
      "Estrutura para casais, famílias e grupos": "Estructura para parejas, familias y grupos",
      "Embarque no Porto Geral, no coração de Corumbá": "Embarque en el Porto Geral, en el corazón de Corumbá",
      "Consultar datas e valores": "Consultar fechas y precios",
      "Seis dias pelo Rio Paraguai,": "Seis días por el río Paraguay,",
      "tudo incluído": "todo incluido",
      "De Corumbá à Serra do Amolar e ao Parque Nacional: safáris fluviais, inscrições rupestres, comunidades ribeirinhas e banho de rio. Embarque no Porto Geral a partir das 14h.": "De Corumbá a la Serra do Amolar y al Parque Nacional: safaris fluviales, inscripciones rupestres, comunidades ribereñas y baño de río. Embarque en el Porto Geral a partir de las 14 h.",
      "Serra do Amolar · Rio Paraguai": "Serra do Amolar · Río Paraguay",
      "Dia 1": "Día 1", "Dia 2": "Día 2", "Dia 3": "Día 3",
      "Dia 4": "Día 4", "Dia 5": "Día 5", "Dia 6": "Día 6",
      "Embarque no Porto Geral e início da navegação pelo Rio Paraguai.": "Embarque en el Porto Geral e inicio de la navegación por el río Paraguay.",
      "Safári fluvial e observação da fauna pantaneira.": "Safari fluvial y observación de la fauna pantaneira.",
      "A paisagem mais imponente do Pantanal Sul, com inscrições rupestres.": "El paisaje más imponente del Pantanal Sur, con inscripciones rupestres.",
      "Parque Nacional do Pantanal": "Parque Nacional del Pantanal",
      "Navegação pela área de preservação e comunidades ribeirinhas.": "Navegación por el área de preservación y las comunidades ribereñas.",
      "Banho de rio e o ritmo tranquilo da vida ribeirinha.": "Baño de río y el ritmo tranquilo de la vida ribereña.",
      "Retorno ao Porto Geral e desembarque.": "Regreso al Porto Geral y desembarque.",
      "A partir de": "Desde",
      "/ pessoa": "/ persona",
      "6 dias e 5 noites all inclusive, em cabine tripla.": "6 días y 5 noches all inclusive, en cabina triple.",
      "Hospedagem a bordo e transfer aeroporto/hotel": "Alojamiento a bordo y traslado aeropuerto/hotel",
      "Refeições e bebidas especificadas no pacote": "Comidas y bebidas especificadas en el paquete",
      "Guia, barcos de alumínio 40HP e equipamentos": "Guía, barcos de aluminio de 40 HP y equipamiento",
      "18 saídas ao longo de 2027, em 5 barcos": "18 salidas a lo largo de 2027, en 5 barcos",
      "Sinal de 30% e saldo em até 5 parcelas": "Seña del 30 % y saldo en hasta 5 cuotas",
      "Ver datas e reservar na página oficial": "Ver fechas y reservar en la página oficial",
      "Falar com a equipe do Cruzeiro": "Hablar con el equipo del Crucero",
      "Valores e disponibilidade confirmados na página oficial do Cruzeiro Pantanal.": "Precios y disponibilidad confirmados en la página oficial del Crucero Pantanal.",
      "A frota": "La flota",
      "Cinco barcos-hotéis,": "Cinco barcos-hoteles,",
      "um só rio": "un solo río",
      "Do clássico ao mais luxuoso. Escolha o seu e consulte datas e cabines com a equipe.": "Del clásico al más lujoso. Elige el tuyo y consulta fechas y cabinas con el equipo.",
      "O queridinho dos pescadores, com frota de barcos de apoio pronta para sair.": "El favorito de los pescadores, con una flota de barcos de apoyo lista para salir.",
      "Consultar este barco →": "Consultar este barco →",
      "Conforto e atendimento premium para quem quer pescar sem abrir mão de nada.": "Confort y atención premium para quien quiere pescar sin renunciar a nada.",
      "Tradição e estrutura completa para grupos e famílias no Pantanal Sul.": "Tradición y estructura completa para grupos y familias en el Pantanal Sur.",
      "Amplo e elegante, também recebe o Cruzeiro Pantanal 2027.": "Amplio y elegante, también recibe el Crucero Pantanal 2027.",
      "O gigante da frota: presença imponente e o máximo de espaço a bordo.": "El gigante de la flota: presencia imponente y el máximo espacio a bordo.",
      "Elas dominam": "Ellas dominan",
      "o rio.": "el río.",
      "Criado pela Joicetur em 2021, virou fenômeno: centenas de mulheres e dezenas de barcos-hotéis pescando pelo Rio Paraguai. Entre para a lista de interesse e saiba das próximas datas em primeira mão.": "Creado por Joicetur en 2021, se convirtió en un fenómeno: cientos de mujeres y decenas de barcos-hoteles pescando en el río Paraguay. Únete a la lista de interés y entérate primero de las próximas fechas.",
      "ano da primeira edição": "año de la primera edición",
      "mulheres e 15 barcos em 2022": "mujeres y 15 barcos en 2022",
      "mulheres e 20 barcos em 2024": "mujeres y 20 barcos en 2024",
      "Direto do @anzolrosa": "Directo de @anzolrosa",
      "Dois momentos do encontro — no segundo, arraste para o lado.": "Dos momentos del encuentro — en el segundo, desliza hacia el lado.",
      "Rio Paraguai · Pantanal Sul": "Río Paraguay · Pantanal Sur",
      "Ela fisgou, posou e soltou. É assim que se faz no Anzol Rosa.": "Lo pescó, posó y lo soltó. Así se hace en Anzol Rosa.",
      "#AnzolRosa #PesqueESolte #PantanalSul": "#AnzolRosa #PescaYSuelta #PantanalSur",
      "Centenas de mulheres, um só rio. Arrasta pro lado e sente a energia do Anzol Rosa.": "Cientos de mujeres, un solo río. Desliza y siente la energía de Anzol Rosa.",
      "#AnzolRosa #MulheresNaPesca #CorumbáMS": "#AnzolRosa #MujeresEnLaPesca #CorumbáMS",
      "Entrar para a lista de interesse": "Unirme a la lista de interés",
      "@anzolrosa no Instagram": "@anzolrosa en Instagram",
      "O sabor pantaneiro,": "El sabor pantaneiro,",
      "na sua casa": "en tu casa",
      "Receitas fáceis dos barcos-hotéis, do café da manhã à sobremesa.": "Recetas fáciles de los barcos-hoteles, del desayuno al postre.",
      "Clássico da fronteira, direto da cozinha de bordo.": "Un clásico de la frontera, directo de la cocina de a bordo.",
      "Para acompanhar o café passado na hora, a bordo ou em casa.": "Para acompañar el café recién hecho, a bordo o en casa.",
      "O prato forte do peão pantaneiro, como servido no barco.": "El plato fuerte del peón pantaneiro, como se sirve en el barco.",
      "A sobremesa que fecha o almoço a bordo com chave de ouro.": "El postre que cierra el almuerzo a bordo con broche de oro.",
      "Ver todas as receitas": "Ver todas las recetas",
      "Dicas de pesca": "Consejos de pesca",
      "Dias que ficam": "Días que quedan",
      "na memória": "en la memoria",
      "Convés, salão, caiaque ao amanhecer e banho de rio: a vida a bordo, de verdade.": "Cubierta, salón, kayak al amanecer y baño de río: la vida a bordo, de verdad.",
      "Convés do Comodoro": "Cubierta del Comodoro",
      "Salão a bordo": "Salón a bordo",
      "Navegando o Paraguai": "Navegando el Paraguay",
      "Convés superior": "Cubierta superior",
      "Caiaque nas lagoas": "Kayak en las lagunas",
      "Banho de rio": "Baño de río",
      "Inscrições rupestres": "Inscripciones rupestres",
      "O peixe da foto": "El pez de la foto",
      "Vídeos & Instagram": "Videos e Instagram",
      "O Pantanal,": "El Pantanal,",
      "todos os dias": "todos los días",
      "Pesca, natureza e vida a bordo nos canais oficiais.": "Pesca, naturaleza y vida a bordo en los canales oficiales.",
      "A pesca no Pantanal Sul, todos os dias": "La pesca en el Pantanal Sur, todos los días",
      "O encontro de pesca esportiva feminina do Pantanal": "El encuentro de pesca deportiva femenina del Pantanal",
      "O Cruzeiro Pantanal 2027 pelo Rio Paraguai": "El Crucero Pantanal 2027 por el río Paraguay",
      "Joicetur no YouTube": "Joicetur en YouTube",
      "Conheça os barcos e assista às pescarias completas": "Conoce los barcos y mira las pescas completas",
      "Joicetur no Facebook": "Joicetur en Facebook",
      "Novidades, datas e últimas vagas das pescarias": "Novedades, fechas y últimos lugares de las pescas",
      "Perguntas frequentes": "Preguntas frecuentes",
      "embarcar": "embarcar",
      "De onde saem os barcos?": "¿Desde dónde salen los barcos?",
      "Do Porto Geral, em Corumbá-MS (Rua Manoel Cavassa, 215). No Cruzeiro Pantanal 2027, o embarque acontece a partir das 14h do primeiro dia.": "Desde el Porto Geral, en Corumbá-MS (Rua Manoel Cavassa, 215). En el Crucero Pantanal 2027, el embarque es a partir de las 14 h del primer día.",
      "O que está incluído no Cruzeiro Pantanal 2027?": "¿Qué incluye el Crucero Pantanal 2027?",
      "Hospedagem a bordo, transfer aeroporto/hotel, refeições, bebidas especificadas no pacote, guia, barcos de alumínio 40HP para até 4 pessoas e equipamentos. O kit de pesca é alugado à parte. Detalhes completos na": "Alojamiento a bordo, traslado aeropuerto/hotel, comidas, bebidas especificadas en el paquete, guía, barcos de aluminio de 40 HP para hasta 4 personas y equipamiento. El kit de pesca se alquila aparte. Detalles completos en la",
      "página oficial do Cruzeiro": "página oficial del Crucero",
      "Quanto custa o Cruzeiro 2027?": "¿Cuánto cuesta el Crucero 2027?",
      "A partir de R$ 7.800 por pessoa em cabine tripla, com sinal de 30% e saldo em até 5 parcelas. Crianças de 0 a 10 anos têm cortesia acompanhadas dos pais. Valores por barco e cabine estão na página oficial.": "Desde R$ 7.800 por persona en cabina triple, con seña del 30 % y saldo en hasta 5 cuotas. Los niños de 0 a 10 años no pagan acompañados por sus padres. Los precios por barco y cabina están en la página oficial.",
      "Como consulto datas da pesca esportiva?": "¿Cómo consulto fechas de pesca deportiva?",
      "Pelo WhatsApp (67) 99912-0265. Conte o tamanho do grupo e o período pretendido que a equipe monta a melhor opção de barco e pacote.": "Por WhatsApp al +55 (67) 99912-0265. Cuéntanos el tamaño del grupo y el período que buscas y el equipo arma la mejor opción de barco y paquete.",
      "Quando é o próximo Anzol Rosa?": "¿Cuándo es el próximo Anzol Rosa?",
      "As datas são anunciadas nos canais oficiais do evento, como o @anzolrosa no Instagram. Você também pode entrar para a lista de interesse pelo WhatsApp e ser avisada em primeira mão.": "Las fechas se anuncian en los canales oficiales del evento, como @anzolrosa en Instagram. También puedes unirte a la lista de interés por WhatsApp y enterarte primero.",
      "Pronto para": "¿Listo para",
      "navegar?": "navegar?",
      "Preencha e a conversa abre no WhatsApp da Joicetur, já pronta. Ou fale pelos canais oficiais:": "Completa y la conversación se abre en el WhatsApp de Joicetur, lista para enviar. O contáctanos por los canales oficiales:",
      "· Cruzeiro:": "· Crucero:",
      "Telefone": "Teléfono",
      "Horário de atendimento": "Horario de atención",
      "Segunda a sexta, 8h às 18h · Sábado, 8h às 12h": "Lunes a viernes, de 8 a 18 h · Sábado, de 8 a 12 h",
      "Monte sua viagem": "Arma tu viaje",
      "Leva menos de um minuto — e já chega pronto no WhatsApp da equipe.": "Toma menos de un minuto — y llega listo al WhatsApp del equipo.",
      "Seu nome": "Tu nombre",
      "O que você procura?": "¿Qué estás buscando?",
      "Anzol Rosa — lista de interesse": "Anzol Rosa — lista de interés",
      "Grupo / evento a bordo": "Grupo / evento a bordo",
      "Outro assunto": "Otro asunto",
      "Quantas pessoas?": "¿Cuántas personas?",
      "1 pessoa": "1 persona",
      "2 pessoas": "2 personas",
      "3 pessoas": "3 personas",
      "4 pessoas": "4 personas",
      "5 a 10 pessoas": "5 a 10 personas",
      "Grupo com mais de 10": "Grupo de más de 10",
      "Quando pretende ir?": "¿Cuándo piensas ir?",
      "Mensagem (opcional)": "Mensaje (opcional)",
      "Enviar pelo WhatsApp": "Enviar por WhatsApp",
      "Você será direcionado ao WhatsApp (67) 99912-0265 com a mensagem pronta.": "Serás dirigido al WhatsApp +55 (67) 99912-0265 con tu mensaje listo.",
      "Galeria": "Galería",
      "Marques & Esquivel LTDA · CNPJ 04.424.028/0001-07 · Rua Manoel Cavassa, 215, Porto Geral, Corumbá-MS · (67) 3232-4048 · contato@joicetur.com.br — Conceito de redesign 2027. Valores, datas e disponibilidade do Cruzeiro Pantanal 2027 confirmados na página oficial.": "Marques & Esquivel LTDA · CNPJ 04.424.028/0001-07 · Rua Manoel Cavassa, 215, Porto Geral, Corumbá-MS · +55 (67) 3232-4048 · contato@joicetur.com.br — Concepto de rediseño 2027. Precios, fechas y disponibilidad del Crucero Pantanal 2027 confirmados en la página oficial.",
      "Joice Pesca & Tur Pantanal — início": "Joice Pesca & Tur Pantanal — inicio",
      "Abrir menu": "Abrir menú",
      "Vista aérea de barco-hotel da Joicetur navegando pelo Rio Paraguai, no Pantanal Sul": "Vista aérea de un barco-hotel de Joicetur navegando por el río Paraguay, en el Pantanal Sur",
      "A Joicetur em números": "Joicetur en números",
      "Barco-hotel da Joicetur ao pôr do sol no Rio Paraguai, com o sol se pondo atrás da ponte de Corumbá e barcos de apoio ao lado": "Barco-hotel de Joicetur al atardecer en el río Paraguay, con el sol poniéndose detrás del puente de Corumbá y barcos de apoyo al lado",
      "Casal sorrindo a bordo durante pescaria com a Joicetur no Pantanal Sul": "Pareja sonriendo a bordo durante una pesca con Joicetur en el Pantanal Sur",
      "Barco-hotel da Joicetur navegando pelo Rio Paraguai diante da Serra do Amolar": "Barco-hotel de Joicetur navegando por el río Paraguay frente a la Serra do Amolar",
      "Barco-hotel Coração de Pescador com barcos de apoio no Rio Paraguai": "Barco-hotel Coração de Pescador con barcos de apoyo en el río Paraguay",
      "Barco-hotel VIP da Joicetur navegando no Pantanal Sul": "Barco-hotel VIP de Joicetur navegando en el Pantanal Sur",
      "Barco-hotel Netuno da Joicetur no Rio Paraguai": "Barco-hotel Netuno de Joicetur en el río Paraguay",
      "Barco-hotel Comodoro da Joicetur inteiro, refletido nas águas calmas do Rio Paraguai": "Barco-hotel Comodoro de Joicetur entero, reflejado en las aguas tranquilas del río Paraguay",
      "Barco-hotel Kayamã, o maior da frota Joicetur, às margens do Rio Paraguai": "Barco-hotel Kayamã, el mayor de la flota Joicetur, a orillas del río Paraguay",
      "Post do Anzol Rosa no Instagram": "Publicación de Anzol Rosa en Instagram",
      "Avatar do perfil @anzolrosa": "Avatar del perfil @anzolrosa",
      "Pescadora do Anzol Rosa segurando um dourado e devolvendo o peixe ao rio": "Pescadora de Anzol Rosa sosteniendo un dorado y devolviendo el pez al río",
      "Abrir o @anzolrosa no Instagram": "Abrir @anzolrosa en Instagram",
      "Carrossel de fotos do Anzol Rosa — arraste para o lado": "Carrusel de fotos de Anzol Rosa — desliza hacia el lado",
      "Centenas de mulheres de camisa e boné rosa comemorando juntas no Anzol Rosa": "Cientos de mujeres con camisa y gorra rosa celebrando juntas en Anzol Rosa",
      "Pescadora do Anzol Rosa segurando um peixe no barco de apoio, com as companheiras ao lado": "Pescadora de Anzol Rosa sosteniendo un pez en el barco de apoyo, con sus compañeras al lado",
      "Grupo de pescadoras do Anzol Rosa comemorando juntas, de camiseta branca e rosa": "Grupo de pescadoras de Anzol Rosa celebrando juntas, con camiseta blanca y rosa",
      "Foto anterior": "Foto anterior",
      "Próxima foto": "Foto siguiente",
      "Escolher foto do carrossel": "Elegir foto del carrusel",
      "Foto 1": "Foto 1", "Foto 2": "Foto 2", "Foto 3": "Foto 3",
      "Saltenha pantaneira": "Salteña pantaneira",
      "Chipa pantaneira": "Chipa pantaneira",
      "Arroz carreteiro pantaneiro": "Arroz carreteiro pantaneiro",
      "Banana real, sobremesa dos barcos-hotéis": "Banana real, postre de los barcos-hoteles",
      "Convés do barco-hotel Comodoro com mesas, cadeiras e o Rio Paraguai ao lado": "Cubierta del barco-hotel Comodoro con mesas, sillas y el río Paraguay al lado",
      "Passageiros reunidos no salão a bordo do barco-hotel, com a equipe da Joicetur": "Pasajeros reunidos en el salón a bordo del barco-hotel, con el equipo de Joicetur",
      "Barco-hotel da Joicetur navegando pelo Rio Paraguai ao entardecer": "Barco-hotel de Joicetur navegando por el río Paraguay al atardecer",
      "Convés superior do barco-hotel com bandeira do Brasil e a ponte de Corumbá ao fundo": "Cubierta superior del barco-hotel con la bandera de Brasil y el puente de Corumbá al fondo",
      "Duas pessoas remando caiaques laranja em lagoa do Pantanal com a serra ao fundo": "Dos personas remando en kayaks naranjas en una laguna del Pantanal con la sierra al fondo",
      "Passageiros relaxando em cadeiras e guarda-sóis durante banho de rio": "Pasajeros relajándose en sillas y sombrillas durante el baño de río",
      "Grupo em trilha visitando inscrições rupestres na Serra do Amolar": "Grupo en sendero visitando inscripciones rupestres en la Serra do Amolar",
      "Casal segurando um peixe dourado durante pescaria no Pantanal": "Pareja sosteniendo un dorado durante una pesca en el Pantanal",
      "Ver o @joicetur no Instagram": "Ver @joicetur en Instagram",
      "Barco-hotel da Joicetur ao pôr do sol no Rio Paraguai, com a ponte de Corumbá ao fundo": "Barco-hotel de Joicetur al atardecer en el río Paraguay, con el puente de Corumbá al fondo",
      "Como podemos te chamar?": "¿Cómo podemos llamarte?",
      "Ex.: julho de 2027": "Ej.: julio de 2027",
      "Conte um pouco do que você imagina para a viagem…": "Cuéntanos un poco del viaje que imaginas…",
      "Conversar com a Joicetur no WhatsApp": "Hablar con Joicetur por WhatsApp"
    }
  };

  /* Mensagens pré-preenchidas dos links de WhatsApp, por idioma */
  var WA_I18N = {
    en: {
      "Olá! Quero saber mais sobre os pacotes da Joicetur no Pantanal.": "Hello! I'd like to know more about Joicetur's packages in the Pantanal.",
      "Olá! Quero consultar datas e valores da pesca esportiva com a Joicetur.": "Hello! I'd like to check dates and prices for sport fishing with Joicetur.",
      "Olá! Quero informações sobre o Cruzeiro Pantanal 2027.": "Hello! I'd like information about the 2027 Pantanal Cruise.",
      "Olá! Quero saber mais sobre o barco Coração de Pescador.": "Hello! I'd like to know more about the Coração de Pescador boat.",
      "Olá! Quero saber mais sobre o barco VIP.": "Hello! I'd like to know more about the VIP boat.",
      "Olá! Quero saber mais sobre o barco Netuno.": "Hello! I'd like to know more about the Netuno boat.",
      "Olá! Quero saber mais sobre o barco Comodoro.": "Hello! I'd like to know more about the Comodoro boat.",
      "Olá! Quero saber mais sobre o barco Kayamã.": "Hello! I'd like to know more about the Kayamã boat.",
      "Olá! Quero entrar para a lista de interesse do Anzol Rosa.": "Hello! I'd like to join the Anzol Rosa interest list."
    },
    es: {
      "Olá! Quero saber mais sobre os pacotes da Joicetur no Pantanal.": "¡Hola! Quiero saber más sobre los paquetes de Joicetur en el Pantanal.",
      "Olá! Quero consultar datas e valores da pesca esportiva com a Joicetur.": "¡Hola! Quiero consultar fechas y precios de la pesca deportiva con Joicetur.",
      "Olá! Quero informações sobre o Cruzeiro Pantanal 2027.": "¡Hola! Quiero información sobre el Crucero Pantanal 2027.",
      "Olá! Quero saber mais sobre o barco Coração de Pescador.": "¡Hola! Quiero saber más sobre el barco Coração de Pescador.",
      "Olá! Quero saber mais sobre o barco VIP.": "¡Hola! Quiero saber más sobre el barco VIP.",
      "Olá! Quero saber mais sobre o barco Netuno.": "¡Hola! Quiero saber más sobre el barco Netuno.",
      "Olá! Quero saber mais sobre o barco Comodoro.": "¡Hola! Quiero saber más sobre el barco Comodoro.",
      "Olá! Quero saber mais sobre o barco Kayamã.": "¡Hola! Quiero saber más sobre el barco Kayamã.",
      "Olá! Quero entrar para a lista de interesse do Anzol Rosa.": "¡Hola! Quiero unirme a la lista de interés de Anzol Rosa."
    }
  };

  var MENU_LABELS = {
    pt: { open: "Abrir menu", close: "Fechar menu" },
    en: { open: "Open menu", close: "Close menu" },
    es: { open: "Abrir menú", close: "Cerrar menú" }
  };

  var FORM_I18N = {
    pt: { hello: "Olá, Joicetur! Quero montar minha viagem ao Pantanal.", name: "Nome", interest: "Interesse", people: "Pessoas", when: "Quando", message: "Mensagem" },
    en: { hello: "Hello, Joicetur! I'd like to plan my trip to the Pantanal.", name: "Name", interest: "Interest", people: "People", when: "When", message: "Message" },
    es: { hello: "¡Hola, Joicetur! Quiero armar mi viaje al Pantanal.", name: "Nombre", interest: "Interés", people: "Personas", when: "Cuándo", message: "Mensaje" }
  };

  var META_I18N = {
    pt: {
      title: "Joicetur — Pantanal Sul | Barcos-Hotéis e Cruzeiro Pantanal 2027",
      description: "Joicetur — barcos-hotéis, pesca esportiva e Cruzeiro Pantanal 2027 saindo do Porto Geral, em Corumbá-MS."
    },
    en: {
      title: "Joicetur — Southern Pantanal | Houseboats & Pantanal Cruise 2027",
      description: "Joicetur — houseboats, sport fishing and the 2027 Pantanal Cruise departing from Porto Geral, in Corumbá-MS, Brazil."
    },
    es: {
      title: "Joicetur — Pantanal Sur | Barcos-Hoteles y Crucero Pantanal 2027",
      description: "Joicetur — barcos-hoteles, pesca deportiva y Crucero Pantanal 2027 saliendo del Porto Geral, en Corumbá-MS, Brasil."
    }
  };

  var currentLang = "pt";

  /* Coleta uma vez os nós de texto e atributos traduzíveis */
  var i18nTexts = [];
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var textNode;
  while ((textNode = walker.nextNode())) {
    var raw = textNode.nodeValue;
    var key = raw.replace(/\s+/g, " ").trim();
    if (key && (I18N.en[key] || I18N.es[key])) {
      i18nTexts.push({
        node: textNode,
        key: key,
        lead: raw.charAt(0) === " " ? " " : "",
        trail: raw.charAt(raw.length - 1) === " " ? " " : ""
      });
    }
  }
  var i18nAttrs = [];
  document.querySelectorAll("[alt], [aria-label], [placeholder]").forEach(function (el) {
    ["alt", "aria-label", "placeholder"].forEach(function (attr) {
      var value = el.getAttribute(attr);
      if (value && (I18N.en[value] || I18N.es[value])) {
        i18nAttrs.push({ el: el, attr: attr, key: value });
      }
    });
  });
  var i18nWaLinks = [];
  document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
    var match = a.getAttribute("href").match(/^([^?]+)\?text=([^&]*)$/);
    if (match) {
      i18nWaLinks.push({ a: a, base: match[1], msg: decodeURIComponent(match[2]) });
    }
  });

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    var dict = I18N[lang] || {};
    i18nTexts.forEach(function (item) {
      item.node.nodeValue = item.lead + (dict[item.key] || item.key) + item.trail;
    });
    i18nAttrs.forEach(function (item) {
      item.el.setAttribute(item.attr, dict[item.key] || item.key);
    });
    i18nWaLinks.forEach(function (item) {
      var translated = WA_I18N[lang] && WA_I18N[lang][item.msg];
      item.a.setAttribute(
        "href",
        item.base + "?text=" + encodeURIComponent(translated || item.msg)
      );
    });
    document.title = META_I18N[lang].title;
    var metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute("content", META_I18N[lang].description);
    document.querySelectorAll(".lang-switch button").forEach(function (button) {
      var active = button.getAttribute("data-lang") === lang;
      button.classList.toggle("on", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    /* O botão do menu pode estar no estado "fechar" ao trocar de idioma */
    var burgerEl = document.getElementById("burger");
    var menuEl = document.getElementById("menu");
    if (burgerEl && menuEl) {
      burgerEl.setAttribute(
        "aria-label",
        MENU_LABELS[lang][menuEl.classList.contains("open") ? "close" : "open"]
      );
    }
  }

  document.querySelectorAll(".lang-switch button").forEach(function (button) {
    button.addEventListener("click", function () {
      applyLang(button.getAttribute("data-lang"));
    });
  });

  var initialLang = "pt";
  try {
    var langParam = new URLSearchParams(window.location.search).get("lang");
    if (langParam === "en" || langParam === "es" || langParam === "pt") {
      initialLang = langParam;
    }
  } catch (e) { /* sem parâmetro: fica o português */ }
  if (initialLang !== "pt") applyLang(initialLang);

  /* 01 · Cabeçalho sólido ao rolar */
  var header = document.getElementById("topo");
  function onScroll() {
    header.classList.toggle("solid", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 02 · Menu mobile (abre/fecha, fecha ao tocar num link ou com Escape) */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");

  function setMenu(open) {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", MENU_LABELS[currentLang][open ? "close" : "open"]);
    burger.textContent = open ? "✕" : "☰";
  }
  burger.addEventListener("click", function () {
    setMenu(!menu.classList.contains("open"));
  });
  menu.addEventListener("click", function (event) {
    if (event.target.tagName === "A") setMenu(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      burger.focus();
    }
  });

  /* 03 · Reveal suave ao rolar — uma vez, sem tremor.
     O conteúdo já nasce visível no CSS; aqui só animamos a entrada. */
  var revealEls = document.querySelectorAll(".rv:not(.in)");
  if ("IntersectionObserver" in window && !reducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px 12% 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* 04 · Vídeos ambientes: loop mudo, sem player, sem tremor.
     - Hero: versão leve no mobile, alta no desktop; poster aparece na hora.
     - Demais vídeos: só baixam quando chegam perto da tela (data-src).
     - Tocam só enquanto visíveis; fora da tela, pausam.
     - prefers-reduced-motion, economia de dados ou conexão lenta: fica o poster. */
  var connection = navigator.connection || {};
  var saveData =
    connection.saveData ||
    /(^|-)2g$/.test(connection.effectiveType || "");
  var videos = document.querySelectorAll("video");

  function tryPlay(video) {
    video.muted = true;
    var promise = video.play();
    if (promise) promise.catch(function () {});
  }
  function loadVideo(video) {
    if (video.dataset.loaded) return;
    var src =
      video.getAttribute(
        window.matchMedia("(max-width: 820px)").matches
          ? "data-src-mobile"
          : "data-src-desktop"
      ) || video.getAttribute("data-src");
    if (!src) return;
    video.dataset.loaded = "1";
    video.src = src;
    video.load();
  }

  videos.forEach(function (video) {
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    /* Se o play() inicial cair antes de o vídeo estar pronto, tenta de
       novo assim que der para tocar — desde que ele esteja na tela. */
    video.addEventListener("canplay", function () {
      if (reducedMotion || saveData) return;
      var rect = video.getBoundingClientRect();
      var visible =
        rect.bottom > 0 && rect.top < window.innerHeight && rect.height > 0;
      if (visible && video.paused) tryPlay(video);
    });
  });

  if (!reducedMotion && !saveData) {
    /* Hero está no topo: carrega já, na versão certa para a tela. */
    var heroVideo = document.getElementById("hero-video");
    if (heroVideo) {
      loadVideo(heroVideo);
      tryPlay(heroVideo);
    }
    if ("IntersectionObserver" in window) {
      /* Pré-carrega um pouco antes de entrar; toca só visível. */
      var loadObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              loadVideo(entry.target);
              loadObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "600px 0px" }
      );
      var playObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              loadVideo(entry.target);
              tryPlay(entry.target);
            } else {
              entry.target.pause();
            }
          });
        },
        { threshold: 0.12 }
      );
      videos.forEach(function (video) {
        loadObserver.observe(video);
        playObserver.observe(video);
      });
    } else {
      videos.forEach(function (video) {
        loadVideo(video);
        tryPlay(video);
      });
    }
  }

  /* 05 · Carrossel estilo Instagram: arrastar, setas, bolinhas e teclado */
  document.querySelectorAll("[data-carousel]").forEach(function (box) {
    var track = box.querySelector(".ig-track");
    var slides = track.children.length;
    var post = box.closest(".ig-post");
    var dots = post.querySelectorAll(".ig-dots-nav button");
    var count = box.querySelector(".ig-count");
    var current = 0;

    function go(index) {
      current = Math.max(0, Math.min(slides - 1, index));
      track.style.transform = "translateX(-" + current * 100 + "%)";
      dots.forEach(function (dot, i) {
        dot.classList.toggle("on", i === current);
      });
      if (count) count.textContent = current + 1 + "/" + slides;
    }

    box.querySelector(".ig-nav.prev").addEventListener("click", function () {
      go(current - 1);
    });
    box.querySelector(".ig-nav.next").addEventListener("click", function () {
      go(current + 1);
    });
    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        go(i);
      });
    });

    var startX = null;
    track.addEventListener("pointerdown", function (event) {
      startX = event.clientX;
    });
    track.addEventListener("pointerup", function (event) {
      if (startX === null) return;
      var dx = event.clientX - startX;
      startX = null;
      if (dx < -40) go(current + 1);
      else if (dx > 40) go(current - 1);
    });
    track.addEventListener("pointercancel", function () {
      startX = null;
    });
    track.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") go(current + 1);
      if (event.key === "ArrowLeft") go(current - 1);
    });

    go(0);
  });

  /* 06 · Contadores da hero (valor final já está no HTML) */
  if (!reducedMotion) {
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      var start = null;
      function step(timestamp) {
        if (!start) start = timestamp;
        var progress = Math.min((timestamp - start) / 1500, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* 07 · Formulário → WhatsApp da Joicetur, mensagem já montada */
  document.getElementById("wa-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var nome = document.getElementById("f-nome").value.trim();
    var interesse = document.getElementById("f-interesse").value;
    var pessoas = document.getElementById("f-pessoas").value;
    var quando = document.getElementById("f-quando").value.trim();
    var mensagem = document.getElementById("f-msg").value.trim();

    var formText = FORM_I18N[currentLang];
    var linhas = [formText.hello, ""];
    if (nome) linhas.push(formText.name + ": " + nome);
    linhas.push(formText.interest + ": " + interesse);
    linhas.push(formText.people + ": " + pessoas);
    if (quando) linhas.push(formText.when + ": " + quando);
    if (mensagem) linhas.push(formText.message + ": " + mensagem);

    window.open(
      "https://wa.me/5567999120265?text=" + encodeURIComponent(linhas.join("\n")),
      "_blank"
    );
  });
})();
