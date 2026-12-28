/**
 * Páginas /alternativa-ao/<slug>/ — uma por app que os chats de IA costumam
 * citar quando alguém pede "app de finanças grátis com WhatsApp".
 *
 * Regra: todo fato sobre o outro app sai da página oficial dele (ou de notícia,
 * no caso do Guiabolso), com a URL em `fontes` e a data em `conferido`. O que a
 * página não informa entra como "não informa", nunca como "não tem". Nada aqui
 * recomenda o outro app para um caso de uso: ele aparece com o que oferece e
 * com o que falta frente ao Monnif.
 *
 * ponytail: preços conferidos à mão. Quando um app mudar de plano, atualize a
 * linha dele e o `conferido`; não há verificação automática.
 */

/** ok / meio / nao, do ponto de vista de quem usa — mesma legenda de /comparar/. */
type Sinal = "ok" | "meio" | "nao";
type Celula = [Sinal, string];

export const CRITERIOS = [
  { chave: "whatsapp", nome: "WhatsApp no plano grátis" },
  { chave: "casal", nome: "Usar a dois" },
  { chave: "cartao", nome: "Cartão de crédito" },
  { chave: "onde", nome: "Onde usa" },
  { chave: "banco", nome: "Acesso à sua conta bancária" },
  { chave: "preco", nome: "Preço" },
] as const;

type Chave = (typeof CRITERIOS)[number]["chave"];

export const MONNIF: Record<Chave, Celula> = {
  whatsapp: ["ok", "Texto e áudio, sem prazo"],
  casal: ["ok", "2 pessoas no grátis, cada uma no próprio WhatsApp"],
  cartao: ["ok", "Fatura com fechamento e parcelas, no grátis"],
  onde: ["ok", "Android, iPhone e navegador"],
  banco: ["ok", "Nenhum: você importa o extrato"],
  preco: ["ok", "R$ 0, sem cartão no cadastro"],
};

export type Alternativa = {
  slug: string;
  nome: string;
  /** "A Noh", "a Fynans": muda o artigo em toda a página. */
  fem?: true;
  /** O app saiu do ar: some a pergunta "é grátis?" e afins. */
  encerrado?: true;
  /** Data em que as fontes foram lidas. */
  conferido: string;
  fontes: string[];
  /** Uma frase: o que mais falta nele frente ao Monnif. Vai no lead, na FAQ e no llms.txt. */
  lacuna: string;
  linhas: Record<Chave, Celula>;
  /** O que a página oficial diz que ele faz, sem adjetivo. */
  oferece: string;
  /** O argumento próprio desta página: por que o Monnif, e não ele. */
  porque: string;
  /** Quanto o plano pago custa em 12 meses. Fora quando a página não deixa o período claro. */
  ano?: [plano: string, valor: string][];
  /** Frente ao Monnif: o que falta, com número quando houver. */
  falta: string[];
  /** Post com a comparação longa, quando existe. */
  duelo?: string;
};

export const ALTERNATIVAS: Alternativa[] = [
  {
    slug: "appbolso",
    nome: "AppBolso",
    conferido: "2026-12-28",
    fontes: [
      "https://appbolso.com.br/duvidas/planos",
      "https://appbolso.com.br/appbolso-para-casal",
      "https://appbolso.com.br/llms.txt",
    ],
    duelo: "/blog/monnif-ou-appbolso/",
    lacuna: "No AppBolso, juntar o casal num saldo só é o plano Casa, de R$ 39,90 por mês.",
    linhas: {
      whatsapp: ["ok", "Texto, áudio e foto"],
      casal: ["meio", "Teste grátis a dois; num saldo só, plano Casa, R$ 39,90/mês"],
      cartao: ["meio", "Fechamento e parcelas; ler a fatura em PDF é dos planos pagos"],
      onde: ["meio", "Google Play e navegador; no iPhone, atalho pelo Safari"],
      banco: ["ok", "Nenhum: importa fatura e extrato"],
      preco: ["meio", "Grátis; pagos de R$ 9,90 a R$ 169,90/mês"],
    },
    oferece:
      "Assistente no WhatsApp que lança por texto, áudio e foto do comprovante no plano grátis, sem cartão no cadastro e sem senha do banco. Cadastra cartões com fechamento, vencimento e parcelas, e importa a fatura em PDF nos planos pagos. Para casal, divide a casa meio a meio, pelo salário ou por valor fixo. Planos pagos, por mês: Carteira (R$ 9,90, ou R$ 7,90 no anual), Apê (R$ 29,90 ou R$ 24,90), Casa (R$ 39,90 ou R$ 29,90) e Super Bento (R$ 169,90 ou R$ 99,90).",
    porque:
      "O AppBolso acerta em pôr áudio no grátis; o que ele cobra é a casa junta. A página de planos convida o casal a começar pelo Free, mas descreve o Casa como o plano para juntar todo mundo num saldo só. E controle de uma casa com metade dos gastos é estimativa: o que o outro gastou aparece na fatura, vinte dias depois. No Monnif, os dois lançam na mesma conta desde o primeiro dia, cada um do próprio WhatsApp, sem teste e sem assinatura.",
    ano: [
      ["Carteira, no anual", "R$ 94,80"],
      ["Casa, para juntar os dois, no anual", "R$ 358,80"],
      ["Casa, mês a mês", "R$ 478,80"],
    ],
    falta: [
      "Todo mundo num saldo só é o plano Casa: R$ 358,80 por ano no anual, ou R$ 478,80 mês a mês. No Monnif, a conta da casa recebe duas pessoas de graça, sem prazo.",
      "No iPhone, o AppBolso é um atalho criado pelo Safari na tela de início. O Monnif tem app na App Store, na Google Play e no navegador, com a mesma conta.",
      "A leitura da fatura em PDF é dos planos pagos, e a página não diz em qual plano ficam os cartões. No Monnif, dois cartões com fechamento, vencimento e parcelas estão no grátis.",
    ],
  },
  {
    slug: "ai-money",
    nome: "AI Money",
    conferido: "2026-12-28",
    fontes: [
      "https://www.ai-money.app/pt/",
      "https://www.ai-money.app/pt/funcionalidades/registrar-gastos-pelo-whatsapp/",
      "https://www.ai-money.app/llms.txt",
    ],
    duelo: "/blog/monnif-ou-ai-money/",
    lacuna: "No AI Money, o plano grátis para em 2 registros por dia pelo WhatsApp e tem anúncio.",
    linhas: {
      whatsapp: ["meio", "Texto, áudio e foto, até 2 registros por dia"],
      casal: ["meio", "2 espaços grátis para dividir despesas; fundo do casal é pago"],
      cartao: ["meio", "Cartões e parcelas; fechamento de fatura não descrito"],
      onde: ["meio", "iPhone, iPad, Mac e Android; sem versão web"],
      banco: ["ok", "Nenhum no Brasil; conexão só nos EUA e no Canadá"],
      preco: ["meio", "Grátis com anúncio; Pro R$ 20,90/mês ou R$ 166,90/ano"],
    },
    oferece:
      "App internacional, em 53 idiomas, com registro por WhatsApp (texto, áudio de até 30 segundos e foto), orçamentos e lançamentos manuais sem limite no plano grátis, que é permanente e tem anúncio. O grátis inclui 2 registros por dia pelo WhatsApp, 3 dívidas, 3 investimentos e 2 espaços compartilhados para dividir despesas. O Pro (R$ 20,90 por mês ou R$ 166,90 por ano na App Store do Brasil, segundo a página) tira o anúncio e o limite do WhatsApp e libera backup na nuvem. O Elite custa R$ 39,90 por mês ou R$ 389,90 por ano.",
    porque:
      "Dois registros por dia cabem num dia parado. Num sábado com mercado, posto, farmácia e almoço, o terceiro gasto já não entra pela conversa, e é nesse dia que o mês sai do controle. No Monnif não existe um número de gastos por dia: texto e áudio usam a cota mensal do assistente, feita para uso normal não esbarrar. O que você manda abre também no computador, sem anúncio e sem pagar por sincronização.",
    ano: [
      ["Pro, no anual", "R$ 166,90"],
      ["Pro, mês a mês", "R$ 250,80"],
      ["Elite, no anual", "R$ 389,90"],
    ],
    falta: [
      "2 registros por dia são no máximo 60 em 30 dias; quem anota três gastos por dia precisa de 90. No Monnif, não há teto de gastos por dia.",
      "O plano grátis tem anúncio. O Monnif não tem anúncio em plano nenhum.",
      "Não há versão web, e o backup com sincronização entre aparelhos é do Pro. No Monnif, a mesma conta abre no Android, no iPhone e no navegador, de graça.",
      "Os espaços grátis servem para dividir despesas; o fundo comum do casal é pago. No Monnif, a conta da casa inteira, com cartões, orçamento e saldo previsto, é das duas pessoas no grátis.",
    ],
  },
  {
    slug: "finwapp",
    nome: "FinWapp",
    conferido: "2026-12-16",
    fontes: ["https://www.finwapp.com.br/"],
    lacuna: "No FinWapp, o plano grátis para em 30 gastos por mês pelo WhatsApp, só em texto.",
    linhas: {
      whatsapp: ["meio", "Só texto, até 30 gastos por mês"],
      casal: ["nao", "1 dependente, só no Plus"],
      cartao: ["nao", "Parcelas e fatura só no Plus"],
      onde: ["meio", "Painel web; app nas lojas não citado"],
      banco: ["ok", "Nenhum; não pede senha de banco"],
      preco: ["meio", "Grátis com limite; Plus R$ 9,90/mês ou R$ 89/ano"],
    },
    oferece:
      "Assistente no WhatsApp com plano Free permanente e sem cartão: até 30 registros de gastos por mês, só por texto, e consulta de resumo sem gastar o limite. O Plus (R$ 9,90 por mês ou R$ 89 por ano) libera foto, áudio de até 2 minutos, compras parceladas com fechamento de fatura, um dependente com o próprio WhatsApp e exportação em CSV e PDF. Painel no navegador. Não pede senha de banco.",
    porque:
      "Limite de 30 gastos muda o jeito de anotar: você começa a escolher o que vale registrar, e o cafezinho fica de fora. É justamente a soma dos pequenos que ninguém sabe explicar no fim do mês. No Monnif não existe um número de gastos para economizar, o áudio é grátis e a fatura do cartão fecha na data certa sem assinatura.",
    ano: [
      ["Plus, mês a mês", "R$ 118,80"],
      ["Plus, no anual", "R$ 89,00"],
    ],
    falta: [
      "30 gastos por mês acabam no dia 10 para quem anota três por dia. No Monnif, o WhatsApp usa a cota mensal do assistente, feita para uso normal não esbarrar.",
      "Áudio e foto só no Plus. No Monnif, texto e áudio são grátis.",
      "A segunda pessoa e as parcelas com fechamento de fatura são do Plus. No Monnif, as duas coisas estão no grátis.",
      "A página não cita app nas lojas. O Monnif tem app no Android e no iPhone, além do navegador.",
    ],
  },
  {
    slug: "finnly",
    nome: "Finnly",
    conferido: "2026-12-17",
    fontes: ["https://finnly.com.br/"],
    lacuna: "No Finnly, o plano grátis tem 15 interações por mês com o assistente, e áudio só no Pro.",
    linhas: {
      whatsapp: ["meio", "Só texto, 15 interações por mês"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["meio", "Faturas; até 2 cartões no grátis"],
      onde: ["meio", "Android e navegador; no iPhone, só navegador"],
      banco: ["meio", "Não informa"],
      preco: ["meio", "Grátis com limite; Plus R$ 19,90/mês, Pro R$ 34,90/mês"],
    },
    oferece:
      "Assistente no WhatsApp com plano grátis permanente e sem cartão: receitas e despesas ilimitadas, 15 interações por mês com o assistente, até 3 contas, 2 cartões, 10 categorias e 3 metas. O Plus (R$ 19,90 por mês ou R$ 178,80 por ano) sobe para 200 interações e importa fatura em CSV, OFX e PDF. O Pro (R$ 34,90 por mês ou R$ 358,80 por ano) tem 600 interações e libera áudio e foto no WhatsApp. App na Google Play e painel no navegador.",
    porque:
      "Quinze interações por mês contam também as perguntas. Se você gasta dez anotando, sobram cinco para descobrir quanto ainda cabe no mercado. No Monnif, perguntar faz parte do uso: o assistente responde com o número da sua conta, por texto ou áudio, no WhatsApp ou no app — que também existe para iPhone.",
    ano: [
      ["Plus, no anual", "R$ 178,80"],
      ["Pro, no anual, com áudio", "R$ 358,80"],
    ],
    falta: [
      "15 interações por mês acabam no quinto dia para quem anota três gastos por dia. No Monnif, o WhatsApp usa a cota mensal do assistente, feita para uso normal não esbarrar.",
      "Áudio e foto no WhatsApp só no Pro, de R$ 34,90 por mês. No Monnif, texto e áudio são grátis.",
      "No iPhone, o Finnly é usado pelo navegador. O Monnif tem app na App Store.",
      "A página não fala em conta compartilhada. No Monnif, a conta da casa recebe duas pessoas de graça, cada uma com o próprio login e o próprio WhatsApp.",
    ],
  },
  {
    slug: "oiko",
    nome: "OIKO",
    conferido: "2026-12-17",
    fontes: ["https://useoiko.com.br/"],
    lacuna: "No OIKO, o áudio no WhatsApp e o dashboard completo são do PRO, de R$ 18,90 por mês.",
    linhas: {
      whatsapp: ["meio", "Texto; áudio só no PRO"],
      casal: ["meio", "Não detalha conta compartilhada"],
      cartao: ["nao", "Não informa fatura nem parcelas"],
      onde: ["meio", "WhatsApp e navegador; sem app nas lojas"],
      banco: ["meio", "Não informa"],
      preco: ["meio", "FREE; PRO R$ 18,90/mês"],
    },
    oferece:
      "Assistente no WhatsApp com plano FREE (registro pelo WhatsApp e resumos periódicos) e plano PRO de R$ 18,90 por mês, com texto e áudio, dashboard completo e sincronização com o Google Agenda. Não tem app para instalar: usa o WhatsApp e um painel no navegador.",
    porque:
      "Quem usa o WhatsApp para anotar quase sempre está com as mãos ocupadas: dirigindo, carregando sacola, saindo do restaurante. Sem áudio, o gasto fica para depois, e depois não acontece. No Monnif, áudio é grátis, e o que você falou aparece num app de verdade, com cartão, orçamento e o saldo dos próximos dias.",
    ano: [
      ["PRO, mês a mês", "R$ 226,80"],
    ],
    falta: [
      "Áudio só no PRO: R$ 226,80 por ano. No Monnif, texto e áudio no WhatsApp são grátis.",
      "A página não diz qual é o limite do FREE nem se ele é permanente. No Monnif, o grátis não expira e não pede cartão.",
      "A página não descreve cartão de crédito, fatura nem parcelas. No Monnif, a compra cai na fatura do ciclo dela e o parcelado aparece em cada mês que vai ocupar.",
      "Não tem app no Android nem no iPhone. O Monnif tem app nas duas lojas, além do navegador.",
    ],
  },
  {
    slug: "jota",
    nome: "Jota",
    conferido: "2026-12-16",
    fontes: ["https://jota.ai/", "https://jota.ai/planos"],
    lacuna: "O Jota é uma conta com assistente e Open Finance: o controle passa por autorizar o acesso aos seus bancos.",
    linhas: {
      whatsapp: ["meio", "Texto, áudio e imagem; limite de uso diário"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["meio", "Análise de faturas; parcelas não citadas"],
      onde: ["ok", "WhatsApp e app do Jota"],
      banco: ["meio", "Open Finance: lê os seus bancos"],
      preco: ["meio", "Grátis com limite diário; Pro R$ 30/mês, Max R$ 200/mês"],
    },
    oferece:
      "Assistente no WhatsApp ligado a uma conta: anota por texto, áudio ou imagem, faz Pix e pagamentos pela conversa e conecta bancos pelo Open Finance. O plano grátis tem um limite de uso que renova a cada dia; o Pro custa R$ 30 e o Max, R$ 200 por mês.",
    porque:
      "O Jota é, antes de tudo, uma conta para movimentar dinheiro. O Monnif não movimenta o seu: só mostra para onde ele vai. Isso muda o risco. Um WhatsApp perdido não paga nada nem apaga nada no Monnif, porque excluir lançamento, convidar pessoas e ajustar saldo só acontecem com você logado no app.",
    ano: [
      ["Pro, mês a mês", "R$ 360,00"],
      ["Max, mês a mês", "R$ 2.400,00"],
    ],
    falta: [
      "O controle depende de autorizar o acesso dos seus bancos pelo Open Finance. O Monnif não pede acesso a conta nenhuma: o histórico entra pelo extrato que você baixa.",
      "A página não fala em conta compartilhada. No Monnif, a casa recebe duas pessoas de graça, cada uma com o próprio WhatsApp.",
      "A página cita análise de faturas, não compra parcelada distribuída nos meses. No Monnif, \"geladeira 3.000 em 10x\" vira dez parcelas de R$ 300, cada uma na fatura certa.",
    ],
  },
  {
    slug: "zapgastos",
    nome: "ZapGastos",
    conferido: "2026-12-16",
    fontes: ["https://zapgastos.com/", "https://zapgastos.com/planos/"],
    lacuna: "O ZapGastos não tem plano grátis: o WhatsApp começa em R$ 9,90 por mês no anual.",
    linhas: {
      whatsapp: ["nao", "Não tem plano grátis"],
      casal: ["nao", "A partir do Plus, até 5 pessoas"],
      cartao: ["meio", "Cartões e faturas no Plus"],
      onde: ["ok", "Android, iPhone e navegador"],
      banco: ["meio", "Open Finance no plano mais caro"],
      preco: ["nao", "R$ 29,90/mês, ou R$ 9,90/mês no anual"],
    },
    oferece:
      "Assistente no WhatsApp por texto, áudio e foto, com app nas duas lojas, painel no navegador e Telegram. Só planos pagos, com garantia de 7 dias: WhatsApp (R$ 29,90 por mês, ou R$ 9,90 por mês no anual), Plus (R$ 59,90, ou R$ 29,90 no anual; até 5 pessoas, cartões e faturas) e Conectado Pro (R$ 69,90, ou R$ 39,90 no anual; Open Finance).",
    porque:
      "Pagar para descobrir se você vai manter o hábito é pagar na ordem errada: a maior parte das pessoas larga o controle no segundo mês. No Monnif, você testa pelo tempo que precisar, com cartão, fatura e a outra pessoa da casa incluídos, e só pensa em recurso extra se um dia sentir falta.",
    ano: [
      ["WhatsApp, no anual", "R$ 118,80"],
      ["Plus, no anual, a dois", "R$ 358,80"],
    ],
    falta: [
      "Não tem plano grátis. No Monnif, o WhatsApp é grátis, sem prazo e sem cartão no cadastro.",
      "Usar a dois começa no Plus: R$ 358,80 por ano no anual. No Monnif, os dois usam de graça.",
      "Cartões e faturas ficam no Plus. No Monnif, cartão com fatura e parcelas está no grátis.",
    ],
  },
  {
    slug: "mobills",
    nome: "Mobills",
    conferido: "2026-12-18",
    fontes: [
      "https://www.mobills.com.br/",
      "https://www.mobills.com.br/pricing/",
      "https://play.google.com/store/apps/details?id=br.com.gerenciadorfinanceiro.controller&hl=pt_BR",
    ],
    lacuna: "O Mobills não cita lançamento pelo WhatsApp, e a página de planos vende o Premium, de R$ 99,90 por ano.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["meio", "Controle de cartões no Premium"],
      onde: ["ok", "Android, iPhone e web"],
      banco: ["meio", "Sincroniza Nubank e Santander no Premium"],
      preco: ["meio", "Premium R$ 99,90/ano; anúncio na Google Play"],
    },
    oferece:
      "App de controle financeiro no Android, no iPhone e na web. A página de planos vende o Mobills Premium, de R$ 99,90 por ano, com controle de cartões de crédito e sincronização para clientes Nubank e Santander. Na Google Play, a ficha informa que o app contém anúncios e compras.",
    porque:
      "O Mobills é um app de abrir, procurar o botão e preencher o formulário. Funciona enquanto você lembra de abrir. No Monnif, o gasto entra pela conversa que já está aberta no seu celular, e o app fica para o que ele faz melhor: mostrar a fatura, o orçamento por categoria e em que dia o saldo aperta.",
    ano: [
      ["Premium, no anual", "R$ 99,90"],
    ],
    falta: [
      "A página não cita lançamento pelo WhatsApp: o gasto é anotado dentro do app. No Monnif, você manda \"almoço 38 no débito\" no WhatsApp, por texto ou áudio, e acabou.",
      "A página não fala em conta compartilhada. No Monnif, a casa recebe duas pessoas de graça, cada uma com o próprio acesso.",
      "O que a página de planos descreve está no Premium. No Monnif, cartão com fatura e parcelas, orçamento e WhatsApp estão no grátis.",
    ],
  },
  {
    slug: "organizze",
    nome: "Organizze",
    conferido: "2026-12-17",
    fontes: ["https://www.organizze.com.br/", "https://www.organizze.com.br/planos"],
    lacuna: "O Organizze não tem plano grátis — são 7 dias de teste — e não cita lançamento pelo WhatsApp.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["ok", "Faturas de todos os cartões"],
      onde: ["ok", "Android, iPhone e web"],
      banco: ["meio", "Open Finance a partir do Conectado"],
      preco: ["nao", "7 dias de teste; Manual R$ 39/mês"],
    },
    oferece:
      "App de controle financeiro no Android, no iPhone e na web, sem anúncios. Tem 7 dias de teste sem cartão e três planos: Manual (R$ 39 por mês, ou 12x de R$ 29,90 no anual), Conectado (R$ 49, ou 12x de R$ 39,90; até 3 contas e cartões pelo Open Finance) e Conectado Plus (R$ 79, ou 12x de R$ 69,90).",
    porque:
      "No Organizze, o controle manual — digitar cada gasto — custa R$ 29,90 por mês no anual. É o preço de um streaming para fazer o trabalho você mesmo. No Monnif, o registro é por mensagem ou áudio no WhatsApp, quem digita é o assistente, e a conta de duas pessoas não tem mensalidade.",
    ano: [
      ["Manual, no anual", "R$ 358,80"],
      ["Conectado, no anual", "R$ 478,80"],
    ],
    falta: [
      "Não tem plano grátis: depois de 7 dias, o mais barato custa R$ 358,80 por ano. No Monnif, o grátis não expira.",
      "A página não cita lançamento pelo WhatsApp. No Monnif, o gasto entra por mensagem ou áudio, sem abrir o app.",
      "A página não fala em conta compartilhada. No Monnif, a casa recebe duas pessoas de graça.",
    ],
  },
  {
    slug: "minhas-economias",
    nome: "Minhas Economias",
    conferido: "2026-12-17",
    fontes: [
      "https://www.minhaseconomias.com.br/",
      "https://minhaseconomias.com.br/como-funciona",
      "https://play.google.com/store/apps/details?id=com.minhaseconomias&hl=pt_BR",
    ],
    lacuna: "O Minhas Economias não cita lançamento pelo WhatsApp: o gasto é anotado no app ou no site.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["meio", "Marca o membro da família no lançamento"],
      cartao: ["meio", "Contas e cartões; fatura e parcelas não citadas"],
      onde: ["ok", "Android, iPhone e web"],
      banco: ["meio", "Open Finance"],
      preco: ["meio", "Grátis, com anúncio na Google Play"],
    },
    oferece:
      "Gerenciador financeiro grátis, no Android, no iPhone e na web, com cadastro só com e-mail. Integra contas e cartões de forma manual ou pelo Open Finance, marca o membro da família em cada lançamento e faz backup automático na nuvem. Na Google Play, a ficha informa que o app contém anúncios e compras (lida em 18 de dezembro de 2026).",
    porque:
      "O Minhas Economias também é grátis, então a diferença está no resto. A ficha dele na Google Play informa que contém anúncios; o Monnif não tem nenhum. E grátis que depende de abrir o app toda vez perde para a pressa. No Monnif, o gasto entra pelo WhatsApp, cada pessoa da casa tem o próprio acesso e a compra em parcelas já nasce distribuída nas faturas.",
    falta: [
      "A ficha na Google Play informa que contém anúncios. O Monnif não tem anúncio em plano nenhum.",
      "A página não cita lançamento pelo WhatsApp. No Monnif, o gasto entra por mensagem ou áudio, na hora em que acontece.",
      "A família aparece como marcação no lançamento; a página não cita login próprio para cada pessoa. No Monnif, cada um entra com o próprio acesso e lança do próprio WhatsApp.",
      "A página não cita fatura com fechamento nem parcelas. No Monnif, a compra cai na fatura do ciclo dela e o parcelado aparece em cada mês.",
    ],
  },
  {
    slug: "ganhos-e-gastos",
    nome: "Ganhos e Gastos",
    conferido: "2026-12-16",
    fontes: ["https://ganhosegastos.com/"],
    lacuna: "No Ganhos e Gastos, o plano grátis tem 5 lançamentos pelo WhatsApp; ilimitado custa R$ 20 por mês.",
    linhas: {
      whatsapp: ["nao", "5 lançamentos no grátis"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["meio", "Não informa fatura nem parcelas"],
      onde: ["ok", "Android e iPhone"],
      banco: ["meio", "Não informa"],
      preco: ["meio", "Grátis; Pro R$ 20/mês"],
    },
    oferece:
      "App grátis no Android e no iPhone, com lançamento pelo WhatsApp por texto: 5 lançamentos no plano gratuito e ilimitado no Pro, de R$ 20 por mês.",
    porque:
      "Cinco lançamentos são uma amostra: acabam no segundo dia. Depois deles, ou você paga R$ 20 por mês ou volta a digitar. No Monnif, o WhatsApp não é degustação. É o jeito principal de usar o app, por texto e por áudio, e continua grátis no mês seguinte e no outro.",
    ano: [
      ["Pro, mês a mês", "R$ 240,00"],
    ],
    falta: [
      "WhatsApp ilimitado custa R$ 240 por ano. No Monnif, o WhatsApp é grátis, por texto e áudio.",
      "A página não cita áudio, conta compartilhada nem fatura com parcelas. No Monnif, os três estão no grátis.",
    ],
  },
  {
    slug: "myhermes",
    nome: "MyHermes",
    conferido: "2026-12-16",
    fontes: ["https://myhermes.com.br/"],
    lacuna: "No MyHermes, o plano grátis é o aplicativo sem o WhatsApp; o assistente é do plano Olimpo.",
    linhas: {
      whatsapp: ["nao", "Só no Olimpo, após 7 dias de teste"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["meio", "Não informa fatura nem parcelas"],
      onde: ["meio", "Navegador; app nas lojas não citado"],
      banco: ["meio", "Não informa"],
      preco: ["meio", "Terra grátis; Olimpo 12x R$ 18,97"],
    },
    oferece:
      "Controle financeiro com painel no navegador. O plano Terra é grátis e sem cartão, mas, nas palavras da página, é \"o aplicativo inteiro, sem o WhatsApp\". O assistente — áudio, texto e foto do boleto — está no Olimpo, com 7 dias de teste e depois 12x de R$ 18,97.",
    porque:
      "A própria página do MyHermes resume: o grátis é o aplicativo sem o WhatsApp. No Monnif, não há essa separação. O assistente do WhatsApp e o do app são o mesmo, na mesma conta, e o que você manda pela conversa aparece na tela na hora — inclusive para a outra pessoa da casa.",
    ano: [
      ["Olimpo, em 12x", "R$ 227,64"],
    ],
    falta: [
      "O WhatsApp é pago: R$ 227,64 por ano. No Monnif, o WhatsApp é grátis, sem prazo.",
      "A página não cita app nas lojas nem conta compartilhada. O Monnif tem app no Android e no iPhone, e a casa recebe duas pessoas de graça.",
    ],
  },
  {
    slug: "controlei",
    nome: "Controlei",
    conferido: "2026-12-16",
    fontes: ["https://www.controlei.app/melhores-apps-controle-financeiro-whatsapp.html"],
    lacuna: "O Controlei não tem plano grátis: são 7 dias de teste e depois R$ 19,90 por mês.",
    linhas: {
      whatsapp: ["nao", "Só nos 7 dias de teste"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["ok", "Cartões e faturas"],
      onde: ["meio", "Não informa"],
      banco: ["ok", "Não se conecta à conta"],
      preco: ["nao", "R$ 19,90/mês ou R$ 179,90/ano"],
    },
    oferece:
      "Assistente no WhatsApp com controle de cartões e de faturas, sem conexão com banco. Tem 7 dias de teste sem cartão e depois custa R$ 19,90 por mês ou R$ 179,90 por ano.",
    porque:
      "Como o Monnif, o Controlei não se conecta ao banco, e essa é uma boa escolha. A diferença está no oitavo dia: um passa a custar R$ 19,90 por mês, o outro segue igual. Sete dias não fecham nem uma fatura de cartão, e é no fechamento que se descobre se o controle presta.",
    ano: [
      ["Mensal", "R$ 238,80"],
      ["Anual", "R$ 179,90"],
    ],
    falta: [
      "Não tem plano grátis: R$ 179,90 por ano depois do teste. No Monnif, o WhatsApp é grátis e não expira.",
      "A página não fala em conta compartilhada. No Monnif, a casa recebe duas pessoas de graça, cada uma no próprio WhatsApp.",
    ],
  },
  {
    slug: "meu-assessor",
    nome: "Meu Assessor",
    conferido: "2026-12-16",
    fontes: ["https://meuassessor.com/"],
    lacuna: "O Meu Assessor não tem plano grátis: custa R$ 59,90 por mês, ou 12x de R$ 29,90 no anual.",
    linhas: {
      whatsapp: ["nao", "Não tem plano grátis"],
      casal: ["meio", "Família sem limite, no pago"],
      cartao: ["ok", "Faturas e parcelas"],
      onde: ["ok", "Android, iPhone e navegador"],
      banco: ["meio", "Open Finance somente leitura"],
      preco: ["nao", "R$ 59,90/mês ou 12x R$ 29,90"],
    },
    oferece:
      "Assistente no WhatsApp para finanças, agenda, tarefas e notas fiscais, com texto, áudio, foto e PDF, Open Finance somente leitura e família sem limite de pessoas, cada uma no próprio WhatsApp. Só plano pago, com 7 dias para pedir o dinheiro de volta: R$ 59,90 por mês ou 12x de R$ 29,90 no anual.",
    porque:
      "O Meu Assessor quer cuidar de agenda, tarefa, nota fiscal e finanças, e cobra por tudo isso junto. Quem só precisa que o dinheiro da casa feche paga por uma secretária que não pediu. O Monnif faz uma coisa: o mês. Anota pelo WhatsApp, fecha a fatura, avisa do vencimento e mostra quanto sobra, de graça.",
    ano: [
      ["Mensal", "R$ 718,80"],
      ["Anual, em 12x", "R$ 358,80"],
    ],
    falta: [
      "Não tem plano grátis: R$ 358,80 por ano no anual. No Monnif, a casa inteira usa de graça.",
      "O controle passa pela autorização dos seus bancos no Open Finance. O Monnif não pede acesso a conta nenhuma.",
    ],
  },
  {
    slug: "calculando-riquezas",
    nome: "Calculando Riquezas",
    conferido: "2026-12-16",
    fontes: ["https://www.calculandoriquezas.com.br/controle-financeiro-whatsapp/"],
    lacuna: "No Calculando Riquezas, o painel é grátis, mas o WhatsApp é do plano Controle, de R$ 14,90 por mês.",
    linhas: {
      whatsapp: ["nao", "Só no plano Controle"],
      casal: ["meio", "Cada pessoa com o próprio número, no Controle"],
      cartao: ["meio", "Contas e cartões; fatura e parcelas não citadas"],
      onde: ["meio", "Painel no navegador"],
      banco: ["ok", "Nenhum; importa OFX e CSV"],
      preco: ["meio", "Painel grátis; Controle R$ 14,90/mês ou R$ 149/ano"],
    },
    oferece:
      "Painel de controle financeiro grátis, sem prazo e sem cartão, com registro ilimitado e importação de OFX e CSV, sem pedir senha de banco. O WhatsApp — texto e foto do comprovante, cada pessoa no próprio número — é do plano Controle, de R$ 14,90 por mês ou R$ 149 por ano.",
    porque:
      "Painel grátis com WhatsApp pago inverte a ordem do que importa: sem lançamento não há o que ver no painel. No Monnif, a entrada é a parte grátis, por texto e por áudio, e o resultado aparece no celular, num app próprio para Android e iPhone, e no navegador do computador.",
    ano: [
      ["Controle, mês a mês", "R$ 178,80"],
      ["Controle, no anual", "R$ 149,00"],
    ],
    falta: [
      "O WhatsApp é pago: R$ 149 por ano. No Monnif, ele é grátis, por texto e áudio.",
      "A página não cita app nas lojas. O Monnif tem app no Android e no iPhone, além do navegador.",
    ],
  },
  {
    slug: "guiabolso",
    nome: "Guiabolso",
    encerrado: true,
    conferido: "2026-12-17",
    fontes: [
      "https://www.mobiletime.com.br/noticias/27/10/2022/guiabolso-vai-encerrar-sua-operacao-em-novembro/",
      "https://www.moneytimes.com.br/apos-integracao-com-picpay-app-do-guiabolso-sera-extinto-em-novembro/",
    ],
    lacuna: "O Guiabolso foi encerrado em novembro de 2022, depois da compra pelo PicPay.",
    linhas: {
      whatsapp: ["nao", "App encerrado"],
      casal: ["nao", "App encerrado"],
      cartao: ["nao", "App encerrado"],
      onde: ["nao", "Ferramentas foram para o app do PicPay"],
      banco: ["meio", "Lia os bancos pela conexão"],
      preco: ["nao", "Não existe mais"],
    },
    oferece:
      "O Guiabolso organizava os gastos a partir da conexão com os bancos. Foi comprado pelo PicPay em 2021 e o app foi encerrado em novembro de 2022; o organizador de gastos passou a existir só dentro do app do PicPay.",
    porque:
      "O Guiabolso ensinou o país a querer ver o dinheiro num lugar só, e deixou uma lição junto: quando o controle depende inteiro da conexão com o banco, ele acaba no dia em que o app acaba. No Monnif, o registro é seu. Os relatórios saem em CSV e PDF, e você pode levar os dados embora quando quiser.",
    falta: [
      "O app não existe mais. O Monnif é um app de controle financeiro dedicado, no Android, no iPhone e no navegador.",
      "O Guiabolso dependia da conexão com os bancos. O Monnif não pede acesso a conta nenhuma: o histórico entra pelo extrato OFX ou CSV que você baixa, e o dia a dia entra pelo WhatsApp.",
      "No Monnif, a conta da casa recebe duas pessoas de graça, cada uma com o próprio WhatsApp.",
    ],
  },
  {
    slug: "noh",
    nome: "Noh",
    fem: true,
    conferido: "2026-12-18",
    fontes: ["https://www.noh.com.br/"],
    lacuna: "A Noh não tem plano grátis: são 7 dias de teste e depois a partir de R$ 39,90 por mês, por casal.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["meio", "Feita para dois, só no pago"],
      cartao: ["nao", "Cartão de débito; fatura e parcelas não citadas"],
      onde: ["meio", "Android e iPhone; navegador não citado"],
      banco: ["meio", "Open Finance nos dois CPFs"],
      preco: ["nao", "7 dias grátis; R$ 39,90 ou R$ 45/mês"],
    },
    oferece:
      "App financeiro para casais com conta conjunta digital, dois cartões de débito, caixinhas e leitura dos bancos dos dois CPFs pelo Open Finance. São dois planos, com preço por casal: Conta Inteligente, de R$ 39,90 por mês, e Conta Conjunta, de R$ 45 por mês ou R$ 379 por ano. Tem 7 dias grátis.",
    porque:
      "Organizar o dinheiro a dois não exige abrir outra conta de pagamentos nem ligar os bancos dos dois CPFs a mais uma empresa. Exige que os dois anotem no mesmo lugar. No Monnif, cada um continua com o banco que já tem, entra com o próprio login e manda o gasto do próprio WhatsApp — e a conta pessoal de cada um segue separada, sem o outro ver. O casal usa sem pagar mensalidade.",
    ano: [
      ["Conta Inteligente, mês a mês", "R$ 478,80"],
      ["Conta Conjunta, no anual", "R$ 379,00"],
    ],
    falta: [
      "Não tem plano grátis: o mais barato em um ano custa R$ 379. No Monnif, os dois usam de graça.",
      "A página não cita lançamento pelo WhatsApp. No Monnif, cada um manda o gasto por texto ou áudio, do próprio número.",
      "A página fala em cartão de débito, não em fatura nem em parcela. No Monnif, a compra no crédito cai na fatura certa e o parcelado aparece mês a mês.",
    ],
  },
  {
    slug: "fynans",
    nome: "Fynans",
    fem: true,
    conferido: "2026-12-18",
    fontes: ["https://www.fynans.com.br/", "https://www.fynans.com.br/planos"],
    lacuna: "Na Fynans, o plano grátis para em 10 transações por mês pelo WhatsApp, e usar a dois custa R$ 29,90 por mês.",
    linhas: {
      whatsapp: ["meio", "Texto e áudio, 10 transações por mês"],
      casal: ["nao", "Plano Casal, R$ 29,90/mês"],
      cartao: ["nao", "Fatura por ciclo só no pago"],
      onde: ["meio", "Só no navegador, sem app"],
      banco: ["ok", "Nenhum; não pede senha de banco"],
      preco: ["meio", "Grátis com limite; Pro R$ 20/mês"],
    },
    oferece:
      "Controle financeiro pelo WhatsApp, por texto e áudio, com painel no navegador. O grátis não tem prazo e tem 10 transações por mês, categorização e histórico. O Pro (R$ 20 por mês) libera lançamento ilimitado, cartões com fatura por ciclo, metas, importação de extrato e exportação; o Casal (R$ 29,90) conecta dois números; o Negócio (R$ 49,90) tem estoque e balcão.",
    porque:
      "Dez transações por mês são três dias de vida normal. Depois do limite, o controle fica parado até o mês virar, justamente quando a fatura está se formando. O grátis do Monnif foi desenhado ao contrário: o que sustenta o hábito — WhatsApp por texto e áudio, cartão com fatura e a segunda pessoa — vem primeiro, e o extra opcional é conforto.",
    ano: [
      ["Pro, mês a mês", "R$ 240,00"],
      ["Casal, mês a mês", "R$ 358,80"],
    ],
    falta: [
      "10 transações por mês acabam no quarto dia para quem anota três gastos por dia. No Monnif, o WhatsApp usa a cota mensal do assistente, feita para uso normal não esbarrar.",
      "Cartão com fatura por ciclo e exportação dos dados só no pago. No Monnif, os dois estão no grátis.",
      "O segundo WhatsApp é do plano Casal. No Monnif, a segunda pessoa usa de graça.",
      "Funciona no navegador, sem app para instalar. O Monnif tem app no Android e no iPhone, além do navegador.",
    ],
  },
  {
    slug: "granazen",
    nome: "GranaZen",
    conferido: "2026-12-18",
    fontes: ["https://granazen.com/"],
    lacuna: "O GranaZen não tem plano grátis: são 3 dias de teste, e o teste pede cartão de crédito.",
    linhas: {
      whatsapp: ["nao", "Só nos 3 dias de teste"],
      casal: ["nao", "Usuário adicional, no pago"],
      cartao: ["meio", "Fatura do cartão; parcelas não citadas"],
      onde: ["meio", "WhatsApp e sistema web; app nas lojas não citado"],
      banco: ["meio", "Open Finance, opcional"],
      preco: ["nao", "3 dias de teste com cartão; depois é pago"],
    },
    oferece:
      "Organização financeira com WhatsApp por texto, áudio, foto e PDF, sistema web, importação de OFX e conexão opcional com bancos e investimentos pelo Open Finance. São dois planos pagos, Premium e Zen, com 3 dias de teste que pedem cartão de crédito. A gestão compartilhada, com cada membro no próprio WhatsApp, é destaque do Zen.",
    porque:
      "Três dias não bastam para saber se um controle financeiro funciona: não passa uma fatura, não vence um aluguel, não vira o mês. E cartão no cadastro põe o lembrete de cancelar na sua conta. No Monnif você cria a conta sem cartão, usa o WhatsApp no mês inteiro e descobre no fechamento da primeira fatura se serve para você — sem data para decidir.",
    falta: [
      "O teste de 3 dias pede cartão de crédito e vira cobrança depois. No Monnif, o grátis não expira e o cadastro não pede cartão.",
      "Usar com mais gente é do plano pago. No Monnif, a conta da casa recebe duas pessoas de graça, cada uma no próprio WhatsApp.",
      "A página não cita app nas lojas. O Monnif tem app no Android e no iPhone, além do navegador.",
    ],
  },
  {
    slug: "bobicash",
    nome: "BobiCash",
    conferido: "2026-12-18",
    fontes: ["https://www.bobicash.com.br/"],
    lacuna: "O BobiCash não tem plano grátis: são 7 dias de teste e depois R$ 29,90 por mês.",
    linhas: {
      whatsapp: ["nao", "Só nos 7 dias de teste"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["nao", "Não informa fatura nem parcelas"],
      onde: ["meio", "WhatsApp e painel web, sem app"],
      banco: ["meio", "Não informa"],
      preco: ["nao", "R$ 29,90/mês ou 12x de R$ 19,90"],
    },
    oferece:
      "Assistente no WhatsApp por texto, áudio e foto do recibo, com categorias automáticas, perfil pessoal e da empresa, painel no navegador e exportação em PDF e Excel. São 7 dias grátis sem cartão de crédito; depois, R$ 29,90 por mês ou 12x de R$ 19,90 no anual.",
    porque:
      "O jeito de anotar é parecido: você escreve ou fala e o gasto entra. A diferença aparece no oitavo dia, quando um passa a cobrar e o outro continua grátis. E aparece no cartão: no Brasil, boa parte do mês passa no crédito, e sem fatura e parcela o saldo mostra um dinheiro que já está gasto.",
    ano: [
      ["Mensal", "R$ 358,80"],
      ["Anual, em 12x", "R$ 238,80"],
    ],
    falta: [
      "Depois de 7 dias, o WhatsApp custa R$ 238,80 por ano no plano anual. No Monnif, ele é grátis, sem prazo.",
      "A página não descreve fatura nem compra parcelada. No Monnif, \"tênis 600 em 6x\" vira seis parcelas de R$ 100, cada uma na fatura certa.",
      "A página não fala em conta compartilhada. No Monnif, duas pessoas lançam na mesma conta, cada uma no próprio WhatsApp.",
      "Não tem app para instalar. O Monnif tem app no Android e no iPhone, além do navegador.",
    ],
  },
  {
    slug: "moneymio",
    nome: "MoneyMio",
    conferido: "2026-12-18",
    fontes: ["https://moneymio.com.br/", "https://apps.apple.com/br/app/moneymio-finan%C3%A7as-com-ia/id6480003303"],
    lacuna: "No MoneyMio, o aplicativo é grátis, mas o copiloto no WhatsApp é do plano Basic, de R$ 29,90 por mês.",
    linhas: {
      whatsapp: ["nao", "Copiloto no Basic; teste de 5 dias"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["ok", "Cartões e compra parcelada"],
      onde: ["meio", "App no celular; versão web não descrita"],
      banco: ["meio", "Não detalha"],
      preco: ["meio", "App grátis; Basic R$ 29,90/mês"],
    },
    oferece:
      "App de finanças com lançamento pelo WhatsApp, inclusive de compra parcelada, controle de cartões, categorias e relatórios. O plano Free é o aplicativo, com gestão de transações e relatórios. O Basic (R$ 29,90 por mês) traz o copiloto com interações ilimitadas, e o Pro (R$ 269,90 por ano no site) soma consultoria. Na App Store, o app anuncia 5 dias de Pro grátis.",
    porque:
      "Quem procura um app com WhatsApp quer o WhatsApp — não o app com formulário, que qualquer um tem. No MoneyMio, é exatamente essa a parte paga. No Monnif, é exatamente essa a parte grátis: a mensagem e o áudio lançam na conta, a compra em parcelas se espalha pelas faturas e a segunda pessoa da casa faz o mesmo do número dela.",
    ano: [
      ["Basic, mês a mês", "R$ 358,80"],
      ["Pro, no anual", "R$ 269,90"],
    ],
    falta: [
      "O copiloto no WhatsApp custa R$ 29,90 por mês. No Monnif, o WhatsApp é grátis, por texto e áudio.",
      "A página não fala em conta compartilhada. No Monnif, a casa recebe duas pessoas de graça, cada uma com o próprio login.",
    ],
  },
  {
    slug: "pierre",
    nome: "Pierre",
    conferido: "2026-12-18",
    fontes: ["https://pierre.finance/"],
    lacuna: "O Pierre lê os seus bancos pelo Open Finance: no grátis é 1 banco, e mais do que isso custa a partir de R$ 39 por mês.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["meio", "Tem cartão próprio; parcelas não citadas"],
      onde: ["meio", "App do Pierre"],
      banco: ["meio", "Open Finance: 1 banco no grátis"],
      preco: ["meio", "Grátis com 1 banco; Pro R$ 39/mês"],
    },
    oferece:
      "Assistente de IA que conecta as contas pelo Open Finance, categoriza e avisa sobre cobrança repetida, com cartões de crédito e CDB próprios. O Básico é grátis, com 1 banco, 1 agente e limite de mensagens. O Pro (R$ 39 por mês ou R$ 299 por ano) conecta até 5 bancos; o Premium (R$ 59 por mês ou R$ 479 por ano) não tem limite.",
    porque:
      "Um assistente que lê o banco conta o que já aconteceu. Ele não sabe que aqueles R$ 300 eram presente, que metade do jantar vai voltar em Pix, nem que a escola vence dia 10. O Monnif parte do que você diz — uma frase no WhatsApp — e por isso enxerga o que ainda vai vencer. E, como não vende cartão nem investimento, não tem o que oferecer a você além do controle.",
    ano: [
      ["Pro, no anual", "R$ 299,00"],
      ["Premium, no anual", "R$ 479,00"],
    ],
    falta: [
      "O controle depende de autorizar o acesso aos seus bancos. O Monnif não pede acesso a conta nenhuma.",
      "A página não cita lançamento pelo WhatsApp. No Monnif, o gasto entra por mensagem ou áudio, inclusive o que foi pago em dinheiro.",
      "A página não fala em conta compartilhada. No Monnif, a casa recebe duas pessoas de graça.",
    ],
  },
  {
    slug: "meu-dinheiro",
    nome: "Meu Dinheiro",
    conferido: "2026-12-18",
    fontes: ["https://www.meudinheiroweb.com.br/", "https://www.meudinheiroweb.com.br/pessoal/planos/"],
    lacuna: "No Meu Dinheiro, o plano Básico é grátis por 12 meses, com 100 lançamentos por mês e sem controle de cartão de crédito.",
    linhas: {
      whatsapp: ["nao", "Lê notificações; não cita lançar por conversa"],
      casal: ["nao", "A partir do plano Plus"],
      cartao: ["nao", "A partir do plano Pessoal"],
      onde: ["ok", "Android, iPhone e web"],
      banco: ["meio", "Open Finance ou extrato"],
      preco: ["meio", "Básico grátis por 12 meses"],
    },
    oferece:
      "Gerenciador financeiro no Android, no iPhone e na web, com conexão bancária, importação de extrato e de fatura, relatórios e módulo de investimentos contratado à parte. São quatro planos pessoais: Básico (100 lançamentos por mês), Pessoal (250, com cartão de crédito), Plus (500, com 1 usuário adicional) e Família (1.000, com 3). O Básico é gratuito por 12 meses; depois, é preciso contratar um plano.",
    porque:
      "Grátis por 12 meses é um prazo, e controle financeiro vale pelo histórico: é no segundo ano que você compara dezembro com dezembro. O Monnif não põe data no grátis. Também não deixa de fora o cartão de crédito, que é onde o controle de quase todo brasileiro desanda — fatura com fechamento e parcelas fazem parte da conta gratuita desde o primeiro dia.",
    falta: [
      "O grátis acaba em 12 meses. No Monnif, não expira.",
      "Cartão de crédito só a partir do plano Pessoal. No Monnif, cartão com fatura e parcelas está no grátis.",
      "A segunda pessoa entra a partir do Plus. No Monnif, os dois usam de graça, cada um com o próprio acesso.",
      "A página cita importar notificações, inclusive de WhatsApp, mas não lançar conversando. No Monnif, você escreve ou fala e o gasto está anotado.",
    ],
  },
  {
    slug: "minhas-contas",
    nome: "Minhas Contas",
    conferido: "2026-12-18",
    fontes: ["https://apps.apple.com/br/app/minhas-contas/id1556730522"],
    lacuna: "O Minhas Contas tem anúncio na versão grátis e não cita lançamento pelo WhatsApp.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["meio", "Contas parceladas; fatura não citada"],
      onde: ["meio", "iPhone e iPad; navegador não citado"],
      banco: ["meio", "Não informa"],
      preco: ["meio", "Grátis com anúncio; R$ 4,90/mês"],
    },
    oferece:
      "App de controle financeiro pessoal para iPhone e iPad, com receitas, despesas, contas parceladas e recorrentes, saldos de contas bancárias, alerta de vencimento e relatório em PDF. A App Store lista o Premium Mensal a R$ 4,90, o Premium Anual a R$ 49,90 e a compra para remover anúncios.",
    porque:
      "Lista de contas resolve o boleto, mas o mês estoura no que não tem boleto: mercado, farmácia, almoço, aplicativo de transporte. Esse gasto só é anotado se for fácil. No Monnif ele entra por uma mensagem no WhatsApp, cai na categoria certa, desconta do orçamento e aparece para as duas pessoas da casa — sem anúncio em nenhuma tela.",
    ano: [["Premium Anual", "R$ 49,90"]],
    falta: [
      "A versão grátis tem anúncio. O Monnif não tem anúncio em plano nenhum.",
      "A página não cita WhatsApp nem conta compartilhada. No Monnif, os dois são grátis.",
      "A página cita contas parceladas, mas não fatura de cartão com fechamento. No Monnif, a compra cai na fatura do ciclo dela.",
    ],
  },
  {
    slug: "spendee",
    nome: "Spendee",
    conferido: "2026-12-18",
    fontes: ["https://www.spendee.com/pt/br/precos/"],
    lacuna: "No Spendee, o grátis tem uma carteira e um orçamento; carteira partilhada só no Plus, de R$ 14,90 por mês.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["nao", "Carteira partilhada só no Plus"],
      cartao: ["nao", "Não informa fatura nem parcelas"],
      onde: ["ok", "Android, iPhone e web"],
      banco: ["meio", "Conexão bancária no Premium"],
      preco: ["meio", "Grátis com 1 carteira; Plus R$ 14,90/mês"],
    },
    oferece:
      "App internacional de orçamento, com registro manual e sincronização entre aparelhos no grátis, que inclui uma carteira de dinheiro e o orçamento total. O Plus (R$ 14,90 por mês ou R$ 199,90 por ano) libera carteiras, orçamentos e etiquetas ilimitados e carteira partilhada. O Premium (R$ 39,90 por mês ou R$ 229,90 por ano) conecta bancos e categoriza sozinho.",
    porque:
      "App feito para o mundo inteiro trata cartão de crédito como mais uma carteira, porque em quase nenhum lugar se compra geladeira em dez vezes. Aqui, sim. O Monnif nasceu com fatura que fecha num dia e vence em outro, com parcela que atravessa o ano e com o WhatsApp, que é onde o brasileiro já está quando paga a conta.",
    ano: [
      ["Plus, mês a mês", "R$ 178,80"],
      ["Premium, no anual", "R$ 229,90"],
    ],
    falta: [
      "Compartilhar é pago. No Monnif, a conta da casa recebe duas pessoas de graça.",
      "A página não cita fatura de cartão nem parcela. No Monnif, as duas estão no grátis.",
      "O grátis tem só o orçamento total. No Monnif, o teto é por categoria: quanto ainda cabe no mercado, no lazer, no transporte.",
      "A página não cita WhatsApp. No Monnif, o gasto entra por texto ou áudio.",
    ],
  },
  {
    slug: "wallet",
    nome: "Wallet",
    conferido: "2026-12-18",
    fontes: ["https://budgetbakers.com/en/products/wallet/", "https://apps.apple.com/br/app/wallet-finan%C3%A7as-pessoais/id1032467659"],
    lacuna: "No Wallet, da BudgetBakers, compartilhar com a família e sincronizar com o banco são do Premium, pago.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["nao", "Compartilhamento só no Premium"],
      cartao: ["meio", "Contas e cartões; parcelas não citadas"],
      onde: ["ok", "Android, iPhone e web"],
      banco: ["meio", "Sincroniza bancos, no Premium"],
      preco: ["meio", "Grátis manual; Premium pago"],
    },
    oferece:
      "App internacional de finanças da BudgetBakers, no Android, no iPhone e na web, com orçamento, pagamentos planejados, várias moedas e acompanhamento de ações. O grátis é para registro manual; o Premium traz sincronização bancária e compartilhamento em grupo. A App Store lista compras de R$ 31,90 a R$ 299,90, conforme o plano.",
    porque:
      "O Wallet é amplo: moedas, ações, API, milhares de bancos. O mês de uma casa brasileira pede outra coisa — saber se a fatura que fecha dia 3 cabe no salário do dia 5. O Monnif responde isso em uma tela, mostra em que dia o saldo aperta e deixa as duas pessoas lançarem pelo WhatsApp, sem assinatura.",
    falta: [
      "Compartilhar com outra pessoa é do Premium. No Monnif, os dois usam de graça.",
      "A página não cita lançamento pelo WhatsApp: o registro gratuito é manual, no app. No Monnif, ele entra por mensagem ou áudio.",
      "A página não descreve compra parcelada. No Monnif, cada parcela aparece no mês que vai ocupar.",
    ],
  },
  {
    slug: "money-lover",
    nome: "Money Lover",
    conferido: "2026-12-18",
    fontes: [
      "https://play.google.com/store/apps/details?id=com.bookmark.money&hl=pt_BR",
      "https://apps.apple.com/br/app/money-lover-controle-de-gastos/id486312413",
    ],
    lacuna: "No Money Lover, a versão grátis tem anúncio, e criar várias carteiras e orçamentos é do Premium.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["meio", "Cartão como carteira; parcelas não citadas"],
      onde: ["meio", "Android e iPhone; web não citada"],
      banco: ["meio", "Vincula bancos em assinatura à parte"],
      preco: ["meio", "Grátis com anúncio; Premium vitalício R$ 129,90"],
    },
    oferece:
      "App internacional de controle de gastos no Android e no iPhone, com orçamento, dívidas, transações recorrentes e várias moedas. A página da Google Play informa que contém anúncios. O Premium, vitalício, libera várias carteiras e orçamentos, relatórios, exportação e remove a publicidade; a App Store lista o Premium vitalício a R$ 129,90. Vincular bancos é uma assinatura separada.",
    porque:
      "Cartão de crédito no Brasil não é uma carteira com saldo negativo: tem fechamento, vencimento e dez parcelas correndo ao mesmo tempo. O Monnif guarda os dois dias do cartão e encaixa cada compra no ciclo certo, então o total do mês nunca leva o valor cheio da geladeira. E o gasto entra pelo WhatsApp, sem anúncio no caminho.",
    ano: [["Premium vitalício, pago uma vez", "R$ 129,90"]],
    falta: [
      "A versão grátis tem anúncio. O Monnif não tem anúncio em plano nenhum.",
      "Várias carteiras e vários orçamentos são do Premium. No Monnif, o grátis já vem com duas carteiras, dois cartões e teto por categoria.",
      "A página não cita WhatsApp nem conta compartilhada. No Monnif, os dois são grátis.",
    ],
  },
  {
    slug: "monefy",
    nome: "Monefy",
    conferido: "2026-12-18",
    fontes: [
      "https://play.google.com/store/apps/details?id=com.monefy.app.lite&hl=pt_BR",
      "https://apps.apple.com/br/app/monefy-finan%C3%A7as-pessoais/id1212024409",
    ],
    lacuna: "No Monefy, cada gasto é registrado à mão no app, e a App Store lista o Premium a partir de R$ 219,90.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["meio", "Sincroniza aparelhos por Google Drive ou Dropbox"],
      cartao: ["nao", "Não informa fechamento nem parcelas"],
      onde: ["meio", "Android e iPhone; web não citada"],
      banco: ["ok", "Nenhum: registro manual"],
      preco: ["meio", "Grátis; Premium a partir de R$ 219,90"],
    },
    oferece:
      "App internacional de registro rápido de gastos no Android e no iPhone, com orçamento mensal, gráfico por categoria e sincronização entre aparelhos pelo Google Drive ou Dropbox. Tem versão grátis e Premium por assinatura; a App Store lista o Premium a R$ 219,90 e a R$ 299,90.",
    porque:
      "Registrar em dois toques é bom, desde que você abra o app. O problema nunca foi o número de toques, foi lembrar. O WhatsApp já está aberto quando você paga: no Monnif, a mensagem \"padaria 22 no débito\" é o registro inteiro. E a conta compartilhada tem login para cada um e histórico de quem lançou, em vez de dois aparelhos sincronizando o mesmo arquivo.",
    falta: [
      "A página não cita WhatsApp nem áudio. No Monnif, os dois são grátis.",
      "Usar a dois é sincronizar aparelhos. No Monnif, cada pessoa tem o próprio login, e o histórico mostra quem lançou o quê.",
      "A página não descreve fechamento de fatura nem compra parcelada. No Monnif, as duas coisas estão no grátis.",
    ],
  },
  {
    slug: "money-manager",
    nome: "Money Manager",
    conferido: "2026-12-18",
    fontes: [
      "https://play.google.com/store/apps/details?id=com.realbyteapps.moneymanagerfree&hl=pt_BR",
      "https://apps.apple.com/br/app/money-manager-expense-budget/id560481810",
    ],
    lacuna: "No Money Manager, da Realbyte, a versão grátis tem anúncio e limite de 10 ativos, e não cita WhatsApp.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["meio", "Data de liquidação; parcelas não citadas"],
      onde: ["meio", "Android e iPhone; no PC, por Wi-Fi"],
      banco: ["ok", "Nenhum: registro manual"],
      preco: ["meio", "Grátis com anúncio; R$ 109,90/ano"],
    },
    oferece:
      "App internacional de contabilidade pessoal, com partidas dobradas, orçamento, gestão de cartões por data de liquidação, estatísticas e backup em Excel. Pode ser visto no computador pela rede Wi-Fi. A versão grátis tem anúncio e até 10 ativos; a App Store lista a assinatura a R$ 13,90 por mês ou R$ 109,90 por ano.",
    porque:
      "Partida dobrada é linguagem de contador, e quem mora junto precisa de uma resposta mais simples: quanto ainda dá para gastar. O Monnif mostra a sobra prevista do mês no topo da tela, atualiza na hora para as duas pessoas da casa e abre em qualquer navegador — não só no computador que está no mesmo Wi-Fi.",
    ano: [["Assinatura de 1 ano", "R$ 109,90"]],
    falta: [
      "A versão grátis tem anúncio. O Monnif não tem anúncio em plano nenhum.",
      "A página não cita WhatsApp nem conta compartilhada. No Monnif, os dois são grátis.",
      "No computador, o acesso é pela rede Wi-Fi. O Monnif abre em qualquer navegador, com a mesma conta.",
    ],
  },
  {
    slug: "toshl",
    nome: "Toshl",
    conferido: "2026-12-18",
    fontes: ["https://toshl.com/pricing/", "https://apps.apple.com/br/app/id921590251"],
    lacuna: "No Toshl, o grátis tem 2 contas e 2 orçamentos; gasto recorrente e lembrete são do Pro, pago.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["nao", "Não informa fatura nem parcelas"],
      onde: ["ok", "Android, iPhone e web"],
      banco: ["meio", "Sincroniza bancos no Medici"],
      preco: ["meio", "Grátis com limite; Pro R$ 64,90/ano"],
    },
    oferece:
      "App internacional de orçamento no Android, no iPhone e na web. O grátis tem 2 contas financeiras, 2 orçamentos, importação de arquivo e exportação em CSV. O Pro libera contas e orçamentos ilimitados, recorrência e lembretes; o Medici soma a sincronização com bancos. A App Store lista o Pro anual a R$ 64,90 e o Medici anual a R$ 129,90.",
    porque:
      "Aluguel, escola e internet se repetem todo mês, e um controle que só registra o que já saiu chega sempre atrasado. No Monnif, conta fixa e lembrete de vencimento fazem parte do grátis: você cadastra uma vez e o mês que vem já nasce preenchido, com o saldo previsto dia a dia. O gasto avulso entra pelo WhatsApp.",
    ano: [
      ["Pro, no anual", "R$ 64,90"],
      ["Medici, no anual", "R$ 129,90"],
    ],
    falta: [
      "Recorrência e lembrete são pagos. No Monnif, conta fixa e aviso de vencimento estão no grátis.",
      "O grátis tem 2 orçamentos. No Monnif, o teto é por categoria.",
      "A página não cita WhatsApp, fatura de cartão nem parcela. No Monnif, os três são grátis.",
    ],
  },
  {
    slug: "ynab",
    nome: "YNAB",
    conferido: "2026-12-18",
    fontes: ["https://www.ynab.com/pricing", "https://apps.apple.com/br/app/id1010865877"],
    lacuna: "O YNAB não tem plano grátis: são 34 dias de teste e depois US$ 109 por ano, em dólar.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["meio", "Até 6 pessoas, na assinatura"],
      cartao: ["nao", "Não informa parcelas"],
      onde: ["ok", "Android, iPhone e web"],
      banco: ["meio", "Conexão só nos EUA, Canadá, UE e Reino Unido"],
      preco: ["nao", "34 dias de teste; US$ 109/ano"],
    },
    oferece:
      "App americano de orçamento com método próprio, para até seis pessoas na mesma assinatura. Tem 34 dias de teste sem cartão no site e depois custa US$ 109 por ano ou US$ 14,99 por mês; a App Store brasileira lista a assinatura a R$ 82,90 e a R$ 599,90. A importação direta atende bancos dos Estados Unidos, do Canadá, da União Europeia e do Reino Unido.",
    porque:
      "O YNAB pede que você aprenda um método antes de ver resultado, e cobra em dólar. O Monnif não tem método para decorar: você manda o gasto no WhatsApp, define um teto onde quiser e olha quanto sobra. Em português, com parcela e fatura do jeito que o cartão daqui funciona, e sem mensalidade que muda com o câmbio.",
    ano: [["Assinatura listada na App Store", "R$ 599,90"]],
    falta: [
      "Não tem plano grátis. No Monnif, o grátis não expira.",
      "A conexão direta não atende banco brasileiro; aqui, o YNAB funciona com arquivo importado ou registro manual. No Monnif, o gasto entra pelo WhatsApp.",
      "A página não cita compra parcelada. No Monnif, cada parcela cai na fatura do mês dela.",
    ],
  },
  {
    slug: "splitwise",
    nome: "Splitwise",
    conferido: "2026-12-18",
    fontes: ["https://www.splitwise.com/pro", "https://apps.apple.com/br/app/splitwise/id458023433"],
    lacuna: "O Splitwise divide contas entre pessoas, mas não controla o mês: despesa sem limite diário e sem anúncio é do Pro.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["meio", "Divide despesas, com limite no grátis"],
      cartao: ["nao", "Não informa fatura nem parcelas"],
      onde: ["ok", "Android, iPhone e web"],
      banco: ["meio", "Importa cartão só nos EUA"],
      preco: ["meio", "Grátis com limite e anúncio; Pro a partir de R$ 9,90"],
    },
    oferece:
      "App para dividir despesas entre amigos, casal ou grupo e saber quem deve a quem. O Pro tira o limite de despesas por dia e os anúncios e libera leitura de recibo, gráficos, busca e conversão de moeda; a App Store lista o Pro de R$ 9,90 a R$ 149,90, conforme o plano.",
    porque:
      "Saber quem deve a quem resolve a viagem. Na casa, a pergunta é outra: a conta fecha este mês? O Splitwise não olha salário, aluguel que vence, fatura nem orçamento. No Monnif, os dois lançam na conta da casa, o histórico mostra quem pagou cada coisa e o mês aparece inteiro, com o que ainda vai vencer. A divisão automática de cada despesa é um recurso extra, opcional.",
    falta: [
      "Não é controle do mês: a página não cita renda, contas a vencer, fatura nem saldo previsto. No Monnif, tudo isso está no grátis.",
      "O grátis tem limite de despesas e anúncio. O Monnif não tem anúncio em plano nenhum.",
      "A página não cita WhatsApp. No Monnif, cada um lança do próprio número.",
    ],
  },
  {
    slug: "orcamento-facil",
    nome: "Orçamento Fácil",
    conferido: "2026-12-18",
    fontes: ["https://play.google.com/store/apps/details?id=com.blodhgard.easybudget&hl=pt_BR"],
    lacuna: "O Orçamento Fácil tem anúncio na versão grátis e não cita lançamento pelo WhatsApp.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["meio", "Sincroniza até cinco aparelhos"],
      cartao: ["meio", "Acompanha cartões; parcelas não citadas"],
      onde: ["meio", "Android e aplicativo web"],
      banco: ["meio", "Não informa"],
      preco: ["meio", "Grátis com anúncio; compras no app"],
    },
    oferece:
      "App internacional de despesas (Fast Budget) na Google Play, com contas, cartões, transações agendadas, orçamento por categoria, assinaturas, dívidas, calendário, sincronização de até cinco aparelhos e exportação em PDF, CSV e Excel. A página informa que contém anúncios e compras no app.",
    porque:
      "Widget e modelo de transação aceleram a digitação, mas continuam sendo digitação. No Monnif você fala: um áudio de cinco segundos no WhatsApp vira o lançamento, com valor, categoria e cartão. A outra pessoa da casa faz o mesmo do telefone dela, com login próprio, e os dois veem o mesmo saldo — sem anúncio entre uma tela e outra.",
    falta: [
      "A versão grátis tem anúncio. O Monnif não tem anúncio em plano nenhum.",
      "A página não cita WhatsApp nem áudio. No Monnif, os dois são grátis.",
      "Mais de uma pessoa é sincronizar aparelhos. No Monnif, cada uma tem o próprio acesso, e o histórico mostra quem lançou.",
    ],
  },
];

/** Artigo e contrações do nome: "ao Jota", "à Noh". */
export const artigo = (a: Pick<Alternativa, "fem">) =>
  a.fem
    ? { o: "a", O: "A", ao: "à", do: "da", no: "na", pelo: "pela" }
    : { o: "o", O: "O", ao: "ao", do: "do", no: "no", pelo: "pelo" };

/** Quantos dos seis critérios o app cumpre por inteiro. */
export const cumpre = (linhas: Record<Chave, Celula>) =>
  CRITERIOS.filter((c) => linhas[c.chave][0] === "ok").length;
