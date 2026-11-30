export const QUIZZES = [
    {
        id: 'react',
        title: 'React',
        text: 'Компаненты, хуки и состояния',
        questions: [
            {
                id: 1,
                text: 'Какой хук хранит значение в компоненте?',
                answers: [
                    {
                        id: 1,
                        text: 'useState',
                        isCorrect: true
                    },
                    {
                        id: 2,
                        text: 'useEffect',
                        isCorrect: false
                    },
                    {
                        id: 3,
                        text: 'useMemo',
                        isCorrect: false
                    },
                    {
                        id: 4,
                        text: 'useRef',
                        isCorrect: false
                    },
                ]
            },
            {
                id: 2,
                text: 'Что возвращает useEffect?',
                answers: [
                    {
                        id: 1,
                        text: 'Новое состояние',
                        isCorrect: false
                    },
                    {
                        id: 2,
                        text: 'Функцию очистки',
                        isCorrect: true
                    },
                    {
                        id: 3,
                        text: 'Ничего',
                        isCorrect: false
                    },
                    {
                        id: 4,
                        text: 'Ссылку на элемент',
                        isCorrect: false
                    },
                ]
            },
            {
                id: 3,
                text: 'Когда вычисления лучше обернуть в useMemo?',
                answers: [
                    {
                        id: 1,
                        text: 'Всегда без исключения',
                        isCorrect: false
                    },
                    {
                        id: 2,
                        text: 'Когда результат можно посчитать заново из данных',
                        isCorrect: true
                    },
                    {
                        id: 3,
                        text: 'Только внутри формы',
                        isCorrect: false
                    },
                    {
                        id: 4,
                        text: 'Никогда',
                        isCorrect: false
                    },
                ]
            },
            {
                id: 4,
                text: 'Как передать данные от родителя к ребёнку?',
                answers: [
                    {
                        id: 1,
                        text: 'Через props',
                        isCorrect: true
                    },
                    {
                        id: 2,
                        text: 'Через localStore',
                        isCorrect: false
                    },
                    {
                        id: 3,
                        text: 'Через window',
                        isCorrect: false
                    },
                    {
                        id: 4,
                        text: 'Через CSS',
                        isCorrect: false
                    },
                ]
            },
        ]
    },
    {
        id: 'genshin',
        title: 'Геншин',
        text: 'Персонажи, стихии и путешествия',
        questions: [
            {
                id: 1,
                text: 'Как зовут спутницу Путешественника?',
                answers: [
                    {
                        id: 1,
                        text: 'Паймон',
                        isCorrect: true
                    },
                    {
                        id: 2,
                        text: 'Нахида',
                        isCorrect: false
                    },
                    {
                        id: 3,
                        text: 'Фишль',
                        isCorrect: false
                    },
                    {
                        id: 4,
                        text: 'Барбара',
                        isCorrect: false
                    },
                ]
            },
            {
                id: 2,
                text: 'Сколько стихий есть в игре?',
                answers: [
                    {
                        id: 1,
                        text: 'Пять',
                        isCorrect: false
                    },
                    {
                        id: 2,
                        text: 'Шесть',
                        isCorrect: false
                    },
                    {
                        id: 3,
                        text: 'Семь',
                        isCorrect: true
                    },
                    {
                        id: 4,
                        text: 'Восемь',
                        isCorrect: false
                    },
                ]
            },
            {
                id: 3,
                text: 'Какой стихией управляет Рейзор?',
                answers: [
                    {
                        id: 1,
                        text: 'Электро',
                        isCorrect: true
                    },
                    {
                        id: 2,
                        text: 'Гео',
                        isCorrect: false
                    },
                    {
                        id: 3,
                        text: 'Крио',
                        isCorrect: false
                    },
                    {
                        id: 4,
                        text: 'Пиро',
                        isCorrect: false
                    },
                ]
            },
            {
                id: 4,
                text: 'С какого региона начинается история игры?',
                answers: [
                    {
                        id: 1,
                        text: 'Мондштадт',
                        isCorrect: true
                    },
                    {
                        id: 2,
                        text: 'Лиюэ',
                        isCorrect: false
                    },
                    {
                        id: 3,
                        text: 'Инадзума',
                        isCorrect: false
                    },
                    {
                        id: 4,
                        text: 'Сумеру',
                        isCorrect: false
                    },
                ]
            },
        ]
    },
    {
        id: 'cats',
        title: 'Коты',
        text: 'Самые важные вопросы',
        questions: [
            {
                id: 1,
                text: 'Сколько часов в сутках спит кот?',
                answers: [
                    {
                        id: 1,
                        text: '2-4',
                        isCorrect: false
                    },
                    {
                        id: 2,
                        text: '8',
                        isCorrect: false
                    },
                    {
                        id: 3,
                        text: '12-16',
                        isCorrect: true
                    },
                    {
                        id: 4,
                        text: '24',
                        isCorrect: false
                    },
                ]
            },
            {
                id: 2,
                text: 'Что делает кот, когда доволен?',
                answers: [
                    {
                        id: 1,
                        text: 'Мурлычет',
                        isCorrect: true
                    },
                    {
                        id: 2,
                        text: 'Шипит',
                        isCorrect: false
                    },
                    {
                        id: 3,
                        text: 'Прячется',
                        isCorrect: false
                    },
                    {
                        id: 4,
                        text: 'Кусается',
                        isCorrect: false
                    },
                ]
            },
            {
                id: 3,
                text: 'Как называется любимое место кота?',
                answers: [
                    {
                        id: 1,
                        text: 'Коробка',
                        isCorrect: false
                    },
                    {
                        id: 2,
                        text: 'Клавиатура',
                        isCorrect: false
                    },
                    {
                        id: 3,
                        text: 'Диван',
                        isCorrect: false
                    },
                    {
                        id: 4,
                        text: 'Всё перечисленное',
                        isCorrect: true
                    },
                ]
            },
        ]
    },
]