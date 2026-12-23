import type { Story } from '../stories';

const db = 'https://github.com/OneZee23/track/blob/bdf576ac86f96f1dfbe65cfcae17fd05a4464d50/src/db.rs';
const source = 'https://github.com/OneZee23/track';

export const track: Story = {
  ru: [
    {
      title: 'Кто двигает карточки',
      text: [
        'Допустим, я попросил агента собрать новую версию приложения. Он взял задачу в работу. Я уже скачал сборку, потыкал, нашёл косяк и вернул её в работу. И тут агент радостно сообщает, что сборка готова и можно проверять.',
        'В чате я с этим как-нибудь разберусь. А на доске задача опять улетит на проверку. Причём оба сделали всё правильно. Просто я про этот косяк уже знаю, а агент ещё нет.',
        'Доска у меня локальная, данные лежат в SQLite. Я открываю приложение на Mac, агент приходит через MCP. В обоих случаях меняется одна и та же запись.',
      ],
      links: [['Исходники Track', source]],
    },
    {
      title: 'Чью правку оставить',
      text: [
        'У карточки есть номер версии. Если при чтении была первая версия, агент может прислать вместе с изменением expected_revision = 1. К моменту записи в базе уже вторая. Такой запрос я отклоняю.',
        'Окей, он перечитал задачу. Теперь версия совпадает. Но я же её руками вернул в работу. При ручном переносе я ещё и закрепляю статус. Пока не сниму эту отметку, фоновая синхронизация не сможет перетащить карточку в другую колонку.',
      ],
      diagram: {
        rows: [['Агент читал старую версию', '1 ≠ 2 → rejected_revision'], ['Перечитал, статус закреплён', '2 = 2 → rejected_locked']],
        caption: 'Разные причины отказа. В первом случае надо перечитать задачу. Во втором я уже решил, где она должна лежать.',
      },
    },
    {
      title: 'А если ответ потерялся?',
      text: [
        'Есть ещё один вариант. Карточку перенесли, комментарий записали, а ответ до агента не дошёл. Он повторяет запрос. Очень не хочется получить второй такой же комментарий.',
        'При фоновой синхронизации у каждой операции есть свой operation_id. Внутри BEGIN IMMEDIATE я сначала ищу его в журнале. Если он уже там, возвращаю duplicate. Если нет, проверяю версию и статус, записываю результат операции в той же транзакции. Два писателя одновременно пройти проверку не смогут.',
        'В тесте я прогоняю всю историю на одной доске. Создаю задачу дважды с одним ID операции, двигаю, пытаюсь записать старую версию. Потом сам меняю колонку и проверяю, что автоматизация оставила карточку в покое.',
      ],
      links: [['Транзакция в SQLite', db + '#L1194'], ['Тест на Rust', db + '#L2236']],
    },
  ],
  en: [
    {
      title: 'Two people moving one card',
      text: [
        'Say I ask an agent to build a new version of my app. I get the build, try it, find a bug and move the card back to work. Then the agent tells me the build is ready for review.',
        'I can sort that out in chat. On the board, the card could jump straight back to review. The agent doesn’t know about the bug yet.',
        'I keep the board in SQLite on my Mac. I use the desktop app and the agent connects through MCP. Both edit the same row.',
      ],
      links: [['Track on GitHub', source]],
    },
    {
      title: 'Whose edit wins?',
      text: [
        'Each card has a revision number. An agent that read version 1 can send expected_revision = 1 with an update. If the database is already at version 2, I reject the write.',
        'The agent can read the task again and get the right version. But I moved that card back for a reason. When I drag it to another column, I lock its status too. Background sync can’t move the card until I release the lock.',
      ],
      diagram: {
        rows: [['Agent read an old revision', '1 ≠ 2 → rejected_revision'], ['Fresh revision, locked status', '2 = 2 → rejected_locked']],
        caption: 'The first rejection means the agent should read the task again. In the second case I already decided where the card belongs.',
      },
    },
    {
      title: 'What if the reply gets lost?',
      text: [
        'The move went through, the comment is on the card, but the agent never got a reply. It sends the same request again. I’d rather read that comment once.',
        'Each sync operation has an operation_id. I start a BEGIN IMMEDIATE transaction and look up the ID in the log. An existing ID gets a duplicate response. Otherwise I check the revision and status, then record the outcome in the same transaction. Two writers can’t both pass that check at once.',
        'My Rust test runs the whole sequence on one board. Create a task twice with the same operation ID, move it, try an old revision, then move it by hand and check that automation leaves it there.',
      ],
      links: [['SQLite transaction', db + '#L1194'], ['Rust test', db + '#L2236']],
    },
  ],
};
