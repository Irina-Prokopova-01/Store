export const products = [
    {
        _id: '2',
        name: 'Семга не порционная',
        price: 2300,
        img: "./img/Семга (не порционный кусок).jpg"
    },
    {
        _id: '3',
        name: 'Стейк морской форели',
        price: 1899,
        img: "./img/Стейк морской форели.jpg"
    },
    {
        _id: '4',
        name: 'Семга стейк sup',
        price: 2300,
        img: "./img/Семга_стейк_sup.jpg"
    },
    {
        _id: '1',
        name: 'Горбуша (штучная)',
        price: 799,
        img: "./img/Горбуша (штучная).jpg"
    },
    {
        _id: '5',
        name: 'Феле трески порционное на коже',
        price: 1659,
        img: "./img/Феле трески порционное на коже.jpg"
    },
     {
        _id: '6',
        name: 'Спинки трески',
        price: 2700,
        img: "./img/Спинки_трески.jpg"
    },
    {
        _id: '7',
        name: 'Икра горбуши',
        price: 3999,
        img: "./img/Икра_горбуши.jpg"
    },
     {
        _id: '8',
        name: 'Икра нерки',
        price: 3909,
        img: "./img/Икра_нерки.jpg"
    },
    {
        _id: '9',
        name: 'Печень трески',
        price: 399,
        img: "./img/Печень_трески.jpg"
    },
     {
        _id: '10',
        name: 'Икра минтая',
        price: 299,
        img: "./img/Икра_минтая.jpg"
    },

]

export const categories = [
    {
        name: 'РЫБА',
        subcategories: [
            { name: 'белая' },
            { name: 'красная' },
            { name: 'соленая/копченая' }
        ]
    },
    {
        name: 'КРЕВЕТКИ',
        subcategories: [
            { name: 'сырые' },
            { name: 'варёные' },
            { name: 'копчёные' }
        ]
    },
    {
        name: 'ИКРА',
        subcategories: [
            { name: 'красная' },
            { name: 'чёрная' },
            { name: 'икра других рыб' }
        ]
    },
    {
        name: 'МОРЕПРОДУКТЫ',
        subcategories: [
            { name: 'мидии' },
            { name: 'гребешки' },
            { name: 'кальмары' },
            { name: 'осьминоги' }
        ]
    },
    {
        name: 'ПОЛУФАБРИКАТЫ',
        subcategories: [
            { name: 'рыбные' },
            { name: 'мясные' },
            { name: 'овощные' }
        ]
    },
    {
        name: 'КОНСЕРВЫ',
        subcategories: [
            { name: 'рыбные' },
            { name: 'мясные' },
            { name: 'овощные' }
        ]
    },
    {
        name: 'ГОТОВАЯ ЕДА',
        subcategories: [
            { name: 'супы' },
            { name: 'вторые блюда' },
            { name: 'закуски' }
        ]
    },
    {
        name: 'ПИВО',
        subcategories: [
            { name: 'светлое' },
            { name: 'тёмное' },
            { name: 'нефильтрованное' }
        ]
    },
    {
        name: 'СНЕКИ',
        subcategories: [
            { name: 'чипсы' },
            { name: 'сухарики' },
            { name: 'орехи' }
        ]
    },
    {
        name: 'НАПИТКИ',
        subcategories: [
            { name: 'вода' },
            { name: 'соки' },
            { name: 'газированные' }
        ]
    },
    {
        name: 'ЛАПША',
        subcategories: [
            { name: 'instant' },
            { name: 'яичная' },
            { name: 'рисовая' }
        ]
    },
    {
        name: 'СОУСЫ, УКСУС, МАСЛО',
        subcategories: [
            { name: 'соусы' },
            { name: 'уксус' },
            { name: 'масло' }
        ]
    },
    {
        name: 'СПЕЦИИ, СОЛЬ, САХАР',
        subcategories: [
            { name: 'специи' },
            { name: 'соль' },
            { name: 'сахар' }
        ]
    },
    {
        name: 'ТАБАК',
        subcategories: [
            { name: 'сигареты' },
            { name: 'табак для кальяна' },
            { name: 'стики' }
        ]
    },
    {
        name: 'ЧАЙ, КОФЕ, СЛАДОСТИ',
        subcategories: [
            { name: 'чай' },
            { name: 'кофе' },
            { name: 'сладости' }
        ]
    },
    {
        name: 'СПОРТИВНОЕ ПИТАНИЕ, БАДЫ',
        subcategories: [
            { name: 'протеин' },
            { name: 'креатин' },
            { name: 'витамины' }
        ]
    },
    {
        name: 'БАРБЕКЮ',
        subcategories: [
            { name: 'угли' },
            { name: 'розжиг' },
            { name: 'аксессуары' }
        ]
    },
    {
        name: 'ПОДАРКИ',
        subcategories: [
            { name: 'наборы' },
            { name: 'сувениры' },
            { name: 'подарочные сертификаты' }
        ]
    }
];

// export const categories = [
//     {
//         name: 'РЫБА',
//         subcategories: [
//             {
//                 name: 'белая',
//                 subcategories: [
//                     { name: 'треска' },
//                     { name: 'минтай' },
//                     { name: 'судак' },
//                     { name: 'тилапия' }
//                 ]
//             },
//             {
//                 name: 'красная',
//                 subcategories: [
//                     { name: 'лосось' },
//                     { name: 'форель' },
//                     { name: 'кета' },
//                     { name: 'горбуша' }
//                 ]
//             },
//             {
//                 name: 'соленая/копченая',
//                 subcategories: [
//                     { name: 'слабосоленая' },
//                     { name: 'копченая' },
//                     { name: 'вяленая' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'КРЕВЕТКИ',
//         subcategories: [
//             {
//                 name: 'сырые',
//                 subcategories: [
//                     { name: 'тигровые' },
//                     { name: 'королевские' },
//                     { name: 'северные' }
//                 ]
//             },
//             {
//                 name: 'варёные',
//                 subcategories: [
//                     { name: 'очищенные' },
//                     { name: 'неочищенные' }
//                 ]
//             },
//             {
//                 name: 'копчёные',
//                 subcategories: [
//                     { name: 'целые' },
//                     { name: 'очищенные' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'ИКРА',
//         subcategories: [
//             {
//                 name: 'красная',
//                 subcategories: [
//                     { name: 'кеты' },
//                     { name: 'горбуши' },
//                     { name: 'форели' }
//                 ]
//             },
//             {
//                 name: 'чёрная',
//                 subcategories: [
//                     { name: 'осетровая' },
//                     { name: 'белужья' }
//                 ]
//             },
//             {
//                 name: 'икра других рыб',
//                 subcategories: [
//                     { name: 'минтая' },
//                     { name: 'трески' },
//                     { name: 'щуки' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'МОРЕПРОДУКТЫ',
//         subcategories: [
//             {
//                 name: 'мидии',
//                 subcategories: [
//                     { name: 'в раковине' },
//                     { name: 'очищенные' }
//                 ]
//             },
//             {
//                 name: 'гребешки',
//                 subcategories: [
//                     { name: 'в раковине' },
//                     { name: 'филе' }
//                 ]
//             },
//             {
//                 name: 'кальмары',
//                 subcategories: [
//                     { name: 'тушки' },
//                     { name: 'щупальца' },
//                     { name: 'кольца' }
//                 ]
//             },
//             {
//                 name: 'осьминоги',
//                 subcategories: [
//                     { name: 'целые' },
//                     { name: 'щупальца' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'ПОЛУФАБРИКАТЫ',
//         subcategories: [
//             {
//                 name: 'рыбные',
//                 subcategories: [
//                     { name: 'котлеты' },
//                     { name: 'палочки' },
//                     { name: 'наггетсы' }
//                 ]
//             },
//             {
//                 name: 'мясные',
//                 subcategories: [
//                     { name: 'котлеты' },
//                     { name: 'пельмени' },
//                     { name: 'наггетсы' }
//                 ]
//             },
//             {
//                 name: 'овощные',
//                 subcategories: [
//                     { name: 'котлеты' },
//                     { name: 'смеси' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'КОНСЕРВЫ',
//         subcategories: [
//             {
//                 name: 'рыбные',
//                 subcategories: [
//                     { name: 'в масле' },
//                     { name: 'в томате' },
//                     { name: 'натуральные' }
//                 ]
//             },
//             {
//                 name: 'мясные',
//                 subcategories: [
//                     { name: 'тушёнка' },
//                     { name: 'паштет' }
//                 ]
//             },
//             {
//                 name: 'овощные',
//                 subcategories: [
//                     { name: 'горошек' },
//                     { name: 'кукуруза' },
//                     { name: 'оливки' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'ГОТОВАЯ ЕДА',
//         subcategories: [
//             {
//                 name: 'супы',
//                 subcategories: [
//                     { name: 'рыбные' },
//                     { name: 'мясные' },
//                     { name: 'овощные' }
//                 ]
//             },
//             {
//                 name: 'вторые блюда',
//                 subcategories: [
//                     { name: 'с рыбой' },
//                     { name: 'с мясом' },
//                     { name: 'гарниры' }
//                 ]
//             },
//             {
//                 name: 'закуски',
//                 subcategories: [
//                     { name: 'салаты' },
//                     { name: 'нарезки' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'ПИВО',
//         subcategories: [
//             {
//                 name: 'светлое',
//                 subcategories: [
//                     { name: 'лагер' },
//                     { name: 'эль' },
//                     { name: 'пшеничное' }
//                 ]
//             },
//             {
//                 name: 'тёмное',
//                 subcategories: [
//                     { name: 'стаут' },
//                     { name: 'портер' }
//                 ]
//             },
//             {
//                 name: 'нефильтрованное',
//                 subcategories: [
//                     { name: 'живое' },
//                     { name: 'крафтовое' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'СНЕКИ',
//         subcategories: [
//             {
//                 name: 'чипсы',
//                 subcategories: [
//                     { name: 'картофельные' },
//                     { name: 'кукурузные' },
//                     { name: 'рисовые' }
//                 ]
//             },
//             {
//                 name: 'сухарики',
//                 subcategories: [
//                     { name: 'ржаные' },
//                     { name: 'пшеничные' }
//                 ]
//             },
//             {
//                 name: 'орехи',
//                 subcategories: [
//                     { name: 'арахис' },
//                     { name: 'кешью' },
//                     { name: 'миндаль' },
//                     { name: 'фисташки' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'НАПИТКИ',
//         subcategories: [
//             {
//                 name: 'вода',
//                 subcategories: [
//                     { name: 'минеральная' },
//                     { name: 'питьевая' },
//                     { name: 'газированная' }
//                 ]
//             },
//             {
//                 name: 'соки',
//                 subcategories: [
//                     { name: 'фруктовые' },
//                     { name: 'овощные' },
//                     { name: 'нектар' }
//                 ]
//             },
//             {
//                 name: 'газированные',
//                 subcategories: [
//                     { name: 'лимонады' },
//                     { name: 'энергетики' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'ЛАПША',
//         subcategories: [
//             {
//                 name: 'instant',
//                 subcategories: [
//                     { name: 'в стакане' },
//                     { name: 'в пакете' }
//                 ]
//             },
//             {
//                 name: 'яичная',
//                 subcategories: [
//                     { name: 'тонкая' },
//                     { name: 'широкая' }
//                 ]
//             },
//             {
//                 name: 'рисовая',
//                 subcategories: [
//                     { name: 'тонкая' },
//                     { name: 'широкая' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'СОУСЫ, УКСУС, МАСЛО',
//         subcategories: [
//             {
//                 name: 'соусы',
//                 subcategories: [
//                     { name: 'томатные' },
//                     { name: 'майонезные' },
//                     { name: 'соевые' },
//                     { name: 'острые' }
//                 ]
//             },
//             {
//                 name: 'уксус',
//                 subcategories: [
//                     { name: 'яблочный' },
//                     { name: 'винный' },
//                     { name: 'бальзамический' }
//                 ]
//             },
//             {
//                 name: 'масло',
//                 subcategories: [
//                     { name: 'растительное' },
//                     { name: 'оливковое' },
//                     { name: 'кокосовое' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'СПЕЦИИ, СОЛЬ, САХАР',
//         subcategories: [
//             {
//                 name: 'специи',
//                 subcategories: [
//                     { name: 'перец' },
//                     { name: 'травы' },
//                     { name: 'смеси' }
//                 ]
//             },
//             {
//                 name: 'соль',
//                 subcategories: [
//                     { name: 'морская' },
//                     { name: 'поваренная' },
//                     { name: 'гималайская' }
//                 ]
//             },
//             {
//                 name: 'сахар',
//                 subcategories: [
//                     { name: 'белый' },
//                     { name: 'коричневый' },
//                     { name: 'заменители' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'ТАБАК',
//         subcategories: [
//             {
//                 name: 'сигареты',
//                 subcategories: [
//                     { name: 'обычные' },
//                     { name: 'тонкие' },
//                     { name: 'капсульные' }
//                 ]
//             },
//             {
//                 name: 'табак для кальяна',
//                 subcategories: [
//                     { name: 'фруктовый' },
//                     { name: 'пряный' },
//                     { name: 'холодный' }
//                 ]
//             },
//             {
//                 name: 'стики',
//                 subcategories: [
//                     { name: 'с ментолом' },
//                     { name: 'без ментола' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'ЧАЙ, КОФЕ, СЛАДОСТИ',
//         subcategories: [
//             {
//                 name: 'чай',
//                 subcategories: [
//                     { name: 'чёрный' },
//                     { name: 'зелёный' },
//                     { name: 'травяной' },
//                     { name: 'фруктовый' }
//                 ]
//             },
//             {
//                 name: 'кофе',
//                 subcategories: [
//                     { name: 'зерновой' },
//                     { name: 'молотый' },
//                     { name: 'растворимый' },
//                     { name: 'капсулы' }
//                 ]
//             },
//             {
//                 name: 'сладости',
//                 subcategories: [
//                     { name: 'шоколад' },
//                     { name: 'конфеты' },
//                     { name: 'печенье' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'СПОРТИВНОЕ ПИТАНИЕ, БАДЫ',
//         subcategories: [
//             {
//                 name: 'протеин',
//                 subcategories: [
//                     { name: 'сывороточный' },
//                     { name: 'растительный' },
//                     { name: 'казеин' }
//                 ]
//             },
//             {
//                 name: 'креатин',
//                 subcategories: [
//                     { name: 'моногидрат' },
//                     { name: 'порошок' },
//                     { name: 'капсулы' }
//                 ]
//             },
//             {
//                 name: 'витамины',
//                 subcategories: [
//                     { name: 'витамин C' },
//                     { name: 'витамин D' },
//                     { name: 'комплексы' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'БАРБЕКЮ',
//         subcategories: [
//             {
//                 name: 'угли',
//                 subcategories: [
//                     { name: 'древесные' },
//                     { name: 'кокосовые' }
//                 ]
//             },
//             {
//                 name: 'розжиг',
//                 subcategories: [
//                     { name: 'жидкость' },
//                     { name: 'гель' },
//                     { name: 'сухой' }
//                 ]
//             },
//             {
//                 name: 'аксессуары',
//                 subcategories: [
//                     { name: 'шампуры' },
//                     { name: 'решётки' },
//                     { name: 'перчатки' }
//                 ]
//             }
//         ]
//     },
//     {
//         name: 'ПОДАРКИ',
//         subcategories: [
//             {
//                 name: 'наборы',
//                 subcategories: [
//                     { name: 'рыбные' },
//                     { name: 'к пиву' },
//                     { name: 'чайные' }
//                 ]
//             },
//             {
//                 name: 'сувениры',
//                 subcategories: [
//                     { name: 'магниты' },
//                     { name: 'кружки' },
//                     { name: 'брелоки' }
//                 ]
//             },
//             {
//                 name: 'подарочные сертификаты',
//                 subcategories: [
//                     { name: 'номиналом до 1000 ₽' },
//                     { name: 'номиналом 1000–3000 ₽' },
//                     { name: 'номиналом свыше 3000 ₽' }
//                 ]
//             }
//         ]
//     }
// ];