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
