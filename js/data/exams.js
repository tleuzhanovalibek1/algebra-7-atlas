/* ==========================================================================
   Algebra 7 Atlas — Quarterly TJB (I–IV тоқсан) & Final Year Exam
   Grounded in Кучер (Дидактикалық материалдар), Шыныбеков 2025, Әбілқасымова 2025, НЗМ
   ========================================================================== */
(function (global) {
  'use strict';
  global.ALGEBRA7 = global.ALGEBRA7 || { chapters: [], exams: [] };

  global.ALGEBRA7.tjbExams = [
    {
      id: 'tjb-q1',
      badge: 'I тоқсан · ТЖБ',
      title: 'I тоқсандық жиынтық бағалау (Дәрежелер және Бірмүшелер)',
      subtitle: '1-тарау + 2-тарау (бастапқы) · 8 есеп · 20 минут',
      timeMin: 20,
      questions: [
        { type: 'number', prompt: 'Есепте: $2^5 \\cdot 2^{-2} + (-3)^2$', answer: 17, solution: '$2^3 + 9 = 8 + 9 = 17$.' },
        { type: 'number', prompt: 'Мәнін тап: $\\frac{9^4 \\cdot 27^2}{81^3}$', answer: 9, solution: '$\\frac{3^8 \\cdot 3^6}{3^{12}} = 3^2 = 9$.' },
        { type: 'pair', labels: ['$a$', '$n$'], prompt: '$0,00032$ санын стандарт түрде $a \\cdot 10^n$ жаз:', answer: [3.2, -4], solution: '$3,2 \\cdot 10^{-4}$.' },
        { type: 'number', prompt: '$2^{43}$ саны қандай цифрмен аяқталады?', answer: 8, solution: '$2$-нің циклі $(2, 4, 8, 6)$. $43 = 4 \\cdot 10 + 3 \\Rightarrow 8$.' },
        { type: 'expr', prompt: 'Стандарт түрге келтір: $(-2x^2y)^3 \\cdot 5xy^2$', answer: '-40x^7y^5', solution: '$-8x^6y^3 \\cdot 5xy^2 = -40x^7y^5$.' },
        { type: 'number', prompt: '$0,25^{-2} - 3^0$ мәнін тап:', answer: 15, solution: '$4^2 - 1 = 16 - 1 = 15$.' },
        { type: 'number', prompt: 'Кубтың қырын $2$ есе арттырса, көлемі неше есе артады?', answer: 8, solution: '$2^3 = 8$ есе.' },
        { type: 'number', unit: '%', prompt: 'Нақты мән $80$, жуық мән $76$. Салыстырмалы қателікті (%) тап:', answer: 5, solution: '$\\frac{4}{80} \\cdot 100\\% = 5\\%$.' }
      ]
    },
    {
      id: 'tjb-q2',
      badge: 'II тоқсан · ТЖБ',
      title: 'II тоқсандық жиынтық бағалау (Көпмүшелер және Функция)',
      subtitle: '2-тарау + 3-тарау · 8 есеп · 20 минут',
      timeMin: 20,
      questions: [
        { type: 'expr', prompt: 'Ықшамда: $(3x - 2)(x + 4) - 3x^2$', answer: '10x-8', solution: '$3x^2 + 10x - 8 - 3x^2 = 10x - 8$.' },
        { type: 'expr', requireFactored: true, prompt: 'Топтау арқылы жікте: $ax + 3a + bx + 3b$', answer: '(a+b)(x+3)', solution: '$a(x + 3) + b(x + 3) = (a + b)(x + 3)$.' },
        { type: 'number', prompt: '$f(x) = -2x + 9$ болса, $f(3)$ мәнін тап:', answer: 3, solution: '$-2 \\cdot 3 + 9 = 3$.' },
        { type: 'pair', labels: ['$x$', '$y$'], prompt: '$y = 3x - 2$ және $y = x + 4$ түзулерінің қиылысу нүктесін тап:', answer: [3, 7], solution: '$3x - 2 = x + 4 \\Rightarrow x = 3,\\; y = 7$.' },
        { type: 'number', prompt: '$y = ax^2$ графигі $(-2; 20)$ нүктесінен өтеді. $a$-ны тап:', answer: 5, solution: '$4a = 20 \\Rightarrow a = 5$.' },
        { type: 'number', prompt: '$y = \\frac{k}{x}$ гиперболасы $(-3; 6)$ нүктесінен өтеді. $k$-ны тап:', answer: -18, solution: '$k = (-3) \\cdot 6 = -18$.' },
        { type: 'pair', labels: ['$x$', '$y$'], prompt: '$\\system{2x + y = 10 \\\\ x - y = 2}$ жүйесін шеш:', answer: [4, 2], solution: '$3x = 12 \\Rightarrow x = 4,\\; y = 2$.' },
        { type: 'pair', unordered: true, labels: ['$y_1$', '$y_2$'], prompt: 'Теңдеуді шеш: $y^2 - 7y = 0$', answer: [0, 7], solution: '$y(y - 7) = 0 \\Rightarrow 0$ және $7$.' }
      ]
    },
    {
      id: 'tjb-q3',
      badge: 'III тоқсан · ТЖБ',
      title: 'III тоқсандық жиынтық бағалау (Статистика және ҚКФ)',
      subtitle: '4-тарау + 5-тарау · 8 есеп · 20 минут',
      timeMin: 20,
      questions: [
        { type: 'number', prompt: '$4;\\; 7;\\; 9;\\; 7;\\; 13$ қатарының арифметикалық ортасын тап:', answer: 8, solution: '$\\frac{40}{5} = 8$.' },
        { type: 'number', prompt: '$25$ бақылауда $6$ саны $10$ рет кездесті. Салыстырмалы жиілігі ($\\omega$):', answer: 0.4, solution: '$\\frac{10}{25} = 0,4$.' },
        { type: 'expr', prompt: 'Жақшаны аш: $(4x - 3)^2$', answer: '16x^2-24x+9', solution: '$16x^2 - 24x + 9$.' },
        { type: 'number', prompt: 'Тиімді есепте: $78^2 - 22^2$', answer: 5600, solution: '$(78 - 22)(78 + 22) = 56 \\cdot 100 = 5600$.' },
        { type: 'expr', requireFactored: true, prompt: 'Жікте: $8a^3 + 27$', answer: '(2a+3)(4a^2-6a+9)', solution: '$(2a + 3)(4a^2 - 6a + 9)$.' },
        { type: 'expr', requireFactored: true, prompt: 'Толық жікте: $3x^3 - 27x$', answer: '3x(x-3)(x+3)', solution: '$3x(x^2 - 9) = 3x(x - 3)(x + 3)$.' },
        { type: 'number', prompt: '$a + b = 8$ және $ab = 15$ болса, $a^2 + b^2$ мәнін тап:', answer: 34, solution: '$64 - 30 = 34$.' },
        { type: 'number', prompt: 'Теңдеуді шеш: $(x + 4)^2 - x^2 = 56$', answer: 5, solution: '$8x + 16 = 56 \\Rightarrow x = 5$.' }
      ]
    },
    {
      id: 'tjb-q4',
      badge: 'IV тоқсан · Қорытынды ТЖБ',
      title: 'IV тоқсан және 7-сынып Қорытынды емтиханы',
      subtitle: 'Кучер Қорытынды КР + барлық 6 тарау · 10 есеп · 30 минут',
      timeMin: 30,
      questions: [
        { type: 'number', prompt: 'Есепте: $\\frac{4^{-2} \\cdot 8^2}{2^0}$', answer: 4, solution: '$2^{-4} \\cdot 2^6 = 2^2 = 4$.' },
        { type: 'expr', prompt: 'Бөлшекті қысқарт: $\\frac{x^2 - 25}{x^2 - 10x + 25}$', answer: '(x+5)/(x-5)', solution: '$\\frac{(x - 5)(x + 5)}{(x - 5)^2} = \\frac{x + 5}{x - 5}$.' },
        { type: 'expr', prompt: 'Азайтуды орында: $\\frac{4}{a - 3} - \\frac{24}{a^2 - 9}$', answer: '4/(a+3)', solution: '$\\frac{4(a + 3) - 24}{(a - 3)(a + 3)} = \\frac{4(a - 3)}{(a - 3)(a + 3)} = \\frac{4}{a + 3}$.' },
        { type: 'expr', prompt: 'Көбейтуді орында: $\\frac{a^2 - 4}{5a} \\cdot \\frac{10a^2}{a + 2}$', answer: '2a(a-2)', solution: '$2a(a - 2)$.' },
        { type: 'number', prompt: 'Ықшамда ($x \\neq 0, 1$): $\\left(1 - \\frac{1}{x}\\right) \\cdot \\frac{x}{x - 1}$', answer: 1, solution: '$\\frac{x - 1}{x} \\cdot \\frac{x}{x - 1} = 1$.' },
        { type: 'number', prompt: '$\\frac{x^2 - 16}{x + 4} = 0$ теңдеуінің жалғыз түбірін тап:', answer: 4, solution: '$x = -4$ ММЖ-ға кірмейді, тек $x = 4$.' },
        { type: 'pair', unordered: true, labels: ['$x_1$', '$x_2$'], prompt: '$y = x^2$ және $y = 2x + 3$ графиктерінің қиылысу нүктелерінің абсциссаларын тап (Кучер):', answer: [-1, 3], solution: '$x^2 - 2x - 3 = 0 \\Rightarrow -1$ және $3$.' },
        { type: 'pair', unordered: true, labels: ['$x_1$', '$x_2$', '$x_3$'], prompt: 'Теңдеудің үш түбірін тап (Кучер): $x^3 + x^2 - 9x - 9 = 0$', answer: [-3, -1, 3], solution: '$x^2(x + 1) - 9(x + 1) = (x + 1)(x - 3)(x + 3) = 0$.' },
        { type: 'number', prompt: '$10$ санның ортасы $15$, қатарға $37$ қосылды. Жаңа орта мән:', answer: 17, solution: '$\\frac{187}{11} = 17$.' },
        { type: 'number', unit: 'есе', prompt: 'Қайық меншікті жылдамдығы $10\\text{ км/сағ}$, ағыс $2\\text{ км/сағ}$. $24$ км-ді ағыспен жүзу ағысқа қарсыдан неше есе тез?', answer: 1.5, solution: '$12 / 8 = 1,5$ есе.' }
      ]
    }
  ];
})(window);
