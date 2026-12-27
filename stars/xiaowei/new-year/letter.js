// Dormant feature. Nothing runs until the home view explicitly mounts it.
const asset = name => '/stars/xiaowei/assets/' + name;

// Each M begins a new pen stroke. Photo cutouts are revealed with wider masks.
const ink = {
  // Centre lines traced from the card, with short connected turns and rounded lifts.
  喜:'M17 12Q29 10 44 5M29 9C31 13 21 17 19 19Q30 14 38 16M22 22Q12 30 31 25Q51 13 23 22M22 28Q26 32 32 32M39 24Q36 29 29 33M14 34C-4 43 10 42 25 36Q52 25 58 30M19 46Q23 55 32 53M21 44Q49 36 41 44L27 50Q36 53 49 44',
  迎:'M7 9Q13 10 14 15M5 27C19 16 8 32 12 44M4 51C16 39 23 57 57 50M35 5C33 9 19 10 21 19Q23 28 21 39L32 32M37 14Q57 4 53 16Q53 45 43 35M36 15Q34 31 37 46',
  羊:'M14 6Q19 7 22 15M45 4Q45 10 34 16M10 21Q18 21 39 14L48 13M17 31Q27 29 44 25M10 40Q-8 49 26 41Q53 34 57 37M28 18Q31 22 30 56L34 51',
  有:'M5 18Q24 17 54 12M29 4Q23 24 4 39M21 26Q22 33 19 54M22 26Q48 19 47 25L46 53Q45 56 38 50M23 34L42 31M22 42Q33 40 44 39',
  封:'M6 17Q15 17 27 10M16 5Q18 8 16 25M4 30L29 22M7 39Q16 39 26 34M17 30Q19 41 17 48M9 49Q-6 58 30 44M32 23Q50 16 57 18M48 5C46 10 55 62 46 53L40 48M34 29Q40 31 40 37',
  自:'M29 4C32 7 21 10 19 16M13 18C15 21 10 49 14 54M15 19C29 14 49 4 47 16Q49 39 44 51M16 30Q63 16 16 40L41 34M15 52Q23 48 44 48',
  贺:'M5 17C12 17 37 6 30 15Q27 34 20 26M17 5Q17 20 4 30M36 13L37 26M38 15Q59 3 52 16Q50 24 38 25M13 35L13 47M15 34C31 29 48 24 46 33L45 45M30 36C33 43 22 53 7 55M34 46Q41 46 55 55',
  卡:'M29 4Q32 11 28 26M30 17L48 11M10 27C-6 36 14 30 25 27Q47 21 55 23M26 30Q25 51 28 57M33 34Q45 36 51 42',
  拆:'M5 20Q10 21 23 14M14 6C18 9 17 59 14 54L9 49M5 34Q-1 42 23 26M50 5Q49 9 31 14Q37 30 21 52M33 25Q49 19 57 20M44 24Q42 38 45 56M34 35Q41 34 57 44',
  开:'M16 8Q32 10 48 9M13 30Q12 35 29 30L49 24M29 20L23 47M45 24L43 54',
  信:'M20 5C19 13 6 28 3 27M13 21Q11 33 13 54M34 3L41 10M21 19Q29 19 55 12M28 25C62 18 43 25 27 35L50 29M27 41Q26 47 29 54M29 41Q56 29 51 39Q46 53 28 53',
  听:'M5 21Q8 23 7 38M8 24C28 2 22 35 8 36M50 5C48 10 25 10 30 17Q33 42 19 54M32 26Q49 19 57 21M44 25Q42 34 46 56',
  读:'M6 8Q12 9 14 14M5 27C25 12 0 57 19 39M23 15Q34 15 51 9M37 4Q39 8 36 20M20 25Q65 11 50 25M28 28L34 31M22 33L29 36M21 40Q11 46 32 41L56 38M43 25Q41 51 18 56M39 44Q50 52 56 53',
  静:'M4 13Q13 13 27 8M9 20L25 16M5 29Q11 26 30 24M16 4Q19 8 16 25M9 34L7 55M9 35Q27 24 25 35L24 54L20 51M10 41Q34 32 10 48L23 44M41 4L32 17M36 11Q60 0 41 22M32 25Q54 17 52 22L50 38M29 33L57 28M32 42L50 38M42 22Q45 57 41 55L36 51',
  音:'M24 4Q30 6 31 11M10 17L49 10M16 20L23 29M43 17Q43 22 35 29M8 31C-2 38 33 25 56 27M15 39L17 55M16 39Q48 28 46 38L45 51L17 55M18 47Q34 42 43 43',
  '.':'M8 45L10 46',
  '·':'M9 28L11 29',
  W:'M3 12Q3 36 8 49Q12 53 25 17Q25 42 32 49Q40 41 52 9',
  X:'M9 12Q25 31 46 49M45 8Q27 24 4 50',
  I:'M14 10L12 51',
  A:'M2 50Q16 17 29 8L43 51M10 36L40 31',
  O:'M27 11C3 12 -4 54 22 51C51 48 55 3 26 10',
  E:'M48 8L11 15Q11 29 6 50L44 46M10 33L36 27',
  乐:'M40 6C33 1 13 27 18 26Q34 26 22 32Q21 35 33 29M37 23C41 15 34 18 34 25L36 54Q26 47 17 47Q12 48 22 44Q48 35 55 37',
  平:'M13 14Q16 17 38 10C33 13 9 27 24 24C48 13 42 24 31 25Q19 33 6 36Q14 37 45 28L38 26M30 23Q28 63 32 54L33 50',
  安:'M25 12Q31 14 33 3M9 15Q21 20 14 24Q24 10 46 13L31 29M27 27C16 34 29 64 43 44M8 43Q6 36 41 33M51 31Q38 58 19 54',
  豆:'M9 13Q25 15 51 8M14 24Q13 28 17 36M17 22Q30 19 44 18L39 31L18 36M18 42Q24 46 26 50M39 38Q39 43 33 48M5 54Q26 52 55 47',
  奶:'M18 6Q16 22 6 35L26 43M26 21Q24 42 5 53M4 28Q12 27 29 22M30 13Q40 10 51 10L43 25Q53 22 54 27Q53 45 46 52L39 47M36 13Q35 34 23 51',
  新:'M13 5Q18 6 20 11M5 16Q14 18 29 12M10 21L14 27M25 18Q23 23 18 29M4 31Q14 30 30 25M7 39Q16 35 28 34M17 28Q19 44 17 55L11 50M12 40Q7 45 3 49M23 39L28 43M52 5Q39 8 32 14Q36 39 26 50M34 26Q45 20 58 20M47 23Q46 39 48 56',
  年:'M20 4Q16 12 6 23M15 15Q30 14 51 7M14 27Q28 29 46 21M18 27Q16 34 17 39M5 43Q19 42 38 37L58 36M33 13Q30 29 33 56',
  年二:'M19 4Q15 14 7 22M15 16Q30 13 46 10M14 28Q26 27 44 24M17 27L16 41M5 44Q23 41 56 35M31 13Q32 34 33 55',
  快:'M9 22Q8 29 4 35M16 6Q13 29 16 54M20 17L25 25M28 18Q38 16 47 13L43 30M24 31Q37 28 56 26M35 5Q39 22 32 39Q27 48 19 54M36 32Q46 46 57 50',
  呀:'M4 21Q6 26 6 35M6 22L18 18L16 32L7 35M23 14Q36 13 52 9M32 16L25 29Q39 26 57 24M44 12Q43 35 44 54L35 49M43 27Q32 40 20 46',
  谢:'M6 9Q11 10 13 15M3 25Q13 21 12 25L10 43L18 36M30 4L24 13M21 14L21 35M22 14Q35 9 35 13L35 52Q35 56 29 50M22 21L32 19M22 28L33 26M17 36L36 31Q28 44 14 51M38 22Q48 19 58 19M50 6L52 52Q52 56 45 50M40 30L45 36',
  谢二:'M6 8L13 14M4 26Q14 20 12 28L10 42Q14 41 18 36M30 5Q29 9 24 13M21 14L22 35M22 14Q36 9 35 14L35 53L30 49M23 22L33 19M23 29L33 26M18 36Q25 35 36 31Q30 44 15 52M38 23L58 18M50 6Q52 25 52 52Q52 56 45 50M40 31Q43 32 45 36',
  你:'M21 6Q17 15 4 26M14 19Q13 37 14 53M36 5Q33 14 24 22M31 17Q55 11 54 15L49 21M39 22L40 51Q40 56 32 49M29 30Q26 38 20 43M47 30Q51 38 57 41',
  们:'M20 6Q15 17 3 27M13 19Q12 34 14 54M26 8Q29 12 32 14M24 21Q22 36 24 52M36 14Q48 9 54 11Q53 35 54 53L46 49',
  一:'M7 33Q24 30 55 28',
  直:'M8 15Q20 16 51 10M32 4L28 21M16 22Q17 32 16 50M17 22Q45 16 44 21L44 47M18 29L41 26M18 36Q29 34 41 33M18 43L42 40M5 51Q11 52 31 49T56 47',
  以:'M11 10Q12 21 10 43L27 31M23 9Q28 11 32 18M46 7C48 26 42 42 17 54M40 37Q50 47 56 50',
  来:'M11 16Q23 17 47 11M15 21L22 29M45 17Q44 21 36 28M6 34Q15 34 32 31T54 28M30 5Q29 39 32 55M29 32Q21 44 5 51M32 32Q44 45 57 48',
  的:'M14 9L8 22L10 49M10 21Q23 9 26 24L25 46M9 34L24 32M8 46L25 45M30 11Q29 18 23 23M29 19Q50 16 51 23L53 53M33 31L39 33',
  陪:'M7 53Q7 30 5 12M7 13Q15 10 20 12L13 24Q24 32 16 40L12 39M35 5L40 10M25 16Q38 15 54 11M29 20L34 27M48 17L41 28M23 31Q36 30 58 26M29 39L31 53M31 39Q45 35 52 35L50 49L32 52',
  伴:'M19 5Q13 17 4 26M13 20Q13 38 14 54M24 12L30 20M51 8Q49 15 43 19M23 28Q37 26 54 22M23 39Q40 36 57 32M39 5Q37 27 40 56',
  '0':'M25 9C14 7 5 26 7 40Q8 52 22 50C35 45 42 24 35 13Q32 8 25 9',
  '1':'M18 9L10 51',
  '2':'M26 11Q43 18 29 32L11 47Q28 43 50 40',
  二数:'M10 10Q42 11 32 25L16 48Q32 43 49 34',
  '3':'M7 14Q44 -3 19 23C11 31 32 18 36 27Q41 45 8 49',
  '4':'M21 6Q19 17 5 33Q20 31 44 28M33 11Q30 20 33 50',
  '5':'M28 9Q11 28 20 29L33 28M19 28Q49 42 19 51',
  '6':'M36 5C13 17 3 49 21 51C42 53 51 14 10 35',
  '7':'M4 13Q19 13 41 8Q26 26 19 42L18 51',
  '8':'M24 26C-12 13 25 -1 38 11C49 20 -5 37 10 48Q22 56 39 42Q47 35 24 26',
  '9':'M36 11C20 0 2 24 12 29Q19 35 36 14Q36 36 12 53',
  也:'M4 30Q12 29 45 17Q55 13 46 33M32 5Q31 26 32 42M16 15Q14 45 18 49C23 53 48 52 54 47L55 40',
  要:'M5 10Q26 10 52 6M11 17L13 30M13 18Q28 15 47 14L44 27L13 30M25 9L23 26M38 8L35 27M30 30Q24 38 18 43Q37 44 54 53M43 36Q34 49 9 55M5 38Q26 36 56 34',
  顺:'M7 8Q11 32 2 51M16 17Q16 29 16 40M24 6Q23 32 25 55M31 13Q43 11 57 8M43 12L38 21M33 24L33 43M34 24Q45 19 54 20L53 42M43 27Q41 44 27 54M44 43Q47 49 58 53',
  事:'M6 13Q19 14 54 8M15 19L17 26M16 19Q47 13 45 17L43 23L17 26M12 33Q45 26 46 30L45 44M4 40Q15 40 34 37T56 35M13 47L45 44M30 4Q32 20 32 52Q32 58 24 51',
  事二:'M7 14Q35 11 52 9M16 20L18 27M17 20Q47 13 44 19L42 24L18 27M12 34Q47 27 46 31L45 44M5 41Q29 37 56 35M13 48L45 44M30 4Q33 35 31 54L24 50',
  万:'M5 15Q25 15 56 8M29 29Q42 24 49 25Q45 44 37 52L28 48M29 14Q26 35 5 52',
  如:'M19 7Q18 22 7 35Q20 38 27 44M25 21Q24 41 4 54M4 29Q17 25 30 22M33 19Q34 33 36 46M35 20Q49 16 54 18L52 42L37 46',
  意:'M26 5L31 9M9 14Q25 13 49 9M17 16L23 23M42 14L35 23M5 25Q28 22 56 19M16 30L18 42M18 30Q32 27 44 26L42 39L18 42M19 36L42 33M11 45Q9 51 6 53M21 45Q23 58 41 53L45 47M29 44L34 47M48 43L57 49',
  哟:'M4 20L6 36M6 21L17 17L16 33L7 36M31 5Q25 16 20 24L30 22M33 17Q26 30 19 36L31 32M19 49Q25 46 33 43M45 7Q43 15 35 24M41 18Q52 14 56 17Q55 38 51 53L43 49M39 30L45 36',
  致:'M5 14Q10 16 28 8M18 12Q15 21 5 29L25 23M22 19L29 27M7 38L27 32M16 30L16 48M5 51Q-2 57 29 44M42 4C44 9 29 26 30 24M36 17Q49 11 56 13M48 17Q46 44 24 55M32 27C39 33 45 49 59 52',
  小:'M23 8Q30 10 31 50Q27 48 5 43C0 54 35 9 42 28L45 38',
  唯:'M3 21L5 29M6 23Q20 14 10 27L13 30M30 4Q27 11 17 14M21 14Q27 17 24 56M27 20Q45 -3 40 9L28 22C57 9 32 26 30 31C55 25 31 39 28 43Q48 37 57 39',
  '，':'M11 43Q16 46 6 56', '！':'M22 7Q17 22 13 36M11 50L10 51'
};
// y, width, height, mask width and pen trajectory on the original cutouts.
const cutouts = {
  乐:[395,93,116,19,'M53 16Q37 9 12 51L26 54L19 67L44 59M46 46L43 105L13 93L80 76'],
  平安:[255,196,140,21,'M27 37L79 27L39 58L78 48L16 84L93 67M65 60L67 126L73 109M144 15L139 35M100 43L119 49L110 61M115 51Q141 30 178 44L144 74M139 62Q113 93 153 120M99 102Q103 87 167 82M183 78Q153 143 116 126'],
  小唯:[0,245,150,20,'M61 32Q72 41 74 118L24 105Q70 77 103 76L101 91M118 67L126 79M131 68L139 68L134 80M163 21Q159 39 131 44Q158 35 156 143M161 63Q178 7 191 26Q191 45 162 57L186 60L161 85Q242 76 158 119L211 96M226 103L234 98']
};

// The theatre rabbit belongs to the signature. Only the ram marks the zodiac.
function rabbitMark() {
  return `<g transform="translate(146 309) scale(.78)" stroke="#995065" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <path fill="#fffaf9" d="M24 54C-1 8 22 -5 38 48C37 2 64 -5 53 49C78 54 83 95 39 94C-2 94 0 65 24 54Z"/>
    <path d="M29 46Q17 13 22 34M46 44Q48 13 49 29" fill="none" stroke="#ffb5c6" stroke-width="5"/>
    <path fill="#613344" stroke="none" d="M24 67a3 4 0 1 0 6 0a3 4 0 1 0-6 0M51 67a3 4 0 1 0 6 0a3 4 0 1 0-6 0"/>
    <path d="M37 74Q40 78 42 73Q44 77 48 74" fill="none"/>
    <path d="M19 75l6 1M58 75l5 -2" stroke="#fba5b0" stroke-width="5"/>
    <path fill="#f47d9a" stroke="none" d="M75 49C52 38 71 28 74 39C79 24 93 38 75 49Z"/>
    <path d="M80 81q12-6 19-3M83 87l10 3" stroke="#cd7481" fill="none"/>
  </g>`;
}

function zodiacRam() {
  return `<g stroke="#783830" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path fill="#ffefd0" d="M23 73Q9 74 5 61Q22 58 28 66M96 67Q109 58 117 64Q111 77 96 73"/>
    <path fill="#ba1e2c" d="M32 82Q57 71 91 83L108 112L87 106L91 114L72 105Q20 112 32 82Z"/>
    <path fill="#fff9e9" d="M24 44C10 31 25 17 35 21C31 8 50 4 56 11C63 0 82 6 82 18C99 11 109 30 101 40C118 52 104 68 99 69C105 82 88 92 79 88Q60 103 42 89C29 98 16 84 20 73C6 69 5 50 24 44Z"/>
    <path fill="#ffe0b6" d="M30 60Q32 40 60 39Q88 39 91 62C97 99 23 100 30 60Z"/>
    ${['','translate(120 0) scale(-1 1)'].map(t => `<g transform="${t}">
      <path fill="#efad4f" d="M40 26C17 9 -4 40 12 56C28 73 46 48 30 42Q22 39 20 48C15 34 26 29 35 36Z"/>
      <path fill="none" stroke="#b56a2d" d="M13 30L20 35M23 22L26 31M8 43L18 43M15 57L20 51"/>
      <ellipse cx="45" cy="63" rx="3.3" ry="4.2" fill="#4f2b26" stroke="none"/>
      <ellipse cx="39" cy="72" rx="5.5" ry="3" fill="#f59982" stroke="none"/>
    </g>`).join('')}
    <path d="M30 35C30 24 41 17 51 24C55 16 69 14 75 24C92 20 99 45 81 48Q70 52 66 43C60 54 44 49 45 43Q31 49 30 35Z" fill="#fffaf1"/>
    <path d="M63 28C49 24 51 41 63 37Q69 35 64 32M56 68L60 71L64 68M60 71Q57 78 53 73M60 71Q63 78 67 73" fill="none"/>
    <path d="M34 89Q61 101 87 89" fill="none" stroke="#ffe087" stroke-width="3"/>
    <circle cx="60" cy="99" r="6.5" fill="#ffd878"/><path d="M60 101v4"/>
  </g>`;
}

/* Outlines traced from the supplied notebook and card crops. */
const sampleInk = {"的":"M21 5.5Q19.5 5.5 17 8.25Q14.5 11 12.5 15Q10.5 19 10.25 21.25Q10 23.5 10.75 25.75Q11.5 28 11 33Q10.5 38 11 38.75Q11.5 39.5 11.5 41.25Q11.5 43 10 45Q8.5 47 7.25 47.5Q6 48 6 49.25Q6 50.5 9.25 49.5Q12.5 48.5 21 48.25Q29.5 48 31 47.25Q32.5 46.5 34.5 46.5Q36.5 46.5 34.25 45Q32 43.5 31 41.25Q30 39 30 37.5Q30 36 30.75 34.25Q31.5 32.5 30.25 31.25Q29 30 29.5 26.75Q30 23.5 31 22Q32 20.5 33.5 19.25Q35 18 36 17.75Q37 17.5 38.25 18.25Q39.5 19 41.75 19.25Q44 19.5 45.5 21.25Q47 23 46.5 27.5Q46 32 47 35Q48 38 48.25 41.25Q48.5 44.5 47 46.75Q45.5 49 45.5 50Q45.5 51 47.75 52.25Q50 53.5 51.75 53.75Q53.5 54 53.5 49.75Q53.5 45.5 52.75 45Q52 44.5 51.5 43.25Q51 42 51 37Q51 32 50.5 30.25Q50 28.5 50.25 22.5Q50.5 16.5 47.25 15.75Q44 15 41 15.25Q38 15.5 36.75 14.25Q35.5 13 34.75 11.25Q34 9.5 32.75 8.5Q31.5 7.5 31 8Q30.5 8.5 30.5 10Q30.5 11.5 30 12.5Q29.5 13.5 28 15Q26.5 16.5 25 17Q23.5 17.5 21.75 19Q20 20.5 19 20.25Q18 20 17 18.5Q16 17 19.75 12.25Q23.5 7.5 23 6.5Q22.5 5.5 21 5.5ZM21 21Q22 21 23.5 22.75Q25 24.5 25 26Q25 27.5 24 30Q23 32.5 21.75 33.5Q20.5 34.5 22.25 35.25Q24 36 25.5 37.5Q27 39 27 39.5Q27 40 24.75 42.25Q22.5 44.5 20.5 45Q18.5 45.5 16.5 43.75Q14.5 42 15 40.5Q15.5 39 17.25 37Q19 35 17.75 33.5Q16.5 32 16.25 30.25Q16 28.5 17.25 25.5Q18.5 22.5 19.25 21.75Q20 21 21 21ZM36.75 31.25Q35 32 36.25 32.5Q37.5 33 39 32.75Q40.5 32.5 40.5 32Q40.5 31.5 39.5 31Q38.5 30.5 36.75 31.25Z","一":"M55.4 27.91Q55.4 26.71 48.83 25.82Q42.26 24.92 40.46 25.52Q38.67 26.12 27.62 26.71Q16.56 27.31 12.38 28.51Q8.2 29.7 7.6 31.2Q7 32.69 7.6 33.59Q8.2 34.48 10.59 34.48Q12.98 34.48 15.96 33.59Q18.95 32.69 23.73 32.99Q28.51 33.29 33.59 32.39Q38.67 31.49 44.65 31.49Q50.62 31.49 52.41 30.9Q54.21 30.3 54.8 29.7Q55.4 29.1 55.4 27.91Z","2":"M29.41 13.53Q25.6 10.94 24.69 10.79Q23.77 10.63 23.47 11.24Q23.16 11.85 24.38 13.07Q25.6 14.29 26.52 14.6Q27.43 14.9 29.11 16.12Q30.79 17.34 31.24 18.26Q31.7 19.17 31.7 20.85Q31.7 22.53 31.4 23.29Q31.09 24.05 29.87 25.73Q28.65 27.41 25.76 30.15Q22.86 32.9 20.72 34.42Q18.59 35.95 12.79 40.98Q7 46.01 7 46.32Q7 46.62 7.91 47.54Q8.83 48.45 9.59 48.76Q10.35 49.06 14.01 49.06Q17.67 49.06 20.11 48.6Q22.55 48.15 33.53 43.88Q44.51 39.61 45.88 39.45Q47.26 39.3 48.48 38.69Q49.7 38.08 45.58 38.08Q41.46 38.08 38.41 38.69Q35.36 39.3 32.01 40.52Q28.65 41.74 26.98 41.44Q25.3 41.13 24.54 40.52Q23.77 39.91 23.47 39.3Q23.16 38.69 23.16 37.78Q23.16 36.86 23.47 36.25Q23.77 35.64 28.2 31.22Q32.62 26.8 33.99 24.36Q35.36 21.92 35.67 20.85Q35.97 19.78 35.82 19.17Q35.67 18.56 34.45 17.34Q33.23 16.12 29.41 13.53Z","二数":"M9.43 9.25Q7 10 7 10.74Q7 11.49 8.12 12.43Q9.24 13.36 15.23 14.3Q21.21 15.23 21.96 16.35Q22.7 17.47 22.7 18.97Q22.7 20.47 18.97 28.32Q15.23 36.17 14.85 37.85Q14.48 39.53 12.98 42.9Q11.49 46.27 11.49 47.76Q11.49 49.26 12.05 49.82Q12.61 50.38 14.1 50.75Q15.6 51.13 18.03 51.13Q20.46 51.13 22.89 50.19Q25.32 49.26 33.73 44.96Q42.15 40.66 44.77 38.04Q47.38 35.42 47.38 35.05Q47.38 34.67 46.82 34.49Q46.26 34.3 34.86 39.16Q23.45 44.02 21.96 44.02Q20.46 44.02 19.71 43.09Q18.97 42.15 18.97 41.4Q18.97 40.66 20.83 36.54Q22.7 32.43 23.27 31.87Q23.83 31.31 25.32 27.38Q26.82 23.46 27.57 22.52Q28.31 21.59 28.69 20.28Q29.06 18.97 29.06 17.1Q29.06 15.23 27.57 13.92Q26.07 12.61 22.14 10.74Q18.22 8.87 15.04 8.69Q11.86 8.5 9.43 9.25Z","1":"M19.29 10.92Q17.35 8.5 14.92 8.5Q12.5 8.5 12.82 12.86Q13.14 17.23 11.53 23.21Q9.91 29.19 8.45 37.11Q7 45.03 7.16 46.81Q7.32 48.59 8.45 49.88Q9.59 51.18 11.85 51.02Q14.11 50.85 14.27 46.81Q14.44 42.77 14.92 41.48Q15.41 40.18 16.05 36.47Q16.7 32.75 18.64 26.77Q20.58 20.79 20.9 17.07Q21.23 13.35 19.29 10.92Z","5":"M19.47 8.61Q19.25 8.5 17.75 8.71Q16.24 8.93 15.81 9.36Q15.38 9.79 14.63 11.29Q13.88 12.8 12.59 16.13Q11.3 19.46 11.3 22.58Q11.3 25.7 11.62 26.99Q11.95 28.28 12.8 30Q13.66 31.72 14.52 32.9Q15.38 34.09 16.78 35.48Q18.18 36.88 20.65 38.49Q23.12 40.11 23.66 40.75Q24.2 41.39 24.31 42.25Q24.41 43.12 23.88 43.98Q23.34 44.84 21.51 46.12Q19.69 47.41 15.49 49.13Q11.3 50.85 10.55 50.64Q9.79 50.42 8.93 49.89Q8.07 49.35 7.64 48.81Q7.21 48.27 7.21 49.78Q7.21 51.28 13.23 51.28Q19.25 51.28 19.36 50.75Q19.47 50.21 20.11 49.56Q20.76 48.92 21.84 48.38Q22.91 47.84 24.2 46.66Q25.49 45.48 26.46 43.65Q27.43 41.83 27.1 41.29Q26.78 40.75 25.38 39.46Q23.98 38.17 22.8 37.52Q21.62 36.88 19.47 34.84Q17.32 32.8 16.57 31.61Q15.81 30.43 15.71 29.57Q15.6 28.71 16.25 27.96Q16.89 27.2 18.39 26.88Q19.9 26.56 24.2 24.95Q28.5 23.34 29.79 23.34Q31.08 23.34 31.4 22.8Q31.72 22.26 31.19 21.83Q30.65 21.4 29.36 21.4Q28.07 21.4 22.59 23.12Q17.11 24.84 16.25 24.62Q15.38 24.41 14.85 23.87Q14.31 23.34 14.2 21.83Q14.09 20.32 15.06 16.99Q16.03 13.66 16.57 12.48Q17.11 11.29 18.4 10Q19.69 8.71 19.47 8.61Z","开":"M14.9 24.07Q13.67 25.19 12.77 26.76Q11.88 28.32 11.88 29.44Q11.88 30.56 13 32.01Q14.11 33.47 15.46 34.25Q16.8 35.03 18.25 35.37Q19.71 35.71 20.49 36.26Q21.27 36.82 21.27 37.61Q21.27 38.39 20.83 39.62Q20.38 40.85 20.27 42.75Q20.16 44.66 20.38 45.1Q20.6 45.55 21.61 46.33Q22.62 47.12 23.4 47.12Q24.18 47.12 24.52 46.89Q24.85 46.67 26.2 43.98Q27.54 41.3 27.54 40.85Q27.54 40.4 28.21 38.73Q28.88 37.05 29.78 35.93Q30.67 34.81 32.68 34.03Q34.7 33.24 36.26 33.02Q37.83 32.8 38.73 32.46Q39.62 32.13 40.63 32.24Q41.63 32.35 42.08 32.91Q42.53 33.47 42.31 37.83Q42.08 42.19 41.52 45.1Q40.96 48.01 40.96 49.47Q40.96 50.92 41.19 51.59Q41.41 52.26 42.08 53.05Q42.75 53.83 43.54 54.05Q44.32 54.28 45.21 54.05Q46.11 53.83 46.45 52.93Q46.78 52.04 46.78 49.69Q46.78 47.34 47.34 42.64Q47.9 37.94 47.9 32.01Q47.9 26.08 45.33 23.62Q42.75 21.16 41.08 20.27Q39.4 19.37 38.39 19.26Q37.38 19.15 36.26 19.6Q35.15 20.04 34.03 21.05Q32.91 22.06 32.46 22.17Q32.01 22.28 31.34 21.72Q30.67 21.16 30.45 20.27Q30.22 19.37 29.89 19.04Q29.55 18.7 28.88 18.7Q28.21 18.7 27.43 19.48Q26.64 20.27 25.41 24.52Q24.18 28.77 23.62 29.44Q23.06 30.11 22.39 30.34Q21.72 30.56 19.93 30.56Q18.14 30.56 17.36 29.89Q16.58 29.22 16.58 28.77Q16.58 28.32 17.58 26.53Q18.59 24.74 18.37 23.62Q18.14 22.5 17.13 22.73Q16.13 22.95 14.9 24.07ZM47.9 7.74Q47.9 7.07 46.89 6.28Q45.89 5.5 41.97 5.84Q38.05 6.17 33.58 6.95Q29.11 7.74 26.08 7.74Q23.06 7.74 21.72 7.07Q20.38 6.39 19.37 6.28Q18.37 6.17 17.92 6.51Q17.47 6.84 17.47 7.4Q17.47 7.96 18.25 9.08Q19.04 10.2 20.83 11.21Q22.62 12.21 26.31 12.32Q30 12.44 31.9 12.32Q33.8 12.21 35.26 11.88Q36.71 11.54 38.17 11.54Q39.62 11.54 43.2 10.53Q46.78 9.53 47.34 8.97Q47.9 8.41 47.9 7.74Z"};

// Cache the pressure profile of each pen stroke, independent of display size.
const inkCache = new Map();
function marker(ch, emphasis = false) {
  if (sampleInk[ch]) return sampleInk[ch];
  const cacheKey = ch + (emphasis ? ":title" : ":body");
  if (inkCache.has(cacheKey)) return inkCache.get(cacheKey);
  const pen = document.createElementNS('http://www.w3.org/2000/svg','path');
  const radius = (/[谢意事陪喜迎静读封贺新直要]/.test(ch) ? 2.05 : /[0-9]|二数/.test(ch) ? 2.52 : 2.3) * (emphasis ? 1.18 : 1);
  const round = n => Math.round(n*10)/10;
  const outline = ink[ch].match(/M[^M]+/g).map((d,j) => {
    pen.setAttribute('d',d);
    const length = pen.getTotalLength();
    const count = Math.max(4,Math.ceil(length/1.45));
    const points = Array.from({length:count+1},(_,k)=>pen.getPointAtLength(length*k/count));
    const sides = [[],[]];
    for (let i=0;i<=count;i++) {
      const t = i/count, pos = length*t;
      const p = points[i], a = points[Math.max(0,i-1)], b = points[Math.min(count,i+1)];
      const angle = Math.atan2(b.y-a.y,b.x-a.x);
      const width = radius * (0.94 + .16*Math.sin(Math.PI*t) + .10*Math.sin(6*t+j*.91) + .032*Math.sin(pos*.27+j)
        - .23*t**5 - .05*Math.cos(angle*2));
      const wobble = .18*Math.sin(pos*.18+j);
      for (let k=0;k<2;k++) {
        const offset = (k ? width : -width) + wobble;
        sides[k].push(round(p.x-Math.sin(angle)*offset)+','+round(p.y+Math.cos(angle)*offset));
      }
    }
    const back = sides[1].reverse();
    return 'M'+sides[0].join('L')+'Q'+endCap(pen,length,1,radius)+' '+back.join('L')+
      'Q'+endCap(pen,0,-1,radius)+' '+sides[0][0]+'Z';
  }).join('');
  function endCap(path,pos,dir,r) {
    const p = path.getPointAtLength(pos), prev = path.getPointAtLength(pos-dir);
    return round(p.x+(p.x-prev.x)*r*1.85)+','+round(p.y+(p.y-prev.y)*r*1.85);
  }
  inkCache.set(cacheKey,outline);
  return outline;
}

function penWidth(ch) {
  if (ch === 'I' || ch === '·' || ch === '.' || ch === ' ') return 25;
  if (ch === '，') return 28;
  if (ch === '1') return 37;
  if (ch === '一') return 58;
  if ('谢意陪封静'.includes(ch)) return 67;
  return /[0-9A-Z]/.test(ch) ? 48 : 63;
}

// A little forward lean and flatter proportions match the squared notebook samples.
const notebook = 'translate(30 30) matrix(1 .015 -.09 .94 0 0) translate(-30 -30)';
function penLabel(value, x, y, size, maxWidth) {
  const letters = Array.from(value);
  const scale = Math.min(size/60,maxWidth / letters.reduce((sum,ch)=>sum+penWidth(ch),0));
  let left = 0;
  const paths = letters.map((ch,i) => {
    const dx = left;
    const glyph = ch === '2' && i>0 && letters[i-2] === '2' ? '二数' : ch;
    left += penWidth(ch);
    if (ch === ' ') return '';
    return ink[ch] ? `<path transform="translate(${dx} ${[1,-2,0,-1][i%4]}) rotate(${[-2,1,-3,2][i%4]} 30 30) ${notebook}" d="${marker(glyph)}"/>` :
      `<text x="${dx}" y="51" font-family="KaiTi,STKaiti,cursive" font-size="55">&#${ch.codePointAt(0)};</text>`;
  }).join('');
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="currentColor" stroke="none">${paths}</g>`;
}

function written(value,size) {
  const width = Array.from(value).reduce((sum,ch)=>sum+penWidth(ch),0);
  return `<svg class="xwr-hand" viewBox="-4 -4 ${width+8} 70" role="img" aria-label="${value}" style="height:${size}px">${penLabel(value,0,0,60,width)}</svg>`;
}

function letterInk() {
  let svg = '';
  // Optical origins in the letter viewBox. Keep consecutive characters on the same baseline.
  function row(words,origins,y,step,start,end) {
    words.forEach((word,i) => {
      const photo = cutouts[word];
      const [top,w,h,weight,trace] = photo || [0,60,60,sampleInk[word] ? 24 : 13,ink[word]];
      const strokes = trace.match(/M[^M]+/g);
      const interval = (end-start)/words.length/strokes.length;
      const id = 'xwrInk'+start+'-'+i;
      const lines = strokes.map((d,j) =>
        `<path d="${d}" pathLength="1" data-at="${start+(i*strokes.length+j)*interval}" data-ms="${interval}"/>`).join('');
      const [x,dy=0,tilt=0,sx=1,sy=1] = origins[i];
      const scale = step/65;
      const shape = photo ? `<image href="${asset('new-year-ink.webp')}" width="245" height="531" y="-${top}"/>`
        : `<path d="${marker(word, y < 60)}" fill="currentColor" stroke="none"/>`;
      svg += `<g transform="translate(${x} ${y+dy}) scale(${scale}) rotate(${tilt} 30 30) scale(${sx} ${sy}) ${photo ? '' : notebook}" fill="none" stroke="white" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round">
        <mask id="${id}" maskUnits="userSpaceOnUse" x="-4" y="-4" width="${w+8}" height="${h+8}">${lines}</mask>
        <g mask="url(#${id})" stroke="none">${shape}</g>
      </g>`;
    });
  }
  row([...'新年快'],[[52,0,-4,1.04,.99],[110,1,-3,.98,1.02],[169,-1,-3,.98,.98]],37,55,340,960);
  row(['乐'],[[221]],32,33,960,1160);
  row([...'呀！'],[[270,2,-3,.93,.99],[319,1,-4,.88]],37,55,1160,1380);
  row(['谢','谢二',...'你们一直以来的陪伴'],[
    [25,.5,-3,1.02,.98],[61,-.6,-1,.98,1],[97,.8,-2,.97,.98],[131,0,-4,.93,.99],[165,-.2,-2,.8,.91],[193,1,-2,.94,.98],
    [226,.3,-3,1,.97],[262,-.8,-2,.95,1],[298,.8,0,.94,.94],[333,-1,-1,.98,1],[369,.6,-3,.99,.97]
  ],151,35,1390,3160);
  row(['2','0','二数','7'],[[26,1,-3,.91,.9],[51,-.3,-2,.98,1],[78,.9,-2,.94,.93],[105,-.6,-2,.99,1]],211,33,3250,4140);
  row(['年二','也','要'],[[133,.4,-1],[169,0,0],[204,-1,-2]],209,35,4140,4820);
  row(['平安'],[[242]],205,20.7,4820,5220);
  row([...'顺事，'],[[306,0,-3],[343,.4,0],[379,-1,1]],209,35,5220,5650);
  row(['万','事二',...'如意哟！'],[[25,0,-3],[59,-1,1],[95,0,-2],[130,-.5,-3],[165,-1,0],[197,-2,2]],267,35,5650,6800);
  row(['小唯'],[[253]],307,35,6960,8320);
  return svg;
}

// Reuse the stationery and the finished ink for a local, high-resolution PNG.
function plum(id) {
  return `<defs>
    <g id="${id}Bloom">
      ${[0,72,144,216,288].map(a => `<path transform="rotate(${a})" fill="currentColor" d="M0 0C-18-7-13-26 0-20C13-26 18-7 0 0"/>`).join('')}
      <circle r="5" fill="#f4bd66"/>
      ${[0,60,120,180,240,300].map(a => `<circle transform="rotate(${a})" cy="-8" r="1.5" fill="#ffe7a9"/>`).join('')}
    </g>
    <g id="${id}Twig">
      <path d="M-5 130Q32 97 51 60L96 34L135 16M46 68L42 31L31 10M91 38L84 10M20 102L76 86L106 65" stroke="#ca914b" stroke-width="2.3" fill="none"/>
      <use href="#${id}Bloom" transform="translate(41 43) scale(.83)"/>
      <use href="#${id}Bloom" transform="translate(79 87) rotate(33) scale(.55)"/>
      <use href="#${id}Bloom" transform="translate(93 34) rotate(15) scale(.45)"/>
      <use href="#${id}Bloom" transform="translate(13 107) scale(.62)"/>
      <path fill="currentColor" d="M80 12Q86 -5 88 14L84 20ZM127 20Q136 3 143 12Q141 21 127 20M102 67Q118 48 117 63Q111 69 102 67"/>
    </g>
  </defs>`;
}

function stationery() {
  return `<svg class="xwr-writing" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 592" role="img" aria-label="豆奶，新年快乐呀！谢谢你们一直以来的陪伴。2027 年也要平安顺事，万事如意哟！小唯" color="#a62229">
    ${plum('xwPage')}
    <defs>
      <radialGradient id="xwCream"><stop stop-color="#fffdfa"/><stop offset="1" stop-color="#fff1d8"/></radialGradient>
      <pattern id="xwFibre" width="13" height="11" patternUnits="userSpaceOnUse">
        <path d="M0 3l3 -1M7 9l2 1" stroke="#b78139" opacity=".12" stroke-width=".6"/>
      </pattern>
    </defs>
    <rect width="480" height="592" fill="url(#xwCream)"/>
    <rect width="480" height="592" fill="url(#xwFibre)"/>
    <g fill="none" stroke="#cb9952">
      <rect x="11" y="11" width="458" height="570" rx="9"/>
      <path d="M36 17H444Q444 36 463 36V556Q444 556 444 575H36Q36 556 17 556V36Q36 36 36 17Z" opacity=".75"/>
      <path d="M152 54H92M343 54H382M52 315H428M52 373H428M52 431H428" opacity=".38"/>
    </g>
    <use href="#xwPageTwig" transform="translate(0 1) scale(.67)" color="#d75444"/>
    <use href="#xwPageTwig" transform="translate(480 592) rotate(180) scale(.72)" color="#cb3a37"/>
    <g transform="translate(290 23) scale(.37)">${zodiacRam()}</g>
    <g color="#965224">
      ${penLabel('2027.01.01',161,43,17,126)}
      ${penLabel('XIAO WEI · 0609',170,535,15,140)}
    </g>
    <g class="xwr-to"></g>
    <g transform="translate(28 116)">
      ${letterInk()}
      ${rabbitMark()}
      <svg x="25" y="345" width="72" height="31" viewBox="0 150 245 105">
        <image href="${asset('new-year-ink.webp')}" width="245" height="531"/>
      </svg>
    </g>
  </svg>`;
}

async function saveLetter(svg) {
  const copy = svg.cloneNode(true);
  copy.querySelectorAll('.xwr-nib').forEach(el => el.remove());
  copy.querySelectorAll('[data-at]').forEach(el => el.removeAttribute('style'));
  const source = new Image();
  source.src = asset('new-year-ink.webp');
  await source.decode();
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = source.naturalWidth;
  canvas.height = source.naturalHeight;
  ctx.drawImage(source,0,0);
  const inkUrl = canvas.toDataURL();
  copy.querySelectorAll('image').forEach(el => el.setAttribute('href',inkUrl));
  canvas.width = 1440;
  canvas.height = 1776;
  copy.setAttribute('width',canvas.width);
  copy.setAttribute('height',canvas.height);
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copy));
  await img.decode();
  ctx.drawImage(img,0,0);
  const blob = await new Promise(resolve => canvas.toBlob(resolve,'image/png'));
  if (!blob) throw Error('PNG');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = '小唯新年贺卡-2027.png';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href),30000);
}

let letterSeen = false;
export function mountLetter(trigger) {
  if (!trigger || typeof HTMLDialogElement === 'undefined') return () => {};
  let mounted = true;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'xiaowei.newYear.2027';
  let dialog, voice, raf, last, elapsed, speaking, strokes, lastMotion, lastPosition;
  let hold = false, account, waitId, boundUid;
  function recipient() {
    const name = dialog.querySelector('input').value.trim() || '豆奶';
    const to = dialog.querySelector('.xwr-greeting strong');
    to.setAttribute('aria-label',name+'，');
    const width = Math.min(680,Array.from(name+'，').reduce((sum,ch)=>sum+penWidth(ch),0));
    to.innerHTML = `<svg aria-hidden="true" class="xwr-hand" viewBox="-4 -4 ${width+8} 70" style="height:29px">${penLabel(name+'，',0,0,60,width)}</svg>`;
    const label = dialog.querySelector('.xwr-to');
    label.innerHTML = penLabel('致 '+name,53,85,27,370);
  }
  function syncMember(state) {
    if (!mounted || !dialog?.open) return;
    clearTimeout(waitId);
    const member = state?.ok !== false && state?.logged_in ? state.member : null;
    const next = member?.id ?? null;
    const uid = String(member?.huya_uid || '').trim().slice(0,24);
    const changed = account !== next || boundUid !== uid;
    if (changed && dialog.classList.contains('reading')) {
      leave();
      dialog.remove();
      return;
    }
    const input = dialog.querySelector('input');
    if (uid || changed) input.value = uid;
    account = next;
    boundUid = uid;
    dialog.querySelector('.xwr-address').hidden = Boolean(uid);
    dialog.querySelector('.xwr-loading').hidden = true;
    dialog.querySelector('.xwr-greeting').hidden = false;
    dialog.querySelector('.xwr-listen').disabled = false;
    dialog.querySelector('.xwr-silent').disabled = false;
    recipient();
  }
  function resolveRecipient() {
    const ui = window.NNMemberUI;
    const state = ui?.getState();
    if (!ui || state?.loaded) { syncMember(state); return; }
    const current = dialog;
    waitId = setTimeout(() => syncMember(ui.getState()),3000);
    const ready = () => {
      if (current === dialog && current.open) syncMember(ui.getState());
    };
    ui.ready().then(ready,ready);
  }
  const onMember = event => syncMember(event.detail);
  function stop() {
    clearTimeout(waitId);
    cancelAnimationFrame(raf);
    speaking = false;
    voice?.pause();
  }
  function leave() {
    stop();
    dialog?.close();
  }
  function tick(now) {
    if (!dialog?.open || document.hidden || !mounted) return;
    if (speaking && !voice.ended) {
      elapsed = Math.max(voice.currentTime * 1000, elapsed);
      if (now-lastMotion > 3500) silent();
      if (voice.currentTime !== lastPosition) {
        lastPosition = voice.currentTime;
        lastMotion = now;
      }
    } else {
      elapsed += Math.max(0, now-last);
    }
    last = now;
    while (strokes.length) {
      const pen = strokes[0];
      const progress = (elapsed-pen.at)/pen.ms;
      if (progress < 0) break;
      pen.path.style.strokeDashoffset = Math.max(0,1-progress);
      if (!pen.trail) {
        const trail = pen.path.cloneNode(false);
        trail.removeAttribute('data-at');
        trail.setAttribute('class','xwr-nib');
        trail.style.strokeDasharray = '0.43 2';
        const group = pen.path.closest('g');
        group.append(trail);
        pen.trail = trail;
      }
      pen.trail.style.strokeDashoffset = .43 - Math.min(1,progress);
      if (progress < 1) break;
      const fade = pen.trail.animate([
        {opacity:1,strokeDashoffset:'-0.57'}, {opacity:0,strokeDashoffset:'-1'}
      ], { duration:180,fill:'forwards' });
      fade.onfinish = () => pen.trail.remove();
      strokes.shift();
    }
    if (elapsed >= 11900) {
      if (!hold) leave();
    }
    else raf = requestAnimationFrame(tick);
  }
  function silent() {
    speaking = false;
    voice.pause();
    dialog.querySelector('small').textContent = '正在静音读信';
  }
  function visibility() {
    cancelAnimationFrame(raf);
    if (!dialog?.open || !dialog.matches('.reading')) return;
    if (document.hidden) { voice.pause(); return; }
    last = lastMotion = performance.now();
    if (speaking && !voice.ended) voice.play().catch(silent);
    raf = requestAnimationFrame(tick);
  }
  function read(aloud) {
    if (dialog.classList.contains('reading')) return;
    recipient();
    dialog.classList.add('reading');
    dialog.querySelector('.xwr-enter').focus({preventScroll:true});
    strokes = reduced.matches ? [] : Array.from(dialog.querySelectorAll('[data-at]'),
      path => ({path,at:Number(path.dataset.at),ms:Number(path.dataset.ms)}));
    elapsed = 0;
    speaking = aloud;
    if (aloud) {
      dialog.querySelector('small').textContent = '小唯 · 新年寄语';
      voice.play().catch(silent);
    } else silent();
    last = lastMotion = performance.now();
    raf = requestAnimationFrame(tick);
  }
  function open() {
    if (!mounted || dialog?.open || document.hidden || document.querySelector('dialog[open]')) return;
    dialog?.remove();
    dialog = document.createElement('dialog');
    dialog.className = 'xwr-letter';
    dialog.setAttribute('aria-label','小唯的新年贺卡');
    dialog.innerHTML = `
      <button class="xwr-enter" type="button">进入主页 ↗</button>
      <div class="xwr-cover">
        <svg class="xwr-plum" viewBox="0 0 440 550" aria-hidden="true">
          ${plum('xwCover')}
          <use href="#xwCoverTwig" color="#ffd196" transform="translate(0 1) scale(.88)"/>
          <use href="#xwCoverTwig" color="#ffbf86" transform="translate(440 550) rotate(180) scale(.8)"/>
          <g fill="#ffdfa0">
            ${[[82,152,7],[355,118,5],[378,206,8],[56,254,4],[78,295,8],[355,313,4],[42,444,5],[124,493,3]].map(([x,y,r])=>`<path transform="translate(${x} ${y}) scale(${r/10})" d="M0-14Q1 0 10 0Q1 1 0 14Q-1 1-10 0Q-1 0 0-14"/>`).join('')}
          </g>
        </svg>
        <div class="xwr-year"><svg width="78" height="76" viewBox="0 0 120 116" aria-hidden="true">${zodiacRam()}</svg><span>${written('2027',44)}${written('喜迎羊年',20)}</span></div>
        <div class="xwr-envelope" aria-hidden="true">
          <svg viewBox="0 0 320 199" fill="none">
            <defs>
              <linearGradient id="xwIvory" x2=".4" y2="1"><stop stop-color="#fffdf4"/><stop offset="1" stop-color="#ffe2ad"/></linearGradient>
              <radialGradient id="xwWax" cx=".35" cy=".25"><stop stop-color="#f76648"/><stop offset=".77" stop-color="#bb1821"/><stop offset="1" stop-color="#880f20"/></radialGradient>
            </defs>
            <rect x="2" y="2" width="316" height="195" rx="7" fill="#eed1a1"/>
            <path d="M2 7L155 111L2 192ZM318 7L167 111L318 192Z" fill="#fff1cf"/>
            <path d="M3 192L146 85Q160 74 174 85L317 192Q317 197 310 197H10Q3 197 3 192" fill="url(#xwIvory)" stroke="#dfb577"/>
            <path d="M2 9Q2 2 10 2H310Q318 2 318 9L174 116Q160 127 146 116Z" fill="url(#xwIvory)" stroke="#d0a260"/>
            <path d="M10 7L160 117L310 7M10 191H310" stroke="#ce994e" stroke-width="1.4"/>
            <circle cx="160" cy="112" r="34" fill="#6a180f" opacity=".2"/>
            <circle cx="160" cy="108" r="34" fill="url(#xwWax)" stroke="#c94226" stroke-width="3"/>
            <circle cx="160" cy="108" r="28" stroke="#ffc471" stroke-width="1.5"/>
            <use href="#xwCoverBloom" transform="translate(160 108)" color="#ffe9ae"/>
            <use href="#xwCoverTwig" transform="translate(4 7) scale(.42)" color="#d05944"/>
            <use href="#xwCoverTwig" transform="translate(317 195) rotate(180) scale(.48)" color="#d05944"/>
          </svg>
        </div>
        <div class="xwr-loading" role="status">正在读取虎牙 ID…</div>
        <div class="xwr-greeting" hidden><strong></strong>${written('你有一封来自小唯的新年贺卡',24)}</div>
        <label class="xwr-address" hidden>虎牙 ID<input maxlength="24" autocomplete="off" spellcheck="false" placeholder="选填，留空写给豆奶"></label>
        <button type="button" class="xwr-listen" disabled>${written('拆开信，听小唯读',19)}</button>
        <button type="button" class="xwr-silent" disabled>${written('静音读信',17)}</button>
      </div>
      <div class="xwr-paper">
        ${stationery()}
        <div class="xwr-paper-bar"><small aria-live="polite"></small><button type="button" class="xwr-save">保存图片 ↓</button></div>
      </div>`;
    document.body.append(dialog);
    voice = new Audio();
    voice.preload = 'none';
    voice.src = asset('new-year-2027.mp3');
    voice.onerror = silent;
    voice.onplaying = () => { if (!speaking || document.hidden) voice.pause(); };
    dialog.querySelector('.xwr-listen').onclick = () => read(true);
    dialog.querySelector('.xwr-silent').onclick = () => read(false);
    dialog.querySelector('.xwr-enter').onclick = leave;
    dialog.onclose = event => {
      if (dialog === event.target) stop();
      event.target.remove();
    };
    dialog.onkeydown = e => e.stopPropagation();
    dialog.ontouchstart = dialog.ontouchend = e => e.stopPropagation();
    hold = false;
    boundUid = '';
    account = null;
    dialog.querySelector('input').oninput = recipient;
    dialog.querySelector('.xwr-save').onclick = async event => {
      hold = true;
      const button = event.currentTarget;
      button.disabled = true;
      try {
        await saveLetter(dialog.querySelector('.xwr-writing'));
        button.textContent = '再次保存 ↓';
      } catch {
        button.textContent = '保存失败，重试';
      } finally { button.disabled = false; }
    };
    dialog.showModal();
    resolveRecipient();
    letterSeen = true;
    try { sessionStorage.setItem(key,'1'); } catch {}
  }
  window.addEventListener('nn-member-change',onMember);
  trigger.addEventListener('click',open);
  document.addEventListener('visibilitychange',visibility);
  try { letterSeen ||= sessionStorage.getItem(key)==='1'; } catch {}
  const initial = !letterSeen && !location.hash.includes('xwrBurrow') ? requestAnimationFrame(open) : 0;
  return () => {
    mounted = false;
    cancelAnimationFrame(initial);
    window.removeEventListener('nn-member-change',onMember);
    trigger.removeEventListener('click',open);
    document.removeEventListener('visibilitychange',visibility);
    if (dialog) {
      dialog.onclose = voice.onplaying = voice.onerror = null;
      leave();
      dialog.remove();
    }
  };
}
