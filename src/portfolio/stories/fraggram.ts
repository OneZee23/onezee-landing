import type { Story } from '../stories';

const testing = '/blog/segodnya-rabotayu-nad-integratsiey-s-yukassa-i-delayu-ee-v-t';
const lastDay = '/blog/tretiy-otkaz-podryad-i-tut-ya-ponyal-mozhet-nafig-ono-nado';

export const fraggram: Story = {
  ru: [
    {
      title: 'Я уже раздавал по 50 звёзд',
      text: [
        'Идея была довольно простая. Указываешь в боте, кому и сколько Telegram Stars купить, оплачиваешь картой и ждёшь, пока звёзды придут на аккаунт. Покупку я делал через Fragment за TON.',
        'К тому моменту уже были тестировщики из канала. Им я отправлял по 50 звёзд. Оплату картой проверял в тестовом магазине ЮKassa. Я тогда довольно быстро получил доступ к тестовому магазину. А вот принимать деньги от покупателей мне так и не разрешили.',
      ],
      links: [['Как я подключал тестовый магазин', testing]],
    },
    {
      title: 'Деньги списались. Где звёзды?',
      text: [
        'У меня в базе отдельно лежит платёж и отдельно покупка звёзд. Когда ЮKassa присылает payment.succeeded, я нахожу платёж и обновляю сообщение в боте. Человек уже заплатил, но я пока вообще ничего ему не отправил.',
        'Дальше отправляю запрос на покупку. У Fragment свой номер заявки. По нему и пользователю нахожу покупку и связываю её с платежом. Теперь, если придёт повторное уведомление и связь уже есть, можно просто посмотреть статус покупки и обновить старое сообщение.',
      ],
      diagram: {
        rows: [['ЮKassa', 'succeeded'], ['Покупка в процессе', 'processing'], ['Звёзды выданы', 'completed']],
        caption: 'Успешный сценарий в тестовом магазине. Если выдача упала, у покупки будет статус failed, а платёж останется успешным.',
      },
    },
    {
      title: 'Что бы я сейчас переделал',
      text: [
        'В моём обработчике есть довольно неприятный промежуток. Запрос на покупку уже ушёл, но связать её с платежом я ещё не успел. Если в этот момент процесс упадёт, по одному платежу непонятно, можно ли пробовать снова. А отправленные звёзды назад не заберёшь.',
        'Я бы до первого запроса записал намерение выдать звёзды с уникальным ключом платежа. Если ответ потерялся, сначала сверял бы уже созданную заявку. До выяснения результата повторно отправлять звёзды нельзя. В той версии полной защиты от этого сценария не было.',
      ],
    },
    {
      title: 'День 39 из 30',
      text: [
        'К третьему отказу у меня уже были ИП, расчётный счёт, касса, сервер и готовый бот. Я ещё посидел, посмотрел, как продают звёзды на чужих площадках. В итоге решил, что заниматься этим мне уже не хочется.',
        'Сейчас бы я первым делом описал эквайрингу, что конкретно продаю и как доставляю. За баннер можно было и попозже сесть)',
      ],
      links: [['Запись от 27 января, когда я закрыл проект', lastDay]],
    },
  ],
  en: [
    {
      title: 'I was already sending out 50 stars at a time',
      text: [
        'The idea was simple. Tell the bot who should receive the Telegram Stars, choose an amount, pay by card and wait for the stars to arrive. I used TON to buy them through Fragment.',
        'People from my channel were testing the bot. I sent them 50 stars each. For cards I used a YooKassa test shop. Getting access to that shop and getting approval to take real money turned out to be two very different jobs.',
      ],
      links: [['Setting up the test shop (RU)', testing]],
    },
    {
      title: 'I paid. Where are my stars?',
      text: [
        'I store the payment and the purchase separately. When YooKassa sends payment.succeeded, I look up the payment and update the message in the bot. The customer has paid. I haven’t sent any stars yet.',
        'Next I request the purchase. Fragment has its own request ID. I use that ID and the user to find the purchase and link it to the payment. Once that link exists, a repeated notification can just refresh the original message with the purchase status.',
      ],
      diagram: {
        rows: [['YooKassa', 'succeeded'], ['Sending the stars', 'processing'], ['Delivery confirmed', 'completed']],
        caption: 'A successful test order. If delivery fails, the purchase becomes failed while the payment stays successful.',
      },
    },
    {
      title: 'What I’d change today',
      text: [
        'Reading my code again, I can see a gap. The purchase request has gone out, but I haven’t linked it to the payment yet. If the process stops right there, the payment alone can’t tell me whether it’s safe to retry. I can’t recall stars once they arrive.',
        'Today I’d record the intent to deliver first, with a unique key for the payment. If the reply went missing I’d check the existing request before sending anything again. That version didn’t fully cover this case.',
      ],
    },
    {
      title: 'Day 39 of 30',
      text: [
        'By the third rejection I had registered a business, opened an account, set up receipts, rented a server and built the bot. I looked at selling through other marketplaces and decided to stop.',
        'Today I’d start by describing exactly what I wanted to sell and how I’d deliver it to the payment provider. The banner could wait.',
      ],
      links: [['The day I closed the project, 27 January (RU)', lastDay]],
    },
  ],
};
