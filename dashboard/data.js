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
  updated: '2026-12-18',
  months: ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'],

  // Общая доска Trello всего SI Hub. Доска может быть приватной: тогда данные видят только её участники после «Войти через Trello»
  trello: '6b25374b191e825dfb4009b7',
  // API-ключ Trello для кнопки «Войти через Trello» (это не секрет; секрет и токен сюда НЕ вписывать)
  trelloKey: '4191b87e77ba4037f5bca44b758e5fe7',

  kpis: [
    {id:'internal', name:'Внутренние встречи',       value:3, target:null, history:null},
    {id:'events',   name:'Посещённые мероприятия',   value:0, target:null, history:null}
  ],

  // Проекты сообщества. Лидеры и KPI проектов пока не заданы — впишите, когда будут
  projects: [
    {id:'egin',    name:'EGIN',       color:'#1F7A3E', stage:'—', lead:'', what:'Дроны и ИИ для полей',     kpi:null, trello:''},
    {id:'juu',     name:'JUU',        color:'#2B44FF', stage:'—', lead:'', what:'Выездная мойка машин',     kpi:null, trello:''},
    {id:'ustaz',   name:'USTAZ',      color:'#FF5B1F', stage:'—', lead:'', what:'ИИ-кружки в аулах',        kpi:null, trello:''},
    {id:'hack',    name:'SI HACK',    color:'#C2185B', stage:'—', lead:'', what:'Хакатон с призами',        kpi:null, trello:''},
    {id:'cottage', name:'SI COTTAGE', color:'#0E9AA7', stage:'—', lead:'', what:'Реалити-шоу в коттедже',   kpi:null, trello:''},
    {id:'lab',     name:'AGENT LAB',  color:'#6C3BFF', stage:'—', lead:'', what:'Школа ИИ-агентов',         kpi:null, trello:''}
  ]
};
