export const hotelCoordinates = { latitude: 42.933929, longitude: 74.653311 };

export const hotel = {
  name: "Archa Apart Hotel",
  city: "Бишкек",
  street: "ул. Линейная, 107/1",
  phone: "+996 556 529 090",
  whatsapp: "https://wa.me/996556529090",
  map: "https://2gis.kg/bishkek/firm/70000001118204069",
  booking: "https://www.booking.com/hotel/kg/archa-apart-bishkek.ru.html",
  instagram: "https://www.instagram.com/archa_apart_hotel/",
  description: "Гостиница Archa Apart Hotel в Бишкеке: апартаменты и номера с собственной кухней. Завтрак, семейные номера, Wi-Fi и парковка. Узнайте цены и забронируйте напрямую.",
};

export const hotelMaps = [
  { name: "2ГИС", href: hotel.map },
  { name: "Google Maps", href: "https://maps.app.goo.gl/k4ggWJqkury5FwEy9" },
  { name: "Яндекс Карты", href: "https://yandex.com/maps/-/CXvqiR0t" },
];

export const rooms = [
  {
    slug: "one-bedroom",
    name: "Апартаменты с одной спальней",
    summary: "Кухня · Гостиная · Спальня",
    seoDescription: "Апартаменты с отдельной спальней, гостиной и кухней в Бишкеке. Archa Apart Hotel, Линейная, 107/1. Посмотрите фото и уточните свободные даты напрямую у отеля.",
    description: "Апартаменты с отдельной спальней, гостиной и оборудованной кухней. Можно приготовить еду и провести вечер в гостиной, пока в спальне отдыхают.",
    image: "/images/hero-livingroom.webp",
    imageAlt: "Гостиная апартаментов с жёлтым диваном и обеденным столом",
  },
  {
    slug: "family",
    name: "Семейный номер",
    summary: "Для поездки с детьми",
    seoDescription: "Семейный номер в Бишкеке: двуспальная и двухъярусная кровати, кухня и гостиная. В Archa Apart Hotel есть детская площадка. Фото и запрос бронирования.",
    description: "Семейный номер в Бишкеке с двуспальной и двухъярусной кроватями, гостиной, кухней и душевой. На территории Archa Apart Hotel есть детская площадка и терраса. При запросе дат укажите число взрослых и детей, чтобы администратор уточнил подходящую конфигурацию спальных мест.",
    image: "/images/family.webp",
    imageAlt: "Семейный номер с двуспальной и двухъярусной кроватями",
  },
  {
    slug: "triple",
    name: "Трёхместный номер",
    summary: "Для поездки втроём",
    seoDescription: "Трёхместный номер в Бишкеке с тремя отдельными кроватями, кухней и душевой. Archa Apart Hotel, Линейная, 107/1. Фото номера и запрос свободных дат.",
    description: "Трёхместный номер в Бишкеке с тремя отдельными кроватями. Внутри — гостиная, кухня и душевая. Подойдёт для поездки втроём: посмотрите фотографии и отправьте даты заезда и выезда администратору Archa Apart Hotel.",
    image: "/images/triple-angle.webp",
    imageAlt: "Трёхместный номер с тремя отдельными кроватями",
  },
] as const;

import { translate, type Lang } from "./i18n";

export function hotelDescription(lang: Lang) {
  return translate(lang)(hotel.description,
    "Stay in Bishkek at Archa Apart Hotel. Rooms with private kitchens, breakfast available, Wi-Fi, a playground and parking. Ask the hotel directly about rates.",
    "Бишкектеги Archa Apart Hotel мейманканасы. Өзүнчө ашканасы бар бөлмөлөр, эртең мененки тамак, Wi-Fi, оюн аянтчасы жана унаа токтотуучу жай. Баасын тактаңыз.");
}

export function roomsFor(lang: Lang) {
  const t = translate(lang);
  return rooms.map(room => {
    const details = {
      "one-bedroom": [
        t(room.name, "One-bedroom apartment", "Бир уктоочу бөлмөлүү батир"),
        t(room.summary, "Kitchen · Living room · Separate bedroom", "Ашкана · Конок бөлмө · Уктоочу бөлмө"),
        t(room.description, "With a separate bedroom, a living room and an equipped kitchen, you can cook and enjoy the evening while someone else sleeps.",
          "Батирде өзүнчө уктоочу бөлмө, конок бөлмө жана жабдылган ашкана бар. Бирөө уктап жатканда, башкалары тамак жасап, конок бөлмөдө эс ала алышат."),
        t(room.imageAlt, "Living room with a yellow sofa and dining table", "Сары диван жана үстөл коюлган конок бөлмө"),
      ],
      family: [
        t(room.name, "Family room", "Үй-бүлөлүк бөлмө"),
        t(room.summary, "Double bed and bunk beds", "Эки кишилик жана эки кабаттуу керебеттер"),
        t(room.description, "A double bed and bunk beds, a living room, a kitchen and a shower. Children can play in the courtyard. Tell us how many adults and children are coming so we can confirm the sleeping arrangements.",
          "Эки кишилик жана эки кабаттуу керебеттер, конок бөлмө, ашкана жана душ бар. Короодо балдар аянтчасы бар. Жатак орундарын тактоо үчүн чоңдордун жана балдардын санын жазыңыз."),
        t(room.imageAlt, "Double bed and bunk beds in the family room", "Үй-бүлөлүк бөлмөдөгү эки кишилик жана эки кабаттуу керебеттер"),
      ],
      triple: [
        t(room.name, "Triple room", "Үч кишилик бөлмө"),
        t(room.summary, "Three separate beds", "Үч өзүнчө керебет"),
        t(room.description, "Three separate beds, a living room, a kitchen and a shower. See the layout below and send us your dates to check availability.",
          "Үч өзүнчө керебет, конок бөлмө, ашкана жана душ бар. Сүрөттөрдү карап, бош орундарды тактоо үчүн келүү жана кетүү күндөрүн жазыңыз."),
        t(room.imageAlt, "Three single beds in the triple room", "Бөлмөдөгү үч өзүнчө керебет"),
      ],
    };
    const [name, summary, description, imageAlt] = details[room.slug];
    return { ...room, name, summary, description, imageAlt, seoDescription: lang === "ru" ? room.seoDescription : description };
  });
}
