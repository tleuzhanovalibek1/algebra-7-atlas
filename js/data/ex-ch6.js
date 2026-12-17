/* ==========================================================================
   Chapter 6 Extra Exercises (+22 per lesson = 110 new exercises; 7 A, 8 B, 7 C)
   Рационал өрнектер / Алгебралық бөлшектер (6-1 .. 6-5)
   ========================================================================== */
(function (global) {
  'use strict';

  const EXTRA = {
    '6-1': [
      // --- Level A (7) ---
      {
        level: 'A',
        type: 'choice',
        prompt: 'Төмендегі өрнектердің қайсысы бөлшек рационал өрнек болады?',
        options: [
          '$\\frac{x + 4}{x - 2}$',
          '$\\frac{3x - 1}{7}$',
          '$0,5x^2 + 4x - 1$',
          '$\\frac{a^2 + b^2}{4}$'
        ],
        answer: '$\\frac{x + 4}{x - 2}$',
        hint: 'Бөлшек рационал өрнектің бөлімінде міндетті түрде айнымалы болады.',
        solution: 'Тек $\\frac{x + 4}{x - 2}$ өрнегінің бөлімінде айнымалы ($x - 2$) бар, қалғандары — бүтін өрнектер.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: '$x = 5$ болғанда $\\frac{2x + 4}{x - 3}$ бөлшегінің мәнін тап:',
        answer: 7,
        hint: 'Алым мен бөлімдегі $x$-тің орнына $5$ қойып есепте.',
        solution: '$\\frac{2 \\cdot 5 + 4}{5 - 3} = \\frac{14}{2} = 7$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: '$\\frac{8}{x + 6}$ бөлшегі $x$-тің қандай мәнінде мағынасы болмайды?',
        answer: -6,
        hint: 'Бөлімді нөлге теңестір: $x + 6 = 0$.',
        solution: '$x + 6 = 0 \\Rightarrow x = -6$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: '$\\frac{x - 1}{4x + 12}$ өрнегінің мүмкін мәндер жиынына (ММЖ) кірмейтін санды тап:',
        answer: -3,
        hint: 'Бөлім нөлге айналатын мәнді тап: $4x + 12 = 0$.',
        solution: '$4x + 12 = 0 \\Rightarrow 4x = -12 \\Rightarrow x = -3$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: '$a = 4$ және $b = 1$ болғанда $\\frac{a^2 - b}{a + b}$ өрнегінің мәнін есепте:',
        answer: 3,
        hint: 'Алдымен алымды ($4^2 - 1$), сосын бөлімді ($4 + 1$) есепте.',
        solution: '$\\frac{4^2 - 1}{4 + 1} = \\frac{16 - 1}{5} = \\frac{15}{5} = 3$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: '$\\frac{x + 9}{5}$ бөлшегі $x$-тің қандай мәнінде нөлге тең болады?',
        answer: -9,
        hint: 'Бөлімі $5 \\neq 0$, сондықтан алымды нөлге теңестір: $x + 9 = 0$.',
        solution: '$x + 9 = 0 \\Rightarrow x = -9$.'
      },
      {
        level: 'A',
        type: 'choice',
        prompt: '$\\frac{2x}{5 - x}$ рационал өрнегінің ММЖ-сын көрсет:',
        options: ['$x \\neq 5$', '$x \\neq -5$', '$x \\neq 0$', '$x \\in \\mathbb{R}$'],
        answer: '$x \\neq 5$',
        hint: '$5 - x \\neq 0$ шартын шеш.',
        solution: '$5 - x \\neq 0 \\Rightarrow x \\neq 5$.'
      },

      // --- Level B (8) ---
      {
        level: 'B',
        type: 'pair',
        unordered: true,
        labels: ['$x_1$', '$x_2$'],
        prompt: '$\\frac{3x + 1}{(x - 2)(x + 6)}$ бөлшегі $x$-тің қандай екі мәнінде анықталмайды?',
        answer: [-6, 2],
        hint: 'Көбейтінді нөлге тең болуы үшін көбейткіштердің бірі нөл болуы керек.',
        solution: '$x - 2 = 0 \\Rightarrow x = 2$ немесе $x + 6 = 0 \\Rightarrow x = -6$.'
      },
      {
        level: 'B',
        type: 'pair',
        unordered: true,
        labels: ['$x_1$', '$x_2$'],
        prompt: '$\\frac{5x}{x^2 - 25}$ өрнегінің ММЖ-сына кірмейтін екі санды тап:',
        answer: [-5, 5],
        hint: '$x^2 - 25 = (x - 5)(x + 5) = 0$.',
        solution: '$(x - 5)(x + 5) = 0 \\Rightarrow x = -5$ және $x = 5$.'
      },
      {
        level: 'B',
        type: 'pair',
        unordered: true,
        labels: ['$x_1$', '$x_2$'],
        prompt: '$\\frac{7}{x^2 + 4x}$ бөлшегі $x$-тің қандай екі мәнінде мағынасын жоғалтады?',
        answer: [-4, 0],
        hint: 'Бөлімнен ортақ көбейткіш $x$-ті шығар: $x(x + 4) = 0$.',
        solution: '$x(x + 4) = 0 \\Rightarrow x = 0$ және $x = -4$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: '$\\frac{x + 3}{2x - 5}$ бөлшегі $x$-тің қандай мәнінде анықталмайды?',
        answer: 2.5,
        hint: '$2x - 5 = 0$ теңдеуін шеш.',
        solution: '$2x = 5 \\Rightarrow x = \\frac{5}{2} = 2,5$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: '$\\frac{2x + 8}{x - 3} = 0$ теңдеуінің түбірін тап:',
        answer: -4,
        hint: 'Алымды нөлге теңестіріп, бөлімнің нөл болмауын тексер.',
        solution: '$2x + 8 = 0 \\Rightarrow x = -4$. Тексеру: $-4 - 3 = -7 \\neq 0$. Жауабы: $-4$.'
      },
      {
        level: 'B',
        type: 'pair',
        unordered: true,
        labels: ['$x_1$', '$x_2$'],
        prompt: '$\\frac{1}{x - 4} + \\frac{x}{x + 3}$ өрнегі $x$-тің қандай екі мәнінде анықталмайды?',
        answer: [-3, 4],
        hint: 'Екі бөлшектің де бөлімі нөлге тең болмауы тиіс.',
        solution: '$x - 4 = 0 \\Rightarrow x = 4$ және $x + 3 = 0 \\Rightarrow x = -3$.'
      },
      {
        level: 'B',
        type: 'choice',
        prompt: '$\\frac{4}{x^2 - 6x + 9}$ бөлшегінің мүмкін мәндер жиыны қандай?',
        options: ['$x \\neq 3$', '$x \\neq -3$ және $x \\neq 3$', '$x \\neq 9$', '$x \\in \\mathbb{R}$'],
        answer: '$x \\neq 3$',
        hint: 'Бөлімді қысқаша көбейту формуласымен жина: $x^2 - 6x + 9 = (x - 3)^2$.',
        solution: '$(x - 3)^2 \\neq 0 \\Rightarrow x - 3 \\neq 0 \\Rightarrow x \\neq 3$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: '$y = -2$ болғанда $\\frac{y^2 - 3y + 2}{y + 5}$ өрнегінің мәнін тап:',
        answer: 4,
        hint: '$(-2)^2 = 4$, $-3 \\cdot (-2) = +6$ екенін ескер.',
        solution: '$\\frac{(-2)^2 - 3 \\cdot (-2) + 2}{-2 + 5} = \\frac{4 + 6 + 2}{3} = \\frac{12}{3} = 4$.'
      },

      // --- Level C (7) ---
      {
        level: 'C',
        type: 'choice',
        prompt: 'Төмендегі бөлшектердің қайсысы $x$-тің барлық нақты мәндерінде ($x \\in \\mathbb{R}$) анықталады?',
        options: [
          '$\\frac{x - 5}{(x + 2)^2 + 1}$',
          '$\\frac{x + 1}{x^2 - 1}$',
          '$\\frac{3}{|x| - 4}$',
          '$\\frac{x^2 + 1}{x^2 - 2x + 1}$'
        ],
        answer: '$\\frac{x - 5}{(x + 2)^2 + 1}$',
        hint: 'Қай өрнектің бөлімі барлық нақты $x$ үшін оң (ешқашан $0$ болмайды)?',
        solution: '$(x + 2)^2 \\ge 0$ болғандықтан, $(x + 2)^2 + 1 \\ge 1 > 0$. Демек $\\frac{x - 5}{(x + 2)^2 + 1}$ барлық $x \\in \\mathbb{R}$ үшін анықталады.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$\\frac{x^2 - 36}{x - 6} = 0$ теңдеуінің жалғыз түбірін тап:',
        answer: -6,
        hint: 'Алым $x = 6$ және $x = -6$ мәндерінде нөлге тең, бірақ ММЖ шартын тексер!',
        solution: '$x^2 - 36 = 0 \\Rightarrow x = 6$ немесе $x = -6$. Бөлім $x - 6 \\neq 0 \\Rightarrow x \\neq 6$ болғандықтан, жалғыз түбір: $x = -6$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$\\frac{x^2 - 5x}{x - 5} = 0$ теңдеуінің түбірін тап:',
        answer: 0,
        hint: 'Алымды $x(x - 5) = 0$ деп жіктеп, бөгде түбірді алып таста.',
        solution: '$x(x - 5) = 0 \\Rightarrow x = 0$ немесе $x = 5$. ММЖ: $x \\neq 5$, сондықтан $x = 0$.'
      },
      {
        level: 'C',
        type: 'pair',
        unordered: true,
        labels: ['$x_1$', '$x_2$'],
        prompt: '$\\frac{1}{1 - \\frac{2}{x}}$ өрнегі $x$-тің қандай екі мәнінде мағынасын жоғалтады?',
        answer: [0, 2],
        hint: 'Екі бөлімді де тексер: ішкі бөлім $x \\neq 0$ және сыртқы бөлім $1 - \\frac{2}{x} \\neq 0$.',
        solution: '$x = 0$ болғанда ішкі бөлшек анықталмайды; $1 - \\frac{2}{x} = 0 \\Rightarrow x = 2$ болғанда негізгі бөлім нөлге айналады.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$x$-тің қанша бүтін мәнінде $\\frac{2x + 5}{x - 1}$ өрнегінің мәні бүтін сан болады?',
        answer: 4,
        hint: 'Бүтін бөлігін ажырат: $\\frac{2x + 5}{x - 1} = \\frac{2(x - 1) + 7}{x - 1} = 2 + \\frac{7}{x - 1}$.',
        solution: '$2 + \\frac{7}{x - 1}$ бүтін болуы үшін $x - 1$ саны $7$-нің бүтін бөлгіші ($-7,\\; -1,\\; 1,\\; 7$) болуы керек. Бұдан $x = -6,\\; 0,\\; 2,\\; 8$ — барлығы $4$ мән.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$\\frac{3n + 14}{n + 2}$ өрнегінің мәні бүтін сан болатын ең үлкен натурал $n$ санын тап:',
        answer: 6,
        hint: 'Өрнекті $3 + \\frac{8}{n + 2}$ түріне келтір.',
        solution: '$\\frac{3(n + 2) + 8}{n + 2} = 3 + \\frac{8}{n + 2}$. Натурал $n$ үшін $n + 2 \\ge 3$ және $n + 2$ саны $8$-ді бөлуі керек, яғни $n + 2 = 4$ ($n = 2$) немесе $n + 2 = 8$ ($n = 6$). Ең үлкені: $6$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$\\frac{x^2 - 6x + 9}{x^2 - 9} = 0$ теңдеуінің неше түбірі бар?',
        answer: 0,
        hint: 'Алымы $(x - 3)^2 = 0$, ал бөлімі $(x - 3)(x + 3) \\neq 0$.',
        solution: 'Алым тек $x = 3$ мәнінде нөлге тең, бірақ $x = 3$ болғанда бөлім де нөлге айналады. Демек теңдеудің түбірі жоқ — $0$ түбір.'
      }
    ],

    '6-2': [
      // --- Level A (7) ---
      {
        level: 'A',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт ($x \\neq 0$): $\\frac{8x^3}{12x}$',
        answer: '2x^2/3',
        hint: 'Алым мен бөлімді ортақ көбейткіш $4x$-ке бөл.',
        solution: '$\\frac{8x^3}{12x} = \\frac{4x \\cdot 2x^2}{4x \\cdot 3} = \\frac{2x^2}{3}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт: $\\frac{15m^2n^3}{25m^3n}$',
        answer: '3n^2/(5m)',
        hint: 'Ортақ көбейткіш $5m^2n$-ге қысқарт.',
        solution: '$\\frac{15m^2n^3}{25m^3n} = \\frac{3n^2}{5m}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт: $\\frac{14ab^2}{21a^2b^3}$',
        answer: '2/(3ab)',
        hint: 'Алым мен бөлімді $7ab^2$-қа бөл.',
        solution: '$\\frac{14ab^2}{21a^2b^3} = \\frac{2}{3ab}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Ортақ көбейткішті жақша сыртына шығарып қысқарт: $\\frac{4x + 8}{4}$',
        answer: 'x+2',
        hint: 'Алымнан $4$-ті жақша сыртына шығар: $4(x + 2)$.',
        solution: '$\\frac{4(x + 2)}{4} = x + 2$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт ($a \\neq -5$): $\\frac{4x(a + 5)}{8(a + 5)}$',
        answer: 'x/2',
        hint: '$4(a + 5)$ ортақ көбейткішіне қысқарт.',
        solution: '$\\frac{4x(a + 5)}{8(a + 5)} = \\frac{x}{2}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт ($y \\neq -4$): $\\frac{y^2 - 16}{y + 4}$',
        answer: 'y-4',
        hint: '$y^2 - 16 = (y - 4)(y + 4)$ формуласын қолдан.',
        solution: '$\\frac{(y - 4)(y + 4)}{y + 4} = y - 4$.'
      },
      {
        level: 'A',
        type: 'choice',
        prompt: '$\\frac{3}{a}$ бөлшегін бөлімі $4a^2$ болатын тепе-тең бөлшек түрінде жаз:',
        options: ['$\\frac{12a}{4a^2}$', '$\\frac{12}{4a^2}$', '$\\frac{7a}{4a^2}$', '$\\frac{3a^2}{4a^2}$'],
        answer: '$\\frac{12a}{4a^2}$',
        hint: 'Алым мен бөлімді толықтауыш көбейткіш $4a$-ға көбейт.',
        solution: '$\\frac{3 \\cdot 4a}{a \\cdot 4a} = \\frac{12a}{4a^2}$.'
      },

      // --- Level B (8) ---
      {
        level: 'B',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт ($x \\neq 2$): $\\frac{6x^2 - 12x}{9x - 18}$',
        answer: '2x/3',
        hint: 'Алымнан $6x$-ті, бөлімнен $9$-ды жақша сыртына шығар.',
        solution: '$\\frac{6x(x - 2)}{9(x - 2)} = \\frac{2x}{3}$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Бөлшекті қысқарт ($x \\neq y$): $\\frac{5x - 5y}{y - x}$',
        answer: -5,
        hint: '$y - x = -(x - y)$ тепе-теңдігін пайдалан.',
        solution: '$\\frac{5(x - y)}{-(x - y)} = -5$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт ($m \\neq -5$): $\\frac{m^2 - 25}{3m + 15}$',
        answer: '(m-5)/3',
        hint: 'Алымы $(m - 5)(m + 5)$, бөлімі $3(m + 5)$.',
        solution: '$\\frac{(m - 5)(m + 5)}{3(m + 5)} = \\frac{m - 5}{3}$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт ($x \\neq -4$): $\\frac{x^2 + 8x + 16}{2x + 8}$',
        answer: '(x+4)/2',
        hint: 'Алым — қосындының квадраты $(x + 4)^2$.',
        solution: '$\\frac{(x + 4)^2}{2(x + 4)} = \\frac{x + 4}{2}$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт: $\\frac{b^2 - 10b + 25}{b^2 - 25}$',
        answer: '(b-5)/(b+5)',
        hint: 'Алымы $(b - 5)^2$, бөлімі $(b - 5)(b + 5)$.',
        solution: '$\\frac{(b - 5)^2}{(b - 5)(b + 5)} = \\frac{b - 5}{b + 5}$.'
      },
      {
        level: 'B',
        type: 'choice',
        prompt: 'Бөлшекті қысқарт ($a \\neq b$): $\\frac{(a - b)^2}{b - a}$',
        options: ['$b - a$', '$a - b$', '$a + b$', '$-1$'],
        answer: '$b - a$',
        hint: '$(a - b)^2 = (b - a)^2$ екенін қолдан.',
        solution: '$\\frac{(a - b)^2}{b - a} = \\frac{(b - a)^2}{b - a} = b - a$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт: $\\frac{4a^2 - 9b^2}{2a - 3b}$',
        answer: '2a+3b',
        hint: '$4a^2 - 9b^2 = (2a - 3b)(2a + 3b)$.',
        solution: '$\\frac{(2a - 3b)(2a + 3b)}{2a - 3b} = 2a + 3b$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт ($x \\neq \\pm 4$): $\\frac{x^2 - 4x}{16 - x^2}$',
        answer: '-x/(x+4)',
        hint: '$x - 4 = -(4 - x)$ екенін ескеріп, $16 - x^2 = (4 - x)(4 + x)$ жікте.',
        solution: '$\\frac{x(x - 4)}{(4 - x)(4 + x)} = \\frac{-x(4 - x)}{(4 - x)(4 + x)} = -\\frac{x}{x + 4}$.'
      },

      // --- Level C (7) ---
      {
        level: 'C',
        type: 'expr',
        prompt: 'Алымды топтау тәсілімен жіктеп, бөлшекті қысқарт: $\\frac{ax + ay + bx + by}{a + b}$',
        answer: 'x+y',
        hint: 'Алымды $a(x + y) + b(x + y)$ түрінде топта.',
        solution: '$\\frac{a(x + y) + b(x + y)}{a + b} = \\frac{(a + b)(x + y)}{a + b} = x + y$.'
      },
      {
        level: 'C',
        type: 'expr',
        prompt: 'Кубтар қосындысы формуласын қолданып қысқарт: $\\frac{x^3 + 27}{x^2 - 3x + 9}$',
        answer: 'x+3',
        hint: '$x^3 + 27 = (x + 3)(x^2 - 3x + 9)$.',
        solution: '$\\frac{(x + 3)(x^2 - 3x + 9)}{x^2 - 3x + 9} = x + 3$.'
      },
      {
        level: 'C',
        type: 'choice',
        prompt: 'Бөлшекті қысқарт: $\\frac{3x^2 - 12}{6x^2 + 24x + 24}$',
        options: [
          '$\\frac{x - 2}{2(x + 2)}$',
          '$\\frac{x + 2}{2(x - 2)}$',
          '$\\frac{x - 2}{x + 2}$',
          '$\\frac{1}{2(x + 2)}$'
        ],
        answer: '$\\frac{x - 2}{2(x + 2)}$',
        hint: 'Алымнан $3$-ті, бөлімнен $6$-ны шығарып, ҚКФ қолдан.',
        solution: '$\\frac{3(x^2 - 4)}{6(x^2 + 4x + 4)} = \\frac{3(x - 2)(x + 2)}{6(x + 2)^2} = \\frac{x - 2}{2(x + 2)}$.'
      },
      {
        level: 'C',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт: $\\frac{a^4 - 16}{a^2 + 4}$',
        answer: 'a^2-4',
        hint: '$a^4 - 16 = (a^2)^2 - 4^2 = (a^2 - 4)(a^2 + 4)$.',
        solution: '$\\frac{(a^2 - 4)(a^2 + 4)}{a^2 + 4} = a^2 - 4$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$a = 17$ және $b = 3$ болғанда $\\frac{a^2 - ab + 2a - 2b}{a + 2}$ өрнегінің мәнін тап:',
        answer: 14,
        hint: 'Алдымен алымды топтап жікте: $a(a - b) + 2(a - b)$.',
        solution: '$\\frac{(a - b)(a + 2)}{a + 2} = a - b$. Мәндерін қойсақ: $17 - 3 = 14$.'
      },
      {
        level: 'C',
        type: 'expr',
        prompt: 'Бөлшекті қысқарт ($x \\neq \\pm 1$): $\\frac{x^3 - 1}{x^2 - 1}$',
        answer: '(x^2+x+1)/(x+1)',
        hint: '$x^3 - 1 = (x - 1)(x^2 + x + 1)$ және $x^2 - 1 = (x - 1)(x + 1)$.',
        solution: '$\\frac{(x - 1)(x^2 + x + 1)}{(x - 1)(x + 1)} = \\frac{x^2 + x + 1}{x + 1}$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$x \\neq 2y$ болғанда $\\frac{3x^2 - 12xy + 12y^2}{(2y - x)^2}$ өрнегінің мәні қандай тұрақты санға тең?',
        answer: 3,
        hint: 'Алымнан $3$-ті шығарып толық квадратқа жина: $(x - 2y)^2 = (2y - x)^2$.',
        solution: '$\\frac{3(x^2 - 4xy + 4y^2)}{(2y - x)^2} = \\frac{3(x - 2y)^2}{(x - 2y)^2} = 3$.'
      }
    ],

    '6-3': [
      // --- Level A (7) ---
      {
        level: 'A',
        type: 'expr',
        prompt: 'Қосуды орында ($x \\neq 0$): $\\frac{4}{x} + \\frac{5}{x}$',
        answer: '9/x',
        hint: 'Бөлімдері бірдей — алымдарын қос.',
        solution: '$\\frac{4 + 5}{x} = \\frac{9}{x}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Азайтуды орындап ықшамда: $\\frac{5a + 2}{3} - \\frac{2a + 2}{3}$',
        answer: 'a',
        hint: 'Екінші алымды жақшаға алып азайт: $(5a + 2) - (2a + 2)$.',
        solution: '$\\frac{5a + 2 - 2a - 2}{3} = \\frac{3a}{3} = a$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: 'Азайтуды орындап қысқарт ($y \\neq 3$): $\\frac{2y}{y - 3} - \\frac{6}{y - 3}$',
        answer: 2,
        hint: 'Алымнан $2$-ні жақша сыртына шығар.',
        solution: '$\\frac{2y - 6}{y - 3} = \\frac{2(y - 3)}{y - 3} = 2$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Айырманы тап ($a \\neq 0$): $\\frac{5}{2a} - \\frac{1}{a}$',
        answer: '3/(2a)',
        hint: 'Ортақ бөлім $2a$, екінші бөлшекті $2$-ге толықтыр.',
        solution: '$\\frac{5}{2a} - \\frac{2}{2a} = \\frac{3}{2a}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Бөлшектерді қос ($a \\neq 0,\\; b \\neq 0$): $\\frac{2}{a} + \\frac{3}{b}$',
        answer: '(2b+3a)/(ab)',
        hint: 'Ортақ бөлім — $ab$.',
        solution: '$\\frac{2b}{ab} + \\frac{3a}{ab} = \\frac{2b + 3a}{ab}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Амалды орында ($x \\neq 0$): $\\frac{3}{x^2} + \\frac{2}{x}$',
        answer: '(2x+3)/x^2',
        hint: 'Ортақ бөлім $x^2$, екінші бөлшекті $x$-ке көбейт.',
        solution: '$\\frac{3}{x^2} + \\frac{2x}{x^2} = \\frac{2x + 3}{x^2}$.'
      },
      {
        level: 'A',
        type: 'choice',
        prompt: '$\\frac{1}{4a^2b}$ және $\\frac{3}{6ab^3}$ бөлшектерінің ең кіші ортақ бөлімі қандай?',
        options: ['$12a^2b^3$', '$24a^3b^4$', '$12ab$', '$6a^2b^3$'],
        answer: '$12a^2b^3$',
        hint: '$4$ пен $6$-ның ЕКОЕ-сін және әр айнымалының ең үлкен дәрежесін ал.',
        solution: '$\\text{ЕКОЕ}(4,\\; 6) = 12$, айнымалылардың ең үлкен дәрежелері — $a^2$ және $b^3$. Демек $12a^2b^3$.'
      },

      // --- Level B (8) ---
      {
        level: 'B',
        type: 'number',
        prompt: 'Ықшамда ($x \\neq 4$): $\\frac{3x}{x - 4} + \\frac{12}{4 - x}$',
        answer: 3,
        hint: '$4 - x = -(x - 4)$ болғандықтан, екінші бөлшектің алдындағы таңбаны өзгерт.',
        solution: '$\\frac{3x}{x - 4} - \\frac{12}{x - 4} = \\frac{3(x - 4)}{x - 4} = 3$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Азайтуды орында ($a \\neq b$): $\\frac{a}{a - b} - \\frac{b}{b - a}$',
        answer: '(a+b)/(a-b)',
        hint: '$-\\frac{b}{b - a} = +\\frac{b}{a - b}$ болады.',
        solution: '$\\frac{a}{a - b} + \\frac{b}{a - b} = \\frac{a + b}{a - b}$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Азайтуды орындап қысқарт ($y \\neq 2$): $\\frac{y^2 + 4}{3y - 6} - \\frac{4y}{3y - 6}$',
        answer: '(y-2)/3',
        hint: 'Алымы $y^2 - 4y + 4 = (y - 2)^2$, бөлімі $3(y - 2)$.',
        solution: '$\\frac{y^2 - 4y + 4}{3y - 6} = \\frac{(y - 2)^2}{3(y - 2)} = \\frac{y - 2}{3}$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Қосуды орында: $\\frac{1}{x - 3} + \\frac{1}{x + 3}$',
        answer: '2x/(x^2-9)',
        hint: 'Ортақ бөлім $(x - 3)(x + 3) = x^2 - 9$.',
        solution: '$\\frac{(x + 3) + (x - 3)}{x^2 - 9} = \\frac{2x}{x^2 - 9}$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Бір бөлшек түріне келтір ($a \\neq 0$): $a - \\frac{a^2 - 4}{a}$',
        answer: '4/a',
        hint: '$a = \\frac{a^2}{a}$ деп жаз да, екінші алымды жақшамен азайт.',
        solution: '$\\frac{a^2 - (a^2 - 4)}{a} = \\frac{a^2 - a^2 + 4}{a} = \\frac{4}{a}$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Азайтуды орындап ықшамда: $\\frac{2}{x} - \\frac{2}{x + 2}$',
        answer: '4/(x(x+2))',
        hint: 'Ортақ бөлім $x(x + 2)$.',
        solution: '$\\frac{2(x + 2) - 2x}{x(x + 2)} = \\frac{2x + 4 - 2x}{x(x + 2)} = \\frac{4}{x(x + 2)}$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Амалды орындап қысқарт ($m \\neq 0,\\; m \\neq 2$): $\\frac{4}{m - 2} - \\frac{8}{m^2 - 2m}$',
        answer: '4/m',
        hint: '$m^2 - 2m = m(m - 2)$ — осы ең кіші ортақ бөлім.',
        solution: '$\\frac{4m - 8}{m(m - 2)} = \\frac{4(m - 2)}{m(m - 2)} = \\frac{4}{m}$.'
      },
      {
        level: 'B',
        type: 'choice',
        prompt: 'Өрнекті ықшамда: $x + 3 - \\frac{x^2}{x - 3}$',
        options: ['$-\\frac{9}{x - 3}$', '$\\frac{9}{x - 3}$', '$\\frac{2x^2 - 9}{x - 3}$', '$-3$'],
        answer: '$-\\frac{9}{x - 3}$',
        hint: 'Ортақ бөлім $x - 3$: $(x + 3)(x - 3) = x^2 - 9$.',
        solution: '$\\frac{(x + 3)(x - 3) - x^2}{x - 3} = \\frac{x^2 - 9 - x^2}{x - 3} = -\\frac{9}{x - 3}$.'
      },

      // --- Level C (7) ---
      {
        level: 'C',
        type: 'expr',
        prompt: 'Ықшамда ($a \\neq \\pm 3$): $\\frac{a^2 + 9}{a^2 - 9} + \\frac{3}{3 - a}$',
        answer: 'a/(a+3)',
        hint: '$3 - a = -(a - 3)$ деп ауыстырып, ортақ бөлім $(a - 3)(a + 3)$ ал.',
        solution: '$\\frac{a^2 + 9 - 3(a + 3)}{(a - 3)(a + 3)} = \\frac{a^2 - 3a}{(a - 3)(a + 3)} = \\frac{a(a - 3)}{(a - 3)(a + 3)} = \\frac{a}{a + 3}$.'
      },
      {
        level: 'C',
        type: 'expr',
        prompt: 'Амалдарды орындап ықшамда: $\\frac{1}{x - 1} + \\frac{1}{x + 1} - \\frac{2}{x^2 - 1}$',
        answer: '2/(x+1)',
        hint: 'Ортақ бөлім $(x - 1)(x + 1)$, соңында $(x - 1)$ қысқарады.',
        solution: '$\\frac{(x + 1) + (x - 1) - 2}{(x - 1)(x + 1)} = \\frac{2x - 2}{(x - 1)(x + 1)} = \\frac{2(x - 1)}{(x - 1)(x + 1)} = \\frac{2}{x + 1}$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$x \\neq \\pm 2$ болғанда $\\frac{x + 2}{x - 2} + \\frac{x - 2}{x + 2} - \\frac{16}{x^2 - 4}$ өрнегінің мәні $x$-ке тәуелсіз. Осы тұрақты мәнді тап:',
        answer: 2,
        hint: 'Ортақ бөлім $x^2 - 4$ алып, алымдағы $(x + 2)^2 + (x - 2)^2 - 16$ өрнегін аш.',
        solution: '$\\frac{(x + 2)^2 + (x - 2)^2 - 16}{x^2 - 4} = \\frac{2x^2 + 8 - 16}{x^2 - 4} = \\frac{2(x^2 - 4)}{x^2 - 4} = 2$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$a = 11$ болғанда $\\frac{4a}{a^2 - 1} - \\frac{2}{a + 1}$ өрнегінің мәнін тап (ондық не жай бөлшек түрінде):',
        answer: 0.2,
        hint: 'Алдымен ортақ бөлімге келтіріп, $(a + 1)$-ге қысқарт.',
        solution: '$\\frac{4a - 2(a - 1)}{(a - 1)(a + 1)} = \\frac{2(a + 1)}{(a - 1)(a + 1)} = \\frac{2}{a - 1}$. $a = 11$ болғанда $\\frac{2}{10} = 0,2$.'
      },
      {
        level: 'C',
        type: 'expr',
        prompt: 'Азайтуды орындап қысқарт: $\\frac{1}{x - 1} - \\frac{3x}{x^3 - 1}$',
        answer: '(x-1)/(x^2+x+1)',
        hint: '$x^3 - 1 = (x - 1)(x^2 + x + 1)$ — ортақ бөлім. Алымда $(x - 1)^2$ шығады.',
        solution: '$\\frac{x^2 + x + 1 - 3x}{(x - 1)(x^2 + x + 1)} = \\frac{(x - 1)^2}{(x - 1)(x^2 + x + 1)} = \\frac{x - 1}{x^2 + x + 1}$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$\\frac{5}{x - 2} - \\frac{3}{x + 2} = 0$ теңдеуінің түбірін тап:',
        answer: -8,
        hint: 'Ортақ бөлімге келтіріп, алымды нөлге теңестір ($x \\neq \\pm 2$).',
        solution: '$\\frac{5(x + 2) - 3(x - 2)}{x^2 - 4} = 0 \\Rightarrow 2x + 16 = 0 \\Rightarrow x = -8$ (ММЖ шартын қанағаттандырады).'
      },
      {
        level: 'C',
        type: 'expr',
        prompt: '$\\frac{1}{k(k + 1)} = \\frac{1}{k} - \\frac{1}{k + 1}$ тепе-теңдігін пайдаланып, $\\frac{1}{x(x + 1)} + \\frac{1}{(x + 1)(x + 2)} + \\frac{1}{(x + 2)(x + 3)}$ қосындысын бір бөлшек түріне келтір:',
        answer: '3/(x(x+3))',
        hint: 'Әр бөлшекті екі бөлшектің айырмасына жікте — аралық мүшелер жойылады!',
        solution: '$\\left(\\frac{1}{x} - \\frac{1}{x + 1}\\right) + \\left(\\frac{1}{x + 1} - \\frac{1}{x + 2}\\right) + \\left(\\frac{1}{x + 2} - \\frac{1}{x + 3}\\right) = \\frac{1}{x} - \\frac{1}{x + 3} = \\frac{3}{x(x + 3)}$.'
      }
    ],

    '6-4': [
      // --- Level A (7) ---
      {
        level: 'A',
        type: 'expr',
        prompt: 'Көбейтуді орында: $\\frac{3x}{5y} \\cdot \\frac{10y^2}{9x}$',
        answer: '2y/3',
        hint: 'Алдымен $3$ пен $9$, $5$ пен $10$, $x$ және $y$-терді қысқарт.',
        solution: '$\\frac{3x \\cdot 10y^2}{5y \\cdot 9x} = \\frac{2y}{3}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Көбейтуді орында: $\\frac{4a}{b^2} \\cdot 3b$',
        answer: '12a/b',
        hint: '$3b = \\frac{3b}{1}$ түрінде жазып, $b$-ға қысқарт.',
        solution: '$\\frac{4a \\cdot 3b}{b^2} = \\frac{12a}{b}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Бөлуді орында: $\\frac{5m}{6n} : \\frac{15m^2}{12n^2}$',
        answer: '2n/(3m)',
        hint: 'Екінші бөлшекті аударып көбейт: $\\frac{5m}{6n} \\cdot \\frac{12n^2}{15m^2}$.',
        solution: '$\\frac{5m \\cdot 12n^2}{6n \\cdot 15m^2} = \\frac{2n}{3m}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Дәрежеге шығар: $\\left(\\frac{3x^2}{2y}\\right)^2$',
        answer: '9x^4/(4y^2)',
        hint: 'Алымды да, бөлімді де квадратта: $(3x^2)^2 = 9x^4$.',
        solution: '$\\frac{(3x^2)^2}{(2y)^2} = \\frac{9x^4}{4y^2}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Дәрежеге шығар: $\\left(-\\frac{a}{2b}\\right)^3$',
        answer: '-a^3/(8b^3)',
        hint: 'Теріс санның тақ дәрежесі теріс болады, $2^3 = 8$.',
        solution: '$-\\frac{a^3}{(2b)^3} = -\\frac{a^3}{8b^3}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Бөлуді орында: $\\frac{12x^3}{y} : (4x^2)$',
        answer: '3x/y',
        hint: '$4x^2$-қа бөлу — $\\frac{1}{4x^2}$-қа көбейту.',
        solution: '$\\frac{12x^3}{y \\cdot 4x^2} = \\frac{3x}{y}$.'
      },
      {
        level: 'A',
        type: 'choice',
        prompt: '$\\left(-\\frac{2m^3}{3n^2}\\right)^2$ өрнегі неге тең?',
        options: [
          '$\\frac{4m^6}{9n^4}$',
          '$-\\frac{4m^6}{9n^4}$',
          '$\\frac{4m^5}{9n^4}$',
          '$\\frac{2m^6}{3n^4}$'
        ],
        answer: '$\\frac{4m^6}{9n^4}$',
        hint: 'Жұп дәрежеде минус жойылады, дәреже көрсеткіштері көбейтіледі.',
        solution: '$\\left(-\\frac{2m^3}{3n^2}\\right)^2 = \\frac{4m^{3 \\cdot 2}}{9n^{2 \\cdot 2}} = \\frac{4m^6}{9n^4}$.'
      },

      // --- Level B (8) ---
      {
        level: 'B',
        type: 'expr',
        prompt: 'Көбейтуді орындап қысқарт: $\\frac{3x + 6}{x} \\cdot \\frac{x^2}{x + 2}$',
        answer: '3x',
        hint: '$3x + 6 = 3(x + 2)$ деп жіктеп қысқарт.',
        solution: '$\\frac{3(x + 2)}{x} \\cdot \\frac{x^2}{x + 2} = 3x$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Ықшамда: $\\frac{a^2 - 16}{4a^2} \\cdot \\frac{12a}{a - 4}$',
        answer: '3(a+4)/a',
        hint: '$a^2 - 16 = (a - 4)(a + 4)$ жіктеп, $4a(a - 4)$-ке қысқарт.',
        solution: '$\\frac{(a - 4)(a + 4)}{4a^2} \\cdot \\frac{12a}{a - 4} = \\frac{3(a + 4)}{a}$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Көбейтуді орында: $\\frac{x^2 - 9}{2x - 10} \\cdot \\frac{x - 5}{x + 3}$',
        answer: '(x-3)/2',
        hint: 'Алымын $(x - 3)(x + 3)$, бөлімін $2(x - 5)$ түрінде жікте.',
        solution: '$\\frac{(x - 3)(x + 3)}{2(x - 5)} \\cdot \\frac{x - 5}{x + 3} = \\frac{x - 3}{2}$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Бөлуді орында: $\\frac{4y - 8}{y^2} : \\frac{y - 2}{y^3}$',
        answer: '4y',
        hint: 'Екінші бөлшекті аудар да, $4y - 8 = 4(y - 2)$ жікте.',
        solution: '$\\frac{4(y - 2)}{y^2} \\cdot \\frac{y^3}{y - 2} = 4y$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Бөлуді орындап ықшамда: $\\frac{a^2 - 25}{a^2 + 6a + 9} : \\frac{a - 5}{a + 3}$',
        answer: '(a+5)/(a+3)',
        hint: '$a^2 - 25 = (a - 5)(a + 5)$ және $a^2 + 6a + 9 = (a + 3)^2$.',
        solution: '$\\frac{(a - 5)(a + 5)}{(a + 3)^2} \\cdot \\frac{a + 3}{a - 5} = \\frac{a + 5}{a + 3}$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Ықшамда: $\\frac{x^2 - 4x + 4}{3x} \\cdot \\frac{9x^2}{x - 2}$',
        answer: '3x(x-2)',
        hint: '$x^2 - 4x + 4 = (x - 2)^2$.',
        solution: '$\\frac{(x - 2)^2}{3x} \\cdot \\frac{9x^2}{x - 2} = 3x(x - 2)$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Бөлуді орында ($m \\neq 0,\\; m \\neq 3$): $\\frac{m^2 - 9}{4m} : \\frac{3 - m}{8m^2}$',
        answer: '-2m(m+3)',
        hint: '$3 - m = -(m - 3)$ таңбасын ұмытпа!',
        solution: '$\\frac{(m - 3)(m + 3)}{4m} \\cdot \\frac{8m^2}{-(m - 3)} = -2m(m + 3)$.'
      },
      {
        level: 'B',
        type: 'choice',
        prompt: 'Өрнекті ықшамда: $\\left(\\frac{2a}{b}\\right)^2 \\cdot \\frac{b^3}{8a^3}$',
        options: ['$\\frac{b}{2a}$', '$\\frac{2b}{a}$', '$\\frac{b^2}{2a}$', '$\\frac{b}{4a}$'],
        answer: '$\\frac{b}{2a}$',
        hint: 'Алдымен дәрежеге шығар: $\\frac{4a^2}{b^2}$, сосын көбейт.',
        solution: '$\\frac{4a^2}{b^2} \\cdot \\frac{b^3}{8a^3} = \\frac{b}{2a}$.'
      },

      // --- Level C (7) ---
      {
        level: 'C',
        type: 'expr',
        prompt: 'Кубтар қосындысы формуласын қолданып ықшамда: $\\frac{x^3 + 27}{x^2 - 6x + 9} \\cdot \\frac{x - 3}{x^2 - 3x + 9}$',
        answer: '(x+3)/(x-3)',
        hint: '$x^3 + 27 = (x + 3)(x^2 - 3x + 9)$, ал $x^2 - 6x + 9 = (x - 3)^2$.',
        solution: '$\\frac{(x + 3)(x^2 - 3x + 9)}{(x - 3)^2} \\cdot \\frac{x - 3}{x^2 - 3x + 9} = \\frac{x + 3}{x - 3}$.'
      },
      {
        level: 'C',
        type: 'expr',
        prompt: 'Амалдарды ретімен орындап ықшамда: $\\frac{a^2 - 1}{a + 2} \\cdot \\frac{a^2 - 4}{a + 1} : (a - 2)$',
        answer: 'a-1',
        hint: '$a^2 - 1$ және $a^2 - 4$ өрнектерін квадраттар айырмасына жікте.',
        solution: '$\\frac{(a - 1)(a + 1)}{a + 2} \\cdot \\frac{(a - 2)(a + 2)}{a + 1} \\cdot \\frac{1}{a - 2} = a - 1$.'
      },
      {
        level: 'C',
        type: 'expr',
        prompt: 'Өрнекті ықшамда: $\\left(\\frac{x - 3}{x + 3}\\right)^2 : \\frac{x^2 - 9}{(x + 3)^3}$',
        answer: 'x-3',
        hint: 'Бөлуді көбейтуге ауыстыр да, $x^2 - 9 = (x - 3)(x + 3)$ жікте.',
        solution: '$\\frac{(x - 3)^2}{(x + 3)^2} \\cdot \\frac{(x + 3)^3}{(x - 3)(x + 3)} = x - 3$.'
      },
      {
        level: 'C',
        type: 'expr',
        prompt: 'Өрнекті ықшамда: $\\frac{a^4 - b^4}{a^2 + 2ab + b^2} : \\frac{a^2 + b^2}{a + b}$',
        answer: 'a-b',
        hint: '$a^4 - b^4 = (a - b)(a + b)(a^2 + b^2)$ және $a^2 + 2ab + b^2 = (a + b)^2$.',
        solution: '$\\frac{(a - b)(a + b)(a^2 + b^2)}{(a + b)^2} \\cdot \\frac{a + b}{a^2 + b^2} = a - b$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$x = 11$ және $y = 4$ болғанда $\\frac{x^2 - y^2}{x + 2y} : \\frac{x + y}{3x + 6y}$ өрнегінің мәнін тап:',
        answer: 21,
        hint: 'Алдымен $3x + 6y = 3(x + 2y)$ деп жіктеп өрнекті ықшамда.',
        solution: '$\\frac{(x - y)(x + y)}{x + 2y} \\cdot \\frac{3(x + 2y)}{x + y} = 3(x - y) = 3 \\cdot (11 - 4) = 21$.'
      },
      {
        level: 'C',
        type: 'expr',
        prompt: 'Өрнекті ықшамда: $\\left(\\frac{2x^2}{y^3}\\right)^3 : \\left(\\frac{4x^3}{y^4}\\right)^2$',
        answer: '1/(2y)',
        hint: 'Алдымен әр жақшаны дәрежеге шығар, сосын кері бөлшекке көбейт.',
        solution: '$\\frac{8x^6}{y^9} \\cdot \\frac{y^8}{16x^6} = \\frac{1}{2y}$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$a \\neq \\pm 3b$ болғанда $\\frac{2a^2 - 18b^2}{a + 3b} : \\frac{a^2 - 6ab + 9b^2}{a - 3b}$ өрнегінің мәні қандай тұрақты санға тең?',
        answer: 2,
        hint: '$2a^2 - 18b^2 = 2(a - 3b)(a + 3b)$ және $a^2 - 6ab + 9b^2 = (a - 3b)^2$.',
        solution: '$\\frac{2(a - 3b)(a + 3b)}{a + 3b} \\cdot \\frac{a - 3b}{(a - 3b)^2} = 2$.'
      }
    ],

    '6-5': [
      // --- Level A (7) ---
      {
        level: 'A',
        type: 'number',
        prompt: 'Өрнекті ықшамда ($a \\neq 0,\\; a \\neq -2$): $\\left(1 + \\frac{2}{a}\\right) \\cdot \\frac{3a}{a + 2}$',
        answer: 3,
        hint: 'Жақша ішін ортақ бөлімге келтір: $\\frac{a + 2}{a}$.',
        solution: '$\\frac{a + 2}{a} \\cdot \\frac{3a}{a + 2} = 3$.'
      },
      {
        level: 'A',
        type: 'number',
        prompt: 'Мәнін тап ($x \\neq 5$): $\\frac{x^2 - 25}{x - 5} - x$',
        answer: 5,
        hint: 'Алдымен бірінші бөлшекті қысқарт: $\\frac{(x - 5)(x + 5)}{x - 5} = x + 5$.',
        solution: '$(x + 5) - x = 5$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Ықшамда ($a \\neq 0,\\; b \\neq 0$): $\\left(\\frac{1}{a} - \\frac{1}{b}\\right) \\cdot ab$',
        answer: 'b-a',
        hint: 'Жақша іші $\\frac{b - a}{ab}$, сосын $ab$ қысқарады.',
        solution: '$\\frac{b - a}{ab} \\cdot ab = b - a$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Ықшамда ($x \\neq 0$): $\\left(\\frac{x}{3} + \\frac{2x}{3}\\right) \\cdot \\frac{4}{x^2}$',
        answer: '4/x',
        hint: 'Жақша ішінде $\\frac{3x}{3} = x$ шығады.',
        solution: '$x \\cdot \\frac{4}{x^2} = \\frac{4}{x}$.'
      },
      {
        level: 'A',
        type: 'expr',
        prompt: 'Амалдар ретін сақтап ықшамда ($x \\neq 0$): $\\frac{x^2}{4} : \\frac{x}{4} + 2x$',
        answer: '3x',
        hint: 'Алдымен бөлуді орында, сосын $2x$-ті қос.',
        solution: '$\\frac{x^2}{4} \\cdot \\frac{4}{x} + 2x = x + 2x = 3x$.'
      },
      {
        level: 'A',
        type: 'number',
        unit: 'сағ',
        prompt: 'Велосипедші $s = 45$ км жолды $v = 15$ км/сағ жылдамдықпен жүріп өтті. $t = \\frac{s}{v}$ формуласымен уақытты тап:',
        answer: 3,
        hint: 'Жолды жылдамдыққа бөл.',
        solution: '$t = \\frac{45}{15} = 3$ сағ.'
      },
      {
        level: 'A',
        type: 'choice',
        prompt: '$\\frac{2}{x} + \\frac{3}{x} \\cdot \\frac{x}{6}$ өрнегін ықшамдағанда не шығады?',
        options: ['$\\frac{x + 4}{2x}$', '$\\frac{5}{6}$', '$\\frac{5}{2x}$', '$\\frac{x + 2}{2x}$'],
        answer: '$\\frac{x + 4}{2x}$',
        hint: 'Алдымен көбейтуді орында: $\\frac{3}{x} \\cdot \\frac{x}{6} = \\frac{1}{2}$.',
        solution: '$\\frac{2}{x} + \\frac{1}{2} = \\frac{4 + x}{2x} = \\frac{x + 4}{2x}$.'
      },

      // --- Level B (8) ---
      {
        level: 'B',
        type: 'expr',
        prompt: 'Өрнекті ықшамда: $\\left(\\frac{a}{b} + \\frac{b}{a} + 2\\right) : \\frac{a + b}{ab}$',
        answer: 'a+b',
        hint: 'Жақша ішін ортақ бөлім $ab$-ға келтірсең, алымда $(a + b)^2$ шығады.',
        solution: '$\\frac{a^2 + b^2 + 2ab}{ab} \\cdot \\frac{ab}{a + b} = \\frac{(a + b)^2}{a + b} = a + b$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: 'Өрнекті ықшамда ($x \\neq \\pm 3$): $\\left(\\frac{1}{x - 3} - \\frac{1}{x + 3}\\right) \\cdot \\frac{x^2 - 9}{2}$',
        answer: 3,
        hint: 'Жақша ішіндегі алым $(x + 3) - (x - 3) = 6$.',
        solution: '$\\frac{6}{x^2 - 9} \\cdot \\frac{x^2 - 9}{2} = 3$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Өрнекті ықшамда: $\\left(a - \\frac{9}{a}\\right) : \\frac{a + 3}{a}$',
        answer: 'a-3',
        hint: 'Жақша іші $\\frac{a^2 - 9}{a} = \\frac{(a - 3)(a + 3)}{a}$.',
        solution: '$\\frac{(a - 3)(a + 3)}{a} \\cdot \\frac{a}{a + 3} = a - 3$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Өрнекті ықшамда ($x \\neq \\pm 1$): $\\left(\\frac{x}{x - 1} - 1\\right) : \\frac{1}{x^2 - 1}$',
        answer: 'x+1',
        hint: 'Жақша іші $\\frac{x - (x - 1)}{x - 1} = \\frac{1}{x - 1}$.',
        solution: '$\\frac{1}{x - 1} \\cdot (x - 1)(x + 1) = x + 1$.'
      },
      {
        level: 'B',
        type: 'number',
        prompt: '$m = 8$ болғанда $\\left(\\frac{m}{m + 2} + \\frac{2}{m + 2}\\right) \\cdot \\frac{m^2 - 4}{m - 2}$ өрнегінің мәнін тап:',
        answer: 10,
        hint: 'Жақша іші $1$-ге тең, ал екінші бөлшек $m + 2$-ге қысқарады.',
        solution: '$1 \\cdot \\frac{(m - 2)(m + 2)}{m - 2} = m + 2$. $m = 8$ болғанда $8 + 2 = 10$.'
      },
      {
        level: 'B',
        type: 'expr',
        prompt: 'Өрнекті ықшамда: $\\left(\\frac{a}{a - 2} + \\frac{a}{a + 2}\\right) : \\frac{2a}{a - 2}$',
        answer: 'a/(a+2)',
        hint: 'Жақша іші $\\frac{a(a + 2) + a(a - 2)}{(a - 2)(a + 2)} = \\frac{2a^2}{(a - 2)(a + 2)}$.',
        solution: '$\\frac{2a^2}{(a - 2)(a + 2)} \\cdot \\frac{a - 2}{2a} = \\frac{a}{a + 2}$.'
      },
      {
        level: 'B',
        type: 'number',
        unit: 'сағ',
        prompt: 'Бірінші шебер тапсырысты $6$ сағатта, ал екінші шебер $12$ сағатта орындайды. Екеуі бірге жұмыс істесе, тапсырысты неше сағатта бітіреді? (Бірлескен жұмыс формуласы: $t = \\frac{ab}{a + b}$)',
        answer: 4,
        hint: 'Бір сағатта бірге $\\frac{1}{6} + \\frac{1}{12}$ бөлігін орындайды.',
        solution: '$t = \\frac{6 \\cdot 12}{6 + 12} = \\frac{72}{18} = 4$ сағ.'
      },
      {
        level: 'B',
        type: 'choice',
        prompt: 'Физикадағы $\\frac{1}{R} = \\frac{1}{a} + \\frac{1}{b}$ формуласынан $R$-ді $a$ және $b$ арқылы өрнекте:',
        options: [
          '$R = \\frac{ab}{a + b}$',
          '$R = a + b$',
          '$R = \\frac{a + b}{ab}$',
          '$R = \\frac{ab}{a - b}$'
        ],
        answer: '$R = \\frac{ab}{a + b}$',
        hint: 'Оң жақты ортақ бөлімге келтіріп, екі жақтың кері бөлшегін ал.',
        solution: '$\\frac{1}{R} = \\frac{a + b}{ab} \\Rightarrow R = \\frac{ab}{a + b}$.'
      },

      // --- Level C (7) ---
      {
        level: 'C',
        type: 'expr',
        prompt: 'Өрнекті ықшамда: $\\left(\\frac{x}{x - 2} - \\frac{x}{x + 2}\\right) : \\frac{4x^2}{(x + 2)^2}$',
        answer: '(x+2)/(x(x-2))',
        hint: 'Жақша іші $\\frac{4x}{(x - 2)(x + 2)}$, сосын кері бөлшекке көбейт.',
        solution: '$\\frac{x(x + 2) - x(x - 2)}{(x - 2)(x + 2)} \\cdot \\frac{(x + 2)^2}{4x^2} = \\frac{4x}{(x - 2)(x + 2)} \\cdot \\frac{(x + 2)^2}{4x^2} = \\frac{x + 2}{x(x - 2)}$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$a \\neq \\pm 1$ болғанда $\\left(\\frac{3}{a - 1} - \\frac{6}{a^2 - 1}\\right) \\cdot (a^2 + 2a + 1) - 3a$ өрнегінің мәні $a$-ға тәуелсіз. Осы тұрақты санды тап:',
        answer: 3,
        hint: 'Жақша іші $\\frac{3}{a + 1}$-ге қысқарады, ал $a^2 + 2a + 1 = (a + 1)^2$.',
        solution: '$\\frac{3(a + 1) - 6}{(a - 1)(a + 1)} \\cdot (a + 1)^2 - 3a = \\frac{3}{a + 1} \\cdot (a + 1)^2 - 3a = 3a + 3 - 3a = 3$.'
      },
      {
        level: 'C',
        type: 'expr',
        prompt: 'Өрнекті ықшамда: $\\left(\\frac{a + b}{a - b} - \\frac{a - b}{a + b}\\right) : \\frac{2b}{a - b}$',
        answer: '2a/(a+b)',
        hint: 'Жақша ішінің алымы $(a + b)^2 - (a - b)^2 = 4ab$.',
        solution: '$\\frac{4ab}{(a - b)(a + b)} \\cdot \\frac{a - b}{2b} = \\frac{2a}{a + b}$.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: '$\\frac{x^2}{x - 3} = \\frac{9}{x - 3}$ теңдеуінің жалғыз түбірін тап:',
        answer: -3,
        hint: 'Бәрін сол жаққа көшіріп, бөлім нөлге тең болмау шартын ($x \\neq 3$) тексер.',
        solution: '$\\frac{x^2 - 9}{x - 3} = 0 \\Rightarrow x^2 = 9$ және $x \\neq 3$. Демек $x = -3$.'
      },
      {
        level: 'C',
        type: 'number',
        unit: 'км/сағ',
        prompt: 'Қайық өзен ағысымен $30$ км жолды қанша уақытта жүрсе, ағысқа қарсы $18$ км жолды дәл сонша уақытта жүріп өтеді. Өзен ағысының жылдамдығы $3$ км/сағ болса, қайықтың меншікті жылдамдығын тап:',
        answer: 12,
        hint: 'Меншікті жылдамдықты $v$ деп алып, $\\frac{30}{v + 3} = \\frac{18}{v - 3}$ теңдеуін құр.',
        solution: '$30(v - 3) = 18(v + 3) \\Rightarrow 5(v - 3) = 3(v + 3) \\Rightarrow 2v = 24 \\Rightarrow v = 12$ км/сағ.'
      },
      {
        level: 'C',
        type: 'number',
        unit: 'сағ',
        prompt: 'Екі құбыр бірге ашылса, бассейнді $4$ сағатта толтырады. Бірінші құбыр жалғыз өзі бассейнді $6$ сағатта толтырса, екінші құбыр жалғыз өзі бассейнді неше сағатта толтырады?',
        answer: 12,
        hint: 'Екінші құбыр уақытын $t$ десек: $\\frac{1}{6} + \\frac{1}{t} = \\frac{1}{4}$.',
        solution: '$\\frac{1}{t} = \\frac{1}{4} - \\frac{1}{6} = \\frac{3 - 2}{12} = \\frac{1}{12} \\Rightarrow t = 12$ сағ.'
      },
      {
        level: 'C',
        type: 'number',
        prompt: 'Егер $x + \\frac{1}{x} = 5$ болса, $x^2 + \\frac{1}{x^2}$ өрнегінің мәнін тап:',
        answer: 23,
        hint: '$\\left(x + \\frac{1}{x}\\right)^2 = x^2 + 2 + \\frac{1}{x^2}$ тепе-теңдігін қолдан.',
        solution: '$x^2 + \\frac{1}{x^2} = \\left(x + \\frac{1}{x}\\right)^2 - 2 = 5^2 - 2 = 23$.'
      }
    ]
  };

  const ch = global.ALGEBRA7.chapters.find((c) => c.num === 6);
  if (ch) {
    ch.lessons.forEach((les) => {
      if (EXTRA[les.id]) les.exercises.push(...EXTRA[les.id]);
    });
  }
})(window);
