import type { Locale } from './translations';

export interface SiteContent {
  nav: {
    segments: string;
    about: string;
    gallery: string;
    news: string;
    team: string;
    contacts: string;
  };
  segments: {
    title: string;
    text: string;
    pain: string;
    value: string;
    items: {
      tag: string;
      title: string;
      pain: string;
      value: string;
      points: string[];
    }[];
  };
  about: {
    title: string;
    ideaTitle: string;
    idea: string[];
    modelTitle: string;
    model: string;
    videoTitle: string;
    videoText: string;
    videoButton: string;
    presentationTitle: string;
    presentationButton: string;
  };
  gallery: {
    title: string;
    text: string;
    items: { src: string; alt: string; caption: string }[];
  };
  news: {
    title: string;
    text: string;
    note: string;
    items: { date: string; title: string; text: string }[];
  };
  team: {
    title: string;
    text: string;
    people: { photo: string; name: string; role: string; text: string }[];
  };
  contacts: {
    title: string;
    text: string;
    place: string;
    placeText: string;
    mapTitle: string;
    email: string;
    telegram: string;
    instagram: string;
  };
}

export const siteContent: Record<Locale, SiteContent> = {
  ru: {
    nav: {
      segments: 'Для кого',
      about: 'О проекте',
      gallery: 'Галерея',
      news: 'Новости',
      team: 'Команда',
      contacts: 'Контакты',
    },
    segments: {
      title: 'Для кого мы работаем',
      text: 'Для каждого клиентского сегмента у нас своё ценностное предложение.',
      pain: 'Боль',
      value: 'Что получает клиент',
      items: [
        {
          tag: 'Диспетчерские центры 112',
          title: 'Точное место звонящего за секунды',
          pain: 'Человек в стрессе не может назвать адрес, а оператор теряет минуты на уточнения.',
          value: 'Оператор отправляет ссылку и видит точку на карте. Ставить оборудование и приложения не нужно.',
          points: [
            'Работает в браузере оператора',
            'Ссылка уходит в WhatsApp, Telegram или SMS',
            'Первый пилот бесплатно',
          ],
        },
        {
          tag: 'Скорая помощь и МЧС',
          title: 'Бригада едет сразу на точку',
          pain: 'Бригада тратит время на поиск места, особенно в больших дворах, парках и за городом.',
          value: 'Бригада получает координаты и фото с места ещё в дороге и готовится к вызову.',
          points: [
            'Координаты обновляются в реальном времени',
            'Фото с места происшествия',
            'Подходит для вызовов вне адреса',
          ],
        },
        {
          tag: 'Охрана, такси и доставка',
          title: 'Найти человека без установки приложения',
          pain: 'Клиента или сотрудника нужно найти быстро, а просить его ставить приложение долго и неудобно.',
          value: 'Одна временная ссылка вместо регистрации: человек нажимает и делится местом. Это наша гипотеза, её мы проверяем в пилотах.',
          points: [
            'Без аккаунта и пароля',
            'Ссылка привязана к одной заявке',
            'Человек сам решает, делиться ли местом',
          ],
        },
      ],
    },
    about: {
      title: 'О проекте',
      ideaTitle: 'Бизнес-идея',
      idea: [
        'Оператор вводит номер, человек получает ссылку и одним нажатием отправляет геопозицию и фото. Без приложения, регистрации и пароля.',
      ],
      modelTitle: 'Как мы зарабатываем',
      model: 'Подписка для диспетчерского центра: $200 в месяц, первый пилот бесплатно.',
      videoTitle: 'Видео',
      videoText: 'Видео о проекте мы выкладываем в Instagram.',
      videoButton: 'Смотреть видео',
      presentationTitle: 'Презентация',
      presentationButton: 'Открыть презентацию',
    },
    gallery: {
      title: 'Галерея',
      text: 'Так сервис выглядит сейчас.',
      items: [
        { src: '/gallery/request-form.jpg', alt: 'Форма запроса геолокации у оператора', caption: 'Оператор вводит номер телефона' },
        { src: '/gallery/operator.jpg', alt: 'Экран оператора с картой и ссылкой для пострадавшего', caption: 'Оператор видит карту, ссылку и QR-код' },
        { src: '/gallery/victim.png', alt: 'Экран пострадавшего на телефоне', caption: 'Человек делится геопозицией и фото' },
      ],
    },
    news: {
      title: 'Новости проекта',
      text: 'Путь проекта: от идеи до работающего сервиса.',
      note: 'Даты указаны по месяцам.',
      items: [
        { date: 'Сентябрь 2026', title: 'Старт проекта', text: 'Команда в КБТУ определила проблему: операторы экстренных служб не могут быстро узнать, где находится звонящий.' },
        { date: 'Октябрь 2026', title: 'Backend и два канала в реальном времени', text: 'Мы сделали серверную часть на FastAPI и два WebSocket-канала: один для оператора, другой для пострадавшего.' },
        { date: 'Октябрь 2026', title: 'Первая презентация и отчёт по практике', text: 'Мы представили идею на Pre-Demo Day и подготовили отчёт по практике.' },
        { date: 'Ноябрь 2026', title: 'Веб-интерфейс оператора и пострадавшего', text: 'Появились форма запроса, карта с точкой и страница для человека в беде на трёх языках: русском, казахском и английском.' },
        { date: 'Ноябрь 2026', title: 'Android-версия, тесты и CI', text: 'Мы собрали Android-приложение, написали 28 юнит-тестов и настроили автоматическую проверку кода.' },
        { date: 'Декабрь 2026', title: 'Сайт emergency-geo.com онлайн', text: 'Сервис доступен по своему адресу: интерфейс работает на Vercel, сервер на Render.' },
        { date: 'Декабрь 2026', title: 'Отправка ссылки через WhatsApp', text: 'Мы подключаем WhatsApp Cloud API, чтобы ссылка автоматически уходила на любой номер. Сейчас идёт подтверждение шаблона сообщения.' },
      ],
    },
    team: {
      title: 'Команда',
      text: 'Мы учимся в КБТУ и делаем Emergency Geo вместе.',
      people: [
        { photo: '/team/zhasmin.jpg', name: 'Жасмин Турсунова', role: 'CEO, основатель', text: 'Backend и Mobile.' },
        { photo: '/team/zeynesh.jpg', name: 'Зейнеш Жолдасова', role: 'Co-founder', text: 'Frontend и UI/UX.' },
        { photo: '/team/maral.jpg', name: 'Марал', role: 'QA', text: 'Тестирование и качество.' },
      ],
    },
    contacts: {
      title: 'Контакты',
      text: 'Хотите пилот в вашем центре или обсудить партнёрство? Напишите нам.',
      place: 'Мы находимся',
      placeText: 'Алматы, КБТУ (Школа информационных технологий и инженерии)',
      mapTitle: 'Карта: КБТУ, Алматы',
      email: 'Почта',
      telegram: 'Telegram',
      instagram: 'Instagram',
    },
  },
  en: {
    nav: {
      segments: 'Who it is for',
      about: 'About',
      gallery: 'Gallery',
      news: 'News',
      team: 'Team',
      contacts: 'Contacts',
    },
    segments: {
      title: 'Who we work for',
      text: 'Each customer segment gets its own value proposition.',
      pain: 'Pain',
      value: 'What the customer gets',
      items: [
        {
          tag: '112 dispatch centers',
          title: 'The caller’s exact place in seconds',
          pain: 'A stressed person cannot name an address, and the operator loses minutes asking questions.',
          value: 'The operator sends a link and sees a point on the map. No equipment or apps to install.',
          points: [
            'Works in the operator’s browser',
            'The link goes by WhatsApp, Telegram or SMS',
            'The first pilot is free',
          ],
        },
        {
          tag: 'Ambulance and rescue services',
          title: 'The crew drives straight to the point',
          pain: 'Crews lose time searching for the place, especially in large yards, parks and outside the city.',
          value: 'The crew gets coordinates and a photo from the scene on the way and prepares for the call.',
          points: [
            'Coordinates update in real time',
            'A photo from the scene',
            'Works for calls without an address',
          ],
        },
        {
          tag: 'Security, taxi and delivery',
          title: 'Find a person without an app install',
          pain: 'A customer or an employee must be found fast, and asking them to install an app takes too long.',
          value: 'One temporary link instead of sign-up: the person taps it and shares the place. This is our hypothesis, and we are testing it in pilots.',
          points: [
            'No account and no password',
            'The link belongs to one request',
            'The person decides whether to share the place',
          ],
        },
      ],
    },
    about: {
      title: 'About the project',
      ideaTitle: 'Business idea',
      idea: [
        'The operator enters a number, the person gets a link and shares location and a photo with one tap. No app, sign-up or password.',
      ],
      modelTitle: 'How we earn',
      model: 'A subscription for a dispatch center: $200 a month, with the first pilot free.',
      videoTitle: 'Video',
      videoText: 'We post the project video on Instagram.',
      videoButton: 'Watch the video',
      presentationTitle: 'Presentation',
      presentationButton: 'Open the presentation',
    },
    gallery: {
      title: 'Gallery',
      text: 'This is how the service looks today.',
      items: [
        { src: '/gallery/request-form.jpg', alt: 'The operator’s location request form', caption: 'The operator enters a phone number' },
        { src: '/gallery/operator.jpg', alt: 'The operator screen with a map and a link for the victim', caption: 'The operator sees the map, link and QR code' },
        { src: '/gallery/victim.png', alt: 'The victim’s screen on a phone', caption: 'The person shares location and a photo' },
      ],
    },
    news: {
      title: 'Project news',
      text: 'The project’s path from an idea to a working service.',
      note: 'Dates are given by month.',
      items: [
        { date: 'September 2026', title: 'Project start', text: 'Our KBTU team defined the problem: emergency operators cannot quickly learn where a caller is.' },
        { date: 'October 2026', title: 'Backend and two real-time channels', text: 'We built the FastAPI backend and two WebSocket channels, one for the operator and one for the victim.' },
        { date: 'October 2026', title: 'First presentation and practice report', text: 'We presented the idea at Pre-Demo Day and prepared our practice report.' },
        { date: 'November 2026', title: 'Web interface for operator and victim', text: 'The request form, the map with a point and the victim’s page appeared in Russian, Kazakh and English.' },
        { date: 'November 2026', title: 'Android app, tests and CI', text: 'We built the Android app, wrote 28 unit tests and set up automatic code checks.' },
        { date: 'December 2026', title: 'emergency-geo.com goes online', text: 'The service has its own address: the interface runs on Vercel and the server on Render.' },
        { date: 'December 2026', title: 'Sending the link through WhatsApp', text: 'We are connecting the WhatsApp Cloud API so the link reaches any number automatically. The message template is awaiting approval.' },
      ],
    },
    team: {
      title: 'Team',
      text: 'We study at KBTU and build Emergency Geo together.',
      people: [
        { photo: '/team/zhasmin.jpg', name: 'Zhasmin Tursynova', role: 'CEO, founder', text: 'Backend and Mobile.' },
        { photo: '/team/zeynesh.jpg', name: 'Zeynesh Zholdasova', role: 'Co-founder', text: 'Frontend and UI/UX.' },
        { photo: '/team/maral.jpg', name: 'Maral', role: 'QA', text: 'Testing and quality.' },
      ],
    },
    contacts: {
      title: 'Contacts',
      text: 'Want a pilot in your center or to discuss a partnership? Write to us.',
      place: 'Where we are',
      placeText: 'Almaty, KBTU (School of Information Technology and Engineering)',
      mapTitle: 'Map: KBTU, Almaty',
      email: 'Email',
      telegram: 'Telegram',
      instagram: 'Instagram',
    },
  },
  kk: {
    nav: {
      segments: 'Кімге арналған',
      about: 'Жоба туралы',
      gallery: 'Галерея',
      news: 'Жаңалықтар',
      team: 'Команда',
      contacts: 'Байланыс',
    },
    segments: {
      title: 'Біз кімдер үшін жұмыс істейміз',
      text: 'Әр клиент сегментінің өз құндылық ұсынысы бар.',
      pain: 'Мәселе',
      value: 'Клиент не алады',
      items: [
        {
          tag: '112 диспетчерлік орталықтары',
          title: 'Қоңырау шалушының нақты орны бірнеше секундта',
          pain: 'Күйзелген адам мекенжайын айта алмайды, ал оператор нақтылауға минут жоғалтады.',
          value: 'Оператор сілтеме жібереді де, нүктені картада көреді. Жабдық пен қолданба орнату қажет емес.',
          points: [
            'Оператордың браузерінде жұмыс істейді',
            'Сілтеме WhatsApp, Telegram немесе SMS арқылы кетеді',
            'Алғашқы пилот тегін',
          ],
        },
        {
          tag: 'Жедел жәрдем және ТЖМ',
          title: 'Бригада тікелей нүктеге барады',
          pain: 'Бригада орынды іздеуге уақыт жоғалтады, әсіресе үлкен аулаларда, саябақтарда және қаладан тыс жерде.',
          value: 'Бригада жолда келе жатып координаттар мен оқиға орнынан фото алады және шақыртуға дайындалады.',
          points: [
            'Координаттар нақты уақытта жаңарады',
            'Оқиға орнынан фото',
            'Мекенжайсыз шақыртуларға жарайды',
          ],
        },
        {
          tag: 'Күзет, такси және жеткізу',
          title: 'Қолданба орнатпай адамды табу',
          pain: 'Клиентті немесе қызметкерді тез табу керек, ал қолданба орнатуды сұрау ұзақ әрі ыңғайсыз.',
          value: 'Тіркелудің орнына бір уақытша сілтеме: адам басып, орнын бөліседі. Бұл біздің гипотеза, оны пилоттарда тексеріп жатырмыз.',
          points: [
            'Аккаунтсыз және құпия сөзсіз',
            'Сілтеме бір өтінімге байланған',
            'Орнын бөлісу-бөліспеуді адамның өзі шешеді',
          ],
        },
      ],
    },
    about: {
      title: 'Жоба туралы',
      ideaTitle: 'Бизнес-идея',
      idea: [
        'Оператор нөмірді енгізеді, адам сілтеме алып, бір басумен геолокациясы мен фотосын жібереді. Қолданбасыз, тіркелусіз, құпия сөзсіз.',
      ],
      modelTitle: 'Біз қалай табыс табамыз',
      model: 'Диспетчерлік орталыққа жазылым: айына $200, алғашқы пилот тегін.',
      videoTitle: 'Бейне',
      videoText: 'Жоба туралы бейнені Instagram-да жариялаймыз.',
      videoButton: 'Бейнені көру',
      presentationTitle: 'Презентация',
      presentationButton: 'Презентацияны ашу',
    },
    gallery: {
      title: 'Галерея',
      text: 'Қызмет қазір осылай көрінеді.',
      items: [
        { src: '/gallery/request-form.jpg', alt: 'Оператордың геолокация сұрау формасы', caption: 'Оператор телефон нөмірін енгізеді' },
        { src: '/gallery/operator.jpg', alt: 'Карта мен зардап шеккен адамға арналған сілтемесі бар оператор экраны', caption: 'Оператор картаны, сілтемені және QR-кодты көреді' },
        { src: '/gallery/victim.png', alt: 'Зардап шеккен адамның телефондағы экраны', caption: 'Адам геолокациясы мен фотосын бөліседі' },
      ],
    },
    news: {
      title: 'Жоба жаңалықтары',
      text: 'Жобаның идеядан жұмыс істейтін қызметке дейінгі жолы.',
      note: 'Күндер ай бойынша берілген.',
      items: [
        { date: '2026 жылғы қыркүйек', title: 'Жобаның басталуы', text: 'ҚБТУ-дағы командамыз мәселені анықтады: жедел қызмет операторлары қоңырау шалушының қайда екенін тез біле алмайды.' },
        { date: '2026 жылғы қазан', title: 'Backend және нақты уақыттағы екі арна', text: 'Біз FastAPI-дегі сервер бөлігін және екі WebSocket арнасын жасадық: біреуі оператор үшін, екіншісі зардап шеккен адам үшін.' },
        { date: '2026 жылғы қазан', title: 'Алғашқы презентация және практика есебі', text: 'Біз идеяны Pre-Demo Day-де таныстырып, практика есебін дайындадық.' },
        { date: '2026 жылғы қараша', title: 'Оператор мен зардап шеккен адамның веб-интерфейсі', text: 'Сұрау формасы, нүктесі бар карта және адамға арналған бет орыс, қазақ және ағылшын тілдерінде пайда болды.' },
        { date: '2026 жылғы қараша', title: 'Android-қолданба, тесттер және CI', text: 'Біз Android-қолданбаны жинап, 28 юнит-тест жазып, кодты автоматты тексеруді қостық.' },
        { date: '2026 жылғы желтоқсан', title: 'emergency-geo.com сайты онлайн', text: 'Қызметтің өз мекенжайы бар: интерфейс Vercel-де, сервер Render-де жұмыс істейді.' },
        { date: '2026 жылғы желтоқсан', title: 'Сілтемені WhatsApp арқылы жіберу', text: 'Сілтеме кез келген нөмірге автоматты түрде баруы үшін WhatsApp Cloud API-ді қосып жатырмыз. Қазір хабарлама шаблонының бекітілуін күтеміз.' },
      ],
    },
    team: {
      title: 'Команда',
      text: 'Біз ҚБТУ-да оқимыз және Emergency Geo-ны бірге жасаймыз.',
      people: [
        { photo: '/team/zhasmin.jpg', name: 'Жасмин Тұрсынова', role: 'CEO, негізін қалаушы', text: 'Backend және Mobile.' },
        { photo: '/team/zeynesh.jpg', name: 'Зейнеш Жолдасова', role: 'Co-founder', text: 'Frontend және UI/UX.' },
        { photo: '/team/maral.jpg', name: 'Марал', role: 'QA', text: 'Тестілеу және сапа.' },
      ],
    },
    contacts: {
      title: 'Байланыс',
      text: 'Орталығыңызда пилот өткізгіңіз немесе серіктестікті талқылағыңыз келе ме? Бізге жазыңыз.',
      place: 'Біз мұндамыз',
      placeText: 'Алматы, ҚБТУ (Ақпараттық технологиялар және инженерия мектебі)',
      mapTitle: 'Карта: ҚБТУ, Алматы',
      email: 'Пошта',
      telegram: 'Telegram',
      instagram: 'Instagram',
    },
  },
};
