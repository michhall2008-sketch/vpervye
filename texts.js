/*
 * Тексты страницы на двух языках. Texty stránky v dvoch jazykoch.
 * {duration}, {kidsAge}, {name} и т. п. подставляются из config.js.
 */
window.SITE_TEXTS = {
  ru: {
    langName: "Русский",
    metaTitle: "Я здесь впервые · {church}",
    metaDescription: "Первый раз в церкви? Расскажем просто: как проходит служение, когда приходить и кому написать.",
    nav: { expect: "Что вас ждёт", schedule: "Расписание", contact: "Связаться", faq: "Вопросы" },
    hero: {
      eyebrow: "Я здесь впервые",
      title: "Мы рады, что вы заглянули",
      lead: "Прийти в незнакомое место всегда немного волнительно. Здесь коротко и честно о том, как у нас всё устроено, чтобы вы чувствовали себя спокойно с первой минуты.",
      ctaPrimary: "Когда приходить",
      ctaSecondary: "Задать вопрос",
      photoCaption: "Здесь будет фото нашего зала"
    },
    expect: {
      title: "Что вас ждёт",
      lead: "Никакой подготовки не нужно. Можно просто прийти, сесть где удобно и посмотреть.",
      items: [
        { icon: "clock", title: "Сколько длится", text: "Служение длится {duration}. Обычно это песни, короткая молитва и проповедь простым языком." },
        { icon: "shirt", title: "Как одеваться", text: "Как вам удобно. Кто-то приходит в джинсах, кто-то наряднее. Дресс-кода нет." },
        { icon: "kids", title: "Детская комната", text: "Есть. Для детей {kidsAge} проходит отдельная программа с добрыми вожатыми. Малыши могут остаться с вами." },
        { icon: "book", title: "Нужна ли Библия", text: "Нет. Все тексты показываем на экране, а на входе можно взять Библию на время." },
        { icon: "hand", title: "Никакого давления", text: "Вас не попросят выступать, вставать или представляться. Пожертвования добровольные, гости ничего не должны." },
        { icon: "cup", title: "После служения", text: "Остаёмся на чай и общение. Можно познакомиться, а можно тихо уйти, это нормально." }
      ]
    },
    schedule: {
      title: "Расписание и как нас найти",
      lead: "Приходите минут за 10 до начала: вас встретят у входа и помогут найти место.",
      addressLabel: "Адрес",
      entranceLabel: "Как найти вход",
      parkingLabel: "Парковка",
      openMap: "Открыть в Google Maps",
      mapTitle: "Карта: как до нас добраться",
      days: ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"]
    },
    contact: {
      title: "Остались вопросы?",
      lead: "Напишите до прихода, это совсем не страшно. {name} с радостью ответит, встретит вас у входа и всё покажет.",
      telegram: "Написать в Telegram",
      whatsapp: "Написать в WhatsApp",
      waMessage: "Здравствуйте! Я хочу прийти к вам впервые и хотел(а) бы кое-что спросить.",
      photoAlt: "Фото пастора"
    },
    faq: {
      title: "Частые вопросы",
      items: [
        { q: "Можно ли прийти просто посмотреть?", a: "Конечно. Многие так и начинают. Вы можете сидеть, слушать и ни в чём не участвовать." },
        { q: "Я не верующий. Мне можно прийти?", a: "Да, вам здесь рады. Не нужно ничего знать заранее или во что-то верить, чтобы прийти." },
        { q: "Будут ли просить деньги?", a: "Нет. Во время служения проходит сбор пожертвований, но это только для тех, кто сам хочет. Гости ничего не должны." },
        { q: "Можно ли прийти с детьми?", a: "Да, для детей есть отдельная комната и программа. Если ребёнку спокойнее рядом с вами, он может остаться в зале." },
        { q: "На каком языке проходит служение?", a: "[Укажите язык служения, например: на русском, с переводом на словацкий.]" },
        { q: "Что если я опоздаю?", a: "Ничего страшного. Просто тихо заходите, вас встретят и помогут сесть." }
      ]
    },
    footer: {
      line: "Будем рады видеть вас в гостях.",
      placeholderNote: "Подсвеченный текст — заглушка, его нужно заменить в config.js"
    }
  },

  sk: {
    langName: "Slovensky",
    metaTitle: "Som tu prvýkrát · {church}",
    metaDescription: "Prvýkrát v kostole? Jednoducho vysvetlíme, ako prebieha bohoslužba, kedy prísť a komu napísať.",
    nav: { expect: "Čo vás čaká", schedule: "Program", contact: "Kontakt", faq: "Otázky" },
    hero: {
      eyebrow: "Som tu prvýkrát",
      title: "Sme radi, že ste sa zastavili",
      lead: "Prísť na neznáme miesto je vždy trochu napínavé. Tu stručne a úprimne o tom, ako to u nás prebieha, aby ste sa od prvej chvíle cítili pokojne.",
      ctaPrimary: "Kedy prísť",
      ctaSecondary: "Opýtať sa",
      photoCaption: "Tu bude fotka našej sály"
    },
    expect: {
      title: "Čo vás čaká",
      lead: "Netreba sa nijako pripravovať. Stačí prísť, sadnúť si, kde je vám príjemne, a pozerať sa.",
      items: [
        { icon: "clock", title: "Ako dlho to trvá", text: "Bohoslužba trvá {duration}. Zvyčajne sú to piesne, krátka modlitba a kázeň jednoduchou rečou." },
        { icon: "shirt", title: "Ako sa obliecť", text: "Tak, ako je vám pohodlné. Niekto príde v rifliach, niekto slávnostnejšie. Dress code nemáme." },
        { icon: "kids", title: "Detská miestnosť", text: "Áno. Pre deti {kidsAge} je samostatný program s milými vedúcimi. Najmenší môžu zostať s vami." },
        { icon: "book", title: "Potrebujem Bibliu?", text: "Nie. Všetky texty premietame na plátno a pri vchode si môžete Bibliu požičať." },
        { icon: "hand", title: "Žiadny tlak", text: "Nikto vás nebude žiadať, aby ste vystupovali, vstávali alebo sa predstavovali. Dary sú dobrovoľné, hostia nič nemusia." },
        { icon: "cup", title: "Po bohoslužbe", text: "Zostávame na čaj a rozhovor. Môžete sa zoznámiť alebo potichu odísť, aj to je v poriadku." }
      ]
    },
    schedule: {
      title: "Program a ako nás nájsť",
      lead: "Príďte asi 10 minút pred začiatkom: pri vchode vás privítame a pomôžeme nájsť miesto.",
      addressLabel: "Adresa",
      entranceLabel: "Ako nájsť vchod",
      parkingLabel: "Parkovanie",
      openMap: "Otvoriť v Google Maps",
      mapTitle: "Mapa: ako sa k nám dostať",
      days: ["Nedeľa", "Pondelok", "Utorok", "Streda", "Štvrtok", "Piatok", "Sobota"]
    },
    contact: {
      title: "Máte otázky?",
      lead: "Napíšte nám ešte pred príchodom, vôbec sa nemusíte báť. {name} vám rád odpovie, privíta vás pri vchode a všetko ukáže.",
      telegram: "Napísať na Telegram",
      whatsapp: "Napísať na WhatsApp",
      waMessage: "Dobrý deň! Chcel(a) by som k vám prísť prvýkrát a mám zopár otázok.",
      photoAlt: "Fotka pastora"
    },
    faq: {
      title: "Časté otázky",
      items: [
        { q: "Môžem prísť len tak sa pozrieť?", a: "Samozrejme. Mnohí tak začínajú. Môžete sedieť, počúvať a do ničoho sa nezapájať." },
        { q: "Nie som veriaci. Môžem prísť?", a: "Áno, ste tu vítaní. Nemusíte nič vopred vedieť ani v nič veriť, aby ste prišli." },
        { q: "Budú odo mňa pýtať peniaze?", a: "Nie. Počas bohoslužby sa robí zbierka, ale len pre tých, ktorí sami chcú. Hostia nič nemusia." },
        { q: "Môžem prísť s deťmi?", a: "Áno, pre deti máme samostatnú miestnosť a program. Ak je dieťaťu pokojnejšie pri vás, môže zostať v sále." },
        { q: "V akom jazyku je bohoslužba?", a: "[Uveďte jazyk bohoslužby, napríklad: po rusky, s prekladom do slovenčiny.]" },
        { q: "Čo ak prídem neskoro?", a: "Nič sa nedeje. Len potichu vojdite, privítame vás a pomôžeme si sadnúť." }
      ]
    },
    footer: {
      line: "Budeme radi, keď prídete.",
      placeholderNote: "Zvýraznený text je zástupný, treba ho nahradiť v config.js"
    }
  }
};
