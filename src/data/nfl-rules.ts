export interface Rule {
  title: string;
  description: string;
  details?: string[];
}

export interface RuleCategory {
  id: string;
  name: string;
  description: string;
  color: string;
  rules: Rule[];
}

export const nflRules: RuleCategory[] = [
  {
    id: "offense",
    name: "Ataque (Offense)",
    description: "Regras relacionadas ao time que está com a posse de bola",
    color: "bg-blue-500",
    rules: [
      {
        title: "Downs System",
        description:
          "O time ofensivo tem 4 tentativas (downs) para avançar 10 jardas",
        details: [
          "Se conseguir avançar 10 jardas em até 4 tentativas, ganha um novo conjunto de 4 downs",
          "Se não conseguir, perde a posse da bola na posição onde parou",
          "Pode chutar para o gol (field goal) na 4ª tentativa",
          "Pode punt (chute de devolução) para dar a bola ao adversário em posição pior",
        ],
      },
      {
        title: "Formação Ofensiva",
        description:
          "Regras sobre como o time deve se posicionar na linha de scrimmage",
        details: [
          "Pelo menos 7 jogadores devem estar na linha de scrimmage",
          "Apenas jogadores nas pontas da linha podem receber passes",
          "O quarterback pode estar atrás da linha (shotgun) ou diretamente atrás do center",
          "Movimento antes do snap é permitido apenas para um jogador por vez",
        ],
      },
      {
        title: "Passes",
        description: "Regras sobre passes para frente e para trás",
        details: [
          "Apenas um passe para frente por jogada, e deve ser feito atrás da linha de scrimmage",
          "Passes laterais e para trás são ilimitados",
          "O receptor deve ter controle da bola e ambos os pés dentro de campo",
          "Interferência de passe pode ser chamada se o defensor impedir illegalmente a recepção",
        ],
      },
      {
        title: "False Start e Delay of Game",
        description: "Penalidades relacionadas ao tempo e movimento irregular",
        details: [
          "False Start: movimento antes do snap (5 jardas de penalidade)",
          "Delay of Game: não executar a jogada dentro de 25 segundos (5 jardas)",
          "Encroachment: invadir a zona neutra antes do snap (5 jardas)",
          "Holding ofensivo: segurar ilegalmente um defensor (10 jardas)",
        ],
      },
    ],
  },
  {
    id: "defense",
    name: "Defesa (Defense)",
    description: "Regras relacionadas ao time que está defendendo",
    color: "bg-red-500",
    rules: [
      {
        title: "Formação Defensiva",
        description: "Como a defesa pode se posicionar antes do snap",
        details: [
          "Pode ter qualquer número de jogadores na linha de scrimmage",
          "Não pode cruzar a linha de scrimmage antes do snap",
          "Pode se movimentar livremente antes do snap (exceto na zona neutra)",
          "Máximo de 11 jogadores em campo",
        ],
      },
      {
        title: "Tackles e Fumbles",
        description: "Regras sobre como derrubar o portador da bola",
        details: [
          "Jogador está 'down' quando joelho, cotovelo ou qualquer parte do corpo (exceto mãos/pés) toca o chão",
          "Fumble: quando o portador perde a bola, qualquer time pode recuperar",
          "Tackle pelos cabelos (hair tackle) é legal se o cabelo for visível",
          "Não pode atacar o pescoço/cabeça do portador da bola",
        ],
      },
      {
        title: "Interceptações",
        description: "Quando a defesa pega um passe do adversário",
        details: [
          "Defensor deve ter controle da bola e ambos os pés em campo",
          "Pode retornar a interceptação para touchdown",
          "Mesmo jogador pode interceptar múltiplas vezes na mesma jogada",
          "Interferência de passe defensiva resulta em automatic first down",
        ],
      },
      {
        title: "Blitz e Pass Rush",
        description: "Estratégias para pressionar o quarterback",
        details: [
          "Qualquer número de jogadores pode blitzar (atacar o QB)",
          "Roughing the Passer: atingir o QB após ele ter soltado a bola",
          "Pode derrubar o QB se ele ainda estiver com a bola",
          "Sack: derrubar o QB atrás da linha de scrimmage",
        ],
      },
    ],
  },
  {
    id: "special-teams",
    name: "Times Especiais",
    description: "Regras para chutes, punts e retornos",
    color: "bg-green-500",
    rules: [
      {
        title: "Field Goals",
        description: "Chutes para o gol que valem 3 pontos",
        details: [
          "Deve passar entre as traves e por cima da barra horizontal",
          "Vale 3 pontos se convertido",
          "Se errar, o adversário recebe a bola na linha de 20 jardas ou onde a bola foi chutada",
          "Pode ser tentado de qualquer posição do campo",
        ],
      },
      {
        title: "Punts",
        description: "Chute de devolução quando o time desiste da posse",
        details: [
          "Geralmente feito na 4ª tentativa",
          "Time adversário pode pegar e retornar, ou deixar a bola parar",
          "Não pode ser bloqueado após pegar a bola",
          "Fair catch: sinalizar que não vai retornar (onda com a mão)",
        ],
      },
      {
        title: "Kickoffs",
        description: "Chute inicial após pontuação ou início de período",
        details: [
          "Executado da linha de 35 jardas do time que chuta",
          "Adversário pode retornar ou fazer touchback (joelho no end zone)",
          "Touchback coloca a bola na linha de 25 jardas",
          "Onside kick: chute curto tentando recuperar a própria bola",
        ],
      },
      {
        title: "Extra Points e Two-Point Conversion",
        description: "Tentativas de pontuação após touchdown",
        details: [
          "Extra Point: chute da linha de 15 jardas (1 ponto)",
          "Two-Point Conversion: jogada normal da linha de 2 jardas (2 pontos)",
          "Time deve escolher uma das opções após marcar touchdown",
          "Se errar, não ganha pontos extras",
        ],
      },
    ],
  },
  {
    id: "scoring",
    name: "Pontuação",
    description: "Como e quando os pontos são marcados",
    color: "bg-yellow-500",
    rules: [
      {
        title: "Touchdown",
        description: "6 pontos - levar a bola até o end zone adversário",
        details: [
          "Bola deve cruzar completamente a linha de gol",
          "Vale para corrida ou recepção no end zone",
          "Seguido de tentativa de extra point ou two-point conversion",
          "Jogador deve manter controle da bola ao tocar o chão",
        ],
      },
      {
        title: "Field Goal",
        description: "3 pontos - chutar a bola entre as traves",
        details: [
          "Executado em qualquer down, geralmente na 4ª tentativa",
          "Distância máxima prática é cerca de 60-65 jardas",
          "Pode ser bloqueado pela defesa",
          "Se errar de longa distância, adversário fica com boa posição de campo",
        ],
      },
      {
        title: "Safety",
        description:
          "2 pontos - forçar adversário a ser derrubado no próprio end zone",
        details: [
          "Time que sofreu o safety deve fazer free kick da linha de 20 jardas",
          "Pode acontecer por tackle, fumble ou penalty no end zone",
          "Intentional grounding no end zone também é safety",
          "Uma das formas mais raras de pontuação",
        ],
      },
    ],
  },
  {
    id: "penalties",
    name: "Penalidades",
    description: "Infrações e suas consequências",
    color: "bg-purple-500",
    rules: [
      {
        title: "Penalidades de 5 Jardas",
        description: "Infrações menores que resultam em 5 jardas de penalidade",
        details: [
          "False Start: movimento ofensivo antes do snap",
          "Delay of Game: não executar jogada no tempo limite",
          "Encroachment: invadir zona neutra",
          "Offsides: estar à frente da linha quando a bola é snapped",
        ],
      },
      {
        title: "Penalidades de 10 Jardas",
        description: "Infrações moderadas com penalidade de 10 jardas",
        details: [
          "Holding ofensivo: segurar defensor ilegalmente",
          "Illegal formation: formação inadequada na linha",
          "Intentional grounding: jogar bola fora intencionalmente",
          "Clipping: bloquear por trás abaixo da cintura",
        ],
      },
      {
        title: "Penalidades de 15 Jardas",
        description: "Infrações graves com automatic first down para o ataque",
        details: [
          "Roughing the Passer: atingir QB após soltar a bola",
          "Pass Interference: interferir na recepção ilegalmente",
          "Unsportsmanlike Conduct: comportamento antidesportivo",
          "Unnecessary Roughness: violência excessiva",
        ],
      },
      {
        title: "Ejection",
        description: "Penalidades que resultam na expulsão do jogador",
        details: [
          "Duas unsportsmanlike conduct no mesmo jogo",
          "Fighting: brigar com adversário",
          "Targeting: atingir cabeça/pescoço intencionalmente",
          "Jogador expulso não pode retornar ao jogo",
        ],
      },
    ],
  },
  {
    id: "timing",
    name: "Tempo de Jogo",
    description: "Regras sobre cronômetro e gestão de tempo",
    color: "bg-indigo-500",
    rules: [
      {
        title: "Estrutura do Jogo",
        description: "Como o tempo é dividido em uma partida da NFL",
        details: [
          "4 quarters de 15 minutos cada (60 minutos totais)",
          "Intervalo de 12 minutos entre 2º e 3º quarters",
          "2 minutes warning no final de cada meio tempo",
          "Overtime de até 15 minutos se empatar",
        ],
      },
      {
        title: "Timeouts",
        description: "Pausas estratégicas solicitadas pelos times",
        details: [
          "Cada time tem 3 timeouts por meio tempo",
          "Timeout dura 30 segundos na TV (2 minutos na transmissão)",
          "Não podem ser transferidos entre meio tempos",
          "Podem ser usados para 'congelar' o kicker adversário",
        ],
      },
      {
        title: "Play Clock",
        description: "Tempo limite para executar cada jogada",
        details: [
          "25 segundos após o fim da jogada anterior (40 em algumas situações)",
          "Delay of Game se não executar no tempo (5 jardas)",
          "Clock para quando jogador sai de campo lateralmente",
          "Clock continua correndo em tackles dentro de campo",
        ],
      },
      {
        title: "Two-Minute Warning",
        description: "Pausa automática nos 2 minutos finais de cada meio tempo",
        details: [
          "Timeout oficial aos 2:00 restantes",
          "Estratégias especiais de final de jogo entram em ação",
          "Clock para automaticamente em passes incompletos",
          "Times geralmente usam jogadas mais arriscadas",
        ],
      },
    ],
  },
];
