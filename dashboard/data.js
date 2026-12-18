/* ДАННЫЕ ДАШБОРДА SI HUB
   Сейчас здесь ПРИМЕРНЫЕ цифры. Замените их на реальные и сохраните файл (на GitHub: кнопка ✎ → Commit changes).
   - history: значения по месяцам, последнее = текущее значение (value)
   - trello: ссылка на ПУБЛИЧНУЮ доску Trello проекта, например 'https://trello.com/b/AbCd1234/egin'
     (в Trello: меню доски → Видимость → Публичная). Пусто — доска не подключена.
   - sample: true — показывать плашку «пример данных». Поставьте false, когда цифры станут реальными. */
window.SI_DATA = {
  sample: true,
  updated: '2026-12-18',
  months: ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'],

  kpis: [
    {id:'members',  name:'Участники сообщества',    unit:'',  target:2000, history:[180,260,340,420,510,600,690,780,870,990,1120,1248]},
    {id:'saturday', name:'Посещаемость суббот, ср.',unit:'',  target:60,   history:[12,15,17,20,22,24,26,29,31,33,35,37]},
    {id:'projects', name:'Активные проекты',        unit:'',  target:10,   history:[1,2,2,3,3,3,4,4,5,5,6,6]},
    {id:'lab',      name:'Выпускники AGENT LAB',    unit:'',  target:120,  history:[0,0,8,8,18,18,30,30,42,42,54,64]},
    {id:'club',     name:'Анкеты в SI CLUB',        unit:'',  target:300,  history:[0,10,25,40,60,80,100,125,150,170,190,210]},
    {id:'pilots',   name:'Партнёры и пилоты',       unit:'',  target:15,   history:[0,0,1,1,2,3,3,4,5,6,8,9]}
  ],

  projects: [
    {id:'egin',    name:'EGIN',       color:'#1F7A3E', stage:'Пилот',    lead:'Айдар',   what:'Дроны и ИИ для полей',
     kpi:{name:'Гектаров изучено', value:12400, target:20000}, trello:''},
    {id:'juu',     name:'JUU',        color:'#2B44FF', stage:'Пилот',    lead:'Алия',    what:'Выездная мойка машин',
     kpi:{name:'Районов Алматы', value:4, target:8}, trello:''},
    {id:'ustaz',   name:'USTAZ',      color:'#FF5B1F', stage:'Рост',     lead:'Жанна',   what:'ИИ-кружки в аулах',
     kpi:{name:'Детей в кружках', value:140, target:300}, trello:''},
    {id:'hack',    name:'SI HACK',    color:'#C2185B', stage:'Подготовка',lead:'Нурлан', what:'Хакатон с призами',
     kpi:{name:'Команд записалось', value:30, target:40}, trello:''},
    {id:'cottage', name:'SI COTTAGE', color:'#0E9AA7', stage:'Подготовка',lead:'Камила', what:'Реалити-шоу в коттедже',
     kpi:{name:'Голосов зрителей', value:4120, target:10000}, trello:''},
    {id:'lab',     name:'AGENT LAB',  color:'#6C3BFF', stage:'Рост',     lead:'Ерлан',   what:'Школа ИИ-агентов',
     kpi:{name:'Выпускников', value:64, target:120}, trello:''}
  ]
};
