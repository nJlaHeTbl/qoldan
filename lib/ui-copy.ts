// Interface texts of the newer screens (auctions, characteristics, phone, profile data, request edit,
// smart search) in Russian, Kazakh and English. Kazakh texts must be proof-read by a native speaker.
// Server error messages stay in Russian for now; the client shows them as returned.

export type Lang = 'ru' | 'kk' | 'en';
/** Functional cookie with the chosen interface language, so server-rendered pages can use it too. */
export const LANG_COOKIE = 'qoldan-lang';
export const LANG_CHANGE_EVENT = 'qoldan-lang-change';
export const parseLang = (value: unknown): Lang => (value === 'kk' || value === 'en' ? value : 'ru');
/** Browser only: remember the language for server-rendered pages (one year, whole site). */
export function storeLangCookie(lang: Lang) {
  try {
    document.cookie = `${LANG_COOKIE}=${lang}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
    // Lets always-mounted parts (footer, cookie notice) follow a language switch without a reload.
    window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
  } catch {
    // Cookies blocked: server pages stay in Russian, the main page still follows the choice.
  }
}

const locale = { ru: 'ru-RU', kk: 'kk-KZ', en: 'en-US' } as const;
// Kazakhstan groups digits with spaces in both Russian and Kazakh (45 000 ₸), so kk uses the ru format.
export const money = (value: number, lang: Lang = 'ru') => `${value.toLocaleString(lang === 'en' ? 'en-US' : 'ru-RU')} ₸`;
export const dateTime = (ms: number, lang: Lang = 'ru') =>
  new Date(ms).toLocaleString(locale[lang], { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });

export const COPY = {
  ru: {
    auction: {
      region: 'Онлайн-торги', live: 'Идут торги', scheduled: 'Скоро начнутся', cancelled: 'Торги отменены', ended: 'Торги завершены',
      timeLeft: 'Осталось времени', startPrice: 'Стартовая цена', currentBid: 'Текущая ставка',
      bids: (n: number) => `Ставок: ${n}`, noBids: 'Ставок пока нет', hasReserve: ' · есть резервная цена',
      youLead: 'Ваша ставка лидирует', outbid: 'Вашу ставку перебили',
      youWon: 'Вы победили. Свяжитесь с продавцом через чат Qoldan', sellerSold: '. Победитель напишет вам в чате',
      resultSold: 'Торги завершены: есть победитель', resultReserve: 'Торги завершены: резервная цена не достигнута', resultNone: 'Торги завершены без ставок',
      yourAuction: 'Это ваши торги. Делать ставки нельзя.', cancel: 'Отменить торги',
      cancelConfirm: 'Отменить торги? Это возможно только пока нет ставок.', cancelled_ok: 'Торги отменены', cancelFailed: 'Не удалось отменить торги',
      yourBid: 'Ваша ставка, ₸', atLeast: (min: string, step: string) => `Не меньше ${min} (шаг ${step})`,
      rulesBefore: 'Мне есть 18 лет, я принимаю', rulesLink: 'правила торгов', rulesAfter: '. Ставку нельзя отозвать.',
      sending: 'Отправляем…', leading: 'Вы лидируете', placeBid: 'Сделать ставку', signIn: 'Войдите, чтобы участвовать в торгах',
      tooLow: (min: string) => `Ставка не меньше ${min}`, failed: 'Не удалось сделать ставку', accepted: (v: string) => `Ставка ${v} принята. Вы лидируете`,
      history: 'История ставок', you: 'Вы', participant: (n: string) => n, collapse: 'Свернуть', showAll: (n: number) => `Показать все (${n})`,
      footnote: 'Деньги через Qoldan не проходят: после торгов победитель и продавец договариваются напрямую.',
      newBid: (v: string) => `Новая ставка: ${v}`,
      extended: 'Ставка в последние минуты — торги продлены',
    },
    myAuctions: {
      title: 'Мои торги', kicker: 'ОНЛАЙН-ТОРГИ', lead: 'Ваши ставки и торги, которые вы ведёте. Данные обновляются сами.',
      loadFailed: 'Не удалось загрузить торги. Попробуйте позже.', loading: 'Загружаем…',
      emptyTitle: 'Торгов пока нет', emptyText: 'Выставьте товар на торги при публикации или сделайте ставку в чужих торгах.',
      running: 'Идут сейчас', archive: 'Архив', start: (v: string) => `Старт ${v}`, bid: (v: string) => `Ставка ${v}`,
      selling: 'вы продаёте', bidding: 'вы участвуете', outbid: 'Вашу ставку перебили · ', leading: 'Вы лидируете · ',
      cancelled: 'Отменены', scheduled: 'Скоро начнутся', left: (d: number, h: number, m: number) => (d > 0 ? `Осталось ${d} д ${h} ч` : h > 0 ? `Осталось ${h} ч ${m} мин` : `Осталось ${m} мин`),
      won: 'Вы победили', sold: 'Продано', ended: 'Завершены', reserve: 'Резервная цена не достигнута', none: 'Завершены без ставок',
    },
    saleMode: {
      legend: 'Способ продажи', fixed: 'Фиксированная цена', auction: 'Онлайн-торги',
      hint: 'Цена выше станет стартовой. После первой ставки условия изменить нельзя, а торги отменить нельзя. Деньги через Qoldan не проходят.',
      rules: 'Правила торгов', step: 'Шаг ставки, ₸', reserve: 'Резервная цена, ₸ (необязательно)', reservePlaceholder: 'Скрыта от участников',
      duration: 'Длительность', durations: { 24: '1 сутки', 72: '3 суток', 168: '7 суток' } as Record<number, string>,
    },
    attrs: {
      machinery: 'Условия работы техники', operator: 'Оператор', notSet: 'Не указано', withOperator: 'С оператором', withoutOperator: 'Без оператора',
      rate: 'Цена указана за', area: 'Район работ', areaPlaceholder: 'Например, Коксуский и Ескельдинский районы', travel: 'Возможен выезд к заказчику',
      materials: 'Партия', quantity: 'Количество', unit: 'Единица', condition: 'Состояние', partial: 'Можно купить часть партии',
      rental: 'Условия аренды', deposit: 'Залог, ₸ (0 — без залога)', minTerm: 'Минимальный срок', minTermPlaceholder: 'Например, 1 день',
      values: {} as Record<string, string>,
    },
    phone: { show: 'Показать телефон', call: 'Позвонить', loading: 'Загрузка…', signIn: 'Войдите, чтобы увидеть номер', failed: 'Не удалось получить номер. Попробуйте позже.', offline: 'Нет связи. Попробуйте ещё раз.', hidden: 'Владелец не показывает номер. Напишите ему в чате Qoldan.', greeting: 'Здравствуйте! Пишу по объявлению Qoldan' },
    home: { kicker: 'ОНЛАЙН-ТОРГИ', endingSoon: 'Скоро заканчиваются торги', bids: (n: number) => `ставок: ${n}`, noBids: 'ставок нет', until: 'До' },
    catalogFilters: {
      listingSource: 'Источник объявлений',
      sortListings: 'Сортировка объявлений',
      turnOffNearby: 'Выключите «Рядом со мной»: точная геопозиция не сохраняется',
      notifyMatches: 'Получать новые реальные совпадения',
      noSearch: 'Сначала задайте условие поиска',
      allListings: 'Все объявления',
      allCategories: 'Все категории',
      radius: 'Радиус',
      kilometers: 'км',
      enableGps: 'сначала включите GPS',
      distanceAccuracy: 'Точные точки считаются точно, остальные — приблизительно',
      regionOnly: 'Без геопозиции каталог фильтруется только по региону',
      deliveryOnly: 'С доставкой',
      companyOnly: 'Магазины и компании',
      reset: 'Сбросить',
      livestockTitle: 'Подберите животных',
      livestockNote: 'Три простых фильтра — без сложной анкеты',
      allLivestockTypes: 'Все виды',
      livestockQuantity: 'Количество',
      livestockPriceMode: 'Цена указана',
      anyQuantity: 'Любое количество',
      oneAnimal: '1 голова',
      smallGroup: '2–10 голов',
      largeGroup: '11 и больше',
      anyPrice: 'Любая цена',
      wholeGroup: 'За всю группу',
    },
    savedSearch: {
      kicker: 'ПЕРСОНАЛЬНЫЙ ПОИСК',
      title: 'Сохранённые поиски',
      lead: 'Qoldan следит только за настоящими объявлениями и покажет новые совпадения здесь и в уведомлениях.',
      emptyTitle: 'Поисков пока нет',
      emptyText: 'Выберите запрос, регион или фильтр в каталоге и нажмите «Сохранить поиск».',
      query: (value: string) => `Запрос: ${value}`,
      newMatches: (count: number) => count === 1 ? '1 новое' : `${count} новых`,
      totalMatches: (count: number) => `Сейчас найдено: ${count}`,
      show: 'Показать',
      delete: (name: string) => `Удалить поиск ${name}`,
      open: 'Открыть сохранённые поиски',
      missingCriteria: 'Сначала задайте запрос, регион или фильтр',
      saved: 'Поиск сохранён — новые объявления появятся в уведомлениях',
      saveFailed: 'Не удалось сохранить поиск',
      viewFailed: 'Не удалось отметить поиск просмотренным',
      deleted: 'Сохранённый поиск удалён',
      deleteFailed: 'Не удалось удалить поиск',
    },
    profileData: {
      title: 'Мои данные', text: 'Скачайте всё, что Qoldan хранит о вас, или удалите аккаунт вместе с объявлениями, заявками, откликами и сообщениями.',
      download: 'Скачать мои данные', delete: 'Удалить аккаунт', deleting: 'Удаляем…', myAuctions: 'Мои торги',
      confirm: 'Аккаунт, объявления, заявки, отклики, сообщения и фото будут удалены без возможности восстановления. Чтобы подтвердить, введите УДАЛИТЬ',
      notConfirmed: 'Аккаунт не удалён: нужно ввести слово УДАЛИТЬ', deleted: 'Аккаунт и данные удалены', failed: 'Не удалось удалить аккаунт',
    },
    listingEdit: { edit: 'Изменить объявление', hint: 'Можно изменить название, цену, описание, условия, фото и место. Категория и тип остаются как при публикации.', photo: 'Фото', photoChange: 'Заменить фото', photoNew: 'Новое фото — сохранится вместе с изменениями', photoTooBig: 'Фото слишком большое — выберите файл до 5 МБ', photoType: 'Нужен файл JPG, PNG или WebP', title: 'Название', price: 'Цена', unit: 'За что цена (необязательно)', unitHint: 'например: / час, / га, / шт', available: 'Когда доступно (необязательно)', description: 'Описание', delivery: 'Есть доставка или выезд', showPhone: 'Показывать номер вошедшим пользователям по кнопке', phone: 'Телефон', save: 'Сохранить изменения', saving: 'Сохраняем…', cancel: 'Отмена', saved: 'Объявление обновлено', failed: 'Не удалось сохранить объявление', auctionLocked: 'Объявление с торгами изменить нельзя: покупатели должны видеть то, за что торгуются.', housingHint: 'Жильё изменяется в разделе «Жильё».' },
    requestEdit: { edit: 'Изменить', hint: 'Изменить заявку можно, пока на неё никто не откликнулся.', what: 'Что нужно', where: 'Где', when: 'Когда', budget: 'Бюджет', save: 'Сохранить', saving: 'Сохраняем…', cancel: 'Отмена', saved: 'Заявка обновлена', failed: 'Не удалось сохранить заявку' },
    compare: { add: 'Сравнить', remove: 'Убрать из сравнения', open: (n: number) => `Сравнить (${n})`, title: 'Сравнение объявлений', clear: 'Очистить', max: 'Сравнить можно до 3 объявлений', price: 'Цена', category: 'Категория', type: 'Тип', place: 'Где', seller: 'Продавец', delivery: 'Доставка или выезд', yes: 'Да', no: 'Нет', details: 'Характе­ристики', auction: 'Торги', none: '—', empty: 'Добавьте объявления кнопкой «Сравнить» на карточке.' },
    signIn: { title: 'Вход в Qoldan', lead: 'Без пароля: пришлём одноразовый код.', phone: 'Телефон', email: 'E-mail', phoneLabel: 'Номер телефона', emailLabel: 'Адрес e-mail', consentBefore: 'Соглашаюсь на обработку номера или e-mail для входа по', consentLink: 'политике данных', getCode: 'Получить код', sending: 'Отправляем…', codeSent: (d: string) => `Код отправлен на ${d}`, codeLabel: 'Код из 6 цифр', submit: 'Войти', checking: 'Проверяем…', resend: 'Отправить код ещё раз', resendIn: (s: number) => `Повторно через ${s} с`, change: 'Изменить', failed: 'Не получилось. Попробуйте ещё раз.' },
    response: { withdraw: 'Снять отклик', withdrawing: 'Снимаем…', confirm: 'Снять ваш отклик с заявки?', done: 'Отклик снят', failed: 'Не удалось снять отклик' },
    empty: {
      title: 'Ничего не нашли',
      titleQuery: (q: string) => `По запросу «${q}» ничего нет`,
      filters: 'Попробуйте другой регион, уберите часть фильтров или опишите, что нужно, в заявке — исполнители откликнутся сами.',
      reset: 'Сбросить фильтры',
      mineTitle: 'У вас пока нет объявлений',
      mine: 'Разместите технику, жильё, услугу или товар — объявление появится здесь после публикации.',
      addListing: 'Разместить объявление',
      favoritesTitle: 'В избранном пусто',
      favorites: 'Нажимайте на сердечко у объявления, чтобы вернуться к нему позже.',
      browseAll: 'Смотреть все объявления',
    },
    search: { understood: 'Понял запрос', rent: 'аренда', sale: 'продажа', service: 'услуга', from: (v: string) => `от ${v}`, upTo: (v: string) => `до ${v}`, notFound: 'Не нашли? Создайте заявку', whatsapp: 'Отправить в WhatsApp' },
    shell: { confirmTitle: 'Подтвердите действие', confirmYes: 'Подтвердить', confirmNo: 'Отмена', confirmTypeLabel: (word: string) => `Введите ${word}, чтобы подтвердить`, notFoundTitle: 'Такой страницы нет', notFoundText: 'Ссылка устарела или адрес набран с ошибкой. Начните с каталога — там всё нужное рядом.', notFoundHome: 'На главную', openListing: 'Открыть объявление: ', demoChip: 'ДЕМО · ПРИМЕР', paused: 'На паузе', favRemove: 'Удалить из избранного', favAdd: 'Добавить в избранное', delivery: 'Есть доставка', verifiedBiz: 'Бизнес подтверждён Qoldan', regionChosen: 'Выбран регион: ', workDone: 'Работа выполнена', youChosen: 'Вы выбраны', workerChosen: 'Исполнитель выбран', closed: 'Закрыта', dirAgro: 'Сельское хозяйство', dirBuild: 'Стройка и материалы', dirRent: 'Аренда вещей', saveSearch: 'Сохранить поиск', saving: 'Сохраняем…', requestSource: 'Источник заявки виден сразу', requestSourceNote: 'Демо-примеры не принадлежат реальным заказчикам.', requestSourceLabel: 'Источник заявок', requestFilters: 'Фильтр заявок', priceExample: 'ПРИМЕР ОТОБРАЖЕНИЯ ЦЕНЫ', auctionDemo: 'ДЕМО АУКЦИОНА', auctionTitle: '600 кг картона · Алматы', auctionNote: 'Самовывоз из Алатауского района до 4 сентября', bestBid: 'Лучшая ставка', offers: 'Предложений', placeBid: 'Сделать ставку', pointSet: 'точка указана', placeSet: 'место указано', fixMap: 'Исправить карту и населённые пункты', skip: 'К содержимому' },
  },
  kk: {
    auction: {
      region: 'Онлайн-сауда', live: 'Сауда жүріп жатыр', scheduled: 'Жақында басталады', cancelled: 'Сауда тоқтатылды', ended: 'Сауда аяқталды',
      timeLeft: 'Қалған уақыт', startPrice: 'Бастапқы баға', currentBid: 'Ағымдағы ұсыныс',
      bids: (n: number) => `Ұсыныстар: ${n}`, noBids: 'Әзірге ұсыныс жоқ', hasReserve: ' · резервтік баға бар',
      youLead: 'Сіздің ұсынысыңыз алда', outbid: 'Сіздің ұсынысыңызды асырып кетті',
      youWon: 'Сіз жеңдіңіз. Сатушымен Qoldan чаты арқылы байланысыңыз', sellerSold: '. Жеңімпаз сізге чатта жазады',
      resultSold: 'Сауда аяқталды: жеңімпаз бар', resultReserve: 'Сауда аяқталды: резервтік бағаға жетпеді', resultNone: 'Сауда ұсыныссыз аяқталды',
      yourAuction: 'Бұл сіздің саудаңыз. Ұсыныс жасауға болмайды.', cancel: 'Сауданы тоқтату',
      cancelConfirm: 'Сауданы тоқтатасыз ба? Бұл ұсыныс болмаған кезде ғана мүмкін.', cancelled_ok: 'Сауда тоқтатылды', cancelFailed: 'Сауданы тоқтату мүмкін болмады',
      yourBid: 'Сіздің ұсынысыңыз, ₸', atLeast: (min: string, step: string) => `Кемінде ${min} (қадам ${step})`,
      rulesBefore: 'Маған 18 жас толды, мен', rulesLink: 'сауда ережелерін', rulesAfter: ' қабылдаймын. Ұсынысты қайтарып алуға болмайды.',
      sending: 'Жіберілуде…', leading: 'Сіз алдасыз', placeBid: 'Ұсыныс жасау', signIn: 'Саудаға қатысу үшін кіріңіз',
      tooLow: (min: string) => `Ұсыныс кемінде ${min}`, failed: 'Ұсыныс жасау мүмкін болмады', accepted: (v: string) => `${v} ұсынысы қабылданды. Сіз алдасыз`,
      history: 'Ұсыныстар тарихы', you: 'Сіз', participant: (n: string) => n.replace('Участник', 'Қатысушы'), collapse: 'Жию', showAll: (n: number) => `Барлығын көрсету (${n})`,
      footnote: 'Ақша Qoldan арқылы өтпейді: саудадан кейін жеңімпаз бен сатушы тікелей келіседі.',
      newBid: (v: string) => `Жаңа ставка: ${v}`,
      extended: 'Соңғы минуттардағы ставка — сауда ұзартылды',
    },
    myAuctions: {
      title: 'Менің саудаларым', kicker: 'ОНЛАЙН-САУДА', lead: 'Сіздің ұсыныстарыңыз және сіз жүргізетін саудалар. Деректер өздігінен жаңарады.',
      loadFailed: 'Саудаларды жүктеу мүмкін болмады. Кейінірек көріңіз.', loading: 'Жүктелуде…',
      emptyTitle: 'Әзірге сауда жоқ', emptyText: 'Жариялау кезінде тауарды саудаға қойыңыз немесе басқа саудада ұсыныс жасаңыз.',
      running: 'Қазір жүріп жатыр', archive: 'Мұрағат', start: (v: string) => `Бастапқы ${v}`, bid: (v: string) => `Ұсыныс ${v}`,
      selling: 'сіз сатасыз', bidding: 'сіз қатысасыз', outbid: 'Ұсынысыңызды асырып кетті · ', leading: 'Сіз алдасыз · ',
      cancelled: 'Тоқтатылды', scheduled: 'Жақында басталады', left: (d: number, h: number, m: number) => (d > 0 ? `${d} к ${h} сағ қалды` : h > 0 ? `${h} сағ ${m} мин қалды` : `${m} мин қалды`),
      won: 'Сіз жеңдіңіз', sold: 'Сатылды', ended: 'Аяқталды', reserve: 'Резервтік бағаға жетпеді', none: 'Ұсыныссыз аяқталды',
    },
    saleMode: {
      legend: 'Сату тәсілі', fixed: 'Белгіленген баға', auction: 'Онлайн-сауда',
      hint: 'Жоғарыдағы баға бастапқы болады. Алғашқы ұсыныстан кейін шарттарды өзгертуге де, сауданы тоқтатуға да болмайды. Ақша Qoldan арқылы өтпейді.',
      rules: 'Сауда ережелері', step: 'Ұсыныс қадамы, ₸', reserve: 'Резервтік баға, ₸ (міндетті емес)', reservePlaceholder: 'Қатысушылардан жасырын',
      duration: 'Ұзақтығы', durations: { 24: '1 тәулік', 72: '3 тәулік', 168: '7 тәулік' } as Record<number, string>,
    },
    attrs: {
      machinery: 'Техника жұмысының шарттары', operator: 'Оператор', notSet: 'Көрсетілмеген', withOperator: 'Оператормен', withoutOperator: 'Операторсыз',
      rate: 'Баға неге көрсетілген', area: 'Жұмыс ауданы', areaPlaceholder: 'Мысалы, Көксу және Ескелді аудандары', travel: 'Тапсырыс берушіге бару мүмкін',
      materials: 'Партия', quantity: 'Саны', unit: 'Өлшем бірлігі', condition: 'Жағдайы', partial: 'Партияның бір бөлігін сатып алуға болады',
      rental: 'Жалға беру шарттары', deposit: 'Кепіл, ₸ (0 — кепілсіз)', minTerm: 'Ең аз мерзім', minTermPlaceholder: 'Мысалы, 1 күн',
      values: { 'час': 'сағат', 'га': 'га', 'смена': 'ауысым', 'день': 'күн', 'рейс': 'рейс', 'неделя': 'апта', 'месяц': 'ай', 'новое': 'жаңа', 'б/у': 'қолданылған', 'остатки': 'қалдықтар', 'шт': 'дана', 'поддон': 'поддон', 'мешок': 'қап' } as Record<string, string>,
    },
    phone: { show: 'Телефонды көрсету', call: 'Қоңырау шалу', loading: 'Жүктелуде…', signIn: 'Нөмірді көру үшін кіріңіз', failed: 'Нөмірді алу мүмкін болмады. Кейінірек көріңіз.', offline: 'Байланыс жоқ. Қайта көріңіз.', hidden: 'Иесі нөмірін көрсетпейді. Оған Qoldan чатында жазыңыз.', greeting: 'Сәлеметсіз бе! Qoldan хабарландыруы бойынша жазып тұрмын' },
    home: { kicker: 'ОНЛАЙН-САУДА', endingSoon: 'Жақында аяқталатын саудалар', bids: (n: number) => `ұсыныс: ${n}`, noBids: 'ұсыныс жоқ', until: 'Дейін' },
    catalogFilters: {
      listingSource: 'Хабарландыру көзі',
      sortListings: 'Хабарландыруларды сұрыптау',
      turnOffNearby: '«Маған жақын» режимін өшіріңіз: нақты орналасқан жеріңіз сақталмайды',
      notifyMatches: 'Жаңа сәйкес нақты хабарландыруларды алу',
      noSearch: 'Алдымен іздеу шартын көрсетіңіз',
      allListings: 'Барлық хабарландырулар',
      allCategories: 'Барлық санаттар',
      radius: 'Радиус',
      kilometers: 'км',
      enableGps: 'алдымен GPS қосыңыз',
      distanceAccuracy: 'Нақты нүктелерге дейінгі қашықтық дәл, қалғаны шамамен есептеледі',
      regionOnly: 'Геолокациясыз каталог тек өңір бойынша сүзіледі',
      deliveryOnly: 'Жеткізу бар',
      companyOnly: 'Дүкендер мен компаниялар',
      reset: 'Қалпына келтіру',
      livestockTitle: 'Мал таңдаңыз',
      livestockNote: 'Үш қарапайым сүзгі',
      allLivestockTypes: 'Барлық түрлер',
      livestockQuantity: 'Саны',
      livestockPriceMode: 'Баға қалай көрсетілген',
      anyQuantity: 'Кез келген сан',
      oneAnimal: '1 бас',
      smallGroup: '2–10 бас',
      largeGroup: '11 және одан көп',
      anyPrice: 'Кез келген баға',
      wholeGroup: 'Бүкіл топ үшін',
    },
    savedSearch: {
      kicker: 'ЖЕКЕ ІЗДЕУ',
      title: 'Сақталған іздеулер',
      lead: 'Qoldan тек нақты хабарландыруларды қадағалап, жаңа нәтижелерді осы жерде және хабарландыруларда көрсетеді.',
      emptyTitle: 'Әзірге сақталған іздеу жоқ',
      emptyText: 'Каталогта сұрау, өңір немесе сүзгі таңдап, «Іздеуді сақтау» түймесін басыңыз.',
      query: (value: string) => `Сұрау: ${value}`,
      newMatches: (count: number) => `${count} жаңа нәтиже`,
      totalMatches: (count: number) => `Қазір табылғаны: ${count}`,
      show: 'Көрсету',
      delete: (name: string) => `«${name}» іздеуін жою`,
      open: 'Сақталған іздеулерді ашу',
      missingCriteria: 'Алдымен сұрау, өңір немесе сүзгі таңдаңыз',
      saved: 'Іздеу сақталды. Жаңа хабарландырулар туралы ескерту аласыз',
      saveFailed: 'Іздеуді сақтау мүмкін болмады',
      viewFailed: 'Іздеуді қаралған деп белгілеу мүмкін болмады',
      deleted: 'Сақталған іздеу жойылды',
      deleteFailed: 'Іздеуді жою мүмкін болмады',
    },
    profileData: {
      title: 'Менің деректерім', text: 'Qoldan сіз туралы сақтайтынның бәрін жүктеп алыңыз немесе аккаунтты хабарландырулармен, өтінімдермен, жауаптармен және хабарламалармен бірге жойыңыз.',
      download: 'Деректерімді жүктеу', delete: 'Аккаунтты жою', deleting: 'Жойылуда…', myAuctions: 'Менің саудаларым',
      confirm: 'Аккаунт, хабарландырулар, өтінімдер, жауаптар, хабарламалар және фотолар қалпына келтіру мүмкіндігінсіз жойылады. Растау үшін УДАЛИТЬ сөзін енгізіңіз',
      notConfirmed: 'Аккаунт жойылмады: УДАЛИТЬ сөзін енгізу керек', deleted: 'Аккаунт және деректер жойылды', failed: 'Аккаунтты жою мүмкін болмады',
    },
    listingEdit: { edit: 'Хабарландыруды өзгерту', hint: 'Атауын, бағасын, сипаттамасын, шарттарын, фотосын және орнын өзгертуге болады. Санаты мен түрі жарияланған күйінде қалады.', photo: 'Фото', photoChange: 'Фотоны ауыстыру', photoNew: 'Жаңа фото — өзгерістермен бірге сақталады', photoTooBig: 'Фото тым үлкен — 5 МБ-қа дейінгі файлды таңдаңыз', photoType: 'JPG, PNG немесе WebP файлы керек', title: 'Атауы', price: 'Бағасы', unit: 'Баға неге (міндетті емес)', unitHint: 'мысалы: / сағат, / га, / дана', available: 'Қашан қолжетімді (міндетті емес)', description: 'Сипаттамасы', delivery: 'Жеткізу немесе шығу бар', showPhone: 'Кірген пайдаланушыларға нөмірді батырма арқылы көрсету', phone: 'Телефон', save: 'Өзгерістерді сақтау', saving: 'Сақтап жатырмыз…', cancel: 'Бас тарту', saved: 'Хабарландыру жаңартылды', failed: 'Хабарландыруды сақтау мүмкін болмады', auctionLocked: 'Саудаға қойылған хабарландыруды өзгертуге болмайды: сатып алушылар неге сауда жасап жатқанын көруі керек.', housingHint: 'Тұрғын үй «Тұрғын үй» бөлімінде өзгертіледі.' },
    requestEdit: { edit: 'Өзгерту', hint: 'Өтінімге ешкім жауап бермегенше оны өзгертуге болады.', what: 'Не керек', where: 'Қайда', when: 'Қашан', budget: 'Бюджет', save: 'Сақтау', saving: 'Сақталуда…', cancel: 'Бас тарту', saved: 'Өтінім жаңартылды', failed: 'Өтінімді сақтау мүмкін болмады' },
    compare: { add: 'Салыстыру', remove: 'Салыстырудан алып тастау', open: (n: number) => `Салыстыру (${n})`, title: 'Хабарландыруларды салыстыру', clear: 'Тазалау', max: '3 хабарландыруға дейін салыстыруға болады', price: 'Баға', category: 'Санат', type: 'Түрі', place: 'Қайда', seller: 'Сатушы', delivery: 'Жеткізу немесе бару', yes: 'Иә', no: 'Жоқ', details: 'Сипатта­малар', auction: 'Сауда', none: '—', empty: 'Карточкадағы «Салыстыру» батырмасымен хабарландыру қосыңыз.' },
    signIn: { title: 'Qoldan-ға кіру', lead: 'Құпиясөзсіз: бір реттік код жібереміз.', phone: 'Телефон', email: 'E-mail', phoneLabel: 'Телефон нөмірі', emailLabel: 'E-mail мекенжайы', consentBefore: 'Кіру үшін нөмірімді немесе e-mail-ді өңдеуге келісемін:', consentLink: 'деректер саясаты', getCode: 'Код алу', sending: 'Жіберілуде…', codeSent: (d: string) => `Код ${d} мекенжайына жіберілді`, codeLabel: '6 саннан тұратын код', submit: 'Кіру', checking: 'Тексерілуде…', resend: 'Кодты қайта жіберу', resendIn: (s: number) => `${s} с кейін қайта`, change: 'Өзгерту', failed: 'Болмады. Қайта көріңіз.' },
    response: { withdraw: 'Жауапты қайтарып алу', withdrawing: 'Қайтарылуда…', confirm: 'Өтінімге берген жауабыңызды қайтарып аласыз ба?', done: 'Жауап қайтарылды', failed: 'Жауапты қайтару мүмкін болмады' },
    empty: {
      title: 'Ештеңе табылмады',
      titleQuery: (q: string) => `«${q}» сұранысы бойынша ештеңе жоқ`,
      filters: 'Басқа өңірді таңдаңыз, сүзгілердің бір бөлігін алып тастаңыз немесе не керегін өтінімде жазыңыз — орындаушылар өздері хабарласады.',
      reset: 'Сүзгілерді тазалау',
      mineTitle: 'Сізде әзірге хабарландыру жоқ',
      mine: 'Техника, баспана, қызмет немесе тауар орналастырыңыз — жарияланғаннан кейін хабарландыру осында шығады.',
      addListing: 'Хабарландыру орналастыру',
      favoritesTitle: 'Таңдаулылар бос',
      favorites: 'Кейін оралу үшін хабарландырудағы жүрекшені басыңыз.',
      browseAll: 'Барлық хабарландыруды көру',
    },
    search: { understood: 'Сұранысты түсіндім', rent: 'жалға алу', sale: 'сату', service: 'қызмет', from: (v: string) => `${v} бастап`, upTo: (v: string) => `${v} дейін`, notFound: 'Таппадыңыз ба? Өтінім жасаңыз', whatsapp: 'WhatsApp-қа жіберу' },
    shell: { confirmTitle: 'Әрекетті растаңыз', confirmYes: 'Растау', confirmNo: 'Болдырмау', confirmTypeLabel: (word: string) => `Растау үшін ${word} деп жазыңыз`, notFoundTitle: 'Мұндай бет жоқ', notFoundText: 'Сілтеме ескірген немесе мекенжай қате терілген. Каталогтан бастаңыз — қажетті нәрсенің бәрі сонда.', notFoundHome: 'Басты бетке', openListing: 'Хабарландыруды ашу: ', demoChip: 'ДЕМО · МЫСАЛ', paused: 'Үзілісте', favRemove: 'Таңдаулылардан өшіру', favAdd: 'Таңдаулыларға қосу', delivery: 'Жеткізу бар', verifiedBiz: 'Бизнесті Qoldan растады', regionChosen: 'Өңір таңдалды: ', workDone: 'Жұмыс орындалды', youChosen: 'Сіз таңдалдыңыз', workerChosen: 'Орындаушы таңдалды', closed: 'Жабық', dirAgro: 'Ауыл шаруашылығы', dirBuild: 'Құрылыс және материалдар', dirRent: 'Заттарды жалға алу', saveSearch: 'Іздеуді сақтау', saving: 'Сақталуда…', requestSource: 'Өтінім көзі бірден көрінеді', requestSourceNote: 'Демо-мысалдар нақты тапсырыс берушілерге тиесілі емес.', requestSourceLabel: 'Өтінім көзі', requestFilters: 'Өтінімдер сүзгісі', priceExample: 'БАҒАНЫ КӨРСЕТУ МЫСАЛЫ', auctionDemo: 'САУДА ДЕМОСЫ', auctionTitle: '600 кг картон · Алматы', auctionNote: 'Алатау ауданынан өзі алып кету, 4 қыркүйекке дейін', bestBid: 'Үздік ұсыныс', offers: 'Ұсыныстар', placeBid: 'Ұсыныс жасау', pointSet: 'нүкте көрсетілген', placeSet: 'орын көрсетілген', fixMap: 'Картаны және елді мекендерді түзету', skip: 'Мазмұнға өту' },
  },
  en: {
    auction: {
      region: 'Online auction', live: 'Auction is live', scheduled: 'Starts soon', cancelled: 'Auction cancelled', ended: 'Auction ended',
      timeLeft: 'Time left', startPrice: 'Starting price', currentBid: 'Current bid',
      bids: (n: number) => `Bids: ${n}`, noBids: 'No bids yet', hasReserve: ' · reserve price set',
      youLead: 'Your bid is leading', outbid: 'You have been outbid',
      youWon: 'You won. Contact the seller in the Qoldan chat', sellerSold: '. The winner will message you in the chat',
      resultSold: 'Auction ended: there is a winner', resultReserve: 'Auction ended: reserve price not met', resultNone: 'Auction ended with no bids',
      yourAuction: 'This is your auction. You cannot bid on it.', cancel: 'Cancel auction',
      cancelConfirm: 'Cancel the auction? This is only possible while there are no bids.', cancelled_ok: 'Auction cancelled', cancelFailed: 'Could not cancel the auction',
      yourBid: 'Your bid, ₸', atLeast: (min: string, step: string) => `At least ${min} (step ${step})`,
      rulesBefore: 'I am 18 or older and accept the', rulesLink: 'auction rules', rulesAfter: '. A bid cannot be withdrawn.',
      sending: 'Sending…', leading: 'You are leading', placeBid: 'Place bid', signIn: 'Sign in to take part in the auction',
      tooLow: (min: string) => `Bid at least ${min}`, failed: 'Could not place the bid', accepted: (v: string) => `Bid of ${v} accepted. You are leading`,
      history: 'Bid history', you: 'You', participant: (n: string) => n.replace('Участник', 'Bidder'), collapse: 'Collapse', showAll: (n: number) => `Show all (${n})`,
      footnote: 'No money goes through Qoldan: after the auction the winner and the seller agree directly.',
      newBid: (v: string) => `New bid: ${v}`,
      extended: 'A last-minute bid extended the auction',
    },
    myAuctions: {
      title: 'My auctions', kicker: 'ONLINE AUCTIONS', lead: 'Your bids and the auctions you run. Updates automatically.',
      loadFailed: 'Could not load auctions. Try again later.', loading: 'Loading…',
      emptyTitle: 'No auctions yet', emptyText: 'Put an item up for auction when publishing, or bid on someone else’s auction.',
      running: 'Running now', archive: 'Archive', start: (v: string) => `Start ${v}`, bid: (v: string) => `Bid ${v}`,
      selling: 'you sell', bidding: 'you bid', outbid: 'You were outbid · ', leading: 'You are leading · ',
      cancelled: 'Cancelled', scheduled: 'Starts soon', left: (d: number, h: number, m: number) => (d > 0 ? `${d} d ${h} h left` : h > 0 ? `${h} h ${m} min left` : `${m} min left`),
      won: 'You won', sold: 'Sold', ended: 'Ended', reserve: 'Reserve price not met', none: 'Ended with no bids',
    },
    saleMode: {
      legend: 'How to sell', fixed: 'Fixed price', auction: 'Online auction',
      hint: 'The price above becomes the starting price. After the first bid the terms cannot be changed and the auction cannot be cancelled. No money goes through Qoldan.',
      rules: 'Auction rules', step: 'Bid step, ₸', reserve: 'Reserve price, ₸ (optional)', reservePlaceholder: 'Hidden from bidders',
      duration: 'Duration', durations: { 24: '1 day', 72: '3 days', 168: '7 days' } as Record<number, string>,
    },
    attrs: {
      machinery: 'Machinery terms', operator: 'Operator', notSet: 'Not specified', withOperator: 'With operator', withoutOperator: 'Without operator',
      rate: 'Price is per', area: 'Service area', areaPlaceholder: 'For example, Koksu and Eskeldi districts', travel: 'Can travel to the customer',
      materials: 'Batch', quantity: 'Quantity', unit: 'Unit', condition: 'Condition', partial: 'Part of the batch can be bought',
      rental: 'Rental terms', deposit: 'Deposit, ₸ (0 — no deposit)', minTerm: 'Minimum term', minTermPlaceholder: 'For example, 1 day',
      values: { 'час': 'hour', 'га': 'ha', 'смена': 'shift', 'день': 'day', 'рейс': 'trip', 'неделя': 'week', 'месяц': 'month', 'новое': 'new', 'б/у': 'used', 'остатки': 'leftovers', 'шт': 'pcs', 'поддон': 'pallet', 'мешок': 'bag' } as Record<string, string>,
    },
    phone: { show: 'Show phone', call: 'Call', loading: 'Loading…', signIn: 'Sign in to see the number', failed: 'Could not get the number. Try again later.', offline: 'No connection. Try again.', hidden: 'The owner does not show the number. Message them in the Qoldan chat.', greeting: 'Hello! I am contacting you about a Qoldan listing' },
    home: { kicker: 'ONLINE AUCTIONS', endingSoon: 'Auctions ending soon', bids: (n: number) => `bids: ${n}`, noBids: 'no bids', until: 'Until' },
    catalogFilters: {
      listingSource: 'Listing source',
      sortListings: 'Sort listings',
      turnOffNearby: 'Turn off Near me to save this search. Your exact location is not saved.',
      notifyMatches: 'Get new matching real listings',
      noSearch: 'Set search criteria first',
      allListings: 'All listings',
      allCategories: 'All categories',
      radius: 'Radius',
      kilometers: 'km',
      enableGps: 'turn on GPS first',
      distanceAccuracy: 'Distances to exact locations are accurate. Other distances are approximate.',
      regionOnly: 'Without your location, listings are filtered by region only.',
      deliveryOnly: 'With delivery',
      companyOnly: 'Shops and businesses',
      reset: 'Reset',
      livestockTitle: 'Find livestock',
      livestockNote: 'Three simple filters',
      allLivestockTypes: 'All types',
      livestockQuantity: 'Quantity',
      livestockPriceMode: 'Price applies to',
      anyQuantity: 'Any quantity',
      oneAnimal: '1 animal',
      smallGroup: '2–10 animals',
      largeGroup: '11 or more',
      anyPrice: 'Any price',
      wholeGroup: 'Entire group',
    },
    savedSearch: {
      kicker: 'PERSONAL SEARCH',
      title: 'Saved searches',
      lead: 'Qoldan tracks real listings and shows new matches here and in your notifications.',
      emptyTitle: 'No saved searches yet',
      emptyText: 'Enter a query, choose a region or set a filter in the catalogue, then select “Save search”.',
      query: (value: string) => `Query: ${value}`,
      newMatches: (count: number) => `${count} new ${count === 1 ? 'match' : 'matches'}`,
      totalMatches: (count: number) => `Matches now: ${count}`,
      show: 'Show results',
      delete: (name: string) => `Delete search ${name}`,
      open: 'Open saved searches',
      missingCriteria: 'Enter a query, choose a region or set a filter first',
      saved: 'Search saved. New matches will appear in your notifications',
      saveFailed: 'Could not save the search',
      viewFailed: 'Could not mark the search as viewed',
      deleted: 'Saved search deleted',
      deleteFailed: 'Could not delete the search',
    },
    profileData: {
      title: 'My data', text: 'Download everything Qoldan stores about you, or delete your account with your listings, requests, responses and messages.',
      download: 'Download my data', delete: 'Delete account', deleting: 'Deleting…', myAuctions: 'My auctions',
      confirm: 'Your account, listings, requests, responses, messages and photos will be deleted permanently. To confirm, type УДАЛИТЬ',
      notConfirmed: 'Account not deleted: type the word УДАЛИТЬ', deleted: 'Account and data deleted', failed: 'Could not delete the account',
    },
    listingEdit: { edit: 'Edit listing', hint: 'You can change the title, price, description, terms, photo and place. Category and type stay as published.', photo: 'Photo', photoChange: 'Replace photo', photoNew: 'New photo — saved together with your changes', photoTooBig: 'The photo is too large — choose a file up to 5 MB', photoType: 'A JPG, PNG or WebP file is needed', title: 'Title', price: 'Price', unit: 'Price per (optional)', unitHint: 'e.g. / hour, / ha, / piece', available: 'When available (optional)', description: 'Description', delivery: 'Delivery or call-out available', showPhone: 'Show the number to signed-in users on request', phone: 'Phone', save: 'Save changes', saving: 'Saving…', cancel: 'Cancel', saved: 'Listing updated', failed: 'Could not save the listing', auctionLocked: 'A listing with an auction cannot be changed: buyers must see what they are bidding for.', housingHint: 'Housing is edited in the Housing section.' },
    requestEdit: { edit: 'Edit', hint: 'You can edit the request until someone responds.', what: 'What you need', where: 'Where', when: 'When', budget: 'Budget', save: 'Save', saving: 'Saving…', cancel: 'Cancel', saved: 'Request updated', failed: 'Could not save the request' },
    compare: { add: 'Compare', remove: 'Remove from comparison', open: (n: number) => `Compare (${n})`, title: 'Compare listings', clear: 'Clear', max: 'You can compare up to 3 listings', price: 'Price', category: 'Category', type: 'Type', place: 'Where', seller: 'Seller', delivery: 'Delivery or travel', yes: 'Yes', no: 'No', details: 'Characte­ristics', auction: 'Auction', none: '—', empty: 'Add listings with the “Compare” button on a card.' },
    signIn: { title: 'Sign in to Qoldan', lead: 'No password: we will send a one-time code.', phone: 'Phone', email: 'E-mail', phoneLabel: 'Phone number', emailLabel: 'E-mail address', consentBefore: 'I agree to the processing of my number or e-mail for sign-in under the', consentLink: 'privacy policy', getCode: 'Get code', sending: 'Sending…', codeSent: (d: string) => `Code sent to ${d}`, codeLabel: '6-digit code', submit: 'Sign in', checking: 'Checking…', resend: 'Send the code again', resendIn: (s: number) => `Again in ${s} s`, change: 'Change', failed: 'That did not work. Try again.' },
    response: { withdraw: 'Withdraw response', withdrawing: 'Withdrawing…', confirm: 'Withdraw your response to this request?', done: 'Response withdrawn', failed: 'Could not withdraw the response' },
    empty: {
      title: 'Nothing found',
      titleQuery: (q: string) => `Nothing found for “${q}”`,
      filters: 'Try another region, remove some filters, or describe what you need in a request — providers will reply to you.',
      reset: 'Reset filters',
      mineTitle: 'You have no listings yet',
      mine: 'Post equipment, housing, a service or goods — your listing will appear here once published.',
      addListing: 'Post a listing',
      favoritesTitle: 'No favourites yet',
      favorites: 'Tap the heart on a listing to come back to it later.',
      browseAll: 'Browse all listings',
    },
    search: { understood: 'Understood', rent: 'rental', sale: 'sale', service: 'service', from: (v: string) => `from ${v}`, upTo: (v: string) => `up to ${v}`, notFound: 'Nothing found? Post a request', whatsapp: 'Send to WhatsApp' },
    shell: { confirmTitle: 'Confirm the action', confirmYes: 'Confirm', confirmNo: 'Cancel', confirmTypeLabel: (word: string) => `Type ${word} to confirm`, notFoundTitle: 'Page not found', notFoundText: 'The link is outdated or the address has a typo. Start from the catalogue: everything you need is there.', notFoundHome: 'Back to home', openListing: 'Open listing: ', demoChip: 'DEMO · EXAMPLE', paused: 'Paused', favRemove: 'Remove from favourites', favAdd: 'Add to favourites', delivery: 'Delivery available', verifiedBiz: 'Business verified by Qoldan', regionChosen: 'Region selected: ', workDone: 'Work completed', youChosen: 'You are selected', workerChosen: 'Worker selected', closed: 'Closed', dirAgro: 'Agriculture', dirBuild: 'Construction and materials', dirRent: 'Rentals', saveSearch: 'Save search', saving: 'Saving…', requestSource: 'Request source is shown upfront', requestSourceNote: 'Demo examples do not belong to real customers.', requestSourceLabel: 'Request source', requestFilters: 'Request filters', priceExample: 'PRICE DISPLAY EXAMPLE', auctionDemo: 'AUCTION DEMO', auctionTitle: '600 kg of cardboard · Almaty', auctionNote: 'Pickup from Alatau district by 4 September', bestBid: 'Best bid', offers: 'Offers', placeBid: 'Place a bid', pointSet: 'exact point set', placeSet: 'place set', fixMap: 'Fix the map and settlements', skip: 'Skip to content' },
  },
};

export type UiCopy = (typeof COPY)['ru'];
export const copyFor = (lang: Lang | undefined): UiCopy => COPY[lang ?? 'ru'] as UiCopy;

type SavedSearchFilters = {
  query: string;
  offerType: string;
  category: string;
  region: string;
  deliveryOnly: boolean;
  companyOnly: boolean;
  livestockType: string;
  livestockPriceMode: 'all' | 'per_head' | 'whole_group';
  livestockQuantityGroup: 'all' | 'single' | 'small_group' | 'large_group';
};

type SavedSearchLabels = {
  offerType: string;
  category: string;
  region: string;
  livestockType: string;
  perHead: string;
};

const searchFilterLabels = (
  search: SavedSearchFilters,
  lang?: Lang,
  labels?: SavedSearchLabels,
) => {
  const t = copyFor(lang).catalogFilters;
  const price = { all: '', per_head: labels?.perHead ?? 'За одну голову', whole_group: t.wholeGroup };
  const quantity = { all: '', single: t.oneAnimal, small_group: t.smallGroup, large_group: t.largeGroup };
  return [
    search.offerType !== 'Все' ? labels?.offerType ?? search.offerType : '',
    search.category !== 'Все категории' ? labels?.category ?? search.category : '',
    search.region !== 'Весь Казахстан' ? labels?.region ?? search.region : '',
    search.deliveryOnly ? t.deliveryOnly : '',
    search.companyOnly ? (lang ? t.companyOnly : 'Компании') : '',
    search.livestockType !== 'Все виды' ? labels?.livestockType ?? search.livestockType : '',
    price[search.livestockPriceMode],
    quantity[search.livestockQuantityGroup],
  ];
};

const joinSearchText = (parts: string[]) => parts.filter(Boolean).join(' · ');
const searchTitle = (query: string, filters: string[]) =>
  joinSearchText([query.trim() ? `«${query.trim()}»` : '', ...filters]).slice(0, 120).trim();

export function savedSearchName(search: SavedSearchFilters) {
  return searchTitle(search.query, searchFilterLabels(search));
}

export function savedSearchDisplay(
  lang: Lang,
  search: SavedSearchFilters & { name: string },
  labels: SavedSearchLabels,
) {
  const t = copyFor(lang).savedSearch;
  const filters = searchFilterLabels(search, lang, labels);
  // Older searches store a Russian title generated from the filters. Preserve explicitly supplied names.
  const title = lang !== 'ru' && search.name === savedSearchName(search)
    ? searchTitle(search.query, filters)
    : search.name;
  return {
    title,
    summary: joinSearchText([search.query ? t.query(search.query) : '', ...filters]),
  };
}

/** Translates a stored Russian enum value (rate, unit, condition) for display. */
export const valueLabel = (lang: Lang | undefined, value: string) => {
  const values: Record<string, string> = copyFor(lang).attrs.values;
  // Own keys only, so a stored value like "toString" is shown as text, not looked up on Object.prototype.
  return Object.hasOwn(values, value) && typeof values[value] === 'string' ? values[value] : value;
};

/** Browser only: the language chosen on this device (cookie first, it is written first on a switch). */
export const readClientLang = (): Lang => {
  try {
    const cookie = /(?:^|;\s*)qoldan-lang=(ru|kk|en)/.exec(document.cookie)?.[1];
    return parseLang(cookie ?? window.localStorage.getItem('qoldan-ui-language-v1'));
  } catch {
    return 'ru';
  }
};
export function subscribeClientLang(onChange: () => void) {
  window.addEventListener(LANG_CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(LANG_CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}
