export type CirclePerson = {
  id: 'esenin' | 'blok' | 'klyuev' | 'mariengof' | 'duncan' | 'reich' | 'tolstaya'
  name: string
  label: string
  description: string
  links: Array<'esenin' | 'blok' | 'klyuev' | 'mariengof' | 'duncan' | 'reich' | 'tolstaya'>
}

export const circlePeople: CirclePerson[] = [
  {
    id: 'esenin',
    name: 'Сергей Есенин',
    label: 'поэт',
    description: 'Центр сети. Связи здесь показаны как «круг влияний и встреч», без претензии на исчерпывающую картину.',
    links: ['blok', 'klyuev', 'mariengof', 'duncan', 'reich', 'tolstaya'],
  },
  {
    id: 'blok',
    name: 'Александр Блок',
    label: 'поэт',
    description: 'Один из ключевых поэтов эпохи; встреча и контекст столицы помогали самоопределению молодого автора.',
    links: ['esenin'],
  },
  {
    id: 'klyuev',
    name: 'Николай Клюев',
    label: 'поэт',
    description: 'Близкая по духу «деревенская» линия, важный собеседник ранних лет.',
    links: ['esenin'],
  },
  {
    id: 'mariengof',
    name: 'Анатолий Мариенгоф',
    label: 'поэт, имажинист',
    description: 'Один из заметных фигур имажинистского круга, литературное товарищество и общий период ярких выступлений.',
    links: ['esenin'],
  },
  {
    id: 'duncan',
    name: 'Исадора Дункан',
    label: 'танцовщица',
    description: 'Брак и зарубежные поездки: публичность, сцена, и усилившаяся тоска по дому.',
    links: ['esenin'],
  },
  {
    id: 'reich',
    name: 'Зинаида Райх',
    label: 'актриса',
    description: 'Семейная история на фоне бурной эпохи; важный узел личной жизни.',
    links: ['esenin'],
  },
  {
    id: 'tolstaya',
    name: 'Софья Толстая',
    label: 'литератор',
    description: 'Образ «круга» включает и поздние отношения, когда жизнь усложняется, а разговор о будущем становится особенно острым.',
    links: ['esenin'],
  },
]


