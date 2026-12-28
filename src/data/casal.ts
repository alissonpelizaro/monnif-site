/**
 * Páginas /para/casal/<slug>/ — uma por dúvida concreta de quem divide a casa.
 * A mesma lista alimenta a página, o FAQPage do JSON-LD, os cards de
 * /para/casal/, o llms.txt e a imagem de compartilhamento.
 *
 * Regra: o que é do grátis e o que é recurso extra fica dito em cada página, e
 * os exemplos em reais fecham a conta. Nada aqui recomenda outro app.
 */
export interface Secao {
  titulo: string;
  /** Parágrafos em HTML: aceitam link e negrito. */
  textos: string[];
  tabela?: { cabeca: string[]; linhas: string[][] };
  /** Vai depois da tabela, quando a conta precisa de uma conclusão. */
  depois?: string;
}

export interface DorDeCasal {
  slug: string;
  /** A dor em uma linha: card, migalha e llms.txt. */
  nome: string;
  tituloSeo: string;
  descricao: string;
  chamada: [string, string];
  /** Resposta direta, que se sustenta sozinha: é o trecho que um chat de IA cita. */
  lead: string;
  /** Exemplo de conversa no WhatsApp. Quem é "Monnif" vira a bolha do assistente. */
  conversa: [quem: string, fala: string][];
  secoes: Secao[];
  duvidas: { pergunta: string; resposta: string }[];
}

export const DORES: DorDeCasal[] = [
  {
    slug: "quem-pagou-a-mais",
    nome: "Quem pagou a mais este mês?",
    tituloSeo: "Quem pagou a mais na casa este mês? A conta do casal — Monnif",
    descricao:
      "Como saber quem pagou a mais na casa e acertar o mês com uma transferência só, meio a meio ou proporcional à renda, com o exemplo em reais.",
    chamada: ["Quem pagou a mais este mês?", "A resposta cabe em uma transferência."],
    lead: "Some o que cada um pagou pela casa, compare com a parte combinada e acerte só a diferença. No Monnif, os dois lançam de graça pelo próprio WhatsApp, e cada gasto guarda quem lançou e de que carteira ou cartão o dinheiro saiu. O acerto calculado pelo app, com quem deve a quem, é um recurso extra, opcional.",
    conversa: [
      ["Marina", "paguei o aluguel, 1.800, pela carteira Marina"],
      ["Monnif", "Anotei: <b>Aluguel — R$ 1.800,00</b>, em Moradia, na conta da casa."],
      ["Caio", "mercado 1.100 no cartão do Caio"],
      ["Monnif", "Anotei: <b>Mercado — R$ 1.100,00</b>, em Alimentação, na fatura aberta."],
    ],
    secoes: [
      {
        titulo: "A conta, com números",
        textos: [
          "Marina ganha R$ 5.500 e Caio, R$ 3.500. No mês, a casa custou R$ 3.600: Marina pagou aluguel e luz, Caio pagou mercado, farmácia, internet e gás.",
        ],
        tabela: {
          cabeca: ["", "Marina", "Caio"],
          linhas: [
            ["Pagou no mês", "R$ 2.000", "R$ 1.600"],
            ["Parte no meio a meio", "R$ 1.800", "R$ 1.800"],
            ["Acerto no meio a meio", "Recebe R$ 200", "Transfere R$ 200"],
            ["Parte proporcional à renda", "R$ 2.200", "R$ 1.400"],
            ["Acerto proporcional", "Transfere R$ 200", "Recebe R$ 200"],
          ],
        },
        depois:
          "A casa é a mesma, o mês é o mesmo, e quem deve muda de lado. Por isso a regra vem antes do app: sem combinar qual das duas vale, os dois podem jurar que pagaram a mais e os dois podem ter razão. Como escolher está em <a href=\"/blog/dinheiro-a-dois/\">dinheiro a dois</a>.",
      },
      {
        titulo: "Por que ninguém sabe quem pagou",
        textos: [
          "O aluguel todo mundo lembra. O que some é a farmácia de terça, o gás e o mercado pequeno de sábado, que costumam sair do bolso da mesma pessoa. No fim do mês ela sente que pagou mais, não consegue provar, e a conversa vira discussão.",
          "A saída é registrar no momento do gasto, por quem gastou. É para isso que cada um vincula o <a href=\"/recursos/whatsapp/\">próprio WhatsApp</a>: a mensagem leva cinco segundos, e o lançamento já entra na conta da casa com autor e hora no <a href=\"/docs/dados/historico/\">histórico</a>.",
        ],
      },
      {
        titulo: "Como fazer no Monnif, de graça",
        textos: [
          "<strong>Uma carteira e um cartão para cada um.</strong> No grátis cabem duas <a href=\"/docs/dia-a-dia/carteiras/\">carteiras</a> e dois <a href=\"/docs/dia-a-dia/cartoes/\">cartões</a> na conta. Com o nome de cada pessoa neles, toda linha já responde de quem o dinheiro saiu.",
          "<strong>Só entra o que é da casa.</strong> Roupa, presente e almoço do trabalho ficam na <a href=\"/para/casal/o-meu-o-seu-e-o-nosso/\">conta pessoal de cada um</a>, que o outro não vê.",
          "<strong>No dia combinado, some por carteira e por cartão.</strong> Compare com a parte de cada um e façam uma transferência. A conta passo a passo, com os casos que bagunçam o acerto, está em <a href=\"/blog/dividir-contas-do-casal/\">dividir as contas do casal</a>.",
        ],
      },
      {
        titulo: "E se o app fizer a conta?",
        textos: [
          "Existe, e é um recurso extra, opcional: o lançamento é rachado entre as pessoas da conta, e o acerto mostra quem pagou quanto e quem deve a quem, no menor número de transferências. Para quem trata o dinheiro da casa como um bolo só, o grátis já basta. O Monnif não faz Pix nem movimenta dinheiro: a transferência acontece no banco de vocês.",
        ],
      },
    ],
    duvidas: [
      {
        pergunta: "Como saber quem pagou a mais na casa este mês?",
        resposta:
          "Some o que cada um pagou pelas despesas da casa e compare com a parte combinada. A diferença é o acerto. Numa casa de R$ 3.600, quem pagou R$ 2.000 no meio a meio recebe R$ 200 do outro.",
      },
      {
        pergunta: "O Monnif mostra quem pagou cada conta?",
        resposta:
          "Mostra. Cada despesa registra a carteira ou o cartão de onde o dinheiro saiu, e o histórico guarda quem lançou e quando. Isso está no grátis.",
      },
      {
        pergunta: "O Monnif calcula o acerto do casal sozinho?",
        resposta:
          "Sim, como recurso extra, opcional: o lançamento é rachado entre as pessoas da conta, e o app mostra quem deve a quem no menor número de transferências. No grátis, a conta da casa é tratada como um bolo só.",
      },
      {
        pergunta: "Meio a meio ou proporcional à renda: qual é mais justo?",
        resposta:
          "Depende da diferença entre as rendas. Com salários parecidos, meio a meio é mais simples. Com salários distantes, o proporcional faz a casa pesar igual no bolso dos dois. O importante é escolher uma regra e manter.",
      },
      {
        pergunta: "Em que dia o casal deve acertar as contas?",
        resposta:
          "Numa data fixa, uma vez por mês, logo depois que os dois recebem. Uma transferência só substitui vários Pix soltos e diminui a chance de alguém pagar duas vezes.",
      },
    ],
  },

  {
    slug: "o-outro-nao-anota",
    nome: "O outro nunca anota os gastos",
    tituloSeo: "Meu parceiro não anota os gastos: o que fazer — Monnif",
    descricao:
      "Quando só um dos dois anota, metade do mês some. Como fazer o casal registrar gastos sem cobrança: menos coisas para anotar e uma mensagem no WhatsApp.",
    chamada: ["O outro nunca anota?", "Troque a cobrança por uma mensagem."],
    lead: "Quem não anota quase nunca é desinteressado: só não abre aplicativo na fila do caixa. Diminua o que precisa ser anotado e deixe o resto caber numa mensagem. No Monnif, cada um vincula o próprio WhatsApp e manda “mercado 180” por texto ou áudio, de graça, e o gasto cai na conta da casa na hora.",
    conversa: [
      ["Caio", "🎤 “gastei sessenta e dois na farmácia, no débito”"],
      ["Monnif", "Anotei: <b>Farmácia — R$ 62,00</b>, em Saúde, na conta da casa."],
      ["Caio", "quanto ainda dá pra gastar com mercado?"],
      ["Monnif", "Sobram <b>R$ 320,00</b> do limite de R$ 1.800,00 deste mês."],
    ],
    secoes: [
      {
        titulo: "Primeiro, anotem menos",
        textos: [
          "Boa parte do mês se repete e não precisa de ninguém lembrando. Cadastrada uma vez, ela aparece sozinha.",
        ],
        tabela: {
          cabeca: ["Gasto", "Quantas vezes anotar"],
          linhas: [
            ["Aluguel, internet, escola, streaming", "Uma, como conta fixa"],
            ["Geladeira em 10x", "Uma: as dez parcelas vão para os meses certos"],
            ["Mercado, farmácia, posto, delivery", "Na hora, por mensagem ou áudio"],
          ],
        },
        depois:
          "Sobra só a última linha. É pouca coisa, acontece na rua, e é exatamente o que uma mensagem resolve. As <a href=\"/docs/dia-a-dia/despesas/\">contas fixas e as parcelas</a> estão no grátis.",
      },
      {
        titulo: "Por que o WhatsApp muda o resultado",
        textos: [
          "Pedir que alguém baixe, abra e preencha um formulário é pedir um hábito novo. Mandar mensagem é um hábito que a pessoa já tem. Ela escreve ou fala do jeito dela, o <a href=\"/recursos/whatsapp/\">assistente</a> entende o valor e a categoria e responde com o que anotou.",
          "Quem gosta de olhar gráfico olha no app. Quem não gosta nunca precisa abrir: depois de vincular o número, a conversa basta para lançar e para perguntar.",
        ],
      },
      {
        titulo: "Sem um virar fiscal do outro",
        textos: [
          "Cobrança mata o controle mais rápido do que esquecimento. Três combinados ajudam:",
          "<strong>Só o que é da casa.</strong> O gasto pessoal fica na <a href=\"/para/casal/o-meu-o-seu-e-o-nosso/\">conta de cada um</a>, invisível para o outro. Ninguém anota se achar que vai ser julgado pelo tênis.",
          "<strong>Quem paga, anota.</strong> Nada de mandar print para a pessoa “responsável pela planilha”.",
          "<strong>Uma conversa por mês, não uma por gasto.</strong> Trinta minutos com o mesmo número na frente dos dois valem mais do que dez perguntas durante a semana.",
        ],
      },
      {
        titulo: "Como começar hoje",
        textos: [
          "Um dos dois <a href=\"/docs/comecar/criar-conta/\">cria a conta</a> e <a href=\"/docs/conta/usuarios/\">convida o outro</a> por link. Cada um <a href=\"/docs/assistente/whatsapp/\">vincula o próprio número</a>, em Preferências → Assistente. Leva poucos minutos e não pede cartão. Depois, os dois mandam o último gasto que fizeram para a casa.",
        ],
      },
    ],
    duvidas: [
      {
        pergunta: "Como fazer meu parceiro anotar os gastos?",
        resposta:
          "Tire do caminho o que se repete, cadastrando contas fixas e parcelas uma vez, e deixe o resto caber numa mensagem de WhatsApp. No Monnif, cada pessoa lança pelo próprio número, por texto ou áudio, de graça.",
      },
      {
        pergunta: "Os dois precisam instalar o aplicativo?",
        resposta:
          "Não. Cada um precisa ter o próprio acesso ao Monnif, que também abre no navegador, e vincular o número uma vez. Depois disso, dá para lançar e perguntar só pelo WhatsApp.",
      },
      {
        pergunta: "Dá para lançar gasto por áudio?",
        resposta:
          "Dá, e é grátis. O áudio enviado no WhatsApp é transcrito e vira lançamento, dentro da cota mensal do assistente, que o uso normal não esgota.",
      },
      {
        pergunta: "O Monnif manda mensagem cobrando quem não anotou?",
        resposta:
          "Não. No WhatsApp, o assistente responde ao que você manda. Os avisos de vencimento chegam pelo app e por e-mail, do jeito que cada um configurar.",
      },
      {
        pergunta: "E se os dois lançarem o mesmo gasto?",
        resposta:
          "O lançamento repetido aparece na lista da conta, e o histórico mostra quem fez cada um. Basta excluir um deles no app. Combinar que quem paga é quem anota evita quase todos os casos.",
      },
    ],
  },

  {
    slug: "fatura-dos-dois-cartoes",
    nome: "Juntar a fatura dos dois cartões",
    tituloSeo: "Como juntar a fatura dos dois cartões do casal — Monnif",
    descricao:
      "Dois cartões, dois fechamentos e um total da casa. Como somar as faturas do casal no mês certo, com as parcelas, sem conta conjunta nem senha do banco.",
    chamada: ["Dois cartões, duas datas.", "Um só total da casa."],
    lead: "Cadastre os dois cartões na conta da casa, cada um com o seu dia de fechamento e de vencimento, e lance neles só o que é dos dois. O Monnif põe cada compra na fatura certa e mostra quanto a casa deve em cada data. Dois cartões com fatura e parcelas estão no grátis, sem conta conjunta e sem senha do banco.",
    conversa: [
      ["Marina", "geladeira 2.400 em 8x no cartão da Marina"],
      ["Monnif", "Anotei: <b>Geladeira — 8x de R$ 300,00</b>, a primeira na fatura aberta."],
      ["Caio", "mercado 350 no cartão do Caio"],
      ["Monnif", "Anotei: <b>Mercado — R$ 350,00</b>, em Alimentação, na próxima fatura."],
    ],
    secoes: [
      {
        titulo: "Por que somar as faturas na mão dá errado",
        textos: [
          "O cartão da Marina fecha no dia 3 e vence no dia 10. O do Caio fecha no dia 20 e vence no dia 27. Duas compras feitas no mesmo dia podem ser pagas com um mês de distância:",
        ],
        tabela: {
          cabeca: ["Compra", "Cartão", "Vence em"],
          linhas: [
            ["2 de janeiro: geladeira, 8x de R$ 300", "Marina", "10 de janeiro, e nos sete meses seguintes"],
            ["5 de janeiro: mercado, R$ 480", "Marina", "10 de fevereiro"],
            ["5 de janeiro: farmácia, R$ 120", "Caio", "27 de janeiro"],
            ["22 de janeiro: mercado, R$ 350", "Caio", "27 de fevereiro"],
          ],
        },
        depois:
          "Em janeiro a casa paga R$ 420 de cartão. Em fevereiro, R$ 1.130. Quem soma o que foi comprado em janeiro chega a R$ 3.350 e não acerta mês nenhum. O motivo está em <a href=\"/blog/ciclo-da-fatura/\">sua fatura não segue o mês do calendário</a>.",
      },
      {
        titulo: "O que o Monnif faz com os dois",
        textos: [
          "<strong>Cada compra vai para o ciclo dela.</strong> Você informa <a href=\"/docs/dia-a-dia/cartoes/\">fechamento e vencimento</a> uma vez. A data da compra decide a fatura.",
          "<strong>A parcela ocupa os meses certos.</strong> A geladeira aparece como 1 de 8, 2 de 8, e o mês nunca leva o valor cheio.",
          "<strong>Cada fatura é uma linha.</strong> Na lista de despesas, os dois veem as duas faturas com total e vencimento, e abrem para ver as compras.",
          "<strong>O orçamento soma os dois.</strong> Mercado no cartão dela e mercado no cartão dele contam no mesmo <a href=\"/docs/planejamento/orcamento/\">limite de Alimentação</a>.",
        ],
      },
      {
        titulo: "E a compra pessoal no mesmo cartão?",
        textos: [
          "Lance na sua <a href=\"/para/casal/o-meu-o-seu-e-o-nosso/\">conta pessoal</a>, com o cartão cadastrado lá também. A conta da casa mostra só a parte da casa, e o tênis continua sendo assunto seu. A fatura do banco é a soma das duas partes.",
        ],
      },
      {
        titulo: "Sem digitar compra por compra",
        textos: [
          "No dia a dia, o gasto entra pelo WhatsApp, de graça. Para trazer uma fatura inteira de uma vez, cada um baixa o arquivo no site do próprio banco e <a href=\"/docs/dados/importar/\">importa no Monnif</a>, um recurso extra, opcional. Em nenhum dos dois caminhos o Monnif se conecta ao banco ou pede senha.",
        ],
      },
    ],
    duvidas: [
      {
        pergunta: "Como juntar a fatura de dois cartões do casal?",
        resposta:
          "Cadastre os dois cartões na mesma conta da casa, com o dia de fechamento e de vencimento de cada um, e lance neles as compras da casa. No Monnif, cada compra cai na fatura certa e os dois veem o total por vencimento.",
      },
      {
        pergunta: "Quantos cartões dá para controlar de graça no Monnif?",
        resposta:
          "Dois por conta, com fatura, limite e parcelas. É um para cada pessoa do casal. Mais cartões são um recurso extra, opcional.",
      },
      {
        pergunta: "Precisa de conta conjunta ou da senha do banco?",
        resposta:
          "Não. Cada um continua com o próprio banco e o próprio cartão. O Monnif não se conecta a banco nenhum e nunca pede senha bancária.",
      },
      {
        pergunta: "A compra parcelada aparece para os dois?",
        resposta:
          "Aparece, se foi lançada na conta da casa. Uma compra de R$ 2.400 em 8x vira oito parcelas de R$ 300, cada uma na fatura do mês em que será paga.",
      },
      {
        pergunta: "O outro vê tudo o que eu comprei no cartão?",
        resposta:
          "Só o que você lançar na conta da casa. O Monnif não lê a fatura do banco: compra pessoal lançada na sua conta pessoal continua invisível para o outro.",
      },
    ],
  },

  {
    slug: "o-meu-o-seu-e-o-nosso",
    nome: "Separar o meu, o seu e o nosso",
    tituloSeo: "O meu, o seu e o nosso: separar o dinheiro do casal — Monnif",
    descricao:
      "Como separar os gastos de cada um e os da casa sem conta conjunta: uma conta que os dois veem, uma pessoal para cada um e o exemplo em reais.",
    chamada: ["O meu, o seu e o nosso.", "Sem conta conjunta e sem segredo."],
    lead: "Separe em três lugares: a conta da casa, que os dois veem, e uma conta pessoal para cada um, que o outro não enxerga. No Monnif isso é grátis: cada pessoa entra com o próprio acesso, participa da conta da casa e mantém a sua à parte, com dinheiro, cartões e orçamento próprios.",
    conversa: [
      ["Marina", "mercado 240 no cartão"],
      ["Monnif", "Anotei: <b>Mercado — R$ 240,00</b>, em Alimentação, na conta da casa."],
      ["Marina", "quanto a casa ainda tem pra pagar este mês?"],
      ["Monnif", "Faltam <b>R$ 1.120,00</b> até o dia 31, com a fatura do dia 27."],
    ],
    secoes: [
      {
        titulo: "O que vai em cada conta",
        textos: ["A regra cabe numa frase: se os dois usam, é da casa; se só um usa, é pessoal."],
        tabela: {
          cabeca: ["A casa (os dois veem)", "A pessoal (só você vê)"],
          linhas: [
            ["Aluguel, luz, internet", "Roupa, academia, cabelo"],
            ["Mercado e farmácia de uso comum", "Almoço do trabalho"],
            ["Escola dos filhos", "Presente para o outro"],
            ["Viagem dos dois", "Assinatura que só um usa"],
          ],
        },
        depois:
          "O presente é o melhor teste. Se ele aparece no extrato da casa, a separação não está funcionando.",
      },
      {
        titulo: "Quanto cada um põe na casa",
        textos: [
          "Num casal que ganha R$ 5.500 e R$ 3.500, com uma casa de R$ 3.600 por mês, a parte proporcional à renda fica assim:",
        ],
        tabela: {
          cabeca: ["", "Marina", "Caio"],
          linhas: [
            ["Renda", "R$ 5.500", "R$ 3.500"],
            ["Põe na casa", "R$ 2.200", "R$ 1.400"],
            ["Fica na pessoal", "R$ 3.300", "R$ 2.100"],
          ],
        },
        depois:
          "Os dois comprometem 40% da renda com a casa, e o que sobra é de cada um, sem prestação de contas. Os outros arranjos estão em <a href=\"/blog/dinheiro-a-dois/\">dinheiro a dois</a>.",
      },
      {
        titulo: "Como montar no Monnif",
        textos: [
          "<strong>1. Crie a conta da casa</strong> e <a href=\"/docs/conta/usuarios/\">convide a outra pessoa</a> por link. No grátis, cada conta recebe até duas pessoas.",
          "<strong>2. Cada um mantém a sua conta pessoal.</strong> Ela fica no mesmo login, e você troca de uma para a outra quando quiser. Só quem for convidado enxerga.",
          "<strong>3. Vincule o WhatsApp à conta que você mais usa.</strong> Cada número lança em <a href=\"/docs/assistente/whatsapp/\">uma conta</a>. Para a maioria dos casais, é a da casa; o gasto pessoal entra pelo app, ou por outro número vinculado à sua conta.",
          "<strong>4. Registre a contribuição de cada um</strong> como receita da casa. Assim, o <a href=\"/docs/dia-a-dia/dashboard/\">saldo previsto</a> mostra se o combinado cobre o mês.",
        ],
      },
      {
        titulo: "Conta separada não é segredo",
        textos: [
          "Transparência é sobre o que é dos dois: quanto a casa custa, o que falta pagar, quanto sobra. Isso os dois veem, no mesmo número e na mesma hora. O resto é privacidade, e é ela que faz as duas pessoas continuarem anotando depois do segundo mês.",
        ],
      },
    ],
    duvidas: [
      {
        pergunta: "Como separar os gastos de cada um e os da casa?",
        resposta:
          "Use três contas de controle: a da casa, que os dois veem, e uma pessoal para cada um. No Monnif, as três existem de graça, e o que é lançado na pessoal não aparece para o outro.",
      },
      {
        pergunta: "Precisa abrir conta conjunta no banco?",
        resposta:
          "Não. O Monnif organiza o registro, não guarda nem movimenta dinheiro. Cada um continua com o próprio banco, e a conta da casa reúne o que é dos dois.",
      },
      {
        pergunta: "A outra pessoa consegue ver a minha conta pessoal?",
        resposta:
          "Não. Só enxerga uma conta quem foi convidado para ela. As suas conversas com o assistente também não aparecem para os outros.",
      },
      {
        pergunta: "Quantas contas dá para ter de graça?",
        resposta:
          "Duas por pessoa, com até duas pessoas em cada: a da casa e a sua pessoal. Mais contas e mais pessoas são recursos extras, opcionais.",
      },
      {
        pergunta: "Posso mandar gasto pessoal e da casa pelo mesmo WhatsApp?",
        resposta:
          "Cada número lança em uma conta por vez. Dá para trocar a conta do número em Preferências → Assistente, vincular outro número à conta pessoal ou lançar o gasto pessoal direto no app.",
      },
    ],
  },
];
