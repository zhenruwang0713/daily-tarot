export type Keyword = { label: string; color: string };

export type TarotCard = {
  id: number;
  zh: string;
  en: string;
  numeral: string;
  keywords: Keyword[];
  /** Short line used on the desk, journey, and poster. */
  quote: string;
  quoteRev: string;
  scene: string;
  upright: string;
  reversed: string;
};

const sun = "#fed737";
const lilac = "#c399e2";
const peach = "#fab08b";
const mint = "#a6e7c9";
const sky = "#7ec8f0";
const pink = "#f3a6be";

export const CARDS: TarotCard[] = [
  {
    id: 0,
    zh: "愚者",
    en: "THE FOOL",
    numeral: "0",
    keywords: [
      { label: "启程", color: sun },
      { label: "信任", color: sky },
      { label: "轻装", color: peach },
      { label: "风", color: mint },
    ],
    quote: "正位的愚者是启程，也是还没被定义的路。",
    quoteRev: "逆位的愚者提醒你，看一眼脚下。",
    scene:
      "旅人走向悬崖边缘，包袱轻得几乎不存在，小狗在脚边欢跑。太阳在身后，城郭已经远了。",
    upright:
      "韦特把这张牌放在大阿卡纳的起点：还没有号码的人，走向还没有名字的路。正位指向信任、轻装，以及愿意让今天开始。",
    reversed:
      "逆位时，同一步也可能变成莽撞或迟疑。包袱并不重，重的是不肯看路。先停一停，再决定要不要迈出去。",
  },
  {
    id: 1,
    zh: "魔术师",
    en: "THE MAGICIAN",
    numeral: "I",
    keywords: [
      { label: "意志", color: sun },
      { label: "工具", color: peach },
      { label: "专注", color: lilac },
      { label: "显化", color: sky },
    ],
    quote: "正位的魔术师是意志，也是手里已经有的工具。",
    quoteRev: "逆位的魔术师在提醒，把戏和才能不是一回事。",
    scene:
      "人站在案前，一手向天、一手向地。杯、剑、杖、币都已摆好，头顶是横卧的无限符号。",
    upright:
      "韦特说，这是把天上的意图交到手上的人。正位指向专注、技艺，以及用已经拥有的东西把一件事做成。",
    reversed:
      "逆位时，工具还在，心却散了。可能是空转，也可能是把本事用在了不诚恳的地方。把一件事做完，比再许一个愿有用。",
  },
  {
    id: 2,
    zh: "女祭司",
    en: "THE HIGH PRIESTESS",
    numeral: "II",
    keywords: [
      { label: "静默", color: lilac },
      { label: "直觉", color: sky },
      { label: "帷幕", color: mint },
      { label: "潮汐", color: pink },
    ],
    quote: "正位的女祭司是静默，也是还没说出口的知道。",
    quoteRev: "逆位的女祭司说，秘密若只用来躲开，就会发闷。",
    scene:
      "她坐在黑白双柱之间，卷轴半遮，背后是果实与水的帷幕。月亮在脚下，答案不在大声里。",
    upright:
      "韦特把她写成内在的神殿：不必立刻解释。正位指向直觉、等待，以及那些只有安静下来才听得见的事。",
    reversed:
      "逆位时，静默变成了回避。你也许已经知道，只是还不愿意承认。把帷幕拉开一条缝就够了。",
  },
  {
    id: 3,
    zh: "女皇",
    en: "THE EMPRESS",
    numeral: "III",
    keywords: [
      { label: "丰盛", color: peach },
      { label: "滋养", color: mint },
      { label: "感官", color: pink },
      { label: "大地", color: sun },
    ],
    quote: "正位的女皇是丰盛，也是允许自己被滋养。",
    quoteRev: "逆位的女皇提醒，照管别人之前先看看自己。",
    scene:
      "她坐在麦田与流水之间，冠上有十二颗星，身边是成熟的麦穗与柔软的靠垫。",
    upright:
      "韦特称她为丰饶与生育的母性，不只属于孩子，也属于作品、身体和土地。正位指向滋养、感官，以及让事物自己长出来。",
    reversed:
      "逆位时，丰盛可能变成匮乏感，或变成只付出、不接收。今天适合把照顾的手，也放回自己身上。",
  },
  {
    id: 4,
    zh: "皇帝",
    en: "THE EMPEROR",
    numeral: "IV",
    keywords: [
      { label: "秩序", color: sun },
      { label: "边界", color: peach },
      { label: "担当", color: lilac },
      { label: "山", color: sky },
    ],
    quote: "正位的皇帝是秩序，也是愿意承担的边界。",
    quoteRev: "逆位的皇帝要么太硬，要么把王座让了出去。",
    scene:
      "他坐在石座上，背后是荒山。甲胄还在，权杖与宝球都安稳，羊首装饰着王座。",
    upright:
      "韦特把这张牌写成结构与父性的保护：规则是为了让人站得住。正位指向边界、担当，以及把一天安放进可以执行的秩序里。",
    reversed:
      "逆位时，秩序会变成控制，或变成不肯做主。看一看你在守的是人，还是只是面子。",
  },
  {
    id: 5,
    zh: "教皇",
    en: "THE HIEROPHANT",
    numeral: "V",
    keywords: [
      { label: "传承", color: lilac },
      { label: "仪式", color: sun },
      { label: "指引", color: sky },
      { label: "钥匙", color: peach },
    ],
    quote: "正位的教皇是传承，也是还愿意信任的仪式。",
    quoteRev: "逆位的教皇问你，这规矩还是你的吗。",
    scene:
      "他坐在两根柱子之间，三重冠，交叉的钥匙在脚下。两位学徒跪着，听一条已经被走过的路。",
    upright:
      "韦特写的是传统、教导与可见的信仰。正位指向导师、仪式，以及那些被许多人一起守过的方法。",
    reversed:
      "逆位时，传统可能变成空壳。你可以离开一套说法，但要知道自己改信的是什么。",
  },
  {
    id: 6,
    zh: "恋人",
    en: "THE LOVERS",
    numeral: "VI",
    keywords: [
      { label: "选择", color: pink },
      { label: "契合", color: peach },
      { label: "心", color: sun },
      { label: "盟约", color: lilac },
    ],
    quote: "正位的恋人是选择，也是愿意被看见的心。",
    quoteRev: "逆位的恋人停在分岔，还没有把自己算进去。",
    scene:
      "天使在山上展开翅膀，树下是两个人。一边是火焰之树，一边是果实之树，中间是必须做的选择。",
    upright:
      "韦特强调的不是甜，而是契合与抉择。正位指向诚恳的关系，以及用自己的价值观做一次清楚的选择。",
    reversed:
      "逆位时，关系或选择里有躲闪：含糊、错位，或把决定推给别人。今天适合说一句真实的话。",
  },
  {
    id: 7,
    zh: "战车",
    en: "THE CHARIOT",
    numeral: "VII",
    keywords: [
      { label: "前进", color: sun },
      { label: "意志", color: sky },
      { label: "方向", color: peach },
      { label: "胜利", color: mint },
    ],
    quote: "正位的战车是前进，也是两股力气朝向同一处。",
    quoteRev: "逆位的战车在原地打转，方向还没对齐。",
    scene:
      "驾车的人立在城前，黑白两只斯芬克斯拉着车。他不扶缰，靠的是意志与方向。",
    upright:
      "韦特把胜利写成自我驾驭：矛盾还在，但已经被带着走。正位指向推进、决心，以及把分散的力气收成一条路。",
    reversed:
      "逆位时，拉力互相抵消。不是不能走，是还没决定谁在驾车。先对齐，再加速。",
  },
  {
    id: 8,
    zh: "力量",
    en: "STRENGTH",
    numeral: "VIII",
    keywords: [
      { label: "温柔", color: peach },
      { label: "勇气", color: sun },
      { label: "耐心", color: mint },
      { label: "心", color: pink },
    ],
    quote: "正位的力量是温柔，也是没有提高声音的勇气。",
    quoteRev: "逆位的力量在硬撑，或在害怕自己的力气。",
    scene:
      "女子轻轻合上狮口，头顶是无限符号。花环还在，没有刀，也没有喊叫。",
    upright:
      "韦特写的力量不是压服，是驯服自己里面那头狮子。正位指向耐心、温柔的勇气，以及把冲动变成可以相处的伙伴。",
    reversed:
      "逆位时，要么用力过猛，要么不敢碰那头狮子。今天不需要赢，只需要把手放稳。",
  },
  {
    id: 9,
    zh: "隐者",
    en: "THE HERMIT",
    numeral: "IX",
    keywords: [
      { label: "内省", color: lilac },
      { label: "灯", color: sun },
      { label: "独处", color: sky },
      { label: "路", color: mint },
    ],
    quote: "正位的隐者是一盏灯，也是愿意自己走一段。",
    quoteRev: "逆位的隐者要么关得太久，要么还不敢关上门。",
    scene:
      "老人站在雪峰上，提着一盏只照亮脚下六步的灯，另一手撑杖。",
    upright:
      "韦特把隐士写成审慎的向导。正位指向独处、内省，以及不急着回到人群里的那段路。",
    reversed:
      "逆位时，独处可能变成孤立，或变成不肯面对安静。灯还在，只是你把它盖住了。",
  },
  {
    id: 10,
    zh: "命运之轮",
    en: "WHEEL OF FORTUNE",
    numeral: "X",
    keywords: [
      { label: "转机", color: sun },
      { label: "周期", color: sky },
      { label: "缘", color: lilac },
      { label: "轮", color: peach },
    ],
    quote: "正位的命运之轮是转机，也是你正站在的那一格。",
    quoteRev: "逆位的轮子在提醒，抗拒周期并不会让它停下。",
    scene:
      "轮在云中转动，四活物守在四角，蛇下降，胡狼升起。字还在轮上，人却不在轮心。",
    upright:
      "韦特写的是流转与时机：上升和下降都属于同一只轮。正位指向转机、周期，以及在变化里找到自己的位置。",
    reversed:
      "逆位时，人容易觉得被卡住，或把一次起伏看成永远。轮还在转。你可以不喜欢这一格，但不必假装它是结局。",
  },
  {
    id: 11,
    zh: "正义",
    en: "JUSTICE",
    numeral: "XI",
    keywords: [
      { label: "衡量", color: sky },
      { label: "诚实", color: sun },
      { label: "因果", color: lilac },
      { label: "秤", color: mint },
    ],
    quote: "正位的正义是衡量，也是愿意承担的诚实。",
    quoteRev: "逆位的正义偏了一点，往往是对自己偏的。",
    scene:
      "她端坐在帷幕前，一手剑直，一手秤平。冠上的方块像一扇还开着的窗。",
    upright:
      "韦特把正义写成因果与公正，不是惩罚的戏剧。正位指向诚实、权衡，以及为一个选择负责。",
    reversed:
      "逆位时，天平上有隐瞒、借口，或对自己过苛。把事实放回秤盘，比继续解释更轻快。",
  },
  {
    id: 12,
    zh: "倒吊人",
    en: "THE HANGED MAN",
    numeral: "XII",
    keywords: [
      { label: "暂停", color: sky },
      { label: "换位", color: lilac },
      { label: "放下", color: mint },
      { label: "悬", color: sun },
    ],
    quote: "正位的倒吊人是暂停，也是换一个方向看。",
    quoteRev: "逆位的倒吊人在空等，暂停已经没有新的看见。",
    scene:
      "人倒悬在活木上，一足交叉，头上有光环。表情安静，像这是他自己选的姿势。",
    upright:
      "韦特写的是自愿的悬停：不是失败，是为了看见。正位指向暂停、换位，以及先放下要赢的手。",
    reversed:
      "逆位时，停成了拖延，牺牲也不再带来洞察。如果已经看清了，就可以下来。",
  },
  {
    id: 13,
    zh: "死神",
    en: "DEATH",
    numeral: "XIII",
    keywords: [
      { label: "结束", color: lilac },
      { label: "蜕变", color: peach },
      { label: "清空", color: sky },
      { label: "门", color: mint },
    ],
    quote: "正位的死神是结束，也是腾出位置的那扇门。",
    quoteRev: "逆位的死神说，你已经知道该结束，只是还握着。",
    scene:
      "白马与黑甲缓缓经过，旗上是白玫瑰。日头还在两座塔之间，河并未停。",
    upright:
      "韦特反复说明，这不是恐怖，是不可逆的变化。正位指向结束、蜕变，以及把已经完成的部分好好送走。",
    reversed:
      "逆位时，变化被拖着。旧的还占着位子，新的就进不来。松手是这张牌最轻的一种读法。",
  },
  {
    id: 14,
    zh: "节制",
    en: "TEMPERANCE",
    numeral: "XIV",
    keywords: [
      { label: "调和", color: sky },
      { label: "流动", color: mint },
      { label: "分寸", color: sun },
      { label: "桥", color: lilac },
    ],
    quote: "正位的节制是调和，也是一杯倒向另一杯的分寸。",
    quoteRev: "逆位的节制失去了分寸，太满，或太急。",
    scene:
      "天使一足在水、一足在岸，把水从一只杯缓缓倒进另一只。远处是一条通向山的路。",
    upright:
      "韦特写的是中道与炼金式的调和。正位指向分寸、流动，以及把两种相反的东西慢慢兑在一起。",
    reversed:
      "逆位时，不是太过就是不及。今天不需要极端的决定，需要把水倒稳。",
  },
  {
    id: 15,
    zh: "恶魔",
    en: "THE DEVIL",
    numeral: "XV",
    keywords: [
      { label: "束缚", color: lilac },
      { label: "欲望", color: peach },
      { label: "看见", color: sun },
      { label: "链", color: pink },
    ],
    quote: "正位的恶魔是束缚，也是你还看得清的那条链。",
    quoteRev: "逆位的恶魔松了一点，链子比你以为的轻。",
    scene:
      "山羊头的影子坐在方石上，两个人的链子是松的。火把倒挂，像一个被看穿的玩笑。",
    upright:
      "韦特把这张牌写成自愿的束缚：欲望、习惯、怕失去。正位指向看见链条，而不是先责备自己。",
    reversed:
      "逆位时，松绑已经开始。可能还不舒服，但链子确实可以从头上拿开。",
  },
  {
    id: 16,
    zh: "高塔",
    en: "THE TOWER",
    numeral: "XVI",
    keywords: [
      { label: "突变", color: sun },
      { label: "真相", color: sky },
      { label: "崩落", color: peach },
      { label: "闪电", color: lilac },
    ],
    quote: "正位的高塔是突变，也是终于被照见的结构。",
    quoteRev: "逆位的高塔在摇，你还来得及自己走下来。",
    scene:
      "闪电劈开冠冕，两个人从塔上坠落。火焰像雨，夜空却因此亮了一下。",
    upright:
      "韦特写的是虚假结构的突然倒塌。正位指向真相、突变，以及那些不能再靠修补维持的东西。",
    reversed:
      "逆位时，崩塌被延迟了。震动已经传来。与其等闪电，不如自己拆掉一块不诚实的砖。",
  },
  {
    id: 17,
    zh: "星星",
    en: "THE STAR",
    numeral: "XVII",
    keywords: [
      { label: "希望", color: sun },
      { label: "真理", color: lilac },
      { label: "馈赠", color: peach },
      { label: "活水", color: mint },
    ],
    quote: "正位的星星是希望，也是内在的光。",
    quoteRev: "逆位的星星还在，只是水暂时没有浇到地上。",
    scene:
      "八芒大星统照七颗小星。女子一膝抵地、一足踏水，从两只瓶中倾出生命之水，同时浇灌土地与水面。",
    upright:
      "韦特写道，这张牌的箴言是生命之水自由倾注，也是灵性的馈赠。她把天上的本质交给眼前的世界，是揭去面纱的真理，也是内在的光。正位指向希望，以及重新明亮起来的前景。",
    reversed:
      "逆位时，同样的水还在瓶里，希望变得犹豫。不是星灭了，是你暂时不相信自己配得上那道光。把一瓶水先浇出去，光就会跟着回来。",
  },
  {
    id: 18,
    zh: "月亮",
    en: "THE MOON",
    numeral: "XVIII",
    keywords: [
      { label: "梦", color: lilac },
      { label: "潮", color: sky },
      { label: "不安", color: pink },
      { label: "直觉", color: mint },
    ],
    quote: "正位的月亮是梦，也是还没被说清的潮。",
    quoteRev: "逆位的月亮慢慢退潮，轮廓开始回来。",
    scene:
      "月亮在两座塔之间滴下露水，犬与狼对着它叫，螯虾从水底爬上小路。",
    upright:
      "韦特把月相写成未知与想象的领域。正位指向梦、不安，以及那些还不能在日光下命名、但确实存在的感觉。",
    reversed:
      "逆位时，迷雾略散。恐惧还在，但你已经能分辨哪一句是想象、哪一句是提醒。",
  },
  {
    id: 19,
    zh: "太阳",
    en: "THE SUN",
    numeral: "XIX",
    keywords: [
      { label: "明亮", color: sun },
      { label: "坦然", color: peach },
      { label: "生机", color: mint },
      { label: "童真", color: sky },
    ],
    quote: "正位的太阳是明亮，也是可以坦然站出来的一天。",
    quoteRev: "逆位的太阳被云遮了一角，光还在后面。",
    scene:
      "孩子骑在白马上，向日葵排成墙。太阳的脸很大，旗在手里，几乎没有阴影。",
    upright:
      "韦特写的是清楚的喜悦与成功。正位指向坦然、生机，以及不必躲藏的明亮。",
    reversed:
      "逆位时，快乐被推迟或被看轻。不是没有太阳，是你站在墙的影子里。往花的方向走一步。",
  },
  {
    id: 20,
    zh: "审判",
    en: "JUDGEMENT",
    numeral: "XX",
    keywords: [
      { label: "召唤", color: sun },
      { label: "苏醒", color: sky },
      { label: "回应", color: peach },
      { label: "号角", color: lilac },
    ],
    quote: "正位的审判是召唤，也是终于回应的那一声。",
    quoteRev: "逆位的审判在拖延一个你已经听见的召唤。",
    scene:
      "天使在云上吹号，人们从敞开的棺中举起手臂。远山平静，号声却穿过了整个画面。",
    upright:
      "韦特把审判写成觉醒与召唤，不是法庭的惊吓。正位指向苏醒、回应，以及给过去一个清楚的收束。",
    reversed:
      "逆位时，号声已经响了，人还躺着。不是没听见，是还没决定要不要站起来。",
  },
  {
    id: 21,
    zh: "世界",
    en: "THE WORLD",
    numeral: "XXI",
    keywords: [
      { label: "完成", color: mint },
      { label: "圆融", color: lilac },
      { label: "舞蹈", color: sun },
      { label: "归途", color: sky },
    ],
    quote: "正位的世界是完成，也是可以起舞的圆。",
    quoteRev: "逆位的世界差最后一步，圆还没有合上。",
    scene:
      "人在花环中起舞，四角仍有那四位守护。飘带在手里，像一个结束，也像下一次开始。",
    upright:
      "韦特把世界写成周期的完成与整合。正位指向圆满、舞蹈，以及把一段路好好走完。",
    reversed:
      "逆位时，完成被推迟了半步。缺的往往不是能力，是允许自己收尾。把最后那一笔写上。",
  },
];

export function cardById(id: number): TarotCard {
  const card = CARDS[id];
  if (!card) throw new Error(`unknown card ${id}`);
  return card;
}

export function cardImage(id: number): string {
  return `/cards/${String(id).padStart(2, "0")}.png`;
}

export const CARD_BACK = "/cards/back.png";
