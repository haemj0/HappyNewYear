const places = [
  {
    "id": 1,
    "x": 10.15625,
    "y": 4.351851851851851,
    "w": 6.5625,
    "h": 6.944444444444444,
    "title": "Дом Канонникова",
    "address": "ул. Набережная, 44\n\nДетский культурно-просветительский центр «Бережец»",
    "category": "Культурный объект",
    "description": "5 января 11:00\nМузейное занятие с мастер-классом по изготовлению рождественской игрушки методом чеканки «Путешествие в мир колоколов» (200 руб/чел)",
    "address2": "\nМузей археологии",
    "description2": "2.01 – 14.30\n4.01 – 14.00\n5.01 - 16.00\n6.01 – 14.00\n7.01 – 12.30, 14.30\n8.01 – 14.00\n9.01 – 16.00\n\nСборная экскурсия для индивидуальных туристов (250 руб.+в/б)",
    "link": "https://vk.ru/muzeum_grh"
  },
  {
    "id": 2,
    "x": 8.645833333333334,
    "y": 31.203703703703702,
    "w": 7.239583333333334,
    "h": 5.37037037037037,
    "title": "Современный культурный центр им. П.П. Булыгина",
    "address": "ул. Советская, 16",
    "category": "Культурный объект",
    "description": "26 декабря 14:00\nПраздничная программа «Новый год отметим вместе – танцем, юмором и песней» (250 руб/чел)\n\n4 января 11:00\nВремя интересных историй «Гороховецкая элегия» (100 руб/чел)\n\n4 января 13:00\nИгра-викторина «В гостях у Снегурочки»",
    "link": "https://vk.ru/club163916798 "
  },
  {
    "id": 3,
    "x": 18.645833333333336,
    "y": 35.74074074074074,
    "w": 6.09375,
    "h": 5.833333333333333,
    "title": "Центр развития туризма и культурных инициатив",
    "address": "ул. Ленина, 16",
    "category": "Культурный объект",
    "description": "2 января 14:00\n3-9 января 11:00\nСборная пешеходная экскурсия «Золотое узорочье. Зима» (700 руб/чел)\n\n3-9 января 14:00\nАнимационная программа «Надевай-ка валенки и больши, и маленьки!» (1100 руб/чел)",
    "link": "https://vk.ru/33gorokhovets "
  },
  {
    "id": 4,
    "x": 26.072916666666668,
    "y": 29.759259259259256,
    "w": 6.822916666666667,
    "h": 6.666666666666666,
    "title": "Выставочный зал",
    "address": "ул. Ленина, 17",
    "category": "Культурный объект",
    "description": "3 января 11:00\n8 января 11:00\nКураторская экскурсия по выставке из частной коллекции Александра Михайлова с мастер-классом по росписи «Деревянные игрушки: птицы, рыбы и зверюшки» (250 руб)\n\n9 января 14:00\nСемейный день в музее «От истории каменных палат до деревянной игрушки» (450 руб взрослый+ребенок)\n\n10 января 11:00\nАвторская экскурсия по выставке «Когда палаты были большими. Архитектура Гороховца конца XVII – начала XVIII вв) (250 руб + в/б)",
    "link": "https://vk.ru/muzeum_grh"
  },
  {
    "id": 5,
    "x": 26.979166666666668,
    "y": 42.03703703703703,
    "w": 6.25,
    "h": 5.925925925925926,
    "title": "Городской центр культуры и досуга",
    "address": "ул. Ленина, 48",
    "category": "Культурный объект",
    "description": "25 декабря 18:00\nМолодёжный новогодний вечер «Васильев вечер» (250 руб/чел)\n\n30 декабря 17:00\nТеатрализованное представление «Операция «Новый год» или Чудеса по обе стороны сказки» (250 руб/чел)\n\n6 января 11:00\nФольклорная программа «Рождество идёт, радость к нам несёт»\n\n7 января 12:00\nТеатрализованное музыкальное представление «Рождество»",
    "link": "https://vk.ru/raketagoroh "
  },
  {
    "id": 6,
    "x": 24.635416666666668,
    "y": 50.27777777777777,
    "w": 10.729166666666668,
    "h": 13.61111111111111,
    "title": "Горнолыжный Курорт «Пужалова гора»",
    "address": "Комсомольская ул., 31",
    "category": "Отдых",
    "description": "30 декабря 14:00 - 20:00\n31 декабря 10:00 - 18:00\n1 января 12:00 - 20:00\n2-9 января 10:00 - 20:00\n10 января 10:00 - 18:00",
    "link": "https://vk.ru/puzhalova_gora?w=address-11352361"
  },
  {
    "id": 7,
    "x": 52.65625,
    "y": 12.962962962962962,
    "w": 7.604166666666667,
    "h": 5.925925925925926,
    "title": "Физкультурно-оздоровительный комплекс имени В.Ф. Жукова",
    "address": "ул. Б.Бесединых 26",
    "category": "Спортивный объект",
    "description": "3 января 10:00\nНовогодний турнир по настольному теннису\n\n4 января 10:00\n9 января 10:00\nЧемпионат Гороховецкого муниципального округа по футзалу среди мужских команд\n\n5 января 10:00\nНовогодний турнир по баскетболу\n\n5 января 10:30\nНовогодний турнир по ОФП среди самбистов\n\n6 января 10:00\n10 января 10:00\nXI Первенство Гороховецкого муниципального округа по футзалу среди детских команд\n\n8 января 10:00\nНовогодний турнир по волейболу\n\n9 января 10:00\nЧемпионат Гороховецкого муниципального округа по футзалу среди мужских команд",
    "address2": "ул. Комсомольская, стадион",
    "description2": "6 января 10:00\n«Рождественская гонка» - массовые старты по лыжным гонкам",
    "address3": "ул. Сиреневая, 1, ДСК «Огонёк»",
    "description3": "9 января 12:00\nРождественский турнир по тяжёлой атлетике среди юношей",
    "link": "https://vk.ru/fokgrh"
  },
  {
    "id": 8,
    "x": 55.3125,
    "y": 52.96296296296296,
    "w": 6.510416666666667,
    "h": 6.666666666666666,
    "title": "Дом народного творчества и ремёсел",
    "address": "ул. Московская, 43",
    "category": "Спортивный объект",
    "description": "3 января 10:00, 11:00, 13:00, 14:00\n4 января 10:30\n5 января 10:30\n6 января 10:30, 13:00, 15:00\n7 января 13:00, 14:00\nЭкскурсия по дому Шорина для сборных групп (200 руб/чел)\n\n4 января 13:00\n5 января 13:00\nИнтерактивная программа «Новый год в гороховом царстве» для сборных групп (200 руб/чел)",
    "link": "https://vk.ru/mdntr33 "
  },
  {
    "id": 9,
    "x": 49.270833333333336,
    "y": 59.07407407407407,
    "w": 6.041666666666667,
    "h": 6.111111111111111,
    "title": "Интерактивный музей-мастерская «Гороховецкие умельцы»",
    "address": "ул. Садовая, 1",
    "category": "Культурный объект",
    "description": "3 января 10:00\n6 января 10:00\nМастер-класс по декупажу и росписи «Новогодний АРТ»\n\n3 января 16:00\n6 января 16:00\nМастер-класс по декупажу и росписи «Новогодний АРТ» (350 руб/чел)\n\n4 января 10:00, 16:00\n5 января 10:00\n9 января 10:00, 16:00\nИммерсивный квест «Тайны старого дома» (450 руб/чел)\n\n7 января 14:00\nТематический экскурс в экспозиции «История Нового года» (200 руб/чел)\n\n8 января 14:00\nМастер-класс «Новогодний оберег» (200 руб/чел)",
    "link": "https://vk.ru/remeslennajasloboda "
  },
  {
    "id": 10,
    "x": 7.96875,
    "y": 84.53703703703704,
    "w": 5.989583333333334,
    "h": 7.314814814814814,
    "title": "Культурно-досуговый центр «Радуга»",
    "address": "ул. Парковая, 60 ",
    "category": "Культурный объект",
    "description": "25 декабря 17:00\nДетское новогоднее представление «В поисках нового года» (150 руб/чел)\n\n28 декабря 17:00\nИнтерактивная программа «Новогодний серпантин» (150 руб/чел)\n\n8 января 11:00\nМастер-класс по изготовлению рождественского ангелочка\n\n8 января 12:00\nМультпоказ «В гостях у сказки»\n\n13 января 16:30\nИнтерактивная фольклорная программа «Колядки»",
    "link": "https://vk.ru/kdcraduga "
  },
  {
    "id": 11,
    "x": 17.864583333333336,
    "y": 7.592592592592592,
    "w": 3.9583333333333335,
    "h": 7.4074074074074066,
    "title": "Кафе «Изба»",
    "address": "ул. Ленина, 11",
    "category": "Где поесть",
    "description": "пн-вс 08:00 – 20:00",
    "link": "https://vk.ru/club140397193"
  },
  {
    "id": 12,
    "x": 10.729166666666668,
    "y": 12.5,
    "w": 4.010416666666667,
    "h": 7.129629629629629,
    "title": "Суши-бар «Дом-Ролл»",
    "address": "ул. Ленина, 5",
    "category": "Где поесть",
    "description": "пн-вс 10:00-21:00",
    "link": "https://vk.ru/club216469982"
  },
  {
    "id": 13,
    "x": 27.708333333333336,
    "y": 17.314814814814813,
    "w": 4.010416666666667,
    "h": 7.314814814814814,
    "title": "Кафе «Старый город»",
    "address": "ул. Фрунзе, 1А",
    "category": "Где поесть",
    "description": "пн-вс 10:00-15:00\n+7 (920) 030-26-41",
  },
  {
    "id": 14,
    "x": 58.69791666666667,
    "y": 34.07407407407407,
    "w": 4.166666666666667,
    "h": 7.222222222222221,
    "title": "Ресторан «Жемчужина»",
    "address": "ул. Революции, 40А",
    "category": "Где поесть",
    "description": "пн-вс 11:00-19:00",
    "link": "https://vk.ru/zhemchuzhina33"
  },
  {
    "id": 15,
    "x": 78.28125,
    "y": 17.22222222222222,
    "w": 4.010416666666667,
    "h": 7.314814814814814,
    "title": "Кафе «Владимирский край»",
    "address": "ул. Красноармейская, 67",
    "category": "Где поесть",
    "description": "пн-вс 08:30 – 20:00\nтел: +7 (920) 003-93-48 "
  },
  {
    "id": 16,
    "x": 72.60416666666667,
    "y": 78.51851851851852,
    "w": 4.010416666666667,
    "h": 7.129629629629629,
    "title": "Кафе «Мастерская вкуса»",
    "address": "ул. Гагарина, 36",
    "category": "Где поесть",
    "description": "Режим работы:\nВс-чт: 10:00-21:00\nПт-сб: 10:00-22:00",
    "link": "https://vk.ru/tasteeworkshop"
  },
  {
    "id": 17,
    "x": 29.895833333333336,
    "y": 7.222222222222221,
    "w": 4.53125,
    "h": 8.148148148148147,
    "title": "Туалет",
    "address": "ул. Фрунзе, 1Б",
    "category": "Удобства",
    "description": "пн-вс 10:00-16:00"
  },
  {
    "id": 18,
    "x": 19.166666666666668,
    "y": 12.129629629629628,
    "w": 7.34375,
    "h": 18.333333333333332,
    "title": "Новогодняя ёлка",
    "address": "пл. Патоличева",
    "category": "Праздничная локация",
    "description": "1 января 01:00\nНовогодняя ночь «Гороховец. Семья. Встречаем вместе»",
    "address2": "Сквер им. Патоличева",
    "description2": "5 января 11:00\nЗимние развлечения «Снежный марафон»\n\n9 января 11:00\nТеатрализованное представление «Похищение Дедушки Мороза»"
  },
  {
    "id": 19,
    "x": 62.1875,
    "y": 16.944444444444443,
    "w": 6.041666666666667,
    "h": 13.24074074074074,
    "title": "Новогодняя ёлка",
    "address": "ул. Мира (детская площадка)",
    "category": "Праздничная локация",
    "description": "3 января 11:00\nИгровая программа «Забавы у новогодней ёлки»\n\n4 января 11:00\nИгровая программа «Мороз потехам не помеха»"
  },
  {
    "id": 20,
    "x": 7.135416666666667,
    "y": 67.5,
    "w": 6.041666666666667,
    "h": 13.518518518518517,
    "title": "Новогодняя ёлка",
    "address": "ул. Горького",
    "category": "Праздничная локация",
    "description": "4 января 12:00\nИгровая программа «Снежный переполох»\n\n6 января 13:00\nФольклорная игровая программа «Рождество идёт, радость к нам несёт»"
  },
  {
    "id": 21,
    "x": 78.28125,
    "y": 74.72222222222221,
    "w": 6.041666666666667,
    "h": 13.518518518518517,
    "title": "Новогодняя ёлка",
    "address": "Сквер им. Гагарина",
    "category": "Праздничная локация",
    "description": "4 января 14:00\nИгровая программа «Снежный переполох»"
  },
  {
    "id": 22,
    "x": 89.11458333333334,
    "y": 49.35185185185185,
    "w": 5.9375,
    "h": 13.518518518518517,
    "title": "Новогодняя ёлка",
    "address": "ул. Мелиораторов (детская площадка)",
    "category": "Праздничная локация",
    "description": "5 января 11:00\nИгровая программа «Мороз потехам не помеха»"
  },
  {
    "id": 23,
    "x": 10.677083333333334,
    "y": 22.77777777777778,
    "w": 4.010416666666667,
    "h": 7.12962962962963,
    "title": "Кафе «Чайхана у Клязьмы»",
    "address": "ул. Ленина, 10",
    "category": "Где поесть",
    "description": "пн-вс: 08:00-20:00",
    "link": "https://chajhana-u-kljazmy-ulitsa-lenina.clients.site/"
  },
  {
    "id": 24,
    "x": 60.052083333333336,
    "y": 44.629629629629626,
    "w": 4.010416666666667,
    "h": 7.12962962962963,
    "title": "Кафе «М7»",
    "address": "ул. Московская, 21",
    "category": "Где поесть",
    "description": "пн-вс: круглосуточно",
    "link": "http://motel-m7.ru"
  },
  {
    "id": 25,
    "x": 4.479166666666667,
    "y": 63.24074074074074,
    "w": 4.010416666666667,
    "h": 7.12962962962963,
    "title": "Кафе «Султан»",
    "address": "ул. Горького, 32а",
    "category": "Где поесть",
    "description": "вт-вс: 12:00-22:00"
  },
  {
    "id": 26,
    "x": 15.260416666666666,
    "y": 26.296296296296298,
    "w": 2.34375,
    "h": 5.925925925925926,
    "title": "Сувенирная лавка",
    "address": "ул. Ленина, 10",
    "category": "Сувениры",
    "description": "Сувениры ручной работы\n\nГрафик работы:\n2.01, 3.01, 4.01, 5.01 - 10.00-17.00\n6.01, 7.01 - 10.00-16.00\n8.01, 9.01, 10.01 - 10.00-17.00",
    "link": "https://vk.ru/33gorokhovets"
  },
  {
    "id": 27,
    "x": 31.458333333333332,
    "y": 36.75925925925926,
    "w": 2.34375,
    "h": 5.555555555555555,
    "title": "Сувенирная лавка",
    "address": "ул. Ленина, 29",
    "category": "Сувениры",
    "description": "Магазин подарков и сувениров\n\nпн-вс: 11:00-16:00",
    
  },
  {
    "id": 28,
    "x": 37.760416666666664,
    "y": 45.092592592592595,
    "w": 2.3958333333333335,
    "h": 6.111111111111111,
    "title": "Гороховецкие сувениры",
    "address": "ул. Б.Бесединых, 1",
    "category": "Сувениры",
    "description": "пн-сб: 08:00 – 18:30\nвс: 09:00-18:30\n\n+7 (49238) 2-35-57"
  },
  {
    "id": 29,
    "x": 13.125,
    "y": 42.870370370370374,
    "w": 6.197916666666667,
    "h": 6.944444444444445,
    "title": "Музей купеческого быта «Дом Сапожникова»",
    "address": "ул. Нагорная, 4",
    "category": "Культурный объект",
    "description": "2.01 - 11.00, 13.00, 15.00\n3.01 – 11.00, 13.00\n4.01 – 11.00, 13.00, 15.00\n5.01 – 11.00, 15.00\n6.01 – 11.30 13.00, 15.00\n7.01 – 11.00, 13.00\n8.01 – 11.00, 13.00, 15.00\n9.01 – 11.00, 13.00, 15.00\n\nСборная экскурсия для индивидуальных туристов (250 руб.+в/б)",
    "link": "https://vk.ru/muzeum_grh"
  },
  {
    "id": 30,
    "x": 34.010416666666664,
    "y": 35.833333333333336,
    "w": 6.302083333333333,
    "h": 7.314814814814815,
    "title": "Музей технической мысли «Марфа посадница»",
    "address": "ул. Ленина, 83",
    "category": "Культурный объект",
    "description": "2.01 – 14.00, 16.00\n3.01 – 14.00, 16.00\n4.01 – 12.30, 14.30\n5.01 - 12.30\n6.01 – 12.30, 14.30\n7.01 – 14.00, 16.00\n8.01 – 12.30, 14.30\n9.01 – 12.30, 14.30\n\nСборная экскурсия для индивидуальных туристов (250 руб.+в/б)",
    "link": "https://vk.ru/muzeum_grh"
  },
  {
    "id": 31,
    "x": 15.104166666666666,
    "y": 63.425925925925924,
    "w": 9.375,
    "h": 9.722222222222221,
    "title": "Городской парк",
    "address": "",
    "category": "Отдых",
    "description": "Прогулки на свежем воздухе, лыжня"
  }
];

const spots = document.querySelector('#spots'),
      popup = document.querySelector('#popup'),
      viewport = document.querySelector('.viewport');

let active = null;

function position() {
  if (!active || popup.hidden) return;

  const r = active.getBoundingClientRect(),
        w = popup.offsetWidth,
        h = popup.offsetHeight;

  if (
    r.right < 0 ||
    r.left > innerWidth ||
    r.bottom < 0 ||
    r.top > innerHeight
  ) {
    closePopup(false);
    return;
  }

  let x = r.right + 12;

  if (x + w > innerWidth - 12) {
    x = r.left - w - 12;
  }

  if (x < 12) {
    x = Math.max(
      12,
      Math.min(
        innerWidth - w - 12,
        r.left + r.width / 2 - w / 2
      )
    );
  }

  let y = r.top + (r.height - h) / 2;

  if (x < r.right && x + w > r.left) {
    y = r.bottom + 8 + h < innerHeight
      ? r.bottom + 8
      : r.top - h - 8;
  }

  popup.style.left =
    Math.max(
      12,
      Math.min(innerWidth - w - 12, x)
    ) + 'px';

  popup.style.top =
    Math.max(
      12,
      Math.min(innerHeight - h - 12, y)
    ) + 'px';
}

function closePopup(focus = false) {
  if (active) {
    active.classList.remove('active');
    active.setAttribute('aria-expanded', 'false');

    if (focus) {
      active.focus({
        preventScroll: true
      });
    }
  }

  active = null;
  popup.hidden = true;
}


/* ПОДЧЕРКИВАНИЕ ДАТ */

const datePattern =
  /^(?:\d{1,2}(?:\s*[-–]\s*\d{1,2})?\s*(?:января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря).*|\d{1,2}\.\d{2}(?:\s*,\s*\d{1,2}\.\d{2})*(?:\s*[-–]\s*.*)?)$/gim;

function setDescriptionWithUnderlinedDates(element, text = '') {
  element.replaceChildren();

  let lastIndex = 0;

  for (const match of text.matchAll(datePattern)) {

    element.append(
      document.createTextNode(
        text.slice(lastIndex, match.index)
      )
    );

    const dateTime = document.createElement('span');

    dateTime.textContent = match[0];

    dateTime.style.textDecoration = 'underline';
    dateTime.style.fontStyle = 'italic';

    element.append(dateTime);

    lastIndex = match.index + match[0].length;
  }

  element.append(
    document.createTextNode(
      text.slice(lastIndex)
    )
  );
}


/* СОЗДАНИЕ ТОЧЕК */

for (const p of places) {

  const b =
    document.createElement('button');

  b.className = 'spot';

  b.style.cssText =
    `left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%`;

  b.setAttribute(
    'aria-label',
    p.title
  );

  b.setAttribute(
    'aria-expanded',
    'false'
  );

  b.setAttribute(
    'aria-controls',
    'popup'
  );

  const img =
    document.createElement('img');

  img.src =
    `assets/spot-${p.id}.png`;

  img.alt = '';

  b.append(img);

  spots.append(b);


  b.addEventListener(
    'click',
    () => {

      if (active === b) {
        closePopup();
        return;
      }

      closePopup();

      active = b;

      b.classList.add('active');

      b.setAttribute(
        'aria-expanded',
        'true'
      );


      /* ОСНОВНАЯ ИНФОРМАЦИЯ */

      for (
        const [id, value]
        of [
          ['category', p.category],
          ['place-title', p.title],
          ['address', p.address]
        ]
      ) {
        document.getElementById(id).textContent =
          value;
      }


      /* ОПИСАНИЕ С ПОДЧЕРКНУТЫМИ ДАТАМИ */

      setDescriptionWithUnderlinedDates(
        document.getElementById('description'),
        p.description || ''
      );


      /* ССЫЛКА */

      const link =
        document.getElementById('place-link');

      link.hidden =
        !p.link;

      link.href =
        p.link || "";


      /* ВТОРОЙ АДРЕС */

      const address2 =
        document.getElementById('address2');

      const description2 =
        document.getElementById('description2');

      if (address2) {

        address2.textContent =
          p.address2 || "";

        address2.hidden =
          !p.address2;
      }


      if (description2) {

        setDescriptionWithUnderlinedDates(
          description2,
          p.description2 || ""
        );

        description2.hidden =
          !p.description2;
      }


      /* ТРЕТИЙ АДРЕС */

      const address3 =
        document.getElementById('address3');

      const description3 =
        document.getElementById('description3');

      if (address3) {

        address3.textContent =
          p.address3 || "";

        address3.hidden =
          !p.address3;
      }


      if (description3) {

        setDescriptionWithUnderlinedDates(
          description3,
          p.description3 || ""
        );

        description3.hidden =
          !p.description3;
      }


      popup.hidden = false;

      position();
    }
  );
}


/* ЗАКРЫТИЕ ПОПАПА */

document
  .querySelector('#close')
  .addEventListener(
    'click',
    () => closePopup(true)
  );

document.addEventListener(
  'click',
  e => {

    if (
      !e.target.closest(
        '.spot,#popup'
      )
    ) {
      closePopup();
    }
  }
);

document.addEventListener(
  'keydown',
  e => {

    if (
      e.key === 'Escape'
    ) {
      closePopup(true);
    }
  }
);

viewport.addEventListener(
  'scroll',
  position,
  {
    passive: true
  }
);

window.addEventListener(
  'scroll',
  position,
  {
    passive: true
  }
);

window.addEventListener(
  'resize',
  position
);


/* СНЕГ */

const canvas =
  document.querySelector('#snow');

const ctx =
  canvas.getContext('2d');

const reduced =
  matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

let flakes = [],
    width,
    height,
    last = 0;


function resize() {

  width =
    innerWidth;

  height =
    innerHeight;

  const d =
    Math.min(
      devicePixelRatio || 1,
      2
    );

  canvas.width =
    width * d;

  canvas.height =
    height * d;

  ctx.setTransform(
    d,
    0,
    0,
    d,
    0,
    0
  );

  flakes =
    Array.from(
      {
        length:
          Math.min(
            250,
            Math.round(
              width / 10
            )
          )
      },
      () => ({
        x:
          Math.random() *
          width,

        y:
          Math.random() *
          height,

        r:
          Math.random() *
          3 + 1.2,

        s:
          Math.random() *
          35 + 15,

        a:
          Math.random() *
          .55 + .25,

        phase:
          Math.random() *
          6.28
      })
    );
}

resize();

window.addEventListener(
  'resize',
  resize
);


function frame(t) {

  const dt =
    Math.min(
      (
        t -
        (last || t)
      ) / 1000,
      .05
    );

  last = t;

  ctx.clearRect(
    0,
    0,
    width,
    height
  );

  if (!reduced.matches) {

    for (
      const f
      of flakes
    ) {

      f.y +=
        f.s * dt;

      f.x +=
        Math.sin(
          t / 1600 +
          f.phase
        ) *
        12 *
        dt;


      if (
        f.y >
        height + 5
      ) {

        f.y = -5;

        f.x =
          Math.random() *
          width;
      }


      if (
        f.x >
        width + 5
      ) {
        f.x = -5;
      }


      if (
        f.x <
        -5
      ) {
        f.x =
          width + 5;
      }


      ctx.fillStyle =
        `rgba(255,255,255,${f.a})`;

      ctx.beginPath();

      ctx.arc(
        f.x,
        f.y,
        f.r,
        0,
        Math.PI * 2
      );

      ctx.fill();
    }
  }

  requestAnimationFrame(
    frame
  );
}

requestAnimationFrame(
  frame
);

/* ФОНОВАЯ МУЗЫКА */

const backgroundMusic = document.getElementById('background-music');

backgroundMusic.volume = 0.25;

function startBackgroundMusic() {
  backgroundMusic.play().catch(() => {});

  document.removeEventListener('pointerdown', startBackgroundMusic);
  document.removeEventListener('keydown', startBackgroundMusic);
}

document.addEventListener('pointerdown', startBackgroundMusic);
document.addEventListener('keydown', startBackgroundMusic);

/* ИНТЕРАКТИВНАЯ ГИРЛЯНДА С КОЛОКОЛЬЧИКАМИ */

const ornaments = document.querySelectorAll('.ornament');

let ornamentAudioContext = null;
let ornamentAudioUnlocked = false;

const ornamentLastPlayed = new WeakMap();


function getOrnamentAudioContext() {

    if (!ornamentAudioContext) {

        const AudioCtx =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioCtx) return null;

        ornamentAudioContext =
            new AudioCtx();
    }

    return ornamentAudioContext;
}


async function unlockOrnamentAudio() {

    const audio =
        getOrnamentAudioContext();

    if (!audio) return;

    try {

        if (audio.state === 'suspended') {
            await audio.resume();
        }

        ornamentAudioUnlocked =
            audio.state === 'running';

    } catch (_) {

        ornamentAudioUnlocked =
            false;
    }
}


/* ЗВУК КОЛОКОЛЬЧИКА */

function playOrnamentBell(ornament) {

    const audio =
        getOrnamentAudioContext();

    if (
        !audio ||
        !ornamentAudioUnlocked ||
        audio.state !== 'running'
    ) {
        return;
    }


    const nowMs =
        performance.now();

    const last =
        ornamentLastPlayed.get(ornament) || 0;


    /* Чтобы звук не запускался слишком часто */

    if (nowMs - last < 180) {
        return;
    }

    ornamentLastPlayed.set(
        ornament,
        nowMs
    );


    const tone =
        Number(
            ornament.dataset.tone
        ) || 880;

    const now =
        audio.currentTime;


    const master =
        audio.createGain();

    master.gain.setValueAtTime(
        0.0001,
        now
    );

    master.gain.exponentialRampToValueAtTime(
        0.045,
        now + 0.012
    );

    master.gain.exponentialRampToValueAtTime(
        0.0001,
        now + 0.72
    );

    master.connect(
        audio.destination
    );


    const partials = [

        {
            ratio: 1,
            gain: 0.65,
            type: 'sine'
        },

        {
            ratio: 2.01,
            gain: 0.22,
            type: 'sine'
        },

        {
            ratio: 3.92,
            gain: 0.10,
            type: 'triangle'
        }

    ];


    partials.forEach(
        ({
            ratio,
            gain,
            type
        }) => {

            const osc =
                audio.createOscillator();

            const g =
                audio.createGain();


            osc.type =
                type;

            osc.frequency.setValueAtTime(
                tone * ratio,
                now
            );


            g.gain.setValueAtTime(
                gain,
                now
            );

            g.gain.exponentialRampToValueAtTime(
                0.0001,
                now + 0.62
            );


            osc.connect(g);

            g.connect(master);


            osc.start(now);

            osc.stop(
                now + 0.72
            );
        }
    );
}


/* ЗАПУСК ПОКАЧИВАНИЯ */

function animateOrnament(ornament) {

    ornament.classList.remove(
        'is-ringing'
    );

    void ornament.offsetWidth;

    ornament.classList.add(
        'is-ringing'
    );


    window.setTimeout(
        () => {
            ornament.classList.remove(
                'is-ringing'
            );
        },
        1600
    );
}


/* НАВЕДЕНИЕ / ТАП */

ornaments.forEach(
    ornament => {

        ornament.addEventListener(
            'pointerenter',
            () => {

                animateOrnament(
                    ornament
                );

                playOrnamentBell(
                    ornament
                );
            }
        );


        ornament.addEventListener(
            'focus',
            () => {

                animateOrnament(
                    ornament
                );

                playOrnamentBell(
                    ornament
                );
            }
        );


        ornament.addEventListener(
            'pointerdown',
            async () => {

                await unlockOrnamentAudio();

                animateOrnament(
                    ornament
                );

                playOrnamentBell(
                    ornament
                );
            }
        );
    }
);


/*
Браузер разрешает звук после первого взаимодействия с сайтом.
После первого клика наведение на шарики уже будет звучать.
*/

document.addEventListener(
    'pointerdown',
    unlockOrnamentAudio,
    {
        once: true,
        capture: true
    }
);

document.addEventListener(
    'keydown',
    unlockOrnamentAudio,
    {
        once: true,
        capture: true
    }
);
