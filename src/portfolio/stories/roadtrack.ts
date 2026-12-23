import type { Story } from '../stories';

const app = 'https://apps.apple.com/app/id6826273392';

export const roadtrack: Story = {
  ru: [
    {
      title: 'Я тут вообще-то живу',
      text: [
        'У меня есть TripTrack, туда я пишу свои поездки. А в RoadTrack я решил сам сделать игру, в которой можно сесть за руль и поехать по знакомой дороге. Начал, естественно, с Краснодара.',
        'Выезжаешь по М-4, проезжаешь Адыгейск, потом Горячий Ключ. Причём до Горячего Ключа надо ещё доехать. А я поначалу отвёл на каждый километр по десять метров. На все 53 км до Горячего Ключа хватило бы 530 метров.',
        '23 октября я поменял в игре масштаб. Заодно пришлось пересмотреть, как часто встречаются гаражи и сколько денег ты зарабатываешь в пути.',
      ],
    },
    {
      title: 'На обратном пути всё то же самое?',
      text: [
        'В маршрутной сетке у меня есть участок Краснодар → Джубга длиной 115 км. У него в списке 12 населённых пунктов. Для каждого храню название, размер и расстояние от начала участка. Горячий Ключ стоит на отметке 53.',
        'Допустим, я еду домой. Если просто развернуть список, Горячий Ключ по-прежнему окажется в 53 км от старта. Только старт у меня теперь в Джубге. Поэтому для обратного направления я вычитаю отметку из длины участка.',
      ],
      diagram: {
        rows: [['Из Краснодара', '53 × 1 000 = 53 000 м'], ['Из Джубги', '(115 − 53) × 1 000 = 62 000 м']],
        caption: 'Это расстояния в игре. Навигатор может посчитать иначе в зависимости от точки старта.',
      },
    },
    {
      title: 'А куда поворачивать?',
      text: [
        'С километражом разобрались. Рисовать вручную каждый поворот на 115 километрах я, конечно же, не стал. Для расстояний между посёлками взял данные о трассе. А саму дорогу строю по ходу игры.',
        'Через каждые два метра считаю, насколько изменилась траектория. По углу в середине этого шага получаю следующую точку осевой линии. На серпантине работает свой профиль поворотов. Для разворота на той же дороге беру пройденный кусок с конца и меняю знак кривизны. Левый поворот по пути туда должен оказаться правым на обратном пути.',
        'В итоге, чтобы продолжить дорогу с места сохранения, мне достаточно знать номер точки, её координаты на плоскости и направление. Весь этот серпантин в сохранение можно не складывать.',
      ],
      links: [['RoadTrack в App Store', app], ['Как я записываю настоящие поездки', '/ru/work/triptrack/']],
    },
  ],
  en: [
    {
      title: 'I live here',
      text: [
        'I use TripTrack to log my drives. With RoadTrack I wanted to make a game where I could get behind the wheel and drive a road I know. I started at home in Krasnodar.',
        'On the M-4 you pass Adygeysk and then Goryachy Klyuch. I originally gave each kilometre ten metres in the game. At that scale I’d have reached Goryachy Klyuch in 530 metres.',
        'On 23 October I changed the scale. I also had to rethink how often you pass a garage and how much you earn along the way.',
      ],
    },
    {
      title: 'What changes on the way home?',
      text: [
        'The Krasnodar to Dzhubga link in the game is 115 km long. It has 12 places along it. I store a name, size and distance from the first city for each one. Goryachy Klyuch is at kilometre 53.',
        'Reversing the list would still put that town 53 km from the start. Now I’m starting in Dzhubga. For the return journey I subtract the town’s position from the length of the link.',
      ],
      diagram: {
        rows: [['From Krasnodar', '53 × 1,000 = 53,000 m'], ['From Dzhubga', '(115 − 53) × 1,000 = 62,000 m']],
        caption: 'These are distances in the game. A navigation app will give you different numbers depending on where you start.',
      },
    },
    {
      title: 'Which way does the road bend?',
      text: [
        'I wasn’t going to draw 115 kilometres of bends by hand. I use real distances between towns and generate the shape of the road in the game.',
        'I sample the centre line every two metres. The heading halfway through a step tells me where to put the next point. Mountain switchbacks have their own curvature profile. When you double back, I read the path in reverse and flip the sign of the curvature. A left turn on the way out becomes a right turn on the way home.',
        'To resume that road after a restart, I need a sample index, two coordinates and a heading. I can leave the rest of the mountain pass out of the save file.',
      ],
      links: [['RoadTrack on the App Store', app], ['How I log real drives', '/work/triptrack/']],
    },
  ],
};
