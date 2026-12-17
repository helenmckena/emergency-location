import type { Locale } from './translations';

export type SegmentSlug = 'dispatch' | 'rescue' | 'security';

export const SEGMENT_SLUGS: SegmentSlug[] = ['dispatch', 'rescue', 'security'];

export interface SegmentPageContent {
  tag: string;
  title: string;
  lead: string;
  painTitle: string;
  pain: string[];
  valueTitle: string;
  value: { title: string; text: string }[];
  stepsTitle: string;
  steps: string[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  note: string;
}

export interface SegmentCommon {
  back: string;
  others: string;
  open: string;
  emailSubject: string;
}

export const segmentCommon: Record<Locale, SegmentCommon> = {
  ru: {
    back: '← На главную',
    others: 'Другие сегменты',
    open: 'Открыть страницу',
    emailSubject: 'Пилот Emergency Geo',
  },
  en: {
    back: '← Back to home',
    others: 'Other segments',
    open: 'Open page',
    emailSubject: 'Emergency Geo pilot',
  },
  kk: {
    back: '← Басты бетке',
    others: 'Басқа сегменттер',
    open: 'Бетті ашу',
    emailSubject: 'Emergency Geo пилоты',
  },
};

export const segmentPages: Record<
  Locale,
  Record<SegmentSlug, SegmentPageContent>
> = {
  ru: {
    dispatch: {
      tag: 'Диспетчерские центры 112',
      title: 'Точное место звонящего за секунды',
      lead: 'Оператор вводит номер, человек нажимает на ссылку, и точка появляется на карте оператора. Без приложений и без установки оборудования.',
      painTitle: 'Что мешает сегодня',
      pain: [
        'Человек в стрессе не может назвать адрес.',
        'Оператор тратит минуты на уточнения: двор, ориентиры, подъезд.',
        'Каждая потерянная минута отдаляет помощь.',
      ],
      valueTitle: 'Что получает центр',
      value: [
        {
          title: 'Точка на карте',
          text: 'Координаты приходят сами, оператору не нужно расспрашивать.',
        },
        {
          title: 'Работает в браузере',
          text: 'Ничего не устанавливаем: достаточно открыть сайт оператора.',
        },
        {
          title: 'Фото с места',
          text: 'Человек может приложить фото, оператор видит обстановку.',
        },
      ],
      stepsTitle: 'Как это работает',
      steps: [
        'Оператор вводит номер телефона.',
        'Человек получает ссылку в WhatsApp, Telegram или SMS.',
        'Один раз нажимает и делится геопозицией.',
        'Точка появляется на карте оператора в реальном времени.',
      ],
      ctaTitle: 'Попробуйте в вашем центре',
      ctaText: 'Первый пилот бесплатно. Подписка после пилота: 100 000 ₸ в месяц.',
      ctaButton: 'Обсудить пилот',
      note: 'Пилот пока не проведён. Условия и цена предварительные и обсуждаются.',
    },
    rescue: {
      tag: 'Скорая помощь и МЧС',
      title: 'Бригада едет сразу на точку',
      lead: 'Координаты и фото с места приходят ещё по дороге. Бригада не ищет адрес и готовится к вызову заранее.',
      painTitle: 'Что мешает сегодня',
      pain: [
        'В больших дворах, парках и за городом сложно найти место.',
        'Адрес из звонка часто неточный.',
        'Время уходит на поиск, а не на помощь.',
      ],
      valueTitle: 'Что получает бригада',
      value: [
        {
          title: 'Координаты в дороге',
          text: 'Точка обновляется в реальном времени, пока человек делится местом.',
        },
        {
          title: 'Фото с места',
          text: 'Бригада видит обстановку и готовится заранее.',
        },
        {
          title: 'Вызовы вне адреса',
          text: 'Подходит для трасс, парков и мест без точного адреса.',
        },
      ],
      stepsTitle: 'Как это работает',
      steps: [
        'Диспетчер отправляет человеку ссылку.',
        'Человек делится геопозицией и при желании фото.',
        'Диспетчер передаёт точку бригаде.',
        'Бригада едет по координатам, а не по описанию.',
      ],
      ctaTitle: 'Хотите проверить на ваших вызовах?',
      ctaText: 'Подключим сервис к вашему диспетчерскому пункту. Первый пилот бесплатно.',
      ctaButton: 'Обсудить пилот',
      note: 'Пилот пока не проведён. Условия и цена предварительные и обсуждаются.',
    },
    security: {
      tag: 'Охрана, такси и доставка',
      title: 'Найти человека без установки приложения',
      lead: 'Одна временная ссылка вместо регистрации: человек нажимает и делится местом. Это наша гипотеза, её мы проверяем в пилотах.',
      painTitle: 'Что мешает сегодня',
      pain: [
        'Клиента или сотрудника нужно найти быстро.',
        'Просить установить приложение долго и неудобно.',
        'Объяснять по телефону, где человек находится, сложно.',
      ],
      valueTitle: 'Что получает компания',
      value: [
        {
          title: 'Без аккаунта и пароля',
          text: 'Человек просто открывает ссылку.',
        },
        {
          title: 'Ссылка на одну заявку',
          text: 'Она привязана к конкретному запросу, а не к человеку навсегда.',
        },
        {
          title: 'Человек решает сам',
          text: 'Он сам выбирает, делиться ли местом.',
        },
      ],
      stepsTitle: 'Как это работает',
      steps: [
        'Сотрудник вводит номер телефона.',
        'Человек получает временную ссылку.',
        'Нажимает и делится местом.',
        'Сотрудник видит точку на карте.',
      ],
      ctaTitle: 'Проверим вместе',
      ctaText: 'Этот сегмент мы пока только проверяем. Расскажите о вашей задаче, и мы обсудим пилот.',
      ctaButton: 'Рассказать о задаче',
      note: 'Это гипотеза: клиентов в этом сегменте у нас пока нет.',
    },
  },
  en: {
    dispatch: {
      tag: '112 dispatch centers',
      title: "The caller's exact location in seconds",
      lead: 'The operator enters a phone number, the person taps a link, and the point appears on the operator map. No app and no extra equipment.',
      painTitle: 'What gets in the way today',
      pain: [
        'A person under stress cannot name the address.',
        'The operator loses minutes asking about the yard, landmarks and entrance.',
        'Every lost minute delays help.',
      ],
      valueTitle: 'What the center gets',
      value: [
        {
          title: 'A point on the map',
          text: 'Coordinates arrive on their own, no need to ask questions.',
        },
        {
          title: 'Works in the browser',
          text: 'Nothing to install: just open the operator site.',
        },
        {
          title: 'Photo from the scene',
          text: 'The person can attach a photo and the operator sees the situation.',
        },
      ],
      stepsTitle: 'How it works',
      steps: [
        'The operator enters a phone number.',
        'The person gets a link in WhatsApp, Telegram or SMS.',
        'One tap shares the location.',
        'The point appears on the operator map in real time.',
      ],
      ctaTitle: 'Try it in your center',
      ctaText: 'The first pilot is free. After the pilot: 100,000 ₸ per month.',
      ctaButton: 'Discuss a pilot',
      note: 'No pilot has been run yet. Terms and price are preliminary and open to discussion.',
    },
    rescue: {
      tag: 'Ambulance and rescue services',
      title: 'The crew drives straight to the point',
      lead: 'Coordinates and a photo from the scene arrive while the crew is on the way. No searching for the address, and the crew can prepare in advance.',
      painTitle: 'What gets in the way today',
      pain: [
        'Large yards, parks and areas outside the city are hard to search.',
        'The address from the call is often inaccurate.',
        'Time goes into searching, not into helping.',
      ],
      valueTitle: 'What the crew gets',
      value: [
        {
          title: 'Coordinates on the way',
          text: 'The point updates in real time while the person shares the location.',
        },
        {
          title: 'Photo from the scene',
          text: 'The crew sees the situation and prepares ahead.',
        },
        {
          title: 'Calls without an address',
          text: 'Works for highways, parks and places with no exact address.',
        },
      ],
      stepsTitle: 'How it works',
      steps: [
        'The dispatcher sends the person a link.',
        'The person shares the location and, if they want, a photo.',
        'The dispatcher passes the point to the crew.',
        'The crew follows coordinates, not a description.',
      ],
      ctaTitle: 'Want to test it on your calls?',
      ctaText: 'We will connect the service to your dispatch point. The first pilot is free.',
      ctaButton: 'Discuss a pilot',
      note: 'No pilot has been run yet. Terms and price are preliminary and open to discussion.',
    },
    security: {
      tag: 'Security, taxi and delivery',
      title: 'Find a person without installing an app',
      lead: 'One temporary link instead of registration: the person taps it and shares their location. This is our hypothesis, and we test it in pilots.',
      painTitle: 'What gets in the way today',
      pain: [
        'A customer or employee must be found quickly.',
        'Asking them to install an app is slow and inconvenient.',
        'Explaining your location by phone is hard.',
      ],
      valueTitle: 'What the company gets',
      value: [
        {
          title: 'No account or password',
          text: 'The person just opens the link.',
        },
        {
          title: 'One link per request',
          text: 'It is tied to a single request, not to the person forever.',
        },
        {
          title: 'The person decides',
          text: 'They choose whether to share their location.',
        },
      ],
      stepsTitle: 'How it works',
      steps: [
        'An employee enters a phone number.',
        'The person gets a temporary link.',
        'They tap it and share their location.',
        'The employee sees the point on the map.',
      ],
      ctaTitle: "Let's test it together",
      ctaText: 'We are only testing this segment so far. Tell us about your task and we will discuss a pilot.',
      ctaButton: 'Tell us your task',
      note: 'This is a hypothesis: we have no customers in this segment yet.',
    },
  },
  kk: {
    dispatch: {
      tag: '112 диспетчерлік орталықтары',
      title: 'Қоңырау шалушының нақты орны бірнеше секундта',
      lead: 'Оператор нөмірді енгізеді, адам сілтемені басады, нүкте оператордың картасында пайда болады. Қолданбасыз және қосымша жабдықсыз.',
      painTitle: 'Бүгін не кедергі жасайды',
      pain: [
        'Қобалжыған адам мекенжайын айта алмайды.',
        'Оператор аула, бағдар және кіреберісті нақтылауға минут жоғалтады.',
        'Әр жоғалған минут көмекті кешіктіреді.',
      ],
      valueTitle: 'Орталық не алады',
      value: [
        {
          title: 'Картадағы нүкте',
          text: 'Координаттар өздігінен келеді, сұрақ қоюдың қажеті жоқ.',
        },
        {
          title: 'Браузерде жұмыс істейді',
          text: 'Ештеңе орнатпаймыз: оператор сайтын ашу жеткілікті.',
        },
        {
          title: 'Оқиға орнынан фото',
          text: 'Адам фото тіркей алады, оператор жағдайды көреді.',
        },
      ],
      stepsTitle: 'Қалай жұмыс істейді',
      steps: [
        'Оператор телефон нөмірін енгізеді.',
        'Адам WhatsApp, Telegram немесе SMS арқылы сілтеме алады.',
        'Бір рет басып, геолокациясымен бөліседі.',
        'Нүкте оператордың картасында нақты уақытта шығады.',
      ],
      ctaTitle: 'Орталығыңызда сынап көріңіз',
      ctaText: 'Алғашқы пилот тегін. Пилоттан кейін: айына 100 000 ₸.',
      ctaButton: 'Пилотты талқылау',
      note: 'Пилот әлі өткізілген жоқ. Шарттар мен баға алдын ала, талқыланады.',
    },
    rescue: {
      tag: 'Жедел жәрдем және құтқарушылар',
      title: 'Бригада тікелей нүктеге барады',
      lead: 'Координаттар мен оқиға орнынан фото бригада жолда келе жатқанда түседі. Мекенжай іздеу қажет емес, бригада алдын ала дайындалады.',
      painTitle: 'Бүгін не кедергі жасайды',
      pain: [
        'Үлкен аулаларда, саябақтарда және қаладан тыс жерде орынды табу қиын.',
        'Қоңыраудағы мекенжай жиі дәл болмайды.',
        'Уақыт көмекке емес, іздеуге кетеді.',
      ],
      valueTitle: 'Бригада не алады',
      value: [
        {
          title: 'Жолда координаттар',
          text: 'Адам орнымен бөліскен кезде нүкте нақты уақытта жаңарады.',
        },
        {
          title: 'Оқиға орнынан фото',
          text: 'Бригада жағдайды көріп, алдын ала дайындалады.',
        },
        {
          title: 'Мекенжайсыз шақырулар',
          text: 'Тас жол, саябақ және нақты мекенжайы жоқ жерлерге жарайды.',
        },
      ],
      stepsTitle: 'Қалай жұмыс істейді',
      steps: [
        'Диспетчер адамға сілтеме жібереді.',
        'Адам геолокациясымен және қаласа фотомен бөліседі.',
        'Диспетчер нүктені бригадаға береді.',
        'Бригада сипаттамамен емес, координатпен барады.',
      ],
      ctaTitle: 'Шақыруларыңызда сынағыңыз келе ме?',
      ctaText: 'Сервисті диспетчерлік пунктіңізге қосамыз. Алғашқы пилот тегін.',
      ctaButton: 'Пилотты талқылау',
      note: 'Пилот әлі өткізілген жоқ. Шарттар мен баға алдын ала, талқыланады.',
    },
    security: {
      tag: 'Күзет, такси және жеткізу',
      title: 'Қолданба орнатпай адамды табу',
      lead: 'Тіркелудің орнына бір уақытша сілтеме: адам басып, орнымен бөліседі. Бұл біздің гипотезамыз, оны пилоттарда тексереміз.',
      painTitle: 'Бүгін не кедергі жасайды',
      pain: [
        'Клиентті немесе қызметкерді тез табу керек.',
        'Қолданба орнатуды сұрау ұзақ әрі ыңғайсыз.',
        'Телефонмен орнын түсіндіру қиын.',
      ],
      valueTitle: 'Компания не алады',
      value: [
        {
          title: 'Аккаунт пен құпиясөзсіз',
          text: 'Адам сілтемені жай ғана ашады.',
        },
        {
          title: 'Бір өтінімге бір сілтеме',
          text: 'Ол адамға мәңгілікке емес, нақты сұрауға байланған.',
        },
        {
          title: 'Адам өзі шешеді',
          text: 'Орнымен бөлісу-бөліспеуді өзі таңдайды.',
        },
      ],
      stepsTitle: 'Қалай жұмыс істейді',
      steps: [
        'Қызметкер телефон нөмірін енгізеді.',
        'Адам уақытша сілтеме алады.',
        'Басып, орнымен бөліседі.',
        'Қызметкер нүктені картада көреді.',
      ],
      ctaTitle: 'Бірге сынап көрейік',
      ctaText: 'Бұл сегментті әзірге тек тексеріп жатырмыз. Міндетіңізді айтыңыз, пилотты талқылаймыз.',
      ctaButton: 'Міндетті айту',
      note: 'Бұл гипотеза: бұл сегментте әзірге клиенттеріміз жоқ.',
    },
  },
};
