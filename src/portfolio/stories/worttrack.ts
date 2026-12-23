import type { Story } from '../stories';

export const worttrack: Story = {
  ru: [
    {
      title: 'Домашка по немецкому',
      text: [
        'У меня есть преподаватель немецкого и куча карточек в Quizlet. Открываю набор, вижу слово, смотрю перевод. Вроде знаю. Закрываю перевод, пытаюсь написать это же слово вместе с артиклем. И тут я уже не так уверен.',
        'Я поставил себе на айфон WortTrack. Дома кидаю ссылку на набор. На Маке открывается страница с карточками, оттуда забираю пары слов и прошу Claude придумать к каждому слову пять предложений моего уровня A2.',
        'В предложении отмечены места, которые надо заполнить. Их может быть несколько. Например, в «Ich hole dich ab» у глагола abholen разъехались две части. Если я написал только hole, засчитывать ответ рано.',
      ],
    },
    {
      title: 'Одна буква разницы',
      text: [
        'Варианты с ue вместо ü я принимаю. Если просто забыл умлаут, показываю подсказку. Артикль проверяю отдельно. Забыл написать его совсем? Почти. Написал другой? Слово надо повторить.',
        'Для опечаток считаю расстояние Левенштейна. Грубо говоря, сколько букв нужно вставить, удалить или заменить. В слове из четырёх букв прощаю одну правку, от девяти букв уже две. В коротком слове вроде an одна правка превращает его в ab. Тут уже нельзя.',
      ],
      diagram: {
        rows: [['Пропустил букву', 'Banhof → Bahnhof'], ['Ошибся в окончании', 'wir gehe → wir gehen']],
        caption: 'В обоих случаях не хватает одной буквы. В первом я подскажу про опечатку, во втором попрошу проверить окончание.',
      },
    },
    {
      title: 'Когда я увижу слово ещё раз',
      text: [
        'Для пропусков у меня есть ещё проверка на окончание. Если ответ похож на опечатку, но отличается только окончанием, я прошу проверить грамматику. Для этого сравниваю начала слов, отбросив у правильного ответа две последние буквы. Правило довольно грубое, но для примеров с gehe и gehen мне его хватает.',
        'Когда я ошибаюсь, задание возвращается в очередь. Со второй попытки я, естественно, могу ответить правильно. Я же только что видел ответ. Поэтому для интервальных повторений FSRS беру первую попытку в основном задании по слову. Вторая её не затрёт.',
        'Новое слово в любом случае показываю ещё раз завтра. А дальше интервал считает FSRS. Сами карточки, предложения и прогресс лежат в IndexedDB на телефоне. Заниматься я могу и без Мака. Он снова понадобится, когда преподаватель пришлёт следующий набор.',
      ],
    },
  ],
  en: [
    {
      title: 'My German homework',
      text: [
        'My tutor gives me Quizlet sets. I see a word next to its translation and it feels familiar. Hide the translation, ask me to type the word with its article and I’m suddenly less sure.',
        'I installed WortTrack on my iPhone. At home I give it a set link. My Mac opens the page, reads the word pairs and asks Claude for five A2 sentences for each word.',
        'A sentence can have several blanks. In “Ich hole dich ab”, the verb abholen splits in two. Getting hole right is only half the answer.',
      ],
    },
    {
      title: 'One letter off',
      text: [
        'I accept ue for ü. A missing umlaut gets a hint. I check articles separately. Leave one out and you get partial credit. Pick the wrong one and the word comes back.',
        'For typos I use Levenshtein distance. It counts how many letters I need to add, remove or replace. I allow one edit from four letters up, two from nine. In a short word like an, one edit gives you ab. That’s a different word.',
      ],
      diagram: {
        rows: [['Missing a letter', 'Banhof → Bahnhof'], ['Wrong verb ending', 'wir gehe → wir gehen']],
        caption: 'Each answer is one letter short. I give a spelling hint for the first and ask myself to check the verb ending for the second.',
      },
    },
    {
      title: 'When do I see it again?',
      text: [
        'For fill-in-the-blank tasks I also check the ending. If an answer looks like a typo, I check the prefix up to the last two letters of the expected answer. A match there points to a grammar error. It’s a rough rule, but it covers cases like gehe and gehen.',
        'When I get a word wrong, the task goes back in the queue. Of course I might get it right the second time. I’ve just seen the answer. For spaced repetition I give FSRS the first attempt at the main task for that word. A retry can’t overwrite it.',
        'New words always come back tomorrow. After that FSRS picks the interval. The words, sentences and progress live in IndexedDB on my phone. I only need my Mac again when the next set arrives.',
      ],
    },
  ],
};
