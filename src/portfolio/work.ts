import type { Locale } from '../steam/copy';

export const featured = ['teachtrack', 'triptrack'] as const;
export const library = ['roadtrack', 'track', 'lifetrack', 'worttrack', 'onezee', 'fraggram'] as const;
export const projects = [...featured, ...library] as const;
export type Project = (typeof projects)[number];
export type LibraryProject = (typeof library)[number];

export const homePath = (lang: Locale) => lang === 'ru' ? '/ru/' : '/';
export const casePath = (lang: Locale, project: Project) => `${homePath(lang)}work/${project}/`;

export const productNames = {
  teachtrack: 'TeachTrack',
  triptrack: 'TripTrack',
  roadtrack: 'RoadTrack',
  track: 'Track',
  lifetrack: 'LifeTrack',
  worttrack: 'WortTrack',
  onezee: 'onezee.dev',
  fraggram: 'Fraggram',
} satisfies Record<Project, string>;

interface Story {
  title: string;
  intro: string;
  product: string;
  engineering: string;
  role: string;
}

export const work = {
  ru: {
    teachtrack: {
      title: 'Куда пропали четыре оплаченных урока?',
      intro: '1 октября мне написали, что при продлении абонемента пропали оплаченные уроки. Открываю тесты, а там я сам проверяю, что остаток должен сгореть.',
      product: 'Как бот, которого я написал для учеников своей девушки, вырос в сервис для репетиторов.',
      engineering: 'Как я нашёл в тестах TeachTrack проверку, что оплаченные уроки должны пропадать.',
      role: 'Сделал кабинет репетитора, бэкенд и бота.',
    },
    triptrack: {
      title: 'Как я стираю туман с карты',
      intro: 'В апреле я написал в канале, что в технические подробности тумана вдаваться не буду. В ноябре один кадр таймлапса на айфоне занимал до 75 мс. Ладно, давайте в подробности.',
      product: 'Хотел посмотреть, сколько дорог я уже объездил. Получилась карта с туманом войны, как в играх.',
      engineering: 'Почему кадр таймлапса занимал до 75 мс и что я потерял, когда убрал часть точек.',
      role: 'Сделал мобильные приложения, бэкенд и сайт. Здесь про iOS.',
    },
    roadtrack: {
      title: 'От Краснодара до моря за километр?',
      intro: 'У меня в игре до Джубги 115 км. При старом масштабе на всю дорогу хватило бы 1 150 метров. Ну и какой это выезд на море?',
      product: 'Еду из Краснодара в Джубгу в своей игре',
      engineering: 'Как я растянул трассу в сто раз и расставил посёлки на М-4',
      role: 'Пишу игру и собираю для неё дорожную сеть.',
    },
    track: {
      title: 'Кто вернул задачу на проверку?',
      intro: 'Пока я проверяю сборку, агент уже двигает следующую карточку на доске. Иногда мы с ним берёмся за одну и ту же.',
      product: 'Сделал себе доску задач, которую веду вместе с ИИ',
      engineering: 'Что делать, когда мы с агентом двигаем одну карточку в разные колонки',
      role: 'Написал приложение для Mac и MCP-сервер для агентов.',
    },
    lifetrack: {
      title: 'Обновил своё приложение. Где все мои записи?',
      intro: 'Утром вышла версия 0.2.1. Я поставил её из App Store, открыл LifeTrack и увидел пустой календарь. Причём я точно помню, что вчера всё заполнял.',
      product: 'Отмечал привычки каждый день, пока не обновил приложение',
      engineering: 'Почему отметки остались на телефоне, а календарь опустел',
      role: 'Сделал трекер привычек для iOS и Android. Здесь разбираю версию для iPhone.',
    },
    worttrack: {
      title: 'Buero засчитываем, а Buro?',
      intro: 'Пишу себе тренажёр немецкого. Сел делать проверку ответов и завис. Если я написал Buro, я слово знаю или нет?',
      product: 'Учу немецкий в приложении, которое стоит только у меня',
      engineering: 'Как я отличаю опечатку от ошибки в немецком и когда возвращаю слово',
      role: 'Собрал тренажёр на iPhone и импорт слов на Mac.',
    },
    onezee: {
      title: 'Зачем мне вторая админка для блога?',
      intro: 'Я и так пишу в Telegram. Добавляю к посту #site, и он попадает в блог. А что будет, если я потом поправлю в нём опечатку?',
      product: 'Пишу в Telegram, а блог на этом сайте собирается сам',
      engineering: 'Что произойдёт, если я отредактирую старый пост в Telegram',
      role: 'Сверстал этот сайт и написал импорт из Telegram.',
    },
    fraggram: {
      title: 'Бот готов. Кто примет деньги?',
      intro: 'На 39-й день своего 30-дневного челленджа я правил баннер бота и ждал ответа по эквайрингу. К вечеру получил третий отказ.',
      product: 'Почему я закрыл магазин Telegram Stars до запуска',
      engineering: 'Что показать в боте, если оплата прошла, а звёзды ещё не пришли',
      role: 'Собрал бэкенд и Telegram-бота. До публичного запуска дело не дошло.',
    },
  },
  en: {
    teachtrack: {
      title: 'Where did four prepaid lessons go?',
      intro: 'On October 1 a tutor told me that renewing a lesson pack had wiped out a student’s credit. I checked my tests. One of them explicitly required the credit to disappear.',
      product: 'How a bot I wrote for my girlfriend’s students turned into a service for tutors.',
      engineering: 'One of my tests made sure students lost their prepaid lessons. Here’s how that happened.',
      role: 'I built the web app, backend and Telegram bot.',
    },
    triptrack: {
      title: 'How I clear the fog in TripTrack',
      intro: 'In April I wrote that I’d skip the technical details of the fog. By November a single frame of my time-lapse took up to 75 ms on an iPhone. Time for those details.',
      product: 'I wanted to see how far I’d explored. I ended up building a map with fog of war, like in a game.',
      engineering: 'Why one frame took up to 75 ms and what changed when I dropped points from the route.',
      role: 'I built the apps, backend and website. This is about the iOS app.',
    },
    roadtrack: {
      title: 'A kilometre to the Black Sea?',
      intro: 'My game puts Dzhubga 115 km from Krasnodar. At my original scale you’d cover that whole road in 1,150 metres. A very short trip.',
      product: 'Driving from Krasnodar to the sea in my own game',
      engineering: 'Making the road 100 times longer and placing the towns along the M-4',
      role: 'I build the game and its road network.',
    },
    track: {
      title: 'Who moved that task back to review?',
      intro: 'I keep my projects on one board. A coding agent works on it with me. It can finish a job and move the card using a version it read before I touched it.',
      product: 'I built a board I can share with my coding agents',
      engineering: 'What happens when an agent and I move the same card',
      role: 'I built the Mac app and its MCP server.',
    },
    lifetrack: {
      title: 'I updated my app. Where did my entries go?',
      intro: 'Version 0.2.1 went live that morning. I installed it from the App Store, opened LifeTrack and saw an empty calendar. I knew I’d filled it in the night before.',
      product: 'I kept a habit log every day. Then I updated the app',
      engineering: 'How my calendar went blank while the entries were still on the phone',
      role: 'I built a habit tracker for iOS and Android. This happened on iOS.',
    },
    worttrack: {
      title: 'Buero counts. What about Buro?',
      intro: 'My German tutor sends me Quizlet sets. I made an app that makes me type each word from memory. Then I had to decide how strict to be with myself.',
      product: 'Learning German with an app that only runs on my phone',
      engineering: 'How I grade German spelling and schedule the next review',
      role: 'I built the iPhone app and a word importer for my Mac.',
    },
    onezee: {
      title: 'Why would I need another blog editor?',
      intro: 'I already write on Telegram. I add #site to a post and it ends up here too. The tricky part is keeping the photos, titles and links in order.',
      product: 'My Telegram channel doubles as the editor for this blog',
      engineering: 'How I import the same channel twice without duplicating posts',
      role: 'I designed this site and wrote the Telegram importer.',
    },
    fraggram: {
      title: 'The bot was ready. Who would take the payments?',
      intro: 'On day 39 of my 30-day challenge I was tweaking the bot’s banner while waiting to hear from a third payment provider. That evening I got my third rejection.',
      product: 'Why I closed my Telegram Stars shop before launch',
      engineering: 'What the bot should say when the payment went through but the stars haven’t arrived',
      role: 'I built the backend and bot. The shop never launched publicly.',
    },
  },
} satisfies Record<Locale, Record<Project, Story>>;
