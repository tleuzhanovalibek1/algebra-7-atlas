/* ==========================================================================
   Chapter 5 Extended Exercises: Қысқаша көбейту формулалары
   +22 new exercises per lesson (7 A, 8 B, 7 C) · 110 exercises total
   Brings each of 5-1..5-5 from 9 to 31 exercises (10 A, 11 B, 10 C)
   ========================================================================== */
(function (global) {
  'use strict';

  const EXTRA = {
    '5-1': [
      // Level A (7)
      {
        level: 'A',
        type: 'expr',
        forbidParens: true,
        prompt: 'Жақшаны аш: $(y - 6)^2$',
        answer: 'y^2-12y+36',
        hint: 'Айырманың квадраты формуласын қолдан: $y^2 - 2 \\cdot y \\cdot 6 + 6^2$.',
        solution: '$(y - 6)^2 = y^2 - 2 \\cdot y \\cdot 6 + 6^2 = y^2 - 12y + 36$.'
      },
      {
        level: 'A',
        type: 'expr',
        forbidParens: true,
        prompt: 'Көпмүше түрінде жаз: $(2a + 3b)^2$',
        answer: '4a^2+12ab+9b^2',
        hint: '$(2a)^2 + 2 \\cdot 2a \\cdot 3b + (3b)^2$.',
        solution: '$(2a + 3b)^2 = 4a^2 + 12ab + 9b^2$.'
      },
      {
        level: 'A',
        type: 'expr',
        forbidParens: true,
        prompt: 'Көпмүше түрінде жаз: $(5m - 4n)^2$',
        answer: '25m^2-40mn+16n^2',
        hint: '$(5m)^2 = 25m^2$, ортаңғы мүше $-2 \\cdot 5m \\cdot 4n = -40mn$.',
        solution: '$(5m - 4n)^2 = 25m^2 - 40mn + 16n^2$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $41^2$',
        answer: 1681,
        hint: '$41^2 = (40 + 1)^2 = 40^2 + 2 \\cdot 40 \\cdot 1 + 1^2$.',
        solution: '$(40 + 1)^2 = 1600 + 80 + 1 = 1681$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $39^2$',
        answer: 1521,
        hint: '$39^2 = (40 - 1)^2 = 40^2 - 2 \\cdot 40 \\cdot 1 + 1^2$.',
        solution: '$(40 - 1)^2 = 1600 - 80 + 1 = 1521$.'
      },
      {
        level: 'A',
        type: 'expr',
        requireFactored: true,
        prompt: 'Екімүшенің квадраты түрінде жаз: $x^2 - 14x + 49$',
        answer: '(x-7)^2',
        hint: '$49 = 7^2$ және $14x = 2 \\cdot x \\cdot 7$.',
        solution: '$x^2 - 14x + 49 = x^2 - 2 \\cdot x \\cdot 7 + 7^2 = (x - 7)^2$.'
      },
      {
        level: 'A',
        type: 'choice',
        prompt: 'Қай үшмүше екімүшенің толық квадраты болып табылады?',
        options: [
          '$a^2 + 6a + 9$',
          '$a^2 + 6a + 6$',
          '$a^2 + 3a + 9$',
          '$a^2 - 6a - 9$'
        ],
        answer: '$a^2 + 6a + 9$',
        hint: 'Толық квадратта $a^2 \\pm 2ab + b^2$ түрі орындалуы тиіс.',
        solution: '$a^2 + 6a + 9 = a^2 + 2 \\cdot a \\cdot 3 + 3^2 = (a + 3)^2$.'
      },

      // Level B (8)
      {
        level: 'B',
        type: 'expr',
        forbidParens: true,
        prompt: 'Жақшаны аш: $(x^2 - 3y)^2$',
        answer: 'x^4-6x^2y+9y^2',
        hint: '$(x^2)^2 - 2 \\cdot x^2 \\cdot 3y + (3y)^2$.',
        solution: '$(x^2 - 3y)^2 = x^4 - 6x^2y + 9y^2$.'
      },
      {
        level: 'B',
        type: 'expr',
        requireFactored: true,
        prompt: 'Екімүшенің квадраты түрінде жаз: $9p^2 - 24pq + 16q^2$',
        answer: '(3p-4q)^2',
        hint: '$9p^2 = (3p)^2$, $16q^2 = (4q)^2$, $2 \\cdot 3p \\cdot 4q = 24pq$.',
        solution: '$9p^2 - 24pq + 16q^2 = (3p - 4q)^2$.'
      },
      {
        level: 'B',
        type: 'expr',
        forbidParens: true,
        prompt: 'Ықшамда: $(2a + 3)^2 - 4a(a - 1)$',
        answer: '16a+9',
        hint: 'Жақшаларды ашып, $4a^2$ мүшелерін жой: $4a^2 + 12a + 9 - 4a^2 + 4a$.',
        solution: '$4a^2 + 12a + 9 - 4a^2 + 4a = 16a + 9$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Теңдеуді шеш: $(x + 4)^2 - x(x + 2) = 10$',
        answer: -1,
        hint: '$x^2 + 8x + 16 - x^2 - 2x = 10$.',
        solution: '$6x + 16 = 10 \\Rightarrow 6x = -6 \\Rightarrow x = -1$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $98^2$',
        answer: 9604,
        hint: '$98^2 = (100 - 2)^2 = 10\\,000 - 400 + 4$.',
        solution: '$(100 - 2)^2 = 10\\,000 - 400 + 4 = 9604$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: '$36x^2 + kxy + 25y^2$ үшмүшесі екімүшенің қосындысының квадраты болуы үшін $k$ оң саны неге тең?',
        answer: 60,
        hint: '$36x^2 = (6x)^2$ және $25y^2 = (5y)^2$, ортаңғы мүше $2 \\cdot 6x \\cdot 5y$.',
        solution: '$(6x + 5y)^2 = 36x^2 + 60xy + 25y^2 \\Rightarrow k = 60$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: '$a = 2,5$ болғанда $(2a - 3)^2 + 12a - 4a^2$ өрнегінің мәнін тап:',
        answer: 9,
        hint: 'Алдымен жақшаны ашып ықшамда — $a$ айнымалысы толық қысқарады.',
        solution: '$4a^2 - 12a + 9 + 12a - 4a^2 = 9$.'
      },
      {
        level: 'B',
        type: 'number',
        unit: 'см',
        prompt: 'Шаршының қабырғасын $3\\,\\text{см}$-ге қысқартқанда, оның ауданы $51\\,\\text{см}^2$-ге кеміді. Шаршының бастапқы қабырғасын тап:',
        answer: 10,
        hint: '$x^2 - (x - 3)^2 = 51$ теңдеуін құр.',
        solution: '$x^2 - (x^2 - 6x + 9) = 51 \\Rightarrow 6x - 9 = 51 \\Rightarrow 6x = 60 \\Rightarrow x = 10\\,\\text{см}$.'
      },

      // Level C (7)
      {
        level: 'C',
        type: 'number',
        prompt: '$a + b = 7$ және $ab = 10$ болса, $a^2 + b^2$ мәнін тап:',
        answer: 29,
        hint: '$a^2 + b^2 = (a + b)^2 - 2ab$ формуласын қолдан.',
        solution: '$a^2 + b^2 = 7^2 - 2 \\cdot 10 = 49 - 20 = 29$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$x + \\frac{1}{x} = 4$ болса, $x^2 + \\frac{1}{x^2}$ мәнін тап:',
        answer: 14,
        hint: 'Теңдіктің екі жағын квадратта: $\\left(x + \\frac{1}{x}\\right)^2 = x^2 + 2 + \\frac{1}{x^2}$.',
        solution: '$x^2 + 2 + \\frac{1}{x^2} = 16 \\Rightarrow x^2 + \\frac{1}{x^2} = 16 - 2 = 14$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$x - \\frac{1}{x} = 5$ болса, $x^2 + \\frac{1}{x^2}$ мәнін тап:',
        answer: 27,
        hint: '$\\left(x - \\frac{1}{x}\\right)^2 = x^2 - 2 + \\frac{1}{x^2}$.',
        solution: '$x^2 - 2 + \\frac{1}{x^2} = 25 \\Rightarrow x^2 + \\frac{1}{x^2} = 25 + 2 = 27$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: 'Толық квадрат бөліп алу арқылы $x^2 - 6x + 14$ өрнегінің ең кіші мәнін тап:',
        answer: 5,
        hint: '$x^2 - 6x + 14 = (x^2 - 6x + 9) + 5 = (x - 3)^2 + 5$.',
        solution: '$(x - 3)^2 \\ge 0$ болғандықтан, $(x - 3)^2 + 5 \\ge 5$. Ең кіші мән $x = 3$ кезінде $5$-ке тең.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$a + b = 11$ және $ab = 24$ болса, $(a - b)^2$ мәнін тап:',
        answer: 25,
        hint: '$(a - b)^2 = (a + b)^2 - 4ab$ тепе-теңдігін қолдан.',
        solution: '$(a - b)^2 = 11^2 - 4 \\cdot 24 = 121 - 96 = 25$.'
      },
      {
        level: 'C',
        type: 'pair',
        labels: ['$x$', '$y$'],
        prompt: '$x^2 + y^2 - 4x + 6y + 13 = 0$ теңдеуін қанағаттандыратын $x$ және $y$ нақты сандарын тап:',
        answer: [2, -3],
        hint: '$13 = 4 + 9$ деп жіктеп, екі толық квадраттың қосындысын ал.',
        solution: '$(x - 2)^2 + (y + 3)^2 = 0$. Екі квадраттың қосындысы тек $x - 2 = 0$ және $y + 3 = 0$ болғанда нөлге тең: $x = 2,\\; y = -3$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$x + \\frac{1}{x} = 3$ болса, $x^4 + \\frac{1}{x^4}$ мәнін тап:',
        answer: 47,
        hint: 'Алдымен $x^2 + \\frac{1}{x^2} = 3^2 - 2 = 7$ тауып, сосын тағы квадратта.',
        solution: '$x^2 + \\frac{1}{x^2} = 9 - 2 = 7$, одан $x^4 + \\frac{1}{x^4} = 7^2 - 2 = 49 - 2 = 47$.'
      }
    ],

    '5-2': [
      // Level A (7)
      {
        level: 'A',
        type: 'expr',
        forbidParens: true,
        prompt: 'Көпмүше түрінде жаз: $(x - 5)(x + 5)$',
        answer: 'x^2-25',
        hint: '$(a - b)(a + b) = a^2 - b^2$ формуласын қолдан.',
        solution: '$(x - 5)(x + 5) = x^2 - 5^2 = x^2 - 25$.'
      },
      {
        level: 'A',
        type: 'expr',
        forbidParens: true,
        prompt: 'Көпмүше түрінде жаз: $(3y + 4)(3y - 4)$',
        answer: '9y^2-16',
        hint: '$(3y)^2 - 4^2$.',
        solution: '$(3y + 4)(3y - 4) = 9y^2 - 16$.'
      },
      {
        level: 'A',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $a^2 - 36$',
        answer: '(a-6)(a+6)',
        hint: '$36 = 6^2$.',
        solution: '$a^2 - 36 = a^2 - 6^2 = (a - 6)(a + 6)$.'
      },
      {
        level: 'A',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $16 - b^2$',
        answer: '(4-b)(4+b)',
        hint: '$16 = 4^2$, ретін сақтап жаз.',
        solution: '$16 - b^2 = 4^2 - b^2 = (4 - b)(4 + b)$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $22 \\cdot 18$',
        answer: 396,
        hint: '$22 \\cdot 18 = (20 + 2)(20 - 2)$.',
        solution: '$(20 + 2)(20 - 2) = 20^2 - 2^2 = 400 - 4 = 396$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $48 \\cdot 52$',
        answer: 2496,
        hint: '$48 \\cdot 52 = (50 - 2)(50 + 2)$.',
        solution: '$(50 - 2)(50 + 2) = 50^2 - 2^2 = 2500 - 4 = 2496$.'
      },
      {
        level: 'A',
        type: 'choice',
        prompt: 'Қай өрнек нақты сандар жиынында көбейткіштерге жіктелмейді?',
        options: [
          '$x^2 + 25$',
          '$x^2 - 25$',
          '$25 - x^2$',
          '$4x^2 - 1$'
        ],
        answer: '$x^2 + 25$',
        hint: 'Екі өрнектің квадраттарының қосындысы көбейткіштерге жіктелмейді.',
        solution: '$x^2 + 25$ — квадраттар қосындысы, сондықтан нақты сандар жиынында жіктелмейді.'
      },

      // Level B (8)
      {
        level: 'B',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $49a^2 - 64b^2$',
        answer: '(7a-8b)(7a+8b)',
        hint: '$49a^2 = (7a)^2$ және $64b^2 = (8b)^2$.',
        solution: '$49a^2 - 64b^2 = (7a)^2 - (8b)^2 = (7a - 8b)(7a + 8b)$.'
      },
      {
        level: 'B',
        type: 'expr',
        requireFactored: true,
        prompt: 'Толық көбейткіштерге жікте: $3x^2 - 27$',
        answer: '3(x-3)(x+3)',
        hint: 'Алдымен ортақ көбейткіш $3$-ті жақша сыртына шығар: $3(x^2 - 9)$.',
        solution: '$3x^2 - 27 = 3(x^2 - 9) = 3(x - 3)(x + 3)$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $\\frac{67^2 - 33^2}{34}$',
        answer: 100,
        hint: 'Алымына квадраттар айырмасын қолдан: $(67 - 33)(67 + 33)$.',
        solution: '$\\frac{(67 - 33)(67 + 33)}{34} = \\frac{34 \\cdot 100}{34} = 100$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $\\frac{82^2 - 18^2}{58^2 - 42^2}$',
        answer: 4,
        hint: 'Алымын да, бөлімін де квадраттар айырмасымен жіктеп, $100$-ді қысқарт.',
        solution: '$\\frac{(82 - 18)(82 + 18)}{(58 - 42)(58 + 42)} = \\frac{64 \\cdot 100}{16 \\cdot 100} = \\frac{64}{16} = 4$.'
      },
      {
        level: 'B',
        type: 'pair',
        unordered: true,
        labels: ['$x_1$', '$x_2$'],
        prompt: 'Теңдеудің екі түбірін тап: $x^2 - 49 = 0$',
        answer: [-7, 7],
        hint: 'Сол жағын жікте: $(x - 7)(x + 7) = 0$.',
        solution: '$(x - 7)(x + 7) = 0 \\Rightarrow x_1 = -7,\\; x_2 = 7$.'
      },
      {
        level: 'B',
        type: 'pair',
        unordered: true,
        labels: ['$x_1$', '$x_2$'],
        prompt: 'Теңдеудің екі түбірін тап: $4x^2 - 25 = 0$',
        answer: ['-5/2', '5/2'],
        hint: '$(2x - 5)(2x + 5) = 0$.',
        solution: '$2x - 5 = 0$ немесе $2x + 5 = 0 \\Rightarrow x_1 = -\\frac{5}{2} = -2,5$ және $x_2 = \\frac{5}{2} = 2,5$.'
      },
      {
        level: 'B',
        type: 'expr',
        forbidParens: true,
        prompt: 'Көпмүше түрінде жаз: $(-2a - 7b)(7b - 2a)$',
        answer: '4a^2-49b^2',
        hint: 'Екінші жақшаны $(-2a + 7b)$ түрінде жаз: $(-2a)^2 - (7b)^2$.',
        solution: '$(-2a - 7b)(-2a + 7b) = (-2a)^2 - (7b)^2 = 4a^2 - 49b^2$.'
      },
      {
        level: 'B',
        type: 'number',
        unit: 'м²',
        prompt: 'Тіктөртбұрыштың ұзындығы шаршының қабырғасынан $4\\,\\text{м}$ артық, ал ені $4\\,\\text{м}$ кем. Шаршының ауданы тіктөртбұрыштың ауданынан қанша $\\text{м}^2$-ге артық?',
        answer: 16,
        hint: 'Шаршы қабырғасын $x$ десек, аудандар айырмасы $x^2 - (x + 4)(x - 4)$.',
        solution: '$x^2 - (x + 4)(x - 4) = x^2 - (x^2 - 16) = 16\\,\\text{м}^2$.'
      },

      // Level C (7)
      {
        level: 'C',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $(2 + 1)(2^2 + 1)(2^4 + 1) + 1$',
        answer: 256,
        hint: 'Көбейтіндінің алдына $2 - 1 = 1$ көбейткішін қосып, тізбектей формуланы қолдан.',
        solution: '$(2 - 1)(2 + 1)(2^2 + 1)(2^4 + 1) + 1 = (2^2 - 1)(2^2 + 1)(2^4 + 1) + 1 = (2^4 - 1)(2^4 + 1) + 1 = 2^8 - 1 + 1 = 2^8 = 256$.'
      },
      {
        level: 'C',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $a^2 - b^2 + 2bc - c^2$',
        answer: '(a-b+c)(a+b-c)',
        hint: 'Соңғы үш мүшені жақшаға ал: $a^2 - (b^2 - 2bc + c^2) = a^2 - (b - c)^2$.',
        solution: '$a^2 - (b - c)^2 = (a - (b - c))(a + (b - c)) = (a - b + c)(a + b - c)$.'
      },
      {
        level: 'C',
        type: 'expr',
        requireFactored: true,
        prompt: 'Толық көбейткіштерге жікте: $(3x + 2)^2 - (x - 4)^2$',
        answer: '4(x+3)(2x-1)',
        hint: 'Квадраттар айырмасымен: $((3x + 2) - (x - 4))((3x + 2) + (x - 4))$.',
        solution: '$(2x + 6)(4x - 2) = 2(x + 3) \\cdot 2(2x - 1) = 4(x + 3)(2x - 1)$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $\\left(1 - \\frac{1}{2^2}\\right)\\left(1 - \\frac{1}{3^2}\\right)\\left(1 - \\frac{1}{4^2}\\right)\\left(1 - \\frac{1}{5^2}\\right)$',
        answer: '3/5',
        hint: 'Әр жақшаны $1 - \\frac{1}{k^2} = \\left(1 - \\frac{1}{k}\\right)\\left(1 + \\frac{1}{k}\\right)$ деп жіктеп, қысқарт.',
        solution: '$\\frac{1 \\cdot 3}{2 \\cdot 2} \\cdot \\frac{2 \\cdot 4}{3 \\cdot 3} \\cdot \\frac{3 \\cdot 5}{4 \\cdot 4} \\cdot \\frac{4 \\cdot 6}{5 \\cdot 5} = \\frac{1}{2} \\cdot \\frac{6}{5} = \\frac{3}{5}$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $10^2 - 9^2 + 8^2 - 7^2 + 6^2 - 5^2 + 4^2 - 3^2 + 2^2 - 1^2$',
        answer: 55,
        hint: 'Екі-екіден жұпта: $(10^2 - 9^2) + (8^2 - 7^2) + (6^2 - 5^2) + (4^2 - 3^2) + (2^2 - 1^2)$.',
        solution: '$(10 - 9)(10 + 9) + (8 - 7)(8 + 7) + (6 - 5)(6 + 5) + (4 - 3)(4 + 3) + (2 - 1)(2 + 1) = 19 + 15 + 11 + 7 + 3 = 55$.'
      },
      {
        level: 'C',
        type: 'choice',
        prompt: '$n$ — кез келген бүтін сан болсын. $(2n + 3)^2 - (2n - 3)^2$ өрнегі әрқашан қай ең үлкен натурал санға бөлінеді?',
        options: ['$24$', '$12$', '$36$', '$48$'],
        answer: '$24$',
        hint: 'Квадраттар айырмасымен ықшамда: $((2n + 3) - (2n - 3))((2n + 3) + (2n - 3))$.',
        solution: '$(2n + 3)^2 - (2n - 3)^2 = 6 \\cdot 4n = 24n$. $n = 1$ болғанда $24$ шығады, демек ең үлкен ортақ бөлгіш — $24$.'
      },
      {
        level: 'C',
        type: 'pair',
        unordered: true,
        labels: ['$x_1$', '$x_2$'],
        prompt: 'Теңдеудің екі түбірін тап: $(2x - 5)^2 - (x - 1)^2 = 0$',
        answer: [2, 4],
        hint: 'Сол жағын квадраттар айырмасымен жікте: $((2x - 5) - (x - 1))((2x - 5) + (x - 1)) = 0$.',
        solution: '$(x - 4)(3x - 6) = 0 \\Rightarrow 3(x - 4)(x - 2) = 0 \\Rightarrow x_1 = 2,\\; x_2 = 4$.'
      }
    ],

    '5-3': [
      // Level A (7)
      {
        level: 'A',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $y^3 - 8$',
        answer: '(y-2)(y^2+2y+4)',
        hint: '$8 = 2^3$, кубтар айырмасы формуласын қолдан.',
        solution: '$y^3 - 2^3 = (y - 2)(y^2 + 2y + 4)$.'
      },
      {
        level: 'A',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $b^3 + 27$',
        answer: '(b+3)(b^2-3b+9)',
        hint: '$27 = 3^3$, екінші жақшадағы ортаңғы мүшенің таңбасы «$-$».',
        solution: '$b^3 + 3^3 = (b + 3)(b^2 - 3b + 9)$.'
      },
      {
        level: 'A',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $x^3 + 1$',
        answer: '(x+1)(x^2-x+1)',
        hint: '$1 = 1^3$.',
        solution: '$x^3 + 1^3 = (x + 1)(x^2 - x + 1)$.'
      },
      {
        level: 'A',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $125 - m^3$',
        answer: '(5-m)(25+5m+m^2)',
        hint: '$125 = 5^3$, ретін сақтап жікте.',
        solution: '$5^3 - m^3 = (5 - m)(25 + 5m + m^2)$.'
      },
      {
        level: 'A',
        type: 'expr',
        forbidParens: true,
        prompt: 'Көбейтіндіні ықшамда: $(x - 5)(x^2 + 5x + 25)$',
        answer: 'x^3-125',
        hint: 'Кубтар айырмасы формуласын кері қолдан: $x^3 - 5^3$.',
        solution: '$(x - 5)(x^2 + 5x + 25) = x^3 - 5^3 = x^3 - 125$.'
      },
      {
        level: 'A',
        type: 'expr',
        forbidParens: true,
        prompt: 'Көбейтіндіні ықшамда: $(2m + 1)(4m^2 - 2m + 1)$',
        answer: '8m^3+1',
        hint: 'Бұл $(2m)^3 + 1^3$ формуласы.',
        solution: '$(2m + 1)(4m^2 - 2m + 1) = (2m)^3 + 1^3 = 8m^3 + 1$.'
      },
      {
        level: 'A',
        type: 'choice',
        prompt: '$p^3 - q^3$ формуласындағы екінші жақша (қосындының толымсыз квадраты) қалай жазылады?',
        options: [
          '$p^2 + pq + q^2$',
          '$p^2 + 2pq + q^2$',
          '$p^2 - pq + q^2$',
          '$p^2 - 2pq + q^2$'
        ],
        answer: '$p^2 + pq + q^2$',
        hint: 'Толымсыз квадратта ортаңғы мүше $2$ еселенбейді, ал таңбасы «$+$».',
        solution: '$p^3 - q^3 = (p - q)(p^2 + pq + q^2)$.'
      },

      // Level B (8)
      {
        level: 'B',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $64x^3 + 27y^3$',
        answer: '(4x+3y)(16x^2-12xy+9y^2)',
        hint: '$64x^3 = (4x)^3$ және $27y^3 = (3y)^3$.',
        solution: '$(4x)^3 + (3y)^3 = (4x + 3y)(16x^2 - 12xy + 9y^2)$.'
      },
      {
        level: 'B',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $125a^3 - 8b^3$',
        answer: '(5a-2b)(25a^2+10ab+4b^2)',
        hint: '$125a^3 = (5a)^3$ және $8b^3 = (2b)^3$.',
        solution: '$(5a)^3 - (2b)^3 = (5a - 2b)(25a^2 + 10ab + 4b^2)$.'
      },
      {
        level: 'B',
        type: 'expr',
        requireFactored: true,
        prompt: 'Толық көбейткіштерге жікте: $2x^3 - 16$',
        answer: '2(x-2)(x^2+2x+4)',
        hint: 'Алдымен $2$-ні жақша сыртына шығар: $2(x^3 - 8)$.',
        solution: '$2x^3 - 16 = 2(x^3 - 8) = 2(x - 2)(x^2 + 2x + 4)$.'
      },
      {
        level: 'B',
        type: 'expr',
        forbidParens: true,
        prompt: 'Ықшамда: $(x + 2)(x^2 - 2x + 4) - x(x^2 - 3)$',
        answer: '3x+8',
        hint: 'Бірінші көбейтінді $x^3 + 8$, екіншісі $x^3 - 3x$.',
        solution: '$(x^3 + 8) - (x^3 - 3x) = x^3 + 8 - x^3 + 3x = 3x + 8$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $\\frac{38^3 + 12^3}{50} - 38 \\cdot 12$',
        answer: 676,
        hint: '$38^3 + 12^3 = 50(38^2 - 38 \\cdot 12 + 12^2)$, $50$-ді қысқартып, толық квадратқа жина.',
        solution: '$38^2 - 38 \\cdot 12 + 12^2 - 38 \\cdot 12 = (38 - 12)^2 = 26^2 = 676$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Теңдеуді шеш: $(x + 1)(x^2 - x + 1) - x^3 + 4x = 13$',
        answer: 3,
        hint: '$(x + 1)(x^2 - x + 1) = x^3 + 1$.',
        solution: '$x^3 + 1 - x^3 + 4x = 13 \\Rightarrow 4x = 12 \\Rightarrow x = 3$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Теңдеуді шеш: $(2x - 1)(4x^2 + 2x + 1) = 63$',
        answer: 2,
        hint: 'Сол жағы $(2x)^3 - 1^3 = 8x^3 - 1$.',
        solution: '$8x^3 - 1 = 63 \\Rightarrow 8x^3 = 64 \\Rightarrow x^3 = 8 \\Rightarrow x = 2$.'
      },
      {
        level: 'B',
        type: 'number',
        unit: 'см³',
        prompt: 'Екі текшенің қырлары $9\\,\\text{см}$ және $4\\,\\text{см}$. Үлкен текшенің көлемі кіші текшенің көлемінен қанша $\\text{см}^3$-ге артық?',
        answer: 665,
        hint: '$9^3 - 4^3 = (9 - 4)(9^2 + 9 \\cdot 4 + 4^2)$.',
        solution: '$9^3 - 4^3 = 5 \\cdot (81 + 36 + 16) = 5 \\cdot 133 = 665\\,\\text{см}^3$.'
      },

      // Level C (7)
      {
        level: 'C',
        type: 'number',
        prompt: '$a - b = 4$ және $ab = 5$ болса, $a^3 - b^3$ мәнін тап:',
        answer: 124,
        hint: '$a^3 - b^3 = (a - b)((a - b)^2 + 3ab)$.',
        solution: '$a^2 + ab + b^2 = (a - b)^2 + 3ab = 16 + 15 = 31$, сонда $a^3 - b^3 = 4 \\cdot 31 = 124$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$x + \\frac{1}{x} = 3$ болса, $x^3 + \\frac{1}{x^3}$ мәнін тап:',
        answer: 18,
        hint: 'Алдымен $x^2 + \\frac{1}{x^2} = 7$ тауып, $x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)\\left(x^2 - 1 + \\frac{1}{x^2}\\right)$ қолдан.',
        solution: '$x^2 + \\frac{1}{x^2} = 3^2 - 2 = 7$, одан $x^3 + \\frac{1}{x^3} = 3 \\cdot (7 - 1) = 18$.'
      },
      {
        level: 'C',
        type: 'choice',
        prompt: '$73^3 + 27^3$ өрнегінің $100$-ге қалдықсыз бөлінетінін қай жіктеу дәлелдейді?',
        options: [
          '$100 \\cdot (73^2 - 73 \\cdot 27 + 27^2)$',
          '$100 \\cdot (73^2 + 73 \\cdot 27 + 27^2)$',
          '$46 \\cdot (73^2 + 73 \\cdot 27 + 27^2)$',
          '$100^3 - 3 \\cdot 73 \\cdot 27$'
        ],
        answer: '$100 \\cdot (73^2 - 73 \\cdot 27 + 27^2)$',
        hint: 'Кубтар қосындысы формуласында бірінші көбейткіш $73 + 27 = 100$.',
        solution: '$73^3 + 27^3 = (73 + 27)(73^2 - 73 \\cdot 27 + 27^2) = 100 \\cdot (73^2 - 73 \\cdot 27 + 27^2)$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $\\frac{59^3 - 41^3}{18} + 59 \\cdot 41$',
        answer: 10000,
        hint: '$59 - 41 = 18$ болғандықтан бөлшек қысқарып, $59^2 + 2 \\cdot 59 \\cdot 41 + 41^2$ қалады.',
        solution: '$\\frac{18(59^2 + 59 \\cdot 41 + 41^2)}{18} + 59 \\cdot 41 = (59 + 41)^2 = 100^2 = 10\\,000$.'
      },
      {
        level: 'C',
        type: 'choice',
        prompt: '$a^6 - 1$ өрнегінің толық көбейткіштерге жіктелген түрін таңда:',
        options: [
          '$(a - 1)(a + 1)(a^2 + a + 1)(a^2 - a + 1)$',
          '$(a - 1)(a + 1)(a^4 + 1)$',
          '$(a^3 - 1)^2$',
          '$(a - 1)^3(a + 1)^3$'
        ],
        answer: '$(a - 1)(a + 1)(a^2 + a + 1)(a^2 - a + 1)$',
        hint: 'Алдымен $(a^3 - 1)(a^3 + 1)$ деп жікте, сосын екі жақшаға кубтар формуласын қолдан.',
        solution: '$a^6 - 1 = (a^3 - 1)(a^3 + 1) = (a - 1)(a^2 + a + 1)(a + 1)(a^2 - a + 1)$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$a + b = 5$ болса, $a^3 + b^3 + 15ab$ өрнегінің мәнін тап:',
        answer: 125,
        hint: '$a^3 + b^3$ өрнегін жіктеп, $a + b = 5$ мәнін қой.',
        solution: '$a^3 + b^3 + 15ab = 5(a^2 - ab + b^2) + 15ab = 5(a^2 + 2ab + b^2) = 5(a + b)^2 = 5 \\cdot 25 = 125$.'
      },
      {
        level: 'C',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $(x + 1)^3 - 8$',
        answer: '(x-1)(x^2+4x+7)',
        hint: '$(x + 1)^3 - 2^3$ ретінде кубтар айырмасы формуласын қолдан.',
        solution: '$((x + 1) - 2)((x + 1)^2 + 2(x + 1) + 4) = (x - 1)(x^2 + 2x + 1 + 2x + 2 + 4) = (x - 1)(x^2 + 4x + 7)$.'
      }
    ],

    '5-4': [
      // Level A (7)
      {
        level: 'A',
        type: 'expr',
        forbidParens: true,
        prompt: 'Көпмүше түрінде жаз: $(x + 1)^3$',
        answer: 'x^3+3x^2+3x+1',
        hint: '$x^3 + 3x^2 \\cdot 1 + 3x \\cdot 1^2 + 1^3$.',
        solution: '$(x + 1)^3 = x^3 + 3x^2 + 3x + 1$.'
      },
      {
        level: 'A',
        type: 'expr',
        forbidParens: true,
        prompt: 'Көпмүше түрінде жаз: $(a - 2)^3$',
        answer: 'a^3-6a^2+12a-8',
        hint: '$a^3 - 3a^2 \\cdot 2 + 3a \\cdot 2^2 - 2^3$.',
        solution: '$(a - 2)^3 = a^3 - 6a^2 + 12a - 8$.'
      },
      {
        level: 'A',
        type: 'expr',
        forbidParens: true,
        prompt: 'Көпмүше түрінде жаз: $(m + 4)^3$',
        answer: 'm^3+12m^2+48m+64',
        hint: '$m^3 + 3m^2 \\cdot 4 + 3m \\cdot 16 + 64$.',
        solution: '$(m + 4)^3 = m^3 + 12m^2 + 48m + 64$.'
      },
      {
        level: 'A',
        type: 'expr',
        requireFactored: true,
        prompt: 'Екімүшенің кубы түрінде жаз: $a^3 + 9a^2 + 27a + 27$',
        answer: '(a+3)^3',
        hint: '$27 = 3^3$, $9a^2 = 3a^2 \\cdot 3$, $27a = 3a \\cdot 3^2$.',
        solution: '$a^3 + 9a^2 + 27a + 27 = (a + 3)^3$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: '$(y - 3)^3$ көпмүшесінің бос (тұрақты) мүшесін таңбасымен жаз:',
        answer: -27,
        hint: 'Соңғы мүше $(-3)^3$.',
        solution: '$(-3)^3 = -27$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $11^3$',
        answer: 1331,
        hint: '$11^3 = (10 + 1)^3 = 1000 + 300 + 30 + 1$.',
        solution: '$(10 + 1)^3 = 1000 + 300 + 30 + 1 = 1331$.'
      },
      {
        level: 'A',
        type: 'choice',
        prompt: '$(2a + b)^3$ өрнегінің дұрыс жіктелуін таңда:',
        options: [
          '$8a^3 + 12a^2b + 6ab^2 + b^3$',
          '$8a^3 + 6a^2b + 6ab^2 + b^3$',
          '$2a^3 + 12a^2b + 6ab^2 + b^3$',
          '$8a^3 + b^3$'
        ],
        answer: '$8a^3 + 12a^2b + 6ab^2 + b^3$',
        hint: '$(2a)^3 + 3(2a)^2 b + 3(2a)b^2 + b^3$.',
        solution: '$(2a + b)^3 = 8a^3 + 3 \\cdot 4a^2b + 3 \\cdot 2ab^2 + b^3 = 8a^3 + 12a^2b + 6ab^2 + b^3$.'
      },

      // Level B (8)
      {
        level: 'B',
        type: 'expr',
        forbidParens: true,
        prompt: 'Жақшаны аш: $(2x + 3)^3$',
        answer: '8x^3+36x^2+54x+27',
        hint: '$(2x)^3 + 3(2x)^2 \\cdot 3 + 3(2x) \\cdot 3^2 + 3^3$.',
        solution: '$8x^3 + 36x^2 + 54x + 27$.'
      },
      {
        level: 'B',
        type: 'expr',
        forbidParens: true,
        prompt: 'Жақшаны аш: $(3a - 2b)^3$',
        answer: '27a^3-54a^2b+36ab^2-8b^3',
        hint: '$(3a)^3 - 3(3a)^2(2b) + 3(3a)(2b)^2 - (2b)^3$.',
        solution: '$27a^3 - 54a^2b + 36ab^2 - 8b^3$.'
      },
      {
        level: 'B',
        type: 'expr',
        requireFactored: true,
        prompt: 'Екімүшенің кубы түрінде жаз: $8m^3 + 12m^2 + 6m + 1$',
        answer: '(2m+1)^3',
        hint: '$8m^3 = (2m)^3$ және $1 = 1^3$.',
        solution: '$(2m)^3 + 3(2m)^2 \\cdot 1 + 3(2m) \\cdot 1^2 + 1^3 = (2m + 1)^3$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: '$(3x + 2)^3$ жіктелуіндегі $x$ мүшесінің коэффициентін тап:',
        answer: 36,
        hint: '$x$ бар мүше: $3 \\cdot (3x) \\cdot 2^2$.',
        solution: '$3 \\cdot 3x \\cdot 4 = 36x$, демек коэффициент $36$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $21^3$',
        answer: 9261,
        hint: '$(20 + 1)^3 = 20^3 + 3 \\cdot 20^2 \\cdot 1 + 3 \\cdot 20 \\cdot 1^2 + 1^3$.',
        solution: '$8000 + 1200 + 60 + 1 = 9261$.'
      },
      {
        level: 'B',
        type: 'expr',
        forbidParens: true,
        prompt: 'Ықшамда: $(x + 2)^3 - x^3 - 6x^2$',
        answer: '12x+8',
        hint: '$(x + 2)^3 = x^3 + 6x^2 + 12x + 8$.',
        solution: '$x^3 + 6x^2 + 12x + 8 - x^3 - 6x^2 = 12x + 8$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: '$x = 13$ болғанда $x^3 - 9x^2 + 27x - 27$ өрнегінің мәнін тиімді тәсілмен есепте:',
        answer: 1000,
        hint: 'Көпмүшені $(x - 3)^3$ түріне жина.',
        solution: '$x^3 - 9x^2 + 27x - 27 = (x - 3)^3 = (13 - 3)^3 = 10^3 = 1000$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Теңдеуді шеш: $(x + 1)^3 - x^3 - 3x^2 = 16$',
        answer: 5,
        hint: '$(x + 1)^3 = x^3 + 3x^2 + 3x + 1$.',
        solution: '$x^3 + 3x^2 + 3x + 1 - x^3 - 3x^2 = 16 \\Rightarrow 3x + 1 = 16 \\Rightarrow x = 5$.'
      },

      // Level C (7)
      {
        level: 'C',
        type: 'expr',
        forbidParens: true,
        prompt: 'Ықшамда: $(a + b)^3 + (a - b)^3$',
        answer: '2a^3+6ab^2',
        hint: 'Екі кубты ашып қос — $3a^2b$ және $b^3$ мүшелері өзара жойылады.',
        solution: '$(a^3 + 3a^2b + 3ab^2 + b^3) + (a^3 - 3a^2b + 3ab^2 - b^3) = 2a^3 + 6ab^2$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $99^3$',
        answer: 970299,
        hint: '$(100 - 1)^3 = 100^3 - 3 \\cdot 100^2 + 3 \\cdot 100 - 1$.',
        solution: '$1\\,000\\,000 - 30\\,000 + 300 - 1 = 970\\,299$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$a - b = 3$ және $ab = 4$ болса, $a^3 - b^3$ мәнін $(a - b)^3$ формуласы арқылы тап:',
        answer: 63,
        hint: '$(a - b)^3 = a^3 - b^3 - 3ab(a - b)$ теңдігінен $a^3 - b^3$-ты өрнекте.',
        solution: '$a^3 - b^3 = (a - b)^3 + 3ab(a - b) = 3^3 + 3 \\cdot 4 \\cdot 3 = 27 + 36 = 63$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$x - \\frac{1}{x} = 2$ болса, $x^3 - \\frac{1}{x^3}$ мәнін тап:',
        answer: 14,
        hint: '$\\left(x - \\frac{1}{x}\\right)^3 = x^3 - \\frac{1}{x^3} - 3\\left(x - \\frac{1}{x}\\right)$.',
        solution: '$x^3 - \\frac{1}{x^3} = 2^3 + 3 \\cdot 2 = 8 + 6 = 14$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: 'Теңдеуді шеш: $(x + 2)^3 - (x - 1)^3 = 9x^2 + 36$',
        answer: 3,
        hint: 'Екі кубты аш: $(x^3 + 6x^2 + 12x + 8) - (x^3 - 3x^2 + 3x - 1)$.',
        solution: '$9x^2 + 9x + 9 = 9x^2 + 36 \\Rightarrow 9x = 27 \\Rightarrow x = 3$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: 'Тиімді тәсілмен есепте: $17^3 + 3 \\cdot 17^2 \\cdot 3 + 3 \\cdot 17 \\cdot 3^2 + 3^3$',
        answer: 8000,
        hint: 'Бұл $(a + b)^3$ формуласының жайылған түрі.',
        solution: '$(17 + 3)^3 = 20^3 = 8000$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$x = 8$ болғанда $x^3 + 6x^2 + 12x + 15$ өрнегінің мәнін тиімді тәсілмен есепте:',
        answer: 1007,
        hint: '$15 = 8 + 7$ деп бөліп, $(x + 2)^3$ толық кубын бөліп ал.',
        solution: '$(x^3 + 6x^2 + 12x + 8) + 7 = (x + 2)^3 + 7 = (8 + 2)^3 + 7 = 1000 + 7 = 1007$.'
      }
    ],

    '5-5': [
      // Level A (7)
      {
        level: 'A',
        type: 'expr',
        forbidParens: true,
        prompt: 'Ықшамда: $(a - 5)^2 + 10a$',
        answer: 'a^2+25',
        hint: '$a^2 - 10a + 25 + 10a$.',
        solution: '$a^2 - 10a + 25 + 10a = a^2 + 25$.'
      },
      {
        level: 'A',
        type: 'expr',
        requireFactored: true,
        prompt: 'Толық көбейткіштерге жікте: $4a^2 - 36$',
        answer: '4(a-3)(a+3)',
        hint: 'Алдымен $4$-ті жақша сыртына шығар: $4(a^2 - 9)$.',
        solution: '$4a^2 - 36 = 4(a^2 - 9) = 4(a - 3)(a + 3)$.'
      },
      {
        level: 'A',
        type: 'expr',
        requireFactored: true,
        prompt: 'Толық көбейткіштерге жікте: $2x^2 + 12x + 18$',
        answer: '2(x+3)^2',
        hint: 'Ортақ көбейткіш $2$-ні шығар: $2(x^2 + 6x + 9)$.',
        solution: '$2x^2 + 12x + 18 = 2(x^2 + 6x + 9) = 2(x + 3)^2$.'
      },
      {
        level: 'A',
        type: 'expr',
        requireFactored: true,
        prompt: 'Толық көбейткіштерге жікте: $5m^3 - 5m$',
        answer: '5m(m-1)(m+1)',
        hint: 'Алдымен $5m$-ді шығар: $5m(m^2 - 1)$.',
        solution: '$5m^3 - 5m = 5m(m^2 - 1) = 5m(m - 1)(m + 1)$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: 'Ықшамдап мәнін тап: $(x + 6)(x - 6) - (x^2 - 50)$',
        answer: 14,
        hint: '$x^2 - 36 - x^2 + 50$.',
        solution: '$x^2 - 36 - x^2 + 50 = 14$.'
      },
      {
        level: 'A',
        type: 'expr',
        requireFactored: true,
        prompt: 'Толық көбейткіштерге жікте: $3y^2 - 12y + 12$',
        answer: '3(y-2)^2',
        hint: '$3(y^2 - 4y + 4)$.',
        solution: '$3y^2 - 12y + 12 = 3(y^2 - 4y + 4) = 3(y - 2)^2$.'
      },
      {
        level: 'A',
        type: 'choice',
        prompt: '$7a^3 - 28a$ өрнегін көбейткіштерге жіктеуде ең бірінші қандай қадам жасалады?',
        options: [
          'Ортақ көбейткіш $7a$-ны жақша сыртына шығару',
          'Кубтар айырмасы формуласын қолдану',
          'Екімүшенің квадратын бөліп алу',
          'Мүшелерді екі-екіден топтау'
        ],
        answer: 'Ортақ көбейткіш $7a$-ны жақша сыртына шығару',
        hint: 'Көбейткіштерге жіктеу алгоритмі әрқашан ортақ көбейткішті шығарудан басталады.',
        solution: 'Алдымен $7a$ ортақ көбейткішін шығарамыз: $7a(a^2 - 4) = 7a(a - 2)(a + 2)$.'
      },

      // Level B (8)
      {
        level: 'B',
        type: 'expr',
        requireFactored: true,
        prompt: 'Толық көбейткіштерге жікте: $a^3 - 2a^2b + ab^2$',
        answer: 'a(a-b)^2',
        hint: 'Алдымен $a$-ны жақша сыртына шығар: $a(a^2 - 2ab + b^2)$.',
        solution: '$a^3 - 2a^2b + ab^2 = a(a^2 - 2ab + b^2) = a(a - b)^2$.'
      },
      {
        level: 'B',
        type: 'expr',
        forbidParens: true,
        prompt: 'Ықшамда: $(x - 3)^2 - (x + 2)(x - 2)$',
        answer: '-6x+13',
        hint: '$(x^2 - 6x + 9) - (x^2 - 4)$.',
        solution: '$x^2 - 6x + 9 - x^2 + 4 = -6x + 13$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: '$y = 7$ болғанда $(y - 4)^2 - (y - 3)(y + 3) + 8y$ өрнегінің мәнін тап:',
        answer: 25,
        hint: 'Алдымен өрнекті ықшамда — $y$ айнымалысы толық жойылады.',
        solution: '$(y^2 - 8y + 16) - (y^2 - 9) + 8y = 16 + 9 = 25$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Теңдеуді шеш: $(x + 5)^2 - (x - 1)(x + 1) = 46$',
        answer: 2,
        hint: '$x^2 + 10x + 25 - (x^2 - 1) = 46$.',
        solution: '$10x + 26 = 46 \\Rightarrow 10x = 20 \\Rightarrow x = 2$.'
      },
      {
        level: 'B',
        type: 'pair',
        unordered: true,
        labels: ['$x_1$', '$x_2$', '$x_3$'],
        prompt: 'Теңдеудің үш түбірін тап: $x^3 - 9x = 0$',
        answer: [-3, 0, 3],
        hint: '$x$-ті жақша сыртына шығарып жікте: $x(x - 3)(x + 3) = 0$.',
        solution: '$x(x - 3)(x + 3) = 0 \\Rightarrow x_1 = -3,\\; x_2 = 0,\\; x_3 = 3$.'
      },
      {
        level: 'B',
        type: 'number',
        unit: 'см',
        prompt: 'Шаршының бір қабырғасын $3\\,\\text{см}$-ге ұзартып, екінші қабырғасын $2\\,\\text{см}$-ге қысқартқанда ауданы бастапқы шаршының ауданынан $4\\,\\text{см}^2$-ге артық тіктөртбұрыш шықты. Шаршының қабырғасын тап:',
        answer: 10,
        hint: '$(x + 3)(x - 2) - x^2 = 4$ теңдеуін құр.',
        solution: '$x^2 + x - 6 - x^2 = 4 \\Rightarrow x - 6 = 4 \\Rightarrow x = 10\\,\\text{см}$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Тізбектес екі тақ натурал санның квадраттарының айырмасы $48$-ге тең. Осы сандардың кішісін тап:',
        answer: 11,
        hint: 'Сандарды $n$ және $n + 2$ деп белгілеп, $(n + 2)^2 - n^2 = 48$ теңдеуін шеш.',
        solution: '$n^2 + 4n + 4 - n^2 = 48 \\Rightarrow 4n = 44 \\Rightarrow n = 11$. Тексеру: $13^2 - 11^2 = 169 - 121 = 48$.'
      },
      {
        level: 'B',
        type: 'choice',
        prompt: '$3x^4 - 48$ өрнегінің толық көбейткіштерге жіктелген түрін таңда:',
        options: [
          '$3(x - 2)(x + 2)(x^2 + 4)$',
          '$3(x^2 - 4)(x^2 + 4)$',
          '$3(x - 2)^2(x + 2)^2$',
          '$(3x - 6)(x + 2)(x^2 - 4)$'
        ],
        answer: '$3(x - 2)(x + 2)(x^2 + 4)$',
        hint: 'Алдымен $3$-ті шығар: $3(x^4 - 16)$, сосын квадраттар айырмасын екі рет қолдан.',
        solution: '$3x^4 - 48 = 3(x^4 - 16) = 3(x^2 - 4)(x^2 + 4) = 3(x - 2)(x + 2)(x^2 + 4)$.'
      },

      // Level C (7)
      {
        level: 'C',
        type: 'pair',
        unordered: true,
        labels: ['$x_1$', '$x_2$', '$x_3$'],
        prompt: 'Теңдеудің үш түбірін тап: $x^3 + 2x^2 - 9x - 18 = 0$',
        answer: [-3, -2, 3],
        hint: 'Топтау тәсілін қолдан: $x^2(x + 2) - 9(x + 2) = 0$.',
        solution: '$(x + 2)(x^2 - 9) = (x + 2)(x - 3)(x + 3) = 0 \\Rightarrow x_1 = -3,\\; x_2 = -2,\\; x_3 = 3$.'
      },
      {
        level: 'C',
        type: 'pair',
        unordered: true,
        labels: ['$x_1$', '$x_2$', '$x_3$'],
        prompt: 'Теңдеудің үш түбірін тап: $4x^3 - 4x^2 - x + 1 = 0$',
        answer: ['-1/2', '1/2', 1],
        hint: 'Топта: $4x^2(x - 1) - (x - 1) = (x - 1)(4x^2 - 1) = 0$.',
        solution: '$(x - 1)(2x - 1)(2x + 1) = 0 \\Rightarrow x_1 = -\\frac{1}{2},\\; x_2 = \\frac{1}{2},\\; x_3 = 1$.'
      },
      {
        level: 'C',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $x^2 - y^2 - 4x + 4$',
        answer: '(x-2-y)(x-2+y)',
        hint: '$x^2 - 4x + 4 = (x - 2)^2$ деп топтап, квадраттар айырмасын қолдан.',
        solution: '$(x^2 - 4x + 4) - y^2 = (x - 2)^2 - y^2 = (x - 2 - y)(x - 2 + y)$.'
      },
      {
        level: 'C',
        type: 'expr',
        requireFactored: true,
        prompt: 'Көбейткіштерге жікте: $a^3 + b^3 + a^2 - ab + b^2$',
        answer: '(a^2-ab+b^2)(a+b+1)',
        hint: '$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ деп жіктеп, ортақ көбейткішті шығар.',
        solution: '$(a + b)(a^2 - ab + b^2) + (a^2 - ab + b^2) = (a^2 - ab + b^2)(a + b + 1)$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: 'Толық квадрат бөліп алу арқылы $-x^2 + 10x - 17$ өрнегінің ең үлкен мәнін тап:',
        answer: 8,
        hint: 'Минус таңбасын шығар: $-(x^2 - 10x + 25) + 25 - 17$.',
        solution: '$-(x - 5)^2 + 8 \\le 8$. Ең үлкен мән $x = 5$ болғанда $8$-ге тең.'
      },
      {
        level: 'C',
        type: 'pair',
        unordered: true,
        labels: ['Ені (м)', 'Ұзындығы (м)'],
        prompt: 'Тіктөртбұрышты гүлзардың ұзындығы енінен $5\\,\\text{м}$ артық. Оны жан-жағынан ені $1\\,\\text{м}$ тас жол қоршап тұр. Жолдың ауданы $42\\,\\text{м}^2$ болса, гүлзардың қабырғаларын тап:',
        answer: [7, 12],
        hint: 'Ені $x$, ұзындығы $x + 5$; сыртқы өлшемдері $x + 2$ және $x + 7$. Теңдеу: $(x + 2)(x + 7) - x(x + 5) = 42$.',
        solution: '$x^2 + 9x + 14 - x^2 - 5x = 42 \\Rightarrow 4x = 28 \\Rightarrow x = 7\\,\\text{м}$, ұзындығы $7 + 5 = 12\\,\\text{м}$.'
      },
      {
        level: 'C',
        type: 'choice',
        prompt: 'Кез келген $n$ натурал саны үшін $n^3 - n$ өрнегі міндетті түрде қай ең үлкен натурал санға бөлінеді?',
        options: ['$6$', '$4$', '$9$', '$12$'],
        answer: '$6$',
        hint: 'Өрнекті жікте: $n^3 - n = (n - 1)n(n + 1)$ — тізбектес үш бүтін санның көбейтіндісі.',
        solution: '$(n - 1)n(n + 1)$ көбейтіндісі әрқашан $2$-ге де, $3$-ке де бөлінеді, яғни $6$-ға бөлінеді ($n = 2$ кезінде $2^3 - 2 = 6$).'
      }
    ]
  };

  const ch = global.ALGEBRA7.chapters.find((c) => c.num === 5);
  if (ch) {
    ch.lessons.forEach((les) => {
      if (EXTRA[les.id]) les.exercises.push(...EXTRA[les.id]);
    });
  }
})(window);
