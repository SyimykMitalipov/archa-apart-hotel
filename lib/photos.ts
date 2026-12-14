import { translate, type Lang } from "./i18n";
export function photosFor(lang: Lang) {
 const t = translate(lang);
 return [
  {
    name: t("Номера", "Rooms", "Бөлмөлөр"),
    photos: [
      ["hero", t("Гостиная с жёлтым диваном и входом в отдельную спальню", "Living room with a yellow sofa and a separate bedroom", "Сары диван жана уктоочу бөлмөнүн эшиги")],
      ["kitchen", t("Кухня апартаментов с плитой и холодильником", "Kitchen with hob and fridge", "Меш жана муздаткыч бар ашкана")],
      ["family", t("Спальня с двуспальной и двухъярусной кроватями", "Double bed and bunk beds", "Эки кишилик жана эки кабаттуу керебеттер")],
      ["family-bedroom", t("Вид из спальни в сторону кухни", "Kitchen view from the bedroom", "Уктоочу бөлмөдөн ашкананын көрүнүшү")],
      ["family-bedroom-angle", t("Двухъярусная кровать и шкаф в спальне", "Bunk bed and wardrobe", "Эки кабаттуу керебет жана шкаф")],
      ["triple", t("Номер с тремя отдельными кроватями", "Three separate beds", "Үч өзүнчө керебет")],
      ["triple-angle", t("Трёхместный номер со стороны окна", "Triple room from the window", "Терезе тараптан көрүнгөн үч кишилик бөлмө")],
      ["bathroom", t("Ванная комната с душевой кабиной", "Bathroom with shower", "Душ кабинасы")],
    ],
  },
  {
    name: t("Двор и терраса", "Courtyard and terrace", "Короо жана терраса"),
    photos: [
      ["courtyard", t("Вечерний двор с очагом и гирляндами", "Fire pit and string lights at dusk", "Кечки короо жана жарыктар")],
      ["covered-terrace", t("Крытая терраса с обеденным столом и настольным теннисом", "Covered terrace with dining table and table tennis", "Жабык терраса жана теннис үстөлү")],
      ["playground", t("Детская площадка с каруселью и качелями", "Playground with swings and roundabout", "Селкинчек жана айлампа бар аянтча")],
      ["playground-detail", t("Качели и игровой комплекс", "Swings and climbing frame", "Селкинчек жана оюн аянтчасы")],
      ["terrace-tables", t("Столики вдоль номеров", "Tables outside the rooms", "Бөлмөлөрдүн алдындагы үстөлдөр")],
      ["grill", t("Гриль на крытой террасе", "Grill on the terrace", "Террасадагы гриль")],
      ["table-tennis", t("Стол для настольного тенниса", "Table tennis", "Стол тенниси")],
      ["garden-path", t("Дорожка во дворе с вечерней подсветкой", "Garden path lit up at night", "Кечки жарыктандырылган жол")],
      ["neon-wall", t("Неоновая надпись на стене с зеленью", "Neon lettering and greenery", "Неон жазуусу жана өсүмдүктөр")],
    ],
  },
  {
    name: t("Фасад", "Exterior", "Сырткы көрүнүшү"),
    photos: [
      ["facade-day", t("Дневной фасад Archa Apart Hotel", "Hotel by day", "Мейманкананын күндүзгү көрүнүшү")],
      ["facade-night", t("Фасад Archa Apart Hotel с вечерней подсветкой", "Hotel at night", "Кечки жарыктар")],
      ["facade-playground", t("Фасад и детская площадка вечером", "Hotel and playground in the evening", "Мейманкана жана оюн аянтчасы кечинде")],
    ],
  },
] as const;
}
