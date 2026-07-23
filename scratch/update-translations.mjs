// One-off: Ohu Palace rebrand — translations content update (rooms, services, slides, meta)
import fs from "fs/promises";
import path from "path";

const DIR = path.resolve(process.cwd(), "new-translations");

/** Deep-walk all string values and apply the Palace rename. */
function renameDeep(node) {
  if (typeof node === "string") {
    return node
      .replace(/Ohuda\b/g, "Ohu Palace mehmonxonasida")
      .replace(/Ohuga\b/g, "Ohu Palace mehmonxonasiga")
      .replace(/Ohu Hotel/g, "Ohu Palace Hotel")
      .replace(/\bOHU\b(?!\s+PALACE)/g, "OHU PALACE")
      .replace(/\bOhu\b(?!\s+(?:Palace|Hotel))/g, "Ohu Palace");
  }
  if (Array.isArray(node)) return node.map(renameDeep);
  if (node && typeof node === "object") {
    for (const k of Object.keys(node)) node[k] = renameDeep(node[k]);
  }
  return node;
}

const slides = {
  en: {
    "ohu-hotel": { subtitle: "Welcome to Ohu Palace", title: "A Place to Feel at Home" },
    pool: { subtitle: "Relax and Unwind", title: "Pool and Sauna" },
    spa: { subtitle: "Harmony of Body and Soul", title: "Sauna and Relaxation" },
    breakfast: { subtitle: "A Great Start", title: "Buffet Breakfast" },
    room: { subtitle: "Rest and Comfort", title: "Cozy Rooms" },
  },
  ru: {
    "ohu-hotel": { subtitle: "Добро пожаловать в Ohu Palace", title: "Место, где вам рады" },
    pool: { subtitle: "Отдых и расслабление", title: "Бассейн и сауна" },
    spa: { subtitle: "Гармония тела и души", title: "Сауна и релаксация" },
    breakfast: { subtitle: "Отличное начало дня", title: "Завтрак «шведский стол»" },
    room: { subtitle: "Отдых и комфорт", title: "Уютные номера" },
  },
  uz: {
    "ohu-hotel": { subtitle: "Ohu Palace mehmonxonasiga xush kelibsiz", title: "O'zingizni uyingizdek his eting" },
    pool: { subtitle: "Dam olish va orom", title: "Basseyn va sauna" },
    spa: { subtitle: "Tana va ruh uyg'unligi", title: "Sauna va tiklanish" },
    breakfast: { subtitle: "Kunning ajoyib boshlanishi", title: "Shved stoli nonushtasi" },
    room: { subtitle: "Orom va qulaylik", title: "Shinam xonalar" },
  },
};

const generalServices = {
  en: {
    subtitle: "Ohu Palace Hotel offers a wide range of services to make your stay as comfortable and enjoyable as possible",
    poolSaunaTitle: "Pool & Sauna",
    poolSaunaDesc: "Relax and recharge! The spacious pool with clean water at a comfortable temperature is perfect for both leisure and active swimming. The sauna helps relieve tension, improve well-being and restore your energy. Feel the harmony of body and soul in a cosy atmosphere! Open daily from 10:00 to 22:00.",
    breakfastTitle: "Buffet Breakfast",
    breakfastDesc: "Mornings at Ohu Palace Hotel begin with a buffet breakfast — the perfect start to your day! You will find a variety of fresh fruit, fragrant pastries, delicious cheeses and cold cuts, as well as hot dishes for every taste. Enjoy breakfast in a cosy atmosphere and recharge for the whole day!",
    fruitTitle: "Fruit Assortment",
    fruitDesc: "A burst of fruit flavour: freshness, natural sweetness and health in every slice. A bright palette of seasonal fruit picked for your enjoyment — tropical magic on one plate, enjoy the taste of summer!",
    dinnerTitle: "Set-Menu Dinner",
    dinnerDesc: "Enjoy a delicious dinner from a specially designed set menu. One first course is included in your room rate free of charge. Dinner is served daily from 18:00 to 21:00. To ensure the best service, please place your order in advance — our chefs will prepare your dishes from fresh ingredients especially for your arrival.",
    transferTitle: "Airport Transfer",
    transferDesc: "Make your journey as comfortable as possible with our airport transfer service. Our driver will meet you at the agreed time and take you safely to the hotel or airport in a comfortable car. Please book your transfer at least 24 hours in advance, stating the date and time of arrival or departure, flight number, number of guests and a contact phone number. Please check the price when booking or with the front desk.",
    reception24Title: "24/7 Front Desk",
    reception24Desc: "Our front desk is at your service around the clock — check in, get assistance or make a request at any time of day.",
    conciergeTitle: "Concierge Services",
    conciergeDesc: "Our concierge team will help with excursion bookings, transport and any request during your stay.",
    wifiDesc: "Free high-speed Wi-Fi is available throughout the hotel. You can use the internet both in your room and in all public areas.",
    parkingDesc: "Free, secure parking is provided for hotel guests. Parking spaces are located next to the hotel entrance, are available around the clock and suit both cars and minibuses.",
  },
  ru: {
    subtitle: "Ohu Palace Hotel предоставляет широкий спектр услуг, чтобы ваше пребывание было максимально комфортным и приятным",
    poolSaunaTitle: "Бассейн и сауна",
    poolSaunaDesc: "Расслабьтесь и зарядитесь энергией! Просторный бассейн с чистой водой и комфортной температурой идеально подходит для отдыха и активного плавания. Сауна поможет снять напряжение, улучшить самочувствие и восстановить силы. Ощутите гармонию тела и души в уютной атмосфере! Время работы с 10:00 до 22:00.",
    breakfastTitle: "Завтрак «Шведский стол»",
    breakfastDesc: "Утро в Ohu Palace Hotel начинается со шведского стола, который станет идеальным стартом вашего дня! На нашем завтраке вы найдете разнообразие свежих фруктов, ароматной выпечки, вкуснейших сыров и колбас, а также горячие блюда на любой вкус. Насладитесь завтраком в уютной атмосфере и зарядитесь энергией на весь день!",
    fruitTitle: "Фруктовое ассорти",
    fruitDesc: "Фруктовый взрыв вкуса: свежесть, натуральная сладость и здоровье в каждой дольке. Яркая палитра вкусов: сезонные фрукты, собранные для вашего удовольствия. Тропическая магия в одной тарелке — наслаждайтесь вкусом лета!",
    dinnerTitle: "Ужин по сет-меню",
    dinnerDesc: "Насладитесь вкусным ужином по специально разработанному сет-меню. В стоимость проживания входит одно первое блюдо бесплатно. Ужин сервируется ежедневно с 18:00 до 21:00. Для обеспечения высокого качества обслуживания просим оформлять заказ заранее — наши повара приготовят блюда из свежих ингредиентов специально к вашему приходу.",
    transferTitle: "Трансфер от/до аэропорта",
    transferDesc: "Сделайте свое путешествие максимально комфортным с услугой трансфера от/до аэропорта. Наш водитель встретит вас в назначенное время и безопасно доставит в отель или аэропорт на комфортабельном автомобиле. Рекомендуем бронировать трансфер не менее чем за 24 часа, указав дату и время прибытия или вылета, номер рейса, количество гостей и контактный номер телефона. Стоимость услуги уточняйте при бронировании или у службы приема и размещения.",
    reception24Title: "Круглосуточная стойка регистрации",
    reception24Desc: "Стойка регистрации работает круглосуточно — заселение, помощь и любые запросы в любое время суток.",
    conciergeTitle: "Услуги консьержа",
    conciergeDesc: "Наша служба консьержей поможет с бронированием экскурсий, транспортом и любыми запросами во время вашего пребывания.",
    wifiDesc: "На территории всего отеля доступен бесплатный высокоскоростной Wi-Fi. Вы можете пользоваться интернетом как в номерах, так и в зонах общего пользования.",
    parkingDesc: "Для удобства гостей отеля предоставляется бесплатная и охраняемая парковка. Парковочные места расположены рядом с входом в отель, доступны круглосуточно и подходят как для легковых автомобилей, так и для микроавтобусов.",
  },
  uz: {
    subtitle: "Ohu Palace Hotel istiqomatingiz imkon qadar qulay va yoqimli bo'lishi uchun keng ko'lamli xizmatlarni taklif etadi",
    poolSaunaTitle: "Basseyn va sauna",
    poolSaunaDesc: "Dam oling va quvvat oling! Toza suvli va qulay haroratli keng basseyn dam olish va faol suzish uchun juda mos. Sauna zo'riqishni yozish, o'zingizni yaxshi his qilish va kuchni tiklashga yordam beradi. Shinam muhitda tana va ruh uyg'unligini his eting! Ish vaqti 10:00 dan 22:00 gacha.",
    breakfastTitle: "Shved stoli nonushtasi",
    breakfastDesc: "Ohu Palace Hotelda tong shved stoli bilan boshlanadi — bu kuningizning ideal boshlanishi! Nonushtamizda yangi mevalar, xushbo'y pishiriqlar, mazali pishloq va kolbasalar, shuningdek har qanday didga mos issiq taomlarni topasiz. Shinam muhitda nonushtadan bahramand bo'ling va butun kunga quvvat oling!",
    fruitTitle: "Mevalar assortimenti",
    fruitDesc: "Mevali ta'm portlashi: har bir bo'lakda tetiklik, tabiiy shirinlik va salomatlik. Yorqin ta'mlar palitrasi: sizning rohatingiz uchun terilgan mavsumiy mevalar. Bir laganda tropik sehr — yoz ta'midan bahramand bo'ling!",
    dinnerTitle: "Set-menyu bo'yicha kechki ovqat",
    dinnerDesc: "Maxsus ishlab chiqilgan set-menyu bo'yicha mazali kechki ovqatdan bahramand bo'ling. Istiqomat narxiga bitta birinchi taom bepul kiritilgan. Kechki ovqat har kuni 18:00 dan 21:00 gacha beriladi. Yuqori sifatli xizmatni ta'minlash uchun buyurtmani oldindan rasmiylashtirishingizni so'raymiz — oshpazlarimiz taomlarni aynan siz kelishingizga yangi masalliqlardan tayyorlaydi.",
    transferTitle: "Aeroport transferi",
    transferDesc: "Aeroportga/aeroportdan transfer xizmati bilan sayohatingizni imkon qadar qulay qiling. Haydovchimiz sizni belgilangan vaqtda kutib oladi va qulay avtomobilda mehmonxonaga yoki aeroportga xavfsiz yetkazadi. Transferni kamida 24 soat oldin, kelish yoki uchish sanasi va vaqti, reys raqami, mehmonlar soni va aloqa telefon raqamini ko'rsatgan holda band qilishingizni tavsiya etamiz. Xizmat narxini bron qilishda yoki qabul xizmatidan aniqlang.",
    reception24Title: "Kunu tun qabul xizmati",
    reception24Desc: "Qabul stoli kechayu kunduz xizmatingizda — istalgan vaqtda ro'yxatdan o'ting, yordam oling yoki so'rov qoldiring.",
    conciergeTitle: "Konsyerj xizmatlari",
    conciergeDesc: "Konsyerj xizmatimiz ekskursiyalarni bron qilish, transport va istiqomatingiz davomidagi har qanday so'rovlarda yordam beradi.",
    wifiDesc: "Mehmonxonaning butun hududida bepul yuqori tezlikdagi Wi-Fi mavjud. Internetdan xonalarda ham, umumiy foydalanish zonalarida ham foydalanishingiz mumkin.",
    parkingDesc: "Mehmonxona mehmonlari uchun bepul va qo'riqlanadigan avtoturargoh taqdim etiladi. To'xtash joylari mehmonxona kirish eshigi yonida joylashgan bo'lib, kechayu kunduz ochiq hamda yengil avtomobillar va mikroavtobuslar uchun mos.",
  },
};

const roomsSubtitle = {
  en: "Every room at Ohu Palace Hotel is thought out to the smallest detail to meet the needs of even the most discerning guests.",
  ru: "Каждый номер в Ohu Palace Hotel продуман до мелочей, чтобы удовлетворить потребности даже самых взыскательных гостей.",
  uz: "Ohu Palace Hoteldagi har bir xona eng talabchan mehmonlar ehtiyojini qondirish uchun mayda-chuydasigacha o'ylab chiqilgan.",
};

const roomDetails = {
  en: {
    "standard-single": {
      title: "Standard Single Room",
      description: "An ideal choice for solo travellers or business guests. This comfortable, functional room is equipped with everything you need for a pleasant stay: a cosy single bed, a work area, a flat-screen TV, free Wi-Fi and a minibar. The snug interior and well-planned space ensure a restful stay.",
      size: "1 single bed",
      capacity: "1 Guest",
    },
    "standard-twin": {
      title: "Standard Twin Room",
      description: "A spacious, light-filled room that is perfect for friends or colleagues travelling together. It features two comfortable single beds, a work desk, modern appliances and every essential amenity. Elegant design and a cosy atmosphere create a comfortable setting for your stay.",
      size: "2 single beds",
      capacity: "2 Guests",
    },
    "standard-triple": {
      title: "Standard Triple Room",
      description: "A roomy option for small groups or families. The room offers three single beds along with all the appliances and amenities you need for a comfortable stay. The interior is finished in calm tones to help you relax after a busy day.",
      size: "3 single beds",
      capacity: "3 Guests",
    },
    "deluxe-triple": {
      title: "Deluxe Triple Room",
      description: "This room offers an elevated level of comfort and elegance. The spacious room comes with three single beds or one large bed plus a single bed, a soft seating area and modern appliances. Guests enjoy extra privileges including bathrobes, slippers and premium toiletries.",
      size: "3 single beds or 1 double + 1 single",
      capacity: "3 Guests",
    },
    lux: {
      title: "Suite",
      description: "The Suite is the embodiment of refinement and luxury. The spacious apartment includes a separate bedroom with a large bed and a cosy living area. Elegant interiors, soft furniture, a work desk and modern equipment create an atmosphere of comfort and prestige. Extra amenities such as a coffee machine, upgraded toiletries and enhanced service make a stay in the Suite truly unforgettable.",
      size: "1 king bed",
      capacity: "2 Guests",
    },
  },
  ru: {
    "standard-single": {
      title: "Стандартный одноместный номер",
      description: "Идеальный выбор для индивидуальных путешественников или деловых гостей. Комфортный и функциональный номер оснащен всем необходимым для приятного проживания: удобной односпальной кроватью, рабочей зоной, телевизором с плоским экраном, бесплатным Wi-Fi и мини-баром. Уютный интерьер и продуманное пространство обеспечат полноценный отдых.",
      size: "1 односпальная кровать",
      capacity: "1 гость",
    },
    "standard-twin": {
      title: "Стандартный номер с 2 отдельными кроватями",
      description: "Просторный и светлый номер идеально подходит для друзей или коллег, путешествующих вместе. В номере расположены две удобные односпальные кровати, рабочий стол, современная техника и все необходимые удобства. Элегантный дизайн и уютная атмосфера создадут комфортную обстановку для вашего пребывания.",
      size: "2 односпальные кровати",
      capacity: "2 гостя",
    },
    "standard-triple": {
      title: "Стандартный трехместный номер",
      description: "Просторный вариант для небольших групп или семей. В номере предусмотрены три односпальные кровати, а также вся необходимая техника и удобства для комфортного пребывания. Интерьер выполнен в спокойных тонах, что способствует расслаблению после насыщенного дня.",
      size: "3 односпальные кровати",
      capacity: "3 гостя",
    },
    "deluxe-triple": {
      title: "Делюкс трехместный номер",
      description: "Этот номер предлагает повышенный уровень комфорта и элегантности. Просторный номер оснащен тремя односпальными кроватями или одной большой и одной односпальной кроватью, мягкой зоной для отдыха и современной техникой. Гостям предоставляются дополнительные привилегии, включая халаты, тапочки и косметические принадлежности премиум-класса.",
      size: "3 кровати или 1 большая + 1 односпальная",
      capacity: "3 гостя",
    },
    lux: {
      title: "Люкс",
      description: "Люкс — это воплощение изысканности и роскоши. Просторные апартаменты включают отдельную спальню с большой кроватью и уютную гостиную зону. Элегантный интерьер, мягкая мебель, рабочий стол и современное оборудование создают атмосферу уюта и престижа. Дополнительные удобства, такие как кофемашина, улучшенные косметические принадлежности и расширенное обслуживание, делают проживание в люксе по-настоящему незабываемым.",
      size: "1 большая кровать",
      capacity: "2 гостя",
    },
  },
  uz: {
    "standard-single": {
      title: "Standart bir kishilik xona",
      description: "Yakka sayohatchilar va ish safaridagi mehmonlar uchun ideal tanlov. Qulay va funksional xona yoqimli istiqomat uchun barcha zarur narsalar bilan jihozlangan: qulay bir kishilik karavot, ish zonasi, tekis ekranli televizor, bepul Wi-Fi va mini-bar. Shinam interyer va puxta o'ylangan makon to'laqonli dam olishni ta'minlaydi.",
      size: "1 ta bir kishilik karavot",
      capacity: "1 mehmon",
    },
    "standard-twin": {
      title: "Ikki alohida karavotli standart xona",
      description: "Keng va yorug' xona birga sayohat qilayotgan do'stlar yoki hamkasblar uchun juda mos keladi. Xonada ikkita qulay bir kishilik karavot, ish stoli, zamonaviy texnika va barcha zarur qulayliklar mavjud. Nafis dizayn va shinam muhit istiqomatingiz uchun qulay sharoit yaratadi.",
      size: "2 ta bir kishilik karavot",
      capacity: "2 mehmon",
    },
    "standard-triple": {
      title: "Standart uch kishilik xona",
      description: "Kichik guruhlar yoki oilalar uchun keng variant. Xonada uchta bir kishilik karavot hamda qulay istiqomat uchun barcha zarur texnika va qulayliklar mavjud. Interyer tinch ranglarda bo'lib, gavjum kundan so'ng dam olishga yordam beradi.",
      size: "3 ta bir kishilik karavot",
      capacity: "3 mehmon",
    },
    "deluxe-triple": {
      title: "Delyuks uch kishilik xona",
      description: "Ushbu xona yuqori darajadagi qulaylik va nafislikni taklif etadi. Keng xona uchta bir kishilik karavot yoki bitta katta va bitta bir kishilik karavot, yumshoq dam olish zonasi va zamonaviy texnika bilan jihozlangan. Mehmonlarga xalat, shippak va premium darajadagi kosmetika buyumlari kabi qo'shimcha imtiyozlar taqdim etiladi.",
      size: "3 karavot yoki 1 katta + 1 kichik",
      capacity: "3 mehmon",
    },
    lux: {
      title: "Lyuks",
      description: "Lyuks — nafislik va hashamat timsoli. Keng xonadon katta karavotli alohida yotoqxona va shinam mehmonxona zonasini o'z ichiga oladi. Nafis interyer, yumshoq mebel, ish stoli va zamonaviy jihozlar qulaylik va obro' muhitini yaratadi. Kofe mashinasi, yaxshilangan kosmetika buyumlari va kengaytirilgan xizmat kabi qo'shimcha qulayliklar lyuksda istiqomatni chinakam unutilmas qiladi.",
      size: "1 ta katta karavot",
      capacity: "2 mehmon",
    },
  },
};

const meta = {
  en: {
    spaTitle: "Pool & Sauna — Ohu Palace Hotel Fergana",
    spaDesc: "Relax and recharge in the spacious pool and sauna at Ohu Palace Hotel Fergana. Open daily from 10:00 to 22:00.",
    servicesDesc: "Discover the services of Ohu Palace Hotel Fergana: pool and sauna, buffet breakfast, set-menu dinner, airport transfer, free Wi-Fi and secure parking.",
    roomsDesc: "Explore the rooms and suites of Ohu Palace Hotel Fergana — from cosy standard rooms to the elegant Suite. Modern amenities, free Wi-Fi and thoughtful design.",
  },
  ru: {
    spaTitle: "Бассейн и сауна — Ohu Palace Hotel Fergana",
    spaDesc: "Расслабьтесь и восстановите силы в просторном бассейне и сауне Ohu Palace Hotel. Ежедневно с 10:00 до 22:00.",
    servicesDesc: "Услуги Ohu Palace Hotel: бассейн и сауна, завтрак «шведский стол», ужин по сет-меню, трансфер из аэропорта, бесплатный Wi-Fi и охраняемая парковка.",
    roomsDesc: "Номера Ohu Palace Hotel — от уютных стандартных номеров до элегантного люкса. Современные удобства, бесплатный Wi-Fi и продуманный дизайн.",
  },
  uz: {
    spaTitle: "Basseyn va sauna — Ohu Palace Hotel Fergana",
    spaDesc: "Ohu Palace Hotelning keng basseyni va saunasida dam oling va kuch to'plang. Har kuni 10:00 dan 22:00 gacha.",
    servicesDesc: "Ohu Palace Hotel xizmatlari: basseyn va sauna, shved stoli nonushtasi, set-menyu kechki ovqati, aeroport transferi, bepul Wi-Fi va qo'riqlanadigan avtoturargoh.",
    roomsDesc: "Ohu Palace Hotel xonalari — shinam standart xonalardan tortib nafis lyuksgacha. Zamonaviy qulayliklar, bepul Wi-Fi va puxta o'ylangan dizayn.",
  },
};

const servicesSpaCard = {
  en: {
    title: "Pool & Sauna",
    description: "Relax and recharge in our spacious pool with clean, comfortably warm water, then unwind in the sauna. Open daily from 10:00 to 22:00.",
    linkText: "Relax & Recharge →",
  },
  ru: {
    title: "Бассейн и сауна",
    description: "Расслабьтесь в просторном бассейне с чистой водой комфортной температуры и восстановите силы в сауне. Ежедневно с 10:00 до 22:00.",
    linkText: "Отдых и релакс →",
  },
  uz: {
    title: "Basseyn va sauna",
    description: "Toza va qulay haroratli suvga ega keng basseynda dam oling, saunada kuch to'plang. Har kuni 10:00 dan 22:00 gacha.",
    linkText: "Dam oling →",
  },
};

for (const locale of ["en", "ru", "uz"]) {
  const file = path.join(DIR, `${locale}.json`);
  const data = JSON.parse(await fs.readFile(file, "utf8"));

  // 1. Palace rename across every string
  renameDeep(data);

  // 2. Swiper slides
  data.ImageBanner.slides = slides[locale];

  // 3. Services page content
  Object.assign(data.GeneralServices, generalServices[locale]);
  delete data.GeneralServices.billiardTitle;
  delete data.GeneralServices.billiardDesc;

  // 4. Rooms
  data.RoomsPage.subtitle = roomsSubtitle[locale];
  data.RoomsPage.details = roomDetails[locale];

  // 5. Meta
  Object.assign(data.Meta, meta[locale]);

  // 6. Home services spa card
  if (data.Services?.items?.spa) data.Services.items.spa = servicesSpaCard[locale];

  await fs.writeFile(file, JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log(`Updated ${locale}.json`);
}
