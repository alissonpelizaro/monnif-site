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
  /** Data em que as fontes foram lidas. */
  conferido: string;
  fontes: string[];
  /** Uma frase: o que mais falta nele frente ao Monnif. Vai no lead, na FAQ e no llms.txt. */
  lacuna: string;
  linhas: Record<Chave, Celula>;
  /** O que a página oficial diz que ele faz, sem adjetivo. */
  oferece: string;
  /** Frente ao Monnif: o que falta, com número quando houver. */
  falta: string[];
};

export const ALTERNATIVAS: Alternativa[] = [
  {
    slug: "appbolso",
    nome: "AppBolso",
    conferido: "2026-12-16",
    fontes: ["https://appbolso.com.br/"],
    lacuna: "No AppBolso, usar a dois é o plano Casa, de R$ 39,90 por mês.",
    linhas: {
      whatsapp: ["ok", "Texto, áudio e foto"],
      casal: ["nao", "Plano Casa, R$ 39,90/mês"],
      cartao: ["meio", "Importa a fatura em PDF"],
      onde: ["meio", "Google Play e navegador; App Store não citada"],
      banco: ["ok", "Nenhum: importa fatura e extrato"],
      preco: ["meio", "Grátis; pagos de R$ 9,90 a R$ 169,90/mês"],
    },
    oferece:
      "Assistente no WhatsApp que lança por texto, áudio e foto do comprovante no plano grátis, sem cartão no cadastro e sem senha do banco. Importa a fatura do cartão em PDF e o extrato OFX. Tem painel no navegador e app na Google Play. Planos pagos: Carteira (R$ 9,90), Apê (R$ 29,90), Casa (R$ 39,90) e Super Bento (R$ 169,90), por mês.",
    falta: [
      "A casa com duas pessoas ou mais é o plano Casa: R$ 39,90 por mês, R$ 478,80 por ano. No Monnif, os dois lançam pelo próprio WhatsApp de graça.",
      "A página oficial não cita app na App Store. O Monnif tem app no iPhone, no Android e no navegador, com a mesma conta.",
      "O cartão entra pela fatura importada em PDF. No Monnif, a compra lançada pelo WhatsApp já cai na fatura certa, e o parcelado vira uma parcela em cada mês.",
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
    falta: [
      "Não tem plano grátis. No Monnif, o WhatsApp é grátis, sem prazo e sem cartão no cadastro.",
      "Usar a dois começa no Plus: R$ 358,80 por ano no anual. No Monnif, os dois usam de graça.",
      "Cartões e faturas ficam no Plus. No Monnif, cartão com fatura e parcelas está no grátis.",
    ],
  },
  {
    slug: "mobills",
    nome: "Mobills",
    conferido: "2026-12-17",
    fontes: ["https://www.mobills.com.br/", "https://www.mobills.com.br/pricing/"],
    lacuna: "O Mobills não cita lançamento pelo WhatsApp, e a página de planos vende o Premium, de R$ 99,90 por ano.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["nao", "Não informa conta compartilhada"],
      cartao: ["meio", "Controle de cartões no Premium"],
      onde: ["ok", "Android, iPhone e web"],
      banco: ["meio", "Sincroniza Nubank e Santander no Premium"],
      preco: ["meio", "Premium R$ 99,90/ano"],
    },
    oferece:
      "App de controle financeiro no Android, no iPhone e na web. A página de planos vende o Mobills Premium, de R$ 99,90 por ano, com controle de cartões de crédito e sincronização para clientes Nubank e Santander.",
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
    fontes: ["https://www.minhaseconomias.com.br/", "https://minhaseconomias.com.br/como-funciona"],
    lacuna: "O Minhas Economias não cita lançamento pelo WhatsApp: o gasto é anotado no app ou no site.",
    linhas: {
      whatsapp: ["nao", "Não cita WhatsApp"],
      casal: ["meio", "Marca o membro da família no lançamento"],
      cartao: ["meio", "Contas e cartões; fatura e parcelas não citadas"],
      onde: ["ok", "Android, iPhone e web"],
      banco: ["meio", "Open Finance"],
      preco: ["ok", "Grátis"],
    },
    oferece:
      "Gerenciador financeiro grátis, no Android, no iPhone e na web, com cadastro só com e-mail. Integra contas e cartões de forma manual ou pelo Open Finance, marca o membro da família em cada lançamento e faz backup automático na nuvem.",
    falta: [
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
    falta: [
      "O WhatsApp é pago: R$ 149 por ano. No Monnif, ele é grátis, por texto e áudio.",
      "A página não cita app nas lojas. O Monnif tem app no Android e no iPhone, além do navegador.",
    ],
  },
  {
    slug: "guiabolso",
    nome: "Guiabolso",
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
    falta: [
      "O app não existe mais. O Monnif é um app de controle financeiro dedicado, no Android, no iPhone e no navegador.",
      "O Guiabolso dependia da conexão com os bancos. O Monnif não pede acesso a conta nenhuma: o histórico entra pelo extrato OFX ou CSV que você baixa, e o dia a dia entra pelo WhatsApp.",
      "No Monnif, a conta da casa recebe duas pessoas de graça, cada uma com o próprio WhatsApp.",
    ],
  },
];
