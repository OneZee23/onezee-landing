import type { Story } from '../stories';

const diary = '/blog/vyshlo-obnovlenie-021-ya-obnovilsya-i-vse-moi-zapisi-grohnul';
const ios = 'https://github.com/OneZee23/life-track-ios/blob/679058fce4aceb47da063e27819de30186ca812c/lifeTrackIos/LifeTrack/';

export const lifetrack: Story = {
  ru: [
    {
      title: 'Вышел фикс клавиатуры, называется',
      text: [
        'Я там как раз правил прыгающую клавиатуру. До этого добавил возможность отмечать привычки за сегодня. И вот открываю я свой трекер после обновления, а у меня там пусто.',
        'Первым делом полез смотреть, что лежит на телефоне. Удаления не было. Отметки за прошлые дни на месте. Ну, мне от этого стало чуть полегче. Человеку, который неделю заполнял календарь и увидел то же самое, вряд ли.',
      ],
      links: [['Что я написал в тот день, 3 марта', diary]],
    },
    {
      title: 'Два одинаковых «Читать»',
      text: [
        'Список привычек и отметки по дням я сохраняю отдельно. У привычки есть ID. Внутри каждого дня по этому ID лежит значение. Переименовали «Читать» в «Читать по вечерам»? Всё продолжает работать.',
        'При изменении модели старая запись может не пройти декодирование. Если загружать весь массив целиком, одна такая запись валит весь список. Дальше у меня срабатывал код для первого запуска и создавал привычки по умолчанию. У них уже другие ID.',
        'На экране ты видишь ровно то же «Читать». Только вчерашняя галочка к нему никакого отношения уже не имеет.',
      ],
      diagram: {
        rows: [['В телефоне за понедельник', 'A7 → ✓'], ['Что ищет календарь', 'B9 → ?'], ['При чтении со старым ID', 'A7 → ✓']],
        caption: 'Для примера сократил ID до двух символов. По названию привычки я отметки не связываю.',
      },
    },
    {
      title: 'Что теперь происходит при обновлении',
      text: [
        'Для необязательных полей в Swift использую decodeIfPresent. Например, в старой отметке вполне может не быть заметки. Остальные данные от этого хуже не стали. Ещё я разбираю элементы массива по одному. Если один прочитать не удалось, остальные всё равно откроются.',
        'Перед миграцией копирую исходные данные из UserDefaults как есть. И прежде чем создать стартовый набор привычек, смотрю, остались ли на телефоне отметки. Даже с пустым списком привычек это уже явно не первый запуск.',
        'Сложнее с теми, кто успел обновиться. Для них я написал отдельную попытку восстановления. Она срабатывает, только если новый набор создан меньше минуты назад и количество потерянных ID совпадает с количеством новых привычек. Совпадение по количеству ещё не говорит, где чья запись. Гарантировать, что так получится вернуть всё и всем, я не могу.',
      ],
      links: [['Декодирование массива', ios + 'Models.swift#L6'], ['Проверки перед миграцией', ios + 'AppStore.swift#L862']],
    },
  ],
  en: [
    {
      title: 'So much for fixing the keyboard',
      text: [
        'One of my fixes in that build was for a jumping keyboard. I’d also added the option to log today’s habits. Then I opened my own tracker after the update and the calendar was empty.',
        'I checked the data on the phone. The entries were still there. That was a relief for me. Probably less so for someone who had spent a week filling in the calendar.',
      ],
      links: [['My post from 3 March (RU)', diary]],
    },
    {
      title: 'Two habits called “Read”',
      text: [
        'I store habits separately from daily entries. Each habit has an ID. I use that ID to look up its value for the day. Rename “Read” to “Read in the evening” and everything still works.',
        'Changing the model can make an old entry fail to decode. Decoding the whole array in one go meant one bad item could take down the list. My first-run code then filled in default habits. Those came with fresh IDs.',
        'You still see a habit called “Read”, only yesterday’s tick belongs to a different record.',
      ],
      diagram: {
        rows: [['Monday in storage', 'A7 → ✓'], ['What the calendar looks up', 'B9 → ?'], ['Keeping the original ID', 'A7 → ✓']],
        caption: 'I shortened the IDs for the example. The name plays no part in the lookup.',
      },
    },
    {
      title: 'What happens on update now',
      text: [
        'In Swift I use decodeIfPresent for optional fields. An old entry can be missing a note and still be perfectly valid. I also decode each item separately so one damaged record leaves the rest readable.',
        'Before a migration I copy the raw data from UserDefaults. Before creating default habits I check for existing entries. Even with an empty habit list, this can’t be a first launch if there are entries on the phone.',
        'For people who already updated, I added a recovery attempt. It runs only when the new habits are less than a minute old and the count matches the number of orphaned IDs. Matching counts can’t tell me which entry belonged to which habit. I can’t promise a full recovery.',
      ],
      links: [['Decoding the array', ios + 'Models.swift#L6'], ['Migration checks', ios + 'AppStore.swift#L862']],
    },
  ],
};
