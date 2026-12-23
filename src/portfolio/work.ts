import type { Locale } from '../steam/copy';

export const projects = ['teachtrack', 'triptrack'] as const;
export type Project = (typeof projects)[number];

export const homePath = (lang: Locale) => lang === 'ru' ? '/ru/' : '/';
export const casePath = (lang: Locale, project: Project) => `${homePath(lang)}work/${project}/`;

export const work = {
  ru: {
    teachtrack: {
      name: 'TeachTrack',
      title: 'Куда пропали четыре оплаченных урока?',
      intro: 'Я написал бота для учеников моей девушки. Когда он вырос в сервис для репетиторов, мне пришлось разобраться, как люди на самом деле платят за уроки.',
      product: 'Как бот для учеников моей девушки вырос в сервис для репетиторов.',
      engineering: 'Почему при продлении абонемента исчезали четыре занятия и как я их вернул.',
      role: 'Сам сделал кабинет, бэкенд и Telegram-бота.',
    },
    triptrack: {
      name: 'TripTrack',
      title: 'Как выглядела моя карта год назад?',
      intro: 'Хочу открыть прошлогоднюю поездку и увидеть мир таким, каким я знал его тогда. Даже если с тех пор я объездил весь край.',
      product: 'Дневник поездок, в котором каждая дорога открывает кусочек карты.',
      engineering: 'Как я научил карту помнить прошлое и разобрался, почему на кадр уходило до 75 мс.',
      role: 'Сделал приложение для iPhone, сервер и сайт.',
    },
  },
  en: {
    teachtrack: {
      name: 'TeachTrack',
      title: 'Where did four prepaid lessons go?',
      intro: 'I wrote a bot for my girlfriend’s students. When it grew into a service for tutors, I had to learn how people actually pay for lessons.',
      product: 'How a bot I wrote for my girlfriend’s students turned into a service for tutors.',
      engineering: 'Why renewing a lesson pack made four paid lessons disappear and how I got them back.',
      role: 'I built the web app, backend and Telegram bot.',
    },
    triptrack: {
      name: 'TripTrack',
      title: 'What did my map look like a year ago?',
      intro: 'When I open an old drive, I want to see the world as I knew it then. Even if I’ve driven every road in the area since.',
      product: 'A road trip journal where every drive reveals a little more of your map.',
      engineering: 'How I gave my map a memory and found out why a single frame took up to 75 ms.',
      role: 'I built the iPhone app, server and website.',
    },
  },
} as const;
