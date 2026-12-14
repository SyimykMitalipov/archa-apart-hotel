import { hotel } from "./hotel";

export const blogDescription = "Как выбрать номер в Archa Apart Hotel, подготовиться к заезду и построить маршрут до отеля в Бишкеке.";

export const posts = [
  {
    slug: "kak-vybrat-nomer",
    title: "Как выбрать гостиницу в Бишкеке: кухня и номера для семьи",
    description: "Выбираете отель в Бишкеке? Сравните кухню, спальные места и парковку. Посмотрите апартаменты, семейный и трёхместный номера Archa Apart Hotel.",
    image: "/images/hero-livingroom.webp",
    imageAlt: "Гостиная апартаментов Archa с диваном и обеденным столом",
    sections: [
      {
        title: "Что проверить перед бронированием гостиницы",
        text: "Начните с дат, числа гостей и нужной планировки. Если едете с детьми, посмотрите спальные места и наличие кухни; если на машине — уточните парковку. На сайте Archa Apart Hotel можно сравнить фотографии трёх категорий и отправить запрос напрямую администратору. При выборе недорогой гостиницы сравнивайте полную стоимость на одинаковые даты и для одинакового числа гостей: одна цена без состава услуг не показывает, какой вариант вам подходит.",
        link: { href: "/#rooms", label: "Сравнить номера отеля" },
      },
      {
        title: "Апартаменты с одной спальней",
        text: "Выбирайте апартаменты, если хотите готовить во время поездки или вам важно, чтобы спальня была отдельно от гостиной. В гостиной есть обеденный стол, а по фотографиям кухни можно заранее оценить, какое оборудование пригодится вам в поездке.",
        link: { href: "/rooms/one-bedroom", label: "Посмотреть апартаменты" },
      },
      {
        title: "Семейный номер",
        text: "На фото семейного номера видны двуспальная и двухъярусная кровати. Перед заездом напишите, сколько будет взрослых и детей, и укажите возраст детей. Если нужны особые условия для сна, уточните их у администратора вместе с датами.",
        link: { href: "/rooms/family", label: "Посмотреть семейный номер" },
      },
      {
        title: "Трёхместный номер",
        text: "Этот вариант удобно рассмотреть, если едете втроём и каждому нужна отдельная кровать. На странице номера можно посмотреть расположение кроватей, гостиную, кухню и душевую. При запросе дат укажите, что вам нужен именно трёхместный номер.",
        link: { href: "/rooms/triple", label: "Посмотреть трёхместный номер" },
      },
      {
        title: "Как уточнить цены и забронировать отель",
        text: "Перед бронированием гостиницы отправьте даты заезда и выезда, количество взрослых и детей и выбранную категорию. Администратор Archa Apart Hotel сообщит стоимость и наличие мест. Если важно отдельное спальное место или место на парковке, укажите это в том же сообщении. Окончательные условия подтвердите с отелем до поездки.",
        link: { href: "/#booking", label: "Запросить цену проживания" },
      },
    ],
  },
  {
    slug: "kak-dobratsya-do-archa",
    title: "Как добраться до Archa Apart Hotel в Бишкеке",
    description: "Точный адрес отеля, ориентиры у входа и что уточнить перед заездом на такси или на своей машине.",
    image: "/images/facade-day.webp",
    imageAlt: "Дневной фасад Archa Apart Hotel с вывеской",
    sections: [
      {
        title: "Какой адрес указать в такси",
        text: `Введите полный адрес: ${hotel.city}, ${hotel.street}. Перед заказом сверьте точку на карте по ссылке с сайта. Если приложение предлагает несколько мест с названием «Арча», отправьте водителю ссылку на карточку отеля.`,
        link: { href: hotel.map, label: "Открыть карточку в 2ГИС" },
      },
      {
        title: "Как узнать здание",
        text: "На фасаде отеля есть зелёная вывеска «Арча», а рядом со зданием — детская площадка. В галерее есть дневные и вечерние фотографии фасада. Откройте раздел «Фасад», чтобы заранее посмотреть, как отель выглядит снаружи.",
        link: { href: "/#gallery", label: "Посмотреть фотографии фасада" },
      },
      {
        title: "Если едете на своей машине или приезжаете поздно",
        text: "У отеля есть частная парковка. Если нужен ориентир для въезда или вы планируете приехать поздно, сообщите администратору примерное время прибытия. В разделе «Как добраться» можно открыть точку отеля в привычном приложении карт.",
        link: { href: "/#location", label: "Выбрать приложение карт" },
      },
    ],
  },
] as const;

import type { Lang } from "./i18n";

const translations = {
  en: [
    ["Choosing a hotel in Bishkek for a family stay", "Compare kitchens, sleeping arrangements and parking before booking.", "Living room with a sofa and dining table",
      ["Before booking", "Start with your dates, guest count and layout. Check the beds and kitchen if travelling with children. Ask about parking and compare the full cost for the same dates and guests.", "Compare rooms"],
      ["One-bedroom apartment", "A separate bedroom lets you cook or eat at the dining table while someone rests. Check the kitchen photos for equipment you need.", "View apartment"],
      ["Family room", "There’s a double bed and a bunk bed. Send the number of adults and the children’s ages. Ask about any special sleeping arrangements before arrival.", "View family room"],
      ["Triple room", "For three travellers who prefer separate beds. Check the bedroom, living room, shower and kitchen photos, then specify the triple room in your enquiry.", "View triple room"],
      ["Rates and reservations", "Send the hotel your dates, party size and room preference. Mention parking or extra sleeping needs in the same message. Confirm availability, price and terms before travelling.", "Request a quote"]],
    ["Getting to Archa Apart Hotel in Bishkek", "Find the address, recognise the entrance and plan your arrival by car or taxi.", "Hotel sign in daylight",
      ["Taking a taxi", "Enter 107/1 Lineynaya Street, Bishkek. Check the map pin and share our listing with the driver if several places called Archa appear.", "Open 2GIS"],
      ["Recognising the building", "Look for the green Archa sign and the playground. See the exterior photos by day and night in the gallery.", "See exterior photos"],
      ["Driving or arriving late", "We have private parking. Tell us your arrival time if you need directions to the entrance or expect to arrive late.", "Choose a map"]]
  ],
  ky: [
    ["Бишкекте үй-бүлөгө ылайыктуу мейманкананы тандоо", "Бөлмөлөрдү, ашкананы, керебеттерди жана унаа токтотуучу жайды салыштырыңыз.", "Диван жана үстөл коюлган конок бөлмө",
      ["Брондоодон мурда", "Сапардын күндөрүн, коноктордун санын жана бөлмөнүн түзүлүшүн тактаңыз. Балдар менен келсеңиз, керебеттерди жана ашкананы караңыз. Унаа жайын сурап, бирдей күндөр үчүн жалпы бааны салыштырыңыз.", "Бөлмөлөрдү салыштыруу"],
      ["Бир уктоочу бөлмөлүү батир", "Уктоочу бөлмө өзүнчө. Бирөө эс алып жатканда ашканада тамак жасап, конок бөлмөдө тамактансаңыз болот. Жабдууларды сүрөттөн караңыз.", "Батирди көрүү"],
      ["Үй-бүлөлүк бөлмө", "Эки кишилик жана эки кабаттуу керебеттер бар. Чоңдордун санын, балдардын жашын жана өзгөчө талаптарды алдын ала жазыңыз.", "Бөлмөнү көрүү"],
      ["Үч кишилик бөлмө", "Ар бирине өзүнчө керебет керек болгон үч конокко ыңгайлуу. Сүрөттөрдү көрүп, сурамда ушул бөлмөнү көрсөтүңүз.", "Бөлмөнү көрүү"],
      ["Баа жана брондоо", "Келүү жана кетүү күндөрүн, коноктордун санын жана бөлмөнүн түрүн жазыңыз. Унаа жайы же кошумча орун керек болсо, айтыңыз. Сапарга чейин бааны жана шарттарды тактаңыз.", "Баасын суроо"]],
    ["Бишкектеги Archa Apart Hotel мейманканасына кантип жетсе болот", "Дарек, кире бериш жана такси же унаа менен келүү боюнча кеңештер.", "Мейманкананын күндүзгү көрүнүшү",
      ["Такси менен", "Бишкек, Линейная көчөсү, 107/1 дарегин жазыңыз. Картадан текшерип, «Арча» аттуу бир нече жер чыкса, айдоочуга шилтемени жөнөтүңүз.", "2GIS картасын ачуу"],
      ["Имаратты кантип тааныйсыз", "Имаратта жашыл «Арча» жазуусу бар. Жанында балдар аянтчасы жайгашкан. Сырткы көрүнүшүн сүрөттөрдөн караңыз.", "Сүрөттөрдү көрүү"],
      ["Унаа менен же кеч келсеңиз", "Жеке унаа жайы бар. Кире беришти тактоо керек болсо же кеч келсеңиз, администраторго келүү убактыңызды айтыңыз.", "Картаны тандоо"]]
  ]
} as const;

export function postsFor(lang: Lang) {
  return posts.map((post, i) => {
    if (lang === "ru") return post;
    const [title, description, imageAlt, ...sections] = translations[lang][i];
    return { ...post, title, description, imageAlt, sections: post.sections.map(({ link }, j) => {
      const [title, text, label] = sections[j];
      return { title, text, link: { ...link, label } };
    }) };
  });
}
