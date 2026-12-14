export type CatalogGroup = {
  title: string;
  links: string[];
};

export type CatalogCategory = {
  id: string;
  name: string;
  groups: CatalogGroup[];
};

export type Banner = {
  id: string;
  kicker: string;
  title: string;
  text: string;
  cta: string;
  query: string;
  background: string;
  foreground: string;
};

export type ProductKind =
  | "phone"
  | "shirt"
  | "cabinet"
  | "watch"
  | "headphones"
  | "appliance"
  | "swim"
  | "pendant"
  | "trimmer"
  | "panel";

export type Product = {
  id: string;
  title: string;
  price: number;
  pay: boolean;
  abroad?: boolean;
  category: string;
  kind: ProductKind;
  hues: [string, string, string, string];
};

export const cityLabel = "Якутск • Укажите адрес";

export const departments = [
  "Спойлеры 2027",
  "Спешл",
  "Ultima",
  "Обзоры",
  "Из-за рубежа",
  "Дом",
  "Ремонт",
  "Красота",
  "Продукты",
  "Мебель",
  "Аптека",
] as const;

export const businessLinks = ["Покупайте как юрлицо", "Продавайте на Маркете"] as const;

function category(name: string, groups: CatalogGroup[]): CatalogCategory {
  return { id: name, name, groups };
}

export const catalog: CatalogCategory[] = [
  category("Одежда и обувь", [
    { title: "Женщинам", links: ["Блузы и рубашки", "Боди", "Брюки", "Верхняя одежда", "Джинсы"] },
    { title: "Мужчинам", links: ["Брюки", "Верхняя одежда", "Водолазки", "Джемперы и свитеры", "Куртки"] },
    { title: "Обувь", links: ["Женская обувь", "Мужская обувь", "Для девочек", "Для мальчиков", "Для малышей"] },
    { title: "Аксессуары", links: ["Сумки и рюкзаки", "Кошельки", "Часы", "Очки", "Бижутерия"] },
  ]),
  category("Дом", [
    { title: "Текстиль", links: ["Постельное бельё", "Полотенца", "Шторы", "Пледы"] },
    { title: "Кухня", links: ["Посуда", "Хранение", "Ножи", "Термосы"] },
    { title: "Уют", links: ["Светильники", "Декор", "Ароматы", "Ковры"] },
  ]),
  category("Электроника", [
    { title: "Смартфоны", links: ["Смартфоны", "Чехлы", "Зарядки", "Стекло"] },
    { title: "Звук", links: ["Наушники", "Колонки", "Микрофоны"] },
    { title: "Компьютеры", links: ["Ноутбуки", "Мониторы", "Клавиатуры", "Мыши"] },
  ]),
  category("Бытовая техника", [
    { title: "Кухня", links: ["Аэрогрили", "Чайники", "Блендеры", "Мультиварки"] },
    { title: "Дом", links: ["Пылесосы", "Утюги", "Обогреватели"] },
    { title: "Климат", links: ["Вентиляторы", "Увлажнители", "Очистители"] },
  ]),
  category("Красота", [
    { title: "Уход", links: ["Кремы", "Сыворотки", "Маски"] },
    { title: "Волосы", links: ["Шампуни", "Машинки для стрижки", "Фены"] },
    { title: "Макияж", links: ["Помады", "Тушь", "Пудры"] },
  ]),
  category("Детские товары", [
    { title: "Одежда", links: ["Для девочек", "Для мальчиков", "Для малышей"] },
    { title: "Игрушки", links: ["Конструкторы", "Мягкие игрушки", "Настольные игры"] },
    { title: "Учёба", links: ["Рюкзаки", "Пеналы", "Канцелярия"] },
  ]),
  category("Строительство и ремонт", [
    { title: "Отделка", links: ["Рейки", "Панели", "Краска", "Плинтусы"] },
    { title: "Инструмент", links: ["Дрели", "Шуруповёрты", "Уровни"] },
    { title: "Свет", links: ["Точечные светильники", "Ленты", "Лампы"] },
  ]),
  category("Цветы и букеты", [
    { title: "Букеты", links: ["Розы", "Тюльпаны", "Сборные"] },
    { title: "Комнатные", links: ["Фикусы", "Орхидеи", "Суккуленты"] },
  ]),
  category("Аптека", [
    { title: "Витамины", links: ["Витамин C", "Витамин D", "Омега-3"] },
    { title: "Уход", links: ["Пластыри", "Бинты", "Антисептики"] },
  ]),
  category("Для школы и офиса", [
    { title: "Школа", links: ["Тетради", "Рюкзаки", "Пеналы"] },
    { title: "Офис", links: ["Бумага", "Папки", "Степлеры"] },
  ]),
  category("Дача и сад", [
    { title: "Сад", links: ["Семена", "Грунт", "Лейки"] },
    { title: "Отдых", links: ["Мангалы", "Шезлонги", "Гамаки"] },
  ]),
  category("Мебель", [
    { title: "Хранение", links: ["Шкафы", "Комоды", "Полки"] },
    { title: "Гостиная", links: ["Диваны", "Кресла", "Столы"] },
    { title: "Спальня", links: ["Кровати", "Матрасы", "Тумбы"] },
  ]),
  category("Бытовая химия", [
    { title: "Уборка", links: ["Средства для пола", "Для стёкол", "Губки"] },
    { title: "Стирка", links: ["Порошки", "Гели", "Кондиционеры"] },
  ]),
  category("Спорт и отдых", [
    { title: "Тренировки", links: ["Гантели", "Коврики", "Скакалки"] },
    { title: "Туризм", links: ["Рюкзаки", "Термосы", "Фонари"] },
  ]),
  category("Хобби и творчество", [
    { title: "Рисование", links: ["Краски", "Кисти", "Холсты"] },
    { title: "Рукоделие", links: ["Пряжа", "Нитки", "Фурнитура"] },
  ]),
  category("Автотовары", [
    { title: "Салон", links: ["Чехлы", "Ароматизаторы", "Органайзеры"] },
    { title: "Уход", links: ["Шампуни", "Скребки", "Губки"] },
  ]),
  category("Книги", [
    { title: "Художественные", links: ["Романы", "Поэзия", "Детективы"] },
    { title: "Деловые", links: ["Учёба", "Саморазвитие", "Бизнес"] },
  ]),
  category("Зоотовары", [
    { title: "Кошки", links: ["Корм", "Наполнители", "Игрушки"] },
    { title: "Собаки", links: ["Корм", "Поводки", "Лежаки"] },
  ]),
  category("Досуг и развлечения", [
    { title: "Игры", links: ["Настольные", "Пазлы", "Карты"] },
    { title: "Музыка", links: ["Винил", "Струны", "Медиаторы"] },
  ]),
  category("Продукты питания", [
    { title: "Бакалея", links: ["Чай", "Кофе", "Крупы"] },
    { title: "Сладости", links: ["Шоколад", "Печенье", "Мёд"] },
  ]),
  category("Ювелирные украшения", [
    { title: "Серебро", links: ["Подвески", "Серьги", "Кольца"] },
    { title: "Бижутерия", links: ["Браслеты", "Цепи", "Броши"] },
  ]),
  category("Гигиена", [
    { title: "Ежедневный уход", links: ["Мыло", "Гели", "Дезодоранты"] },
    { title: "Полость рта", links: ["Щётки", "Пасты", "Ополаскиватели"] },
  ]),
  category("Товары для взрослых", [
    { title: "Бельё", links: ["Комплекты", "Халаты"] },
    { title: "Аксессуары", links: ["Маски", "Свечи"] },
  ]),
  category("Оборудование", [
    { title: "Склад", links: ["Стеллажи", "Тележки", "Контейнеры"] },
    { title: "Мастерская", links: ["Верстаки", "Ящики", "Лампы"] },
  ]),
  category("Маркет для бизнеса", [
    { title: "Закупки", links: ["Канцелярия оптом", "Упаковка", "Расходники"] },
    { title: "Офис", links: ["Мебель", "Техника", "Кулер"] },
  ]),
  category("Сделано в России", [
    { title: "Одежда", links: ["Футболки", "Худи", "Шапки"] },
    { title: "Дом", links: ["Керамика", "Текстиль", "Дерево"] },
  ]),
  category("Журнал Маркета", [
    { title: "Обзоры", links: ["Техника", "Дом", "Красота"] },
    { title: "Подборки", links: ["Подарки", "Дача", "Школа"] },
  ]),
];

export const banners: Banner[] = [
  {
    id: "delivery",
    kicker: "Сегодня",
    title: "Курьер приедет, когда удобно",
    text: "Выберите час, и заказ дождётся у двери.",
    cta: "Смотреть доставку",
    query: "Дом",
    background: "linear-gradient(135deg, #1c1b1a 0%, #3a342c 55%, #6b5a45 100%)",
    foreground: "#ffffff",
  },
  {
    id: "home",
    kicker: "Для дома",
    title: "Свет, текстиль и хранение",
    text: "Собрали спокойные вещи для комнаты.",
    cta: "Открыть подборку",
    query: "Мебель",
    background: "linear-gradient(160deg, #f3c7b0 0%, #f7e2d4 45%, #fff6ef 100%)",
    foreground: "#191817",
  },
  {
    id: "week",
    kicker: "Неделя",
    title: "Короткие цены на технику",
    text: "Наушники, грили и мелкие гаджеты.",
    cta: "К технике",
    query: "Электроника",
    background: "linear-gradient(145deg, #ffdd00 0%, #ffe978 40%, #fff4b0 100%)",
    foreground: "#191817",
  },
  {
    id: "care",
    kicker: "Уход",
    title: "Красота без лишнего",
    text: "Базовый уход за волосами и кожей.",
    cta: "Смотреть уход",
    query: "Красота",
    background: "linear-gradient(150deg, #d9efe4 0%, #f4fbf7 50%, #ffffff 100%)",
    foreground: "#191817",
  },
];

export const products: Product[] = [
  {
    id: "phone-case",
    title: "Чехол и смартфон 256 ГБ, чёрный, две SIM",
    price: 89990,
    pay: true,
    category: "Электроника",
    kind: "phone",
    hues: ["#6ea8ff", "#2d3a4a", "#d7dde6", "#f2c14e"],
  },
  {
    id: "tshirt",
    title: "Футболка оверсайз с длинным рукавом",
    price: 3476,
    pay: false,
    abroad: true,
    category: "Одежда и обувь",
    kind: "shirt",
    hues: ["#2a2a2a", "#6b6b6b", "#c9b8a6", "#1f3b73"],
  },
  {
    id: "wardrobe",
    title: "Шкаф распашной четырёхдверный, бежевый, 200 см",
    price: 15279,
    pay: true,
    category: "Мебель",
    kind: "cabinet",
    hues: ["#e7e1d8", "#c8beb2", "#f4f1ec", "#8d847a"],
  },
  {
    id: "watch",
    title: "Наручные часы с металлическим браслетом",
    price: 2916,
    pay: false,
    abroad: true,
    category: "Одежда и обувь",
    kind: "watch",
    hues: ["#1a1a1a", "#c6a15b", "#4a4a4a", "#efe7d6"],
  },
  {
    id: "air",
    title: "Беспроводные наушники, белые, без шумоподавления",
    price: 14634,
    pay: true,
    category: "Электроника",
    kind: "headphones",
    hues: ["#f5f5f5", "#d9d9d9", "#b7c4ce", "#222222"],
  },
  {
    id: "grill",
    title: "Аэрогриль 4 литра с окном на крышке",
    price: 3662,
    pay: true,
    category: "Бытовая техника",
    kind: "appliance",
    hues: ["#f2f2f2", "#ffdd00", "#3d3c3a", "#d7ebe3"],
  },
  {
    id: "swim",
    title: "Купальник слитный, глубокий синий",
    price: 2083,
    pay: false,
    abroad: true,
    category: "Одежда и обувь",
    kind: "swim",
    hues: ["#143a73", "#1d4e8f", "#0e223f", "#d5e4f5"],
  },
  {
    id: "pendant",
    title: "Подвеска серебро 925 пробы",
    price: 2335,
    pay: false,
    category: "Ювелирные украшения",
    kind: "pendant",
    hues: ["#f7f7f7", "#e6e6e6", "#cfcfcf", "#f3e2c4"],
  },
  {
    id: "trimmer",
    title: "Машинка для стрижки волос, чёрная",
    price: 1338,
    pay: true,
    category: "Красота",
    kind: "trimmer",
    hues: ["#1b1b1b", "#3a3a3a", "#c45b4a", "#ececec"],
  },
  {
    id: "panel",
    title: "Реечная стеновая панель, дуб, 278 см",
    price: 3346,
    pay: true,
    category: "Строительство и ремонт",
    kind: "panel",
    hues: ["#c4a574", "#a88858", "#e6d3b0", "#6d5436"],
  },
  {
    id: "kettle",
    title: "Чайник электрический 1,7 л, матовый белый",
    price: 1890,
    pay: true,
    category: "Бытовая техника",
    kind: "appliance",
    hues: ["#ffffff", "#eceae6", "#ffdd00", "#b9c7d6"],
  },
  {
    id: "sofa",
    title: "Диван прямой тканевый, серый, 220 см",
    price: 42990,
    pay: true,
    category: "Мебель",
    kind: "cabinet",
    hues: ["#d5d2cc", "#bfbbb4", "#8e8a84", "#f6f4f1"],
  },
  {
    id: "serum",
    title: "Сыворотка для лица с ниацинамидом, 30 мл",
    price: 890,
    pay: false,
    category: "Красота",
    kind: "pendant",
    hues: ["#f7e7ef", "#e7b7c8", "#fff", "#f3d5c4"],
  },
  {
    id: "tea",
    title: "Чай чёрный листовой, жестяная банка 100 г",
    price: 420,
    pay: true,
    category: "Продукты питания",
    kind: "appliance",
    hues: ["#6b2b22", "#c45c38", "#f0d7a8", "#2b211c"],
  },
  {
    id: "book",
    title: "Книга «Как выбрать первую квартиру»",
    price: 690,
    pay: false,
    category: "Книги",
    kind: "panel",
    hues: ["#f4efe6", "#e23b2f", "#1f1f1f", "#f7d36a"],
  },
  {
    id: "toy",
    title: "Конструктор городской, 520 деталей",
    price: 2590,
    pay: true,
    category: "Детские товары",
    kind: "panel",
    hues: ["#ffdd00", "#3d7edb", "#e23b2f", "#f5f3f1"],
  },
  {
    id: "lamp",
    title: "Торшер напольный с тканевым абажуром",
    price: 5120,
    pay: true,
    category: "Дом",
    kind: "cabinet",
    hues: ["#f6f1e8", "#e7d7be", "#c2a57a", "#2f2a26"],
  },
  {
    id: "mini-phone",
    title: "Мини-телефон кнопочный, чёрный",
    price: 1669,
    pay: true,
    abroad: true,
    category: "Электроника",
    kind: "phone",
    hues: ["#111111", "#2c2c2c", "#d0d0d0", "#ffdd00"],
  },
];

export const footerColumns: { title: string; links: string[] }[] = [
  {
    title: "Категории",
    links: [
      "Досуг и развлечения",
      "Мебель",
      "Бытовая техника",
      "Гигиена",
      "Электроника",
      "Одежда и обувь",
      "Товары для дома",
      "Аптека",
      "Красота и уход",
      "Хобби и творчество",
      "Дача и сад",
      "Книги",
      "Товары для школы и офиса",
      "Спортивные товары",
      "Товары для животных",
      "Строительство и ремонт",
      "Детские товары",
      "Ювелирные украшения",
    ],
  },
  {
    title: "Покупателям",
    links: [
      "Как выбрать товар",
      "Оплата и доставка",
      "Покупайте как юрлицо",
      "О сервисе",
      "Возвраты",
      "Журнал Маркета",
      "Вишлисты",
    ],
  },
  {
    title: "Сотрудничество",
    links: [
      "Новости компании",
      "Реферальная программа",
      "Производителям",
      "Пункт выдачи заказов",
      "Маркет нанимает",
    ],
  },
  {
    title: "Продавцам",
    links: [
      "Личный кабинет продавца",
      "Продавайте на Маркете",
      "Документация для партнёров",
      "Сайт для партнёров",
    ],
  },
];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("ru-RU").format(value);
}
