/* ДАННЫЕ ДАШБОРДА SI HUB
   Здесь только реальные цифры. Чего пока нет — оставлено пустым (null), на дашборде это «нет данных».
   Как обновлять (на GitHub: кнопка ✎ → Commit changes):
   - value: текущее значение KPI
   - target: цель (null — без цели)
   - history: значения по месяцам, по желанию, например [1,2,3]. Если есть — рисуется график
   - trello: ссылка на ПУБЛИЧНУЮ доску Trello, например 'https://trello.com/b/AbCd1234/si-hub'
     (в Trello: меню доски → Видимость → Публичная). Пусто — доска не подключена. */
window.SI_DATA = {
  sample: false,
  updated: '2026-12-25',
  months: ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'],

  // Общая доска Trello всего SI Hub. Доска может быть приватной: тогда данные видят только её участники после «Войти через Trello»
  trello: '6b25374b191e825dfb4009b7',
  // API-ключ Trello для кнопки «Войти через Trello» (это не секрет; секрет и токен сюда НЕ вписывать)
  trelloKey: '4191b87e77ba4037f5bca44b758e5fe7',

  kpis: [
    {id:'internal', name:'Внутренние встречи',       value:3, target:null, history:null},
    {id:'events',   name:'Посещённые мероприятия',   value:0, target:null, history:null}
  ],

  // Проекты — те же, что в списке «Список наших проектов» в Trello. Лидеры и KPI пока не заданы
  projects: [
    {id:'bank', name:'Банковское приложение для входов', color:'#11110F', stage:'—', lead:'', what:'', kpi:null, trello:''},
    {id:'community', name:'SI community', color:'#FF5B1F', stage:'—', lead:'', what:'', kpi:null, trello:''},
    {id:'drones', name:'Дроны для полей', color:'#1F7A3E', stage:'—', lead:'', what:'Дроны и ИИ следят за полями', kpi:null, trello:''},
    {id:'wash', name:'Выездная мойка машин', color:'#2B44FF', stage:'—', lead:'', what:'Мойка приезжает к машине клиента', kpi:null, trello:''},
    {id:'kids', name:'ИИ-кружки в аулах', color:'#B8860B', stage:'—', lead:'', what:'Дети в сёлах учатся работать с ИИ', kpi:null, trello:''},
    {id:'hack', name:'Хакатон с призами', color:'#C2185B', stage:'—', lead:'', what:'48 часов на прототип, призовой фонд', kpi:null, trello:''},
    {id:'reality', name:'Реалити-шоу в коттедже', color:'#0E9AA7', stage:'—', lead:'', what:'Участники живут вместе и строят проекты', kpi:null, trello:''},
    {id:'agents', name:'Школа создания ИИ-агентов', color:'#6C3BFF', stage:'—', lead:'', what:'Бесплатный курс на 4 недели', kpi:null, trello:''},
    {id:'glasses', name:'Умные очки для водителей', color:'#7A4B2A', stage:'—', lead:'', what:'Гасят слепящий свет встречных фар', kpi:null, trello:''}
  ]
};
