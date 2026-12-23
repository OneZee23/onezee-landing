import type { Story } from '../stories';

const repo = 'https://github.com/OneZee23/onezee-landing/blob/master/';
const parser = repo + 'scripts/lib/telegram.mjs';
const importer = repo + 'scripts/ingest-telegram.mjs';
const workflow = repo + '.github/workflows/ingest-telegram.yml';
const firstPost = '/blog/teachtrack-den-130';

export const onezee: Story = {
  ru: [
    {
      title: 'Откуда здесь вообще взялся этот пост',
      text: [
        'Откройте первый день разработки TeachTrack. Там ещё толком ничего нет, только описание того, что я хочу сделать, и два макета. Я писал этот пост в Telegram. И вот сейчас могу взять те же макеты и показать их прямо в разборе TeachTrack.',
        'Для этого я читаю публичную страницу канала. Из каждого сообщения забираю номер, дату, текст и вложения. Пишу Markdown в репозиторий, фотографии скачиваю туда же. У того самого поста номер 252, поэтому обе картинки лежат в папке /posts/252/.',
      ],
      links: [['Первый день TeachTrack', firstPost], ['Где я использовал эти макеты', '/ru/work/teachtrack/']],
    },
    {
      title: 'А если я не влез в одно сообщение?',
      text: [
        'Бывает, я заканчиваю пост многоточием, а следующий начинаю с него же. Метка #site уехала во вторую половину. Если сначала отфильтровать сообщения по метке, на сайте появится текст с середины.',
        'Поэтому сначала сортирую сообщения по номеру. Склеиваю только соседние, когда многоточие есть с обеих сторон. Объединяю фотографии, оставляю дату и ID первого сообщения. И только теперь смотрю, есть ли у получившегося поста метка.',
      ],
      diagram: {
        rows: [['Сообщение 41', 'Сел делать карту…'], ['Сообщение 42', '…и забыл про GPS. #site'], ['В блоге', 'telegramId = 41']],
        caption: 'Условный пример. Если между двумя частями есть ещё одно сообщение, склеивать их я не буду.',
      },
    },
    {
      title: 'Два поста «Про карту»',
      text: [
        'Заголовок я беру из первой содержательной строки и перевожу в латиницу для адреса. Если такой адрес занят, добавляю к нему номер сообщения. Поэтому у двух постов с одинаковым названием будут разные ссылки.',
        'А как отличить новый пост от старого, в котором я что-то поправил? Перед импортом собираю telegramId из уже сохранённых файлов. Знакомый номер пропускаю. Отсюда и ограничение. Если я нашёл опечатку и поправил её в Telegram, в блоге она так и останется. Надо открыть Markdown и исправить там тоже.',
        'Всё это крутится в GitHub Actions по расписанию. Если ждать не хочется, я запускаю импорт руками. Дальше Astro собирает из этих файлов обычные страницы. Когда вы открываете пост, сайт уже ничего не скачивает из Telegram.',
      ],
      links: [['Парсер', parser], ['Импорт в репозиторий', importer], ['GitHub Actions', workflow]],
    },
  ],
  en: [
    {
      title: 'Where did that post come from?',
      text: [
        'Open day one of TeachTrack. There’s a description of what I wanted to build and two early designs. I wrote that post on Telegram. Now I can show those same designs in the TeachTrack story.',
        'I read the public channel page and extract the message ID, date, text and attachments. I save the Markdown and download the photos into the repo. The original post is message 252, so both pictures live in /posts/252/.',
      ],
      links: [['Day one of TeachTrack (RU)', firstPost], ['Where I used the designs', '/work/teachtrack/']],
    },
    {
      title: 'What if the post takes two messages?',
      text: [
        'Sometimes I end a message with an ellipsis and start the next one with another. The #site tag can end up in the second half. If I filter by tag first, the blog post starts halfway through.',
        'I sort messages by ID first. I join consecutive IDs only when both sides have the ellipsis, combine their media and keep the first date and ID. Then I look for the tag.',
      ],
      diagram: {
        rows: [['Message 41', 'Started building a map…'], ['Message 42', '…and forgot GPS. #site'], ['On the blog', 'telegramId = 41']],
        caption: 'A sample post. If another message comes between the two parts, the parser leaves them separate.',
      },
    },
    {
      title: 'Two posts with the same title',
      text: [
        'I use the first meaningful line for the title and transliterate it into a URL. “Про карту” becomes pro-kartu. If that address is taken, I add the message ID to the new filename. Both links work.',
        'Before each import I read the telegramId fields in the existing files and skip any ID I know. That has a cost. If I fix a typo on Telegram, it stays on the blog until I edit the Markdown too.',
        'A GitHub Actions workflow runs the import on a schedule. I can also start it by hand. Astro builds the pages from these files, so opening a post never needs a request to Telegram.',
      ],
      links: [['Parser', parser], ['Importer', importer], ['GitHub Actions', workflow]],
    },
  ],
};
