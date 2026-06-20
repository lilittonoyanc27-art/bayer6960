import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  BookOpen,
  Sparkles,
  Volume2,
  Copy,
  Check,
  RotateCcw,
  SkipForward,
  Keyboard,
  Info,
  Calendar,
  AlertCircle,
  TrendingUp,
  Award,
  BookMarked,
  HelpCircle,
  Search,
  CheckCircle,
  XCircle,
  Compass,
  CornerDownRight,
  HelpCircle as QuestionIcon
} from 'lucide-react';

// ==========================================
// 1. DYNAMIC TRANSLATION ENGINES
// ==========================================

export function getSpanishNumberWords(num: number): string {
  if (num === 0) return 'cero';
  if (num === 100000) return 'cien mil';

  const units = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
  const teens = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'];
  const twenties = ['veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
  const tens = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  const hundreds = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

  function convertLessThanThousand(n: number): string {
    if (n === 100) return 'cien';
    
    const parts: string[] = [];
    const hundredDigit = Math.floor(n / 100);
    if (hundredDigit > 0) {
      parts.push(hundreds[hundredDigit]);
    }
    
    const remainder = n % 100;
    if (remainder > 0) {
      if (remainder < 10) {
        parts.push(units[remainder]);
      } else if (remainder < 20) {
        parts.push(teens[remainder - 10]);
      } else if (remainder < 30) {
        parts.push(twenties[remainder - 20]);
      } else {
        const tenDigit = Math.floor(remainder / 10);
        const unitDigit = remainder % 10;
        if (unitDigit === 0) {
          parts.push(tens[tenDigit]);
        } else {
          parts.push(`${tens[tenDigit]} y ${units[unitDigit]}`);
        }
      }
    }
    
    return parts.filter(Boolean).join(' ');
  }

  const thousandPart = Math.floor(num / 1000);
  const remainderPart = num % 1000;
  const resultParts: string[] = [];

  if (thousandPart > 0) {
    if (thousandPart === 1) {
      resultParts.push('mil');
    } else {
      let thousandWords = convertLessThanThousand(thousandPart);
      // Rules for 'un' and 'veintiún' prior to mil
      if (thousandWords.endsWith('veintiuno')) {
        thousandWords = thousandWords.substring(0, thousandWords.length - 8) + 'veintiún';
      } else if (thousandWords.endsWith('uno')) {
        thousandWords = thousandWords.substring(0, thousandWords.length - 3) + 'un';
      }
      resultParts.push(`${thousandWords} mil`);
    }
  }

  if (remainderPart > 0) {
    resultParts.push(convertLessThanThousand(remainderPart));
  }

  return resultParts.join(' ').trim();
}

export function getArmenianNumberWords(num: number): string {
  if (num === 0) return 'զրո';
  if (num === 100000) return 'հարյուր հազար';

  const units = ['', 'մեկ', 'երկու', 'երեք', 'չորս', 'հինգ', 'վեց', 'յոթ', 'ութ', 'ինը'];
  const tens = ['', 'տասը', 'քսան', 'երեսուն', 'քառասուն', 'հիսուն', 'վաթսուն', 'յոթանասուն', 'ութսուն', 'իննսուն'];

  function convertLessThanThousand(n: number): string {
    const parts: string[] = [];
    const hundredDigit = Math.floor(n / 100);
    if (hundredDigit > 0) {
      if (hundredDigit === 1) {
        parts.push('հարյուր');
      } else {
        parts.push(`${units[hundredDigit]} հարյուր`);
      }
    }

    const remainder = n % 100;
    if (remainder > 0) {
      if (remainder < 10) {
        parts.push(units[remainder]);
      } else {
        const tenDigit = Math.floor(remainder / 10);
        const unitDigit = remainder % 10;
        if (unitDigit === 0) {
          parts.push(tens[tenDigit]);
        } else {
          if (tenDigit === 1) {
            parts.push(`տասն${units[unitDigit]}`);
          } else {
            parts.push(`${tens[tenDigit]}${units[unitDigit]}`);
          }
        }
      }
    }

    return parts.filter(Boolean).join(' ');
  }

  const thousandPart = Math.floor(num / 1000);
  const remainderPart = num % 1000;
  const resultParts: string[] = [];

  if (thousandPart > 0) {
    if (thousandPart === 1) {
      resultParts.push('հազար');
    } else {
      const thousandWords = convertLessThanThousand(thousandPart);
      resultParts.push(`${thousandWords} հազար`);
    }
  }

  if (remainderPart > 0) {
    resultParts.push(convertLessThanThousand(remainderPart));
  }

  return resultParts.join(' ');
}

export function getArmenianPhonetic(num: number): string {
  if (num === 0) return 'zro';
  if (num === 100000) return 'haryur hazar';

  const unitsPhonetic = ['', 'mek', 'yerku', 'yerek', 'chors', 'hing', 'vets', 'yot', 'ut', 'iny'];
  const tensPhonetic = ['', 'tasy', 'ksan', 'yeresun', 'karrasun', 'hisun', 'vatsun', 'yotanasun', 'utsun', 'innsun'];

  function convertLessThanThousand(n: number): string {
    const parts: string[] = [];
    const hundredDigit = Math.floor(n / 100);
    if (hundredDigit > 0) {
      if (hundredDigit === 1) {
        parts.push('haryur');
      } else {
        parts.push(`${unitsPhonetic[hundredDigit]} haryur`);
      }
    }

    const remainder = n % 100;
    if (remainder > 0) {
      if (remainder < 10) {
        parts.push(unitsPhonetic[remainder]);
      } else {
        const tenDigit = Math.floor(remainder / 10);
        const unitDigit = remainder % 10;
        if (unitDigit === 0) {
          parts.push(tensPhonetic[tenDigit]);
        } else {
          if (tenDigit === 1) {
            parts.push(`tasn${unitsPhonetic[unitDigit]}`);
          } else {
            parts.push(`${tensPhonetic[tenDigit]}${unitsPhonetic[unitDigit]}`);
          }
        }
      }
    }

    return parts.filter(Boolean).join(' ');
  }

  const thousandPart = Math.floor(num / 1000);
  const remainderPart = num % 1000;
  const resultParts: string[] = [];

  if (thousandPart > 0) {
    if (thousandPart === 1) {
      resultParts.push('hazar');
    } else {
      const thousandWords = convertLessThanThousand(thousandPart);
      resultParts.push(`${thousandWords} hazar`);
    }
  }

  if (remainderPart > 0) {
    resultParts.push(convertLessThanThousand(remainderPart));
  }

  return resultParts.join(' ');
}

// ==========================================
// 2. DETECT APPLIED LANGUAGE RULES
// ==========================================
interface AppRule {
  id: string;
  titleArm: string;
  titleEs: string;
  desc: string;
}

function detectAppliedRules(num: number): AppRule[] {
  const rules: AppRule[] = [];

  if (num === 100) {
    rules.push({
      id: 'cien-exact',
      titleArm: 'Ճիշտ 100',
      titleEs: '100 Exacto',
      desc: 'Իսպաներենում 100 թիվը գրվում է «cien», բայց դառնում է «ciento», եթե դրան հաջորդում են այլ թվեր (101-199):'
    });
  } else if (num > 100 && num < 200) {
    rules.push({
      id: 'ciento-rest',
      titleArm: '101–199 Կանոն',
      titleEs: 'Regla de ciento',
      desc: '101-ից 199 միջակայքում հարյուրը արտասանվում է «ciento...», օրինակ՝ 101 — «ciento uno», 125 — «ciento veinticinco»:'
    });
  }

  const remainder100 = num % 100;
  if (remainder100 >= 31 && remainder100 <= 99) {
    const u = remainder100 % 10;
    if (u > 0) {
      rules.push({
        id: 'y-conjunction',
        titleArm: 'Բաղադրյալ տասնյակներ (իսպաներեն)',
        titleEs: 'Conjunción "y"',
        desc: '31-ից 99 իսպաներեն տասնավորները միանում են շաղկապով՝ «[տասնավոր] + y + [միավոր]»: Օրինակ՝ 35 — «treinta y cinco»: Հայերենում դրանք գրվում են միասին՝ «երեսունհինգ»:'
      });
    }
  }

  const thousandPart = Math.floor(num / 1000);
  if (thousandPart > 0) {
    if (thousandPart === 1) {
      rules.push({
        id: 'mil-one',
        titleArm: 'Մեկ հազար',
        titleEs: 'Mil solo',
        desc: 'Իսպաներենում «1 000»-ը գրվում է ուղղակի «mil»՝ առանց հոդերի կամ «uno» բառի ավելացման («un mil» ասելն անհրաժեշտ չէ):'
      });
    } else {
      const endsWith21 = (thousandPart % 100) === 21;
      const endsWith1 = (thousandPart % 10) === 1 && (thousandPart % 100) !== 11;
      
      if (endsWith21) {
        rules.push({
          id: 'veintiun-mil',
          titleArm: '«veintiún» կանոն',
          titleEs: 'Regla de veintiún',
          desc: 'Հատուկ կանոն հազարներից առաջ. 21 թիվը «mil» բառից առաջ կրճատվում է դառնալով «veintiún» (օրինակ՝ 21 000 — «veintiún mil», այլ ոչ թե «veintiuno mil»):'
        });
      } else if (endsWith1) {
        rules.push({
          id: 'un-mil',
          titleArm: '«un» կանոն (միավոր)',
          titleEs: 'Regla de "un mil"',
          desc: 'Հազարներից առաջ միավորը կրճատվում է դառնալով «un» (օրինակ՝ 31 000 — «treinta y un mil», 51 000 — «cincuenta y un mil»):'
        });
      }
    }
  }

  if (num >= 10 && num <= 99) {
    const t = Math.floor(num / 10);
    const u = num % 10;
    if (t === 1 && u > 0) {
      rules.push({
        id: 'arm-teen-one-word',
        titleArm: 'Տասներկու ձևաչափ',
        titleEs: 'Formato de decenas armenias (11-19)',
        desc: '11-ից 19 բաղադրյալ թվերը հայերենում գրվում են միասին՝ «տասն» հիմքի + միավորի միացմամբ. 12 — «տասներկու» (տասն + երկու):'
      });
    } else if (t > 1 && u > 0) {
      rules.push({
        id: 'arm-decade-concat',
        titleArm: 'Երեսունմեկ ձևաչափ',
        titleEs: 'Sufijos compactos de decenas',
        desc: 'Հայերենում 21-ից 99 բոլոր երկնիշ թվերը գրվում են միասին՝ մեկ բառով. տասնավորներ + միավոր (օրինակ՝ 22 — «քսաներկու», 45 — «քառասունհինգ»):'
      });
    }
  }

  return rules;
}

// ==========================================
// STATIC GAME/LESSON CONTENT
// ==========================================

const TAB_1_TO_30 = [
  { num: 1, arm: 'մեկ', armPh: 'mek', es: 'uno' },
  { num: 2, arm: 'երկու', armPh: 'yerku', es: 'dos' },
  { num: 3, arm: 'երեք', armPh: 'yerek', es: 'tres' },
  { num: 4, arm: 'չորս', armPh: 'chors', es: 'cuatro' },
  { num: 5, arm: 'հինգ', armPh: 'hing', es: 'cinco' },
  { num: 6, arm: 'վեց', armPh: 'vets', es: 'seis' },
  { num: 7, arm: 'յոթ', armPh: 'yot', es: 'siete' },
  { num: 8, arm: 'ութ', armPh: 'ut', es: 'ocho' },
  { num: 9, arm: 'ինը', armPh: 'iny', es: 'nueve' },
  { num: 10, arm: 'տասը', armPh: 'tasy', es: 'diez' },
  { num: 11, arm: 'տասնմեկ', armPh: 'tasnmek', es: 'once' },
  { num: 12, arm: 'տասներկու', armPh: 'tasnyerku', es: 'doce' },
  { num: 13, arm: 'տասներեք', armPh: 'tasnyerek', es: 'trece' },
  { num: 14, arm: 'տասնչորս', armPh: 'tasnchors', es: 'catorce' },
  { num: 15, arm: 'տասնհինգ', armPh: 'tasnhing', es: 'quince' },
  { num: 16, arm: 'տասնվեց', armPh: 'tasnvets', es: 'dieciséis' },
  { num: 17, arm: 'տասնյոթ', armPh: 'tasnyot', es: 'diecisiete' },
  { num: 18, arm: 'տասնութ', armPh: 'tasnut', es: 'dieciocho' },
  { num: 19, arm: 'տասնինը', armPh: 'tasniny', es: 'diecinueve' },
  { num: 20, arm: 'քսան', armPh: 'ksan', es: 'veinte' },
  { num: 21, arm: 'քսանմեկ', armPh: 'ksanmek', es: 'veintiuno' },
  { num: 22, arm: 'քսաներկու', armPh: 'ksanyerku', es: 'veintidós' },
  { num: 23, arm: 'քսաներեք', armPh: 'ksanyerek', es: 'veintitrés' },
  { num: 24, arm: 'քսանչորս', armPh: 'ksanchors', es: 'veinticuatro' },
  { num: 25, arm: 'քսանհինգ', armPh: 'ksanhing', es: 'veinticinco' },
  { num: 26, arm: 'քսանվեց', armPh: 'ksanvets', es: 'veintiséis' },
  { num: 27, arm: 'քսանյոթ', armPh: 'ksanyot', es: 'veintisiete' },
  { num: 28, arm: 'քսանութ', armPh: 'ksanut', es: 'veintiocho' },
  { num: 29, arm: 'քսանինը', armPh: 'ksaniny', es: 'veintinueve' },
  { num: 30, arm: 'երեսուն', armPh: 'yeresun', es: 'treinta' },
];

const TAB_TENS = [
  { num: 40, arm: 'քառասուն', armPh: 'karrasun', es: 'cuarenta' },
  { num: 50, arm: 'հիսուն', armPh: 'hisun', es: 'cincuenta' },
  { num: 60, arm: 'վաթսուն', armPh: 'vatsun', es: 'sesenta' },
  { num: 70, arm: 'յոթանասուն', armPh: 'yotanasun', es: 'setenta' },
  { num: 80, arm: 'ութսուն', armPh: 'utsun', es: 'ochenta' },
  { num: 90, arm: 'իննսուն', armPh: 'innsun', es: 'noventa' },
  { num: 100, arm: 'հարյուր', armPh: 'haryur', es: 'cien' },
];

const TAB_HUNDREDS = [
  { num: 100, arm: 'հարյուր', armPh: 'haryur', es: 'cien / ciento' },
  { num: 101, arm: 'հարյուր մեկ', armPh: 'haryur mek', es: 'ciento uno' },
  { num: 110, arm: 'հարյուր տասը', armPh: 'haryur tasy', es: 'ciento diez' },
  { num: 125, arm: 'հարյուր քսանհինգ', armPh: 'haryur ksanhing', es: 'ciento veinticinco' },
  { num: 200, arm: 'երկու հարյուր', armPh: 'yerku haryur', es: 'doscientos' },
  { num: 300, arm: 'երեք հարյուր', armPh: 'yerek haryur', es: 'trescientos' },
  { num: 400, arm: 'չորս հարյուր', armPh: 'chors haryur', es: 'cuatrocientos' },
  { num: 500, arm: 'հինգ հարյուր', armPh: 'hing haryur', es: 'quinientos' },
  { num: 600, arm: 'վեց հարյուր', armPh: 'vets haryur', es: 'seiscientos' },
  { num: 700, arm: 'յոթ հարյուր', armPh: 'yot haryur', es: 'setecientos' },
  { num: 800, arm: 'ութ հարյուր', armPh: 'ut haryur', es: 'ochocientos' },
  { num: 900, arm: 'ինը հարյուր', armPh: 'iny haryur', es: 'novecientos' },
];

const TAB_THOUSANDS = [
  { num: 1000, arm: 'հազար', armPh: 'hazar', es: 'mil' },
  { num: 1001, arm: 'հազար մեկ', armPh: 'hazar mek', es: 'mil uno' },
  { num: 1010, arm: 'հազար տասը', armPh: 'hazar tasy', es: 'mil diez' },
  { num: 1100, arm: 'հազար հարյուր', armPh: 'hazar haryur', es: 'mil cien' },
  { num: 1250, arm: 'հազար երկու հարյուր հիսուն', armPh: 'hazar yerku haryur hisun', es: 'mil doscientos cincuenta' },
  { num: 2000, arm: 'երկու հազար', armPh: 'yerku hazar', es: 'dos mil' },
  { num: 3000, arm: 'երեք հազար', armPh: 'yerek hazar', es: 'tres mil' },
  { num: 5000, arm: 'հինգ հազար', armPh: 'hing hazar', es: 'cinco mil' },
  { num: 10000, arm: 'տասը հազար', armPh: 'tasy hazar', es: 'diez mil' },
  { num: 11000, arm: 'տասնմեկ հազար', armPh: 'tasnmek hazar', es: 'once mil' },
  { num: 20000, arm: 'քսան հազար', armPh: 'ksan hazar', es: 'veinte mil' },
  { num: 21000, arm: 'քսանմեկ հազար', armPh: 'ksanmek hazar', es: 'veintiún mil' },
  { num: 30000, arm: 'երեսուն հազար', armPh: 'yeresun hazar', es: 'treinta mil' },
  { num: 50000, arm: 'հիսուն հազար', armPh: 'hisun hazar', es: 'cincuenta mil' },
  { num: 99000, arm: 'իննսունինը հազար', armPh: 'innsuniny hazar', es: 'noventa y nueve mil' },
  { num: 100000, arm: 'հարյուր հազար', armPh: 'haryur hazar', es: 'cien mil' },
];

const PRESETS = [
  21, 101, 125, 1000, 1120, 12345, 21000, 25600, 48912, 76430, 99999, 100000
];

// Sound triggers (Synthesized web beats)
const playSound = (type: 'success' | 'fail' | 'bonus') => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    if (type === 'success') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === 'fail') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, ctx.currentTime); // A3
      osc.frequency.setValueAtTime(138.6, ctx.currentTime + 0.12); // C#3 / Bass
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } else if (type === 'bonus') {
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25]; // C E G C E
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.06);
        gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + idx * 0.06 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.06);
        osc.stop(ctx.currentTime + idx * 0.06 + 0.2);
      });
    }
  } catch (e) {
    // Web audio blocked by browser policy until user click, ignore safely
  }
};

const speakSpanish = (text: string) => {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    const voices = window.speechSynthesis.getVoices();
    const esVoice = voices.find(v => v.lang.startsWith('es'));
    if (esVoice) utterance.voice = esVoice;
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn(e);
  }
};

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<'explorer' | 'lessons' | 'game'>('explorer');

  // ------------------------------------------
  // STATE: DYNAMIC NUM EXPLORER
  // ------------------------------------------
  const [explorerVal, setExplorerVal] = useState<number>(21);
  const [copiedType, setCopiedType] = useState<'arm' | 'es' | 'num' | null>(null);

  // ------------------------------------------
  // STATE: THEORY SEARCH
  // ------------------------------------------
  const [theoryQuery, setTheoryQuery] = useState('');

  // ------------------------------------------
  // STATE: INTERACTIVE GAME BOARD (Guess the Number)
  // ------------------------------------------
  const [gameDifficulty, setGameDifficulty] = useState<30 | 100 | 1000 | 10000 | 100000>(100000); // Locked to 100K by default
  const [gameFormat, setGameFormat] = useState<'mc' | 'write' | 'flashcard'>('flashcard'); // 'flashcard' is the default
  const [gameMode, setGameMode] = useState<'numToEs' | 'numToArm' | 'armToEs' | 'esToArm'>('numToEs');
  
  const [gameQuestNum, setGameQuestNum] = useState<number>(0);
  const [gameOptions, setGameOptions] = useState<string[]>([]);
  const [correctAnswerStr, setCorrectAnswerStr] = useState<string>('');
  const [gameAnswered, setGameAnswered] = useState<boolean>(false);
  const [gameState, setGameState] = useState<'playing' | 'answered'>('playing');
  const [userSelectedAnswer, setUserSelectedAnswer] = useState<string>('');
  const [userTypedAnswer, setUserTypedAnswer] = useState<string>('');
  const [answerIsCorrect, setAnswerIsCorrect] = useState<boolean>(false);

  // Gamified 100-rounds Session States
  const [gameCardFlipped, setGameCardFlipped] = useState<boolean>(false);
  const [gameRoundIndex, setGameRoundIndex] = useState<number>(1);
  const [correctCountInSession, setCorrectCountInSession] = useState<number>(0);
  const [gameSessionCompleted, setGameSessionCompleted] = useState<boolean>(false);

  // Statistics
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(() => {
    return parseInt(localStorage.getItem('num_max_streak') || '0', 10);
  });
  const [historyLog, setHistoryLog] = useState<Array<{
    id: number;
    num: number;
    question: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    mode: string;
  }>>([]);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Convert for dynamic exploration
  const activeArmWords = useMemo(() => getArmenianNumberWords(explorerVal), [explorerVal]);
  const activeArmPhonetic = useMemo(() => getArmenianPhonetic(explorerVal), [explorerVal]);
  const activeEsWords = useMemo(() => getSpanishNumberWords(explorerVal), [explorerVal]);
  const activeAppliedRules = useMemo(() => detectAppliedRules(explorerVal), [explorerVal]);

  // Copy handler
  const handleCopy = (text: string, type: 'arm' | 'es' | 'num') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    triggerToast(`Պատճենված է՝ "${text}"`);
    setTimeout(() => setCopiedType(null), 1500);
  };

  // ------------------------------------------
  // GAME LOGIC: NEXT QUESTION GENERATION
  // ------------------------------------------
  const generateNewQuestion = () => {
    setGameAnswered(false);
    setGameState('playing');
    setUserSelectedAnswer('');
    setUserTypedAnswer('');
    setGameCardFlipped(false);
    
    // Pick a number strictly in 1-100,000 as requested: "տարածքը միայն 1-100000"
    const min = 1;
    const max = 100000;
    const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    setGameQuestNum(randomNum);

    // Formulate correct answers
    let correctStr = '';
    if (gameMode === 'numToEs') {
      correctStr = getSpanishNumberWords(randomNum);
    } else if (gameMode === 'numToArm') {
      correctStr = getArmenianNumberWords(randomNum);
    } else if (gameMode === 'armToEs') {
      correctStr = getSpanishNumberWords(randomNum);
    } else if (gameMode === 'esToArm') {
      correctStr = getArmenianNumberWords(randomNum);
    }
    setCorrectAnswerStr(correctStr);

    // Distractor Generation for Multiple Choice
    if (gameFormat === 'mc') {
      const distractors = new Set<string>();
      
      // Seed similar values
      const offsets = [-1, 1, -10, 10, -5, 5, -100, 100];
      offsets.forEach(offset => {
        const val = randomNum + offset;
        if (val >= min && val <= max && val !== randomNum) {
          if (gameMode === 'numToEs' || gameMode === 'armToEs') {
            distractors.add(getSpanishNumberWords(val));
          } else {
            distractors.add(getArmenianNumberWords(val));
          }
        }
      });

      // Add random numbers if not enough
      let attempts = 0;
      while (distractors.size < 3 && attempts < 100) {
        attempts++;
        const val = Math.floor(Math.random() * (max - min + 1)) + min;
        if (val !== randomNum) {
          if (gameMode === 'numToEs' || gameMode === 'armToEs') {
            distractors.add(getSpanishNumberWords(val));
          } else {
            distractors.add(getArmenianNumberWords(val));
          }
        }
      }

      // Final options array
      const optionsArr = Array.from(distractors).slice(0, 3);
      optionsArr.push(correctStr);
      
      // Shuffle
      optionsArr.sort(() => Math.random() - 0.5);
      setGameOptions(optionsArr);
    }
  };

  // Submit Answer
  const handleCheckAnswer = (selectedOrEntered: string) => {
    if (gameAnswered) return;

    const formattedGuess = selectedOrEntered.trim().toLowerCase().replace(/\s+/g, ' ');
    const formattedCorrect = correctAnswerStr.trim().toLowerCase().replace(/\s+/g, ' ');
    const isCorrect = formattedGuess === formattedCorrect;

    setAnswerIsCorrect(isCorrect);
    setGameAnswered(true);
    setGameState('answered');

    if (isCorrect) {
      playSound('success');
      const newStreak = streak + 1;
      setStreak(newStreak);
      setScore(prev => prev + (gameFormat === 'write' ? 15 : 10) + Math.floor(newStreak / 5) * 5);
      setCorrectCountInSession(prev => prev + 1);
      
      if (newStreak > maxStreak) {
        setMaxStreak(newStreak);
        localStorage.setItem('num_max_streak', newStreak.toString());
        if (newStreak % 5 === 0) playSound('bonus');
      }
    } else {
      playSound('fail');
      setStreak(0);
    }

    // Add To Log
    const logItem = {
      id: Date.now(),
      num: gameQuestNum,
      question: getQuestionLabel(),
      userAnswer: selectedOrEntered || '(Դատարկ)',
      correctAnswer: correctAnswerStr,
      isCorrect,
      mode: gameMode
    };
    setHistoryLog(prev => [logItem, ...prev].slice(0, 20));
  };

  // Question representation based on mode
  const getQuestionLabel = () => {
    if (gameMode === 'numToEs' || gameMode === 'numToArm') {
      return `Թարգմանիր կամ բացատրիր՝ ${gameQuestNum.toLocaleString()}`;
    }
    if (gameMode === 'armToEs') {
      return `${getArmenianNumberWords(gameQuestNum)} (${getArmenianPhonetic(gameQuestNum)})`;
    }
    if (gameMode === 'esToArm') {
      return getSpanishNumberWords(gameQuestNum);
    }
    return '';
  };

  // Reset Stats
  const handleResetStats = () => {
    setScore(0);
    setStreak(0);
    setHistoryLog([]);
    setGameRoundIndex(1);
    setCorrectCountInSession(0);
    setGameSessionCompleted(false);
    triggerToast('Վիճակագրությունը և սեսիան զրոյացված են:');
    generateNewQuestion();
  };

  const handleNextQuestion = () => {
    if (gameRoundIndex >= 100) {
      setGameSessionCompleted(true);
    } else {
      setGameRoundIndex(prev => prev + 1);
      generateNewQuestion();
    }
  };

  // Trigger first question
  useEffect(() => {
    generateNewQuestion();
  }, [gameDifficulty, gameFormat, gameMode]);

  // Accent Helpers for text challenge
  const SPANISH_ACCENT_KEYS = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü'];

  // Filter lists for Theory Tab
  const filterList = <T extends { num: number, arm: string, armPh: string, es: string }>(list: T[]) => {
    if (!theoryQuery) return list;
    const query = theoryQuery.toLowerCase();
    return list.filter(item => 
      item.num.toString().includes(query) ||
      item.arm.toLowerCase().includes(query) ||
      item.armPh.toLowerCase().includes(query) ||
      item.es.toLowerCase().includes(query)
    );
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans tracking-tight pb-16">
      
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 font-bold px-5 py-3 rounded-full shadow-2xl z-50 flex items-center justify-center gap-2 border border-amber-400"
          >
            <Sparkles className="w-4 h-4" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Visual */}
      <header className="py-8 bg-[#111111]/90 backdrop-blur-md border border-[#222222] shadow-2xl rounded-3xl mt-6 max-w-5xl mx-auto px-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 -translate-y-12 translate-x-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-tr from-accent to-accent/80 rounded-2xl shadow-lg shadow-accent/20 text-white">
              <Compass className="w-8 h-8 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold font-mono tracking-widest uppercase bg-teal-500/10 text-teal-400 px-2 py-0.5 rounded border border-teal-500/25">Armenio — Español</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white mt-1 tracking-tight">Արտասանություն և Թվեր</h1>
              <p className="text-slate-400 text-base mt-1 font-medium">Ինտերակտիվ կոնստրուկտոր և խաղ-մարզիչ 1-ից մինչև 100 000 թվերի համար</p>
            </div>
          </div>

          {/* Quick stats in header */}
          <div className="flex items-center gap-4 bg-black/40 border border-[#222222] p-3 rounded-2xl shadow-inner divide-x divide-[#222222]">
            <div className="px-3 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-accent" />
              <div>
                <p className="text-[11px] text-slate-550 font-mono uppercase tracking-wider">Հաշիվ</p>
                <p className="text-lg font-bold text-[#F5F5F0] font-mono">{score}</p>
              </div>
            </div>
            <div className="px-3 flex items-center gap-2">
              <div className="relative">
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
                </span>
                <span className="text-xl">🔥</span>
              </div>
              <div>
                <p className="text-[11px] text-slate-550 font-mono uppercase tracking-wider">Անընդմեջ</p>
                <p className="text-lg font-bold text-accent font-mono">{streak}</p>
              </div>
            </div>
            <div className="px-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-teal-400" />
              <div>
                <p className="text-[11px] text-slate-550 font-mono uppercase tracking-wider">Լավագույն շարք</p>
                <p className="text-lg font-bold text-teal-400 font-mono">{maxStreak}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 mt-8">

        {/* Tab Selection */}
        <div className="flex bg-[#111111] p-1.5 rounded-2xl gap-2 mb-8 border border-[#222222]">
          <button
            onClick={() => setActiveTab('explorer')}
            id="tab-explorer-btn"
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl text-base font-bold transition-all duration-250 cursor-pointer ${
              activeTab === 'explorer'
                ? 'bg-accent text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Թվերի Կոնստրուկտոր</span>
          </button>
          
          <button
            onClick={() => setActiveTab('lessons')}
            id="tab-lessons-btn"
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl text-base font-bold transition-all duration-250 cursor-pointer ${
              activeTab === 'lessons'
                ? 'bg-accent text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Տեղեկատու և Տեսություն</span>
          </button>

          <button
            onClick={() => setActiveTab('game')}
            id="tab-game-btn"
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl text-base font-bold transition-all duration-250 cursor-pointer ${
              activeTab === 'game'
                ? 'bg-accent text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Գուշակիր թիվը</span>
          </button>
        </div>

        {/* ========================================================= */}
        {/* VIEW 1: DYNAMIC EXPLORER                                  */}
        {/* ========================================================= */}
        {activeTab === 'explorer' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
            id="view-explorer"
          >
            {/* Top Explanation Banner */}
            <div className="bg-[#111111] p-6 rounded-3xl border border-[#222222] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-accent">Մուտքագրեք թիվ կամ ընտրեք սահիկից</h3>
                <p className="text-slate-200 text-base max-w-xl">
                  Գեներատորը ակնթարթորեն կթարգմանի ցանկացած թիվ մինչև 100 000 հայերեն և իսպաներեն, կվերլուծի կանոնները և կհուշի ճիշտ արտասանությունը:
                </p>
              </div>

              {/* Presets Quick Click */}
              <div className="w-full md:w-auto flex flex-wrap gap-2 items-center">
                <span className="text-sm font-mono text-slate-400 font-semibold">Արագ օրինակներ:</span>
                <div className="flex flex-wrap gap-1.5">
                  {PRESETS.map(preset => (
                    <button
                      key={preset}
                      onClick={() => setExplorerVal(preset)}
                      className="px-3.5 py-1.5 bg-[#1a1a1a] hover:bg-accent text-slate-200 hover:text-white rounded-lg text-sm font-mono border border-[#2b2b2b] hover:border-accent font-semibold transition duration-150 cursor-pointer"
                    >
                      {preset.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Interactive Board */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column Controls */}
              <div className="lg:col-span-4 bg-[#111111] p-6 rounded-3xl border border-[#222222] flex flex-col justify-between gap-6">
                
                {/* Number Input and Randomizers */}
                <div className="space-y-4">
                  <label className="block text-sm font-bold font-mono tracking-wider text-slate-300 uppercase">
                    Թվի ընտրություն (1 - 100 000)
                  </label>
                  
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="1"
                      max="100000"
                      value={explorerVal || ''}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        if (!isNaN(val)) {
                          setExplorerVal(Math.min(100000, Math.max(1, val)));
                        } else {
                          setExplorerVal(1);
                        }
                      }}
                      className="flex-1 bg-black border border-[#222222] rounded-2xl px-4 py-3.5 font-mono font-black text-3xl text-center text-accent focus:outline-none focus:border-accent-500"
                    />
                    
                    <button
                      onClick={() => setExplorerVal(Math.floor(Math.random() * 100000) + 1)}
                      className="px-5 bg-accent text-white rounded-2xl font-bold hover:bg-accent/90 active:scale-95 transition flex items-center justify-center col-span-1 shadow-lg shadow-accent/20 cursor-pointer"
                      title="Պատահական թիվ"
                    >
                      <Sparkles className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Range Slider */}
                  <div className="pt-4 space-y-2">
                    <div className="flex justify-between text-sm font-mono text-slate-400">
                      <span>1</span>
                      <span>50 000</span>
                      <span>100 000</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="100000"
                      value={explorerVal}
                      onChange={(e) => setExplorerVal(parseInt(e.target.value, 10))}
                      className="w-full h-2 bg-black rounded-lg appearance-none cursor-pointer accent-accent"
                    />
                  </div>
                </div>

                {/* Direct quick range jump buttons */}
                <div className="space-y-2 pt-4 border-t border-[#222222]">
                  <span className="text-sm font-bold font-mono text-slate-300 uppercase block mb-2">Միջակայքեր:</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setExplorerVal(Math.floor(Math.random() * 30) + 1)}
                      className="py-3 px-3 bg-black hover:bg-[#1a1a1a] text-slate-200 border border-[#222222] rounded-xl text-[13px] font-bold text-left flex justify-between items-center cursor-pointer transition animate-none"
                    >
                      <span>1 — 30</span>
                      <span className="text-[11px] font-mono opacity-50 font-medium">30</span>
                    </button>
                    <button
                      onClick={() => setExplorerVal(Math.floor(Math.random() * 70) + 31)}
                      className="py-3 px-3 bg-black hover:bg-[#1a1a1a] text-slate-200 border border-[#222222] rounded-xl text-[13px] font-bold text-left flex justify-between items-center cursor-pointer transition animate-none"
                    >
                      <span>31 — 100</span>
                      <span className="text-[11px] font-mono opacity-50 font-medium">100</span>
                    </button>
                    <button
                      onClick={() => setExplorerVal(Math.floor(Math.random() * 900) + 101)}
                      className="py-3 px-3 bg-black hover:bg-[#1a1a1a] text-slate-200 border border-[#222222] rounded-xl text-[13px] font-bold text-left flex justify-between items-center cursor-pointer transition animate-none"
                    >
                      <span>101 — 1 000</span>
                      <span className="text-[11px] font-mono opacity-50 font-medium">1000</span>
                    </button>
                    <button
                      onClick={() => setExplorerVal(Math.floor(Math.random() * 99000) + 1001)}
                      className="py-3 px-3 bg-[#111111] hover:bg-[#1a1a1a] text-slate-200 border border-[#222222] rounded-xl text-[13px] font-bold text-left flex justify-between items-center cursor-pointer transition animate-none"
                    >
                      <span>1 001 — 100K</span>
                      <span className="text-[11px] font-mono opacity-50 font-medium">100K</span>
                    </button>
                  </div>
                </div>

                {/* Progress Visual */}
                <div className="bg-black p-4 rounded-2xl border border-[#222222] text-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 h-1 bg-accent" style={{ width: `${(explorerVal/100000)*100}%` }} />
                  <p className="text-sm text-slate-400 font-mono font-bold">ԼՐԱՑՄԱՆ ՄԱԿԱՐԴԱԿ</p>
                  <p className="text-2xl font-black text-[#F5F5F0] mt-1.5 font-mono">
                    {((explorerVal / 100000) * 100).toFixed(2)} %
                  </p>
                  <span className="text-[11px] text-slate-400 block font-mono">առավելագույն թվից (100 000)</span>
                </div>

              </div>

              {/* Right Column Translations Card */}
              <div className="lg:col-span-8 flex flex-col gap-6">

                {/* Dynamic Screen card */}
                <div className="bg-[#111111] p-8 rounded-3xl border border-[#222222] flex flex-col justify-between shadow-2xl relative overflow-hidden min-h-[300px]">
                  
                  {/* Top corner watermark */}
                  <div className="absolute right-6 top-6 text-white/5 text-6xl font-extrabold select-none font-mono">
                    #{explorerVal.toLocaleString()}
                  </div>

                  <div className="space-y-6 z-10">
                    
                    {/* Armenian Output block */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold font-mono text-teal-400 bg-teal-500/10 px-3 py-1 rounded">ՀԱՅԵՐԵՆ</span>
                        <div className="text-[11px] text-slate-400 font-mono">Տառային գրելաձևը</div>
                      </div>
                      <div className="text-4xl md:text-5xl font-extrabold text-white tracking-wide font-sans py-2 leading-relaxed">
                        {activeArmWords}
                      </div>
                      
                      {/* Transliteration and speak block */}
                      <div className="flex flex-wrap items-center gap-2 text-slate-300 text-base italic font-mono mt-2">
                        <span>Տառադարձություն:</span>
                        <span className="text-accent font-bold bg-black px-3 py-1 rounded border border-[#222222] text-md">
                          {activeArmPhonetic}
                        </span>
                        <button
                          onClick={() => handleCopy(activeArmWords, 'arm')}
                          className="p-1.5 hover:text-accent hover:bg-black rounded transition cursor-pointer"
                          title="Պատճենել հայերեն տեքստը"
                        >
                          {copiedType === 'arm' ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <hr className="border-[#222222]" />

                    {/* Spanish Output block */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold font-mono text-accent bg-accent/10 border border-accent/20 px-3 py-1 rounded">ԻՍՊԱՆԵՐԵՆ (ESPAÑOL)</span>
                        <div className="text-[11px] text-slate-400 font-mono">Պաշտոնական իսպաներեն գրելաձևը</div>
                      </div>
                      <div className="text-4xl md:text-5xl font-extrabold text-accent py-2 leading-relaxed">
                        {activeEsWords}
                      </div>

                      {/* Interactive speak/copy elements */}
                      <div className="flex items-center gap-3 pt-2">
                        <button
                          onClick={() => speakSpanish(activeEsWords)}
                          className="flex items-center gap-2 px-5 py-2.5 bg-black hover:bg-accent hover:text-white text-slate-200 rounded-xl text-sm font-bold font-mono border border-[#222222] hover:border-accent shadow transition-all duration-150 active:scale-95 cursor-pointer animate-none"
                        >
                          <Volume2 className="w-5 h-5 text-accent group-hover:text-white" />
                          <span>Լսել</span>
                        </button>

                        <button
                          onClick={() => handleCopy(activeEsWords, 'es')}
                          className="p-3 text-slate-300 hover:text-teal-400 hover:bg-black rounded-xl border border-[#222222] transition cursor-pointer"
                          title="Պատճենել իսպաներեն տեքստը"
                        >
                          {copiedType === 'es' ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                  </div>

                </div>

                {/* Applied rules alert box */}
                <div className="bg-[#111111] p-6 rounded-3xl border border-[#222222] space-y-4">
                  <div className="flex items-center gap-2">
                    <Info className="w-5 h-5 text-accent" />
                    <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider">Կանոնների քերականական վերլուծություն</h4>
                  </div>

                  {activeAppliedRules.length === 0 ? (
                    <p className="text-slate-400 text-sm italic">
                      Այս թվի համար հատուկ սահմանափակումներ չկան: Այն կազմվում է տասնավորների և միավորների ստանդարտ միացմամբ:
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeAppliedRules.map((rule) => (
                        <div key={rule.id} className="bg-black p-4 rounded-2xl border border-[#222222] relative animate-none">
                          <span className="absolute -top-1 right-3 text-[9px] font-mono tracking-widest text-slate-500 bg-[#111111] px-1 py-0.2 rounded border border-[#222222]">ԱԿՏԻՎ</span>
                          <div className="flex gap-2 items-start">
                            <CornerDownRight className="w-4 h-4 text-teal-400 mt-1 flex-shrink-0" />
                            <div className="space-y-1">
                              <h5 className="font-semibold text-slate-200 text-xs">
                                {rule.titleEs} ({rule.titleArm})
                              </h5>
                              <p className="text-[11px] text-slate-300 leading-relaxed">
                                {rule.desc}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

            </div>
          </motion.div>
        )}

        {/* ========================================================= */}
        {/* VIEW 2: REFERENCE TABLES & LESSONS                       */}
        {/* ========================================================= */}
        {activeTab === 'lessons' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
            id="view-lessons"
          >
            {/* Search filter banner */}
            <div className="bg-[#111111] p-6 rounded-3xl border border-[#222222] space-y-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-accent">Արագ որոնում տեղեկատուում</h3>
                  <p className="text-slate-300 text-sm">Փնտրեք բառեր հայերենով կամ իսպաներենով, ինչպես նաև թվեր ստորև ներկայացված աղյուսակներում:</p>
                </div>
                
                <div className="relative w-full md:w-96">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Search className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="Օրինակ՝ veinte, հարյուր, 21..."
                    value={theoryQuery}
                    onChange={(e) => setTheoryQuery(e.target.value)}
                    className="w-full bg-black border border-[#222222] rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium text-slate-200 focus:outline-none focus:border-accent transition"
                  />
                  {theoryQuery && (
                    <button
                      onClick={() => setTheoryQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-300 font-mono py-1 px-1.5 hover:bg-black rounded"
                    >
                      Մաքրել
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Grid of Dictionary/Lessons */}
            <div className="space-y-12">

              {/* SECTION 1: 1 - 30 */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#222222] pb-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1 px-2.5 bg-accent text-white rounded font-mono font-bold text-xs uppercase">Մաս 1</span>
                    <h3 className="text-xl font-bold text-white">Թվեր 1 — 30</h3>
                  </div>
                  <span className="text-slate-500 text-xs font-mono">30 գրառում</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filterList(TAB_1_TO_30).length === 0 ? (
                    <div className="col-span-full py-6 text-center text-slate-500 text-sm font-mono">Համընկնումներ չեն գտնվել...</div>
                  ) : (
                    filterList(TAB_1_TO_30).map((row) => (
                      <div
                        key={row.num}
                        onClick={() => speakSpanish(row.es)}
                        className="bg-[#111111] p-4 rounded-xl border border-[#222222] hover:border-accent hover:bg-[#111111]/85 transition cursor-pointer flex justify-between items-center group shadow"
                      >
                        <div className="flex items-center gap-3">
                          <span className="bg-black p-1 w-10 text-center font-mono font-black text-sm text-accent rounded-lg border border-[#222222]">
                            {row.num}
                          </span>
                          <div>
                            <p className="text-white text-base font-bold tracking-wide">{row.arm}</p>
                            <p className="text-[11px] text-slate-300 font-mono italic">[{row.armPh}]</p>
                          </div>
                        </div>

                        <div className="text-right flex items-center gap-2">
                          <div className="space-y-0.5">
                            <p className="text-accent font-black text-lg tracking-wide group-hover:text-accent/90 transition">{row.es}</p>
                            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest flex items-center justify-end gap-1 font-bold">
                              <span>Pronunciar</span>
                              <Volume2 className="w-3 h-3 text-accent" />
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* SECTION 2: Tens & Rule 31-99 */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#222222] pb-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1 px-2.5 bg-accent text-white rounded font-mono font-bold text-xs uppercase">Մաս 2</span>
                    <h3 className="text-xl font-bold text-white">Տասնյակներ</h3>
                  </div>
                </div>

                {/* Formula box */}
                <div className="bg-accent/5 border border-accent/20 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
                  <div className="space-y-1">
                    <h4 className="text-accent font-bold text-sm">Միացման բանաձևը 31-ից 99-ի համար (իսպաներեն)՝</h4>
                    <p className="font-mono text-xs text-slate-300 bg-black/60 border border-[#222222] p-2.5 rounded-xl">
                      [Տասնավոր՝ treinta/cuarenta...] + <span className="text-accent font-bold">y</span> + [Միավոր՝ uno/dos/tres...]
                    </p>
                  </div>
                  <div className="p-3 bg-black border border-[#222222] rounded-xl space-y-1 w-full md:w-auto">
                    <p className="text-[11px] text-slate-400 font-mono uppercase">Օրինակ՝ 31</p>
                    <p className="text-xs text-accent font-bold font-mono">treinta y uno</p>
                    <p className="text-[10px] text-teal-400 font-bold">երեսունմեկ (միասին!)</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filterList(TAB_TENS).length === 0 ? (
                    <div className="col-span-full py-6 text-center text-slate-500 text-sm">Ոչինչ չի գտնվել...</div>
                  ) : (
                    filterList(TAB_TENS).map((row) => (
                      <div
                        key={row.num}
                        onClick={() => speakSpanish(row.es)}
                        className="bg-[#111111] p-4 rounded-xl border border-[#222222] hover:border-accent hover:bg-[#111111]/85 transition cursor-pointer flex justify-between items-center group shadow"
                      >
                        <div className="flex items-center gap-3">
                          <span className="bg-black p-1 w-10 text-center font-mono font-black text-sm text-accent rounded-lg border border-[#222222]">
                            {row.num}
                          </span>
                          <div>
                            <p className="text-white text-base font-bold tracking-wide">{row.arm}</p>
                            <p className="text-[11px] text-slate-300 font-mono italic">[{row.armPh}]</p>
                          </div>
                        </div>

                        <div className="text-right flex items-center gap-2">
                          <div>
                            <p className="text-accent font-black text-lg group-hover:text-accent/90 transition">{row.es}</p>
                            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest text-right font-bold">Spoken</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* SECTION 3: Hundreds */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#222222] pb-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1 px-2.5 bg-accent text-white rounded font-mono font-bold text-xs uppercase">Մաս 3</span>
                    <h3 className="text-xl font-bold text-white">Հարյուրներ</h3>
                  </div>
                </div>

                <div className="bg-[#111111] p-4 rounded-xl border border-[#222222] text-xs space-y-1.5 text-slate-300">
                  <p className="font-bold text-accent flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-accent" />
                    <span>Ուշադրություն դարձրեք՝</span>
                  </p>
                  <p>
                    100 = cien թիվը 101–199 միջակայքում փոխվում է ciento-ի (օրինակ՝ 101 — ciento uno, 125 — ciento veinticinco):
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filterList(TAB_HUNDREDS).length === 0 ? (
                    <div className="col-span-full py-6 text-center text-slate-500 text-sm">Ոչինչ չի գտնվել...</div>
                  ) : (
                    filterList(TAB_HUNDREDS).map((row) => (
                      <div
                        key={row.num}
                        onClick={() => speakSpanish(row.es.split('/')[0].trim())}
                        className="bg-[#111111] p-4 rounded-xl border border-[#222222] hover:border-accent hover:bg-[#111111]/85 transition cursor-pointer flex justify-between items-center group shadow"
                      >
                        <div className="flex items-center gap-3">
                          <span className="bg-black p-1 w-10 text-center font-mono font-black text-sm text-accent rounded-lg border border-[#222222]">
                            {row.num}
                          </span>
                          <div>
                            <p className="text-white text-base font-bold tracking-wide">{row.arm}</p>
                            <p className="text-[11px] text-slate-300 font-mono italic">[{row.armPh}]</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-accent font-black text-lg group-hover:text-accent/90 transition">{row.es}</p>
                          <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest text-right font-bold">Spoken</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* SECTION 4: Thousands */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#222222] pb-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1 px-2.5 bg-accent text-white rounded font-mono font-bold text-xs uppercase">Մաս 4</span>
                    <h3 className="text-xl font-bold text-white">Հազարներ</h3>
                  </div>
                </div>

                <div className="bg-[#111111] p-4 rounded-xl border border-[#222222] text-xs space-y-1.5 text-slate-300">
                  <p className="font-bold text-accent flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-accent" />
                    <span>Ուշադրություն դարձրեք՝</span>
                  </p>
                  <p>
                    Իսպաներենում «1 000»-ը գրվում է ուղղակի «mil»՝ առանց «uno»-ի։ Իսկ 21-ից կամ 1-ից վերջացող թվերը հազարներից առաջ փոխվում են «veintiún mil» կամ «un mil»-ի։
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filterList(TAB_THOUSANDS).length === 0 ? (
                    <div className="col-span-full py-6 text-center text-slate-500 text-sm">Ոչինչ չի գտնվել...</div>
                  ) : (
                    filterList(TAB_THOUSANDS).map((row) => (
                      <div
                        key={row.num}
                        onClick={() => speakSpanish(row.es.split('/')[0].trim())}
                        className="bg-[#111111] p-4 rounded-xl border border-[#222222] hover:border-accent hover:bg-[#111111]/85 transition cursor-pointer flex justify-between items-center group shadow"
                      >
                        <div className="flex items-center gap-3">
                          <span className="bg-black p-1 w-10 text-center font-mono font-black text-sm text-accent rounded-lg border border-[#222222]">
                            {row.num}
                          </span>
                          <div>
                            <p className="text-white text-base font-bold tracking-wide">{row.arm}</p>
                            <p className="text-[11px] text-slate-300 font-mono italic">[{row.armPh}]</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-accent font-black text-lg group-hover:text-accent/90 transition">{row.es}</p>
                          <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest text-right font-bold">Spoken</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* ========================================================= */}
        {/* VIEW 3: GAMIFIED QUIZ / CHALLENGE ("ԳՈՒՇԱԿԻՐ ԹԻՎԸ")          */}
        {/* ========================================================= */}
        {activeTab === 'game' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
            id="view-game"
          >
            {gameSessionCompleted ? (
              /* Session Completion Screen */
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#111111] border border-[#222222] p-8 md:p-12 rounded-3xl text-center space-y-6 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute inset-0 w-full h-full bg-accent/5 blur-3xl pointer-events-none" />
                <span className="text-6xl md:text-8xl block animate-bounce" role="img" aria-label="trophy">🏆</span>
                <h3 className="text-3xl font-extrabold text-white tracking-tight font-sans">100-Թվանոց Սեսիան Ավարտվեց:</h3>
                <p className="text-slate-400 text-base max-w-lg mx-auto">
                  Շնորհավորո՛ւմ ենք: Դուք հաջողությամբ ավարտեցիք 100 պատահական թվերի գուշակման մարտահրավերը 1-ից մինչև 100 000 միջակայքում:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto pt-4">
                  <div className="bg-black p-5 rounded-2xl border border-[#222222] text-center">
                    <p className="text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">Ճիշտ պատասխաններ</p>
                    <p className="text-3xl font-extrabold text-emerald-400 font-mono mt-1">{correctCountInSession} / 100</p>
                  </div>
                  <div className="bg-black p-5 rounded-2xl border border-[#222222] text-center">
                    <p className="text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">Ճշգրտություն</p>
                    <p className="text-3xl font-extrabold text-accent font-mono mt-1">{Math.round((correctCountInSession / 100) * 100)}%</p>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => {
                      setGameRoundIndex(1);
                      setCorrectCountInSession(0);
                      setGameSessionCompleted(false);
                      generateNewQuestion();
                    }}
                    className="px-8 py-4 bg-accent hover:bg-accent/90 text-white font-bold rounded-2xl text-base shadow-lg shadow-accent/20 transition transform duration-150 active:scale-95 cursor-pointer font-sans"
                  >
                    Սկսել նոր սեսիա (100 հարց)
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Active Game Panel */
              <>
                {/* Control Config Panel */}
                <div className="bg-[#111111] p-6 rounded-3xl border border-[#222222] grid grid-cols-1 md:grid-cols-12 gap-6 shadow-xl">
                  
                  {/* Range Information */}
                  <div className="md:col-span-4 space-y-2">
                    <span className="text-xs font-mono font-bold text-accent uppercase tracking-widest block">1. Թվերի սահմանագիծ՝</span>
                    <div className="bg-black p-3.5 rounded-xl border border-[#222222] flex items-center justify-between">
                      <span className="text-slate-300 font-mono text-sm font-semibold">Միջակայք՝</span>
                      <span className="text-emerald-400 font-mono text-sm font-extrabold bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/25">1 - 100,000</span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-mono font-medium">
                      Թվերը գեներացվում են բացառապես 1-ից մինչև 100 000 միջակայքում:
                    </p>
                  </div>

                  {/* Direction Selector */}
                  <div className="md:col-span-4 space-y-2">
                    <span className="text-xs font-mono font-bold text-accent uppercase tracking-widest block">2. Թարգմանության ուղղությունը՝</span>
                    <select
                      value={gameMode}
                      onChange={(e) => setGameMode(e.target.value as any)}
                      className="w-full bg-black border border-[#222222] text-slate-200 text-sm font-semibold py-3 px-3 rounded-xl focus:outline-none focus:border-accent font-mono cursor-pointer"
                    >
                      <option value="numToEs">Թվեր → Իսպաներեն</option>
                      <option value="numToArm">Թվեր → Հայերեն</option>
                      <option value="armToEs">Հայերեն → Իսպաներեն</option>
                      <option value="esToArm">Իսպաներեն → Հայերեն</option>
                    </select>
                    <p className="text-[10px] text-slate-500 font-mono font-medium">
                      Ընտրեք, թե ինչպես եք ցանկանում գուշակել:
                    </p>
                  </div>

                  {/* Format Selector */}
                  <div className="md:col-span-4 space-y-2">
                    <span className="text-xs font-mono font-bold text-accent uppercase tracking-widest block">3. Խաղի ձևաչափը՝</span>
                    <div className="flex gap-1.5 bg-black p-1 rounded-xl border border-[#222222]">
                      <button
                        onClick={() => setGameFormat('flashcard')}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold font-mono transition duration-150 cursor-pointer ${
                          gameFormat === 'flashcard'
                            ? 'bg-accent text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Քարտեզ
                      </button>
                      <button
                        onClick={() => setGameFormat('mc')}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold font-mono transition duration-150 cursor-pointer ${
                          gameFormat === 'mc'
                            ? 'bg-accent text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Թեստ
                      </button>
                      <button
                        onClick={() => setGameFormat('write')}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold font-mono transition duration-150 cursor-pointer ${
                          gameFormat === 'write'
                            ? 'bg-accent text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Գրավոր
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-550 font-mono font-medium">
                      Քարտը կտտացնելով բացահայտում, թեստ կամ ձեռքով մուտքագրում:
                    </p>
                  </div>

                </div>

                {/* Session Progress Tracker */}
                <div className="bg-[#111111] p-4 rounded-2xl border border-[#222222] space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                      <span className="text-slate-300 font-bold">ՍԵՍԻԱՅԻ ԸՆԹԱՑՔԸ՝</span>
                      <span className="text-white font-extrabold">{gameRoundIndex} / 100</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div>
                        <span className="text-slate-400">ՃԻՇՏ՝ </span>
                        <span className="text-emerald-400 font-extrabold font-mono">{correctCountInSession} / {gameRoundIndex - 1 || 0}</span>
                      </div>
                      
                      <button
                        onClick={handleResetStats}
                        className="text-[11px] font-mono text-rose-450 hover:underline flex items-center gap-1 cursor-pointer"
                        title="Սկսել ամբողջական նոր 100-անոց սեսիա"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Վերսկսել</span>
                      </button>
                    </div>
                  </div>

                  <div className="w-full bg-black h-2 rounded-full overflow-hidden border border-[#222222]">
                    <div 
                      className="bg-accent h-full transition-all duration-350"
                      style={{ width: `${(gameRoundIndex / 100) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Main Interactive Game Display Container */}
                <div className="bg-[#111111] rounded-3xl p-6 md:p-8 border border-[#222222] shadow-2xl relative overflow-hidden min-h-[380px] flex flex-col justify-between">
                  <div className="absolute top-0 right-0 p-8 text-7xl font-mono font-black text-black select-none uppercase pointer-events-none opacity-20">
                    {gameFormat === 'flashcard' ? 'CARD' : gameFormat === 'mc' ? 'TEST' : 'WRITE'}
                  </div>

                  <div className="space-y-6 z-10 w-full">
                    {gameFormat === 'flashcard' ? (
                      /* 3D FLASHCARD FLIP INTERFACE */
                      <div className="perspective-1000 w-full max-w-xl mx-auto py-2">
                        <div 
                          onClick={() => {
                            if (!gameCardFlipped && !gameAnswered) {
                              setGameCardFlipped(true);
                              speakSpanish(getSpanishNumberWords(gameQuestNum));
                            }
                          }}
                          className={`relative w-full h-[260px] duration-500 transform-style-3d cursor-pointer ${
                            gameCardFlipped ? 'rotate-y-180' : ''
                          }`}
                        >
                          {/* FRONT SIDE (Armenian & Digits, awaiting reveal) */}
                          <div 
                            className="absolute inset-0 w-full h-full backface-hidden bg-[#151515] hover:bg-[#1a1a1a] border border-[#222222] rounded-3xl p-6 flex flex-col justify-between transition-all shadow-xl"
                            style={{ backfaceVisibility: 'hidden' }}
                          >
                            <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                              <span className="font-bold">ԳՈՒՇԱԿԻՐ ԹԻՎԸ</span>
                              <span># {gameQuestNum.toLocaleString()}</span>
                            </div>

                            <div className="text-center py-4 space-y-3">
                              <p className="text-5xl md:text-7xl font-sans font-black text-white tracking-tight">
                                {gameQuestNum.toLocaleString()}
                              </p>
                              
                              <div className="space-y-1">
                                <p className="text-base text-slate-300 font-medium font-sans">
                                  {getArmenianNumberWords(gameQuestNum)}
                                </p>
                                <p className="text-xs text-slate-500 font-mono">
                                  [{getArmenianPhonetic(gameQuestNum)}]
                                </p>
                              </div>
                            </div>

                            <div className="text-center text-[11px] text-teal-400 font-mono tracking-wide animate-pulse">
                              👆 Կտտացրեք քարտին՝ իսպաներեն թարգմանությունն ու ձայնը բացելու համար
                            </div>
                          </div>

                          {/* BACK SIDE (Revealed correct answer) */}
                          <div 
                            className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-[#121c17] border border-emerald-500/20 rounded-3xl p-6 flex flex-col justify-between shadow-2xl"
                            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                          >
                            <div className="flex justify-between items-center text-[10px] font-mono text-emerald-400">
                              <span className="font-bold">ԲԱՑԱՀԱՅՏՎԱԾ ԹԱՐԳՄԱՆՈՒԹՅՈՒՆ</span>
                              <span># {gameQuestNum.toLocaleString()}</span>
                            </div>

                            <div className="text-center py-4 space-y-4">
                              <p className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">Իսպաներեն տարբերակը`</p>
                              
                              <p className="text-3xl md:text-4xl font-extrabold text-emerald-400 tracking-tight leading-snug">
                                {getSpanishNumberWords(gameQuestNum)}
                              </p>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  speakSpanish(getSpanishNumberWords(gameQuestNum));
                                }}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-black hover:bg-[#1a1a1a] text-slate-200 text-xs font-mono rounded-xl border border-[#222222] transition active:scale-95 cursor-pointer mx-auto"
                              >
                                <Volume2 className="w-3.5 h-3.5 text-teal-400" />
                                <span>Լսել կրկին</span>
                              </button>
                            </div>

                            <div className="text-center text-[11px] text-slate-500 font-mono">
                              Գուշակեցի՞ք թիվը ճիշտ մտքում։
                            </div>
                          </div>

                        </div>

                        {/* Self-Rating buttons show up ONLY after card has been flipped, but before score is saved */}
                        <AnimatePresence>
                          {gameCardFlipped && !gameAnswered && (
                            <motion.div 
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              className="mt-6 flex gap-3 max-w-md mx-auto"
                            >
                              <button
                                onClick={() => handleCheckAnswer(correctAnswerStr)}
                                className="flex-1 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-black font-extrabold text-sm font-sans tracking-wide rounded-2xl flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-500/10 active:scale-95"
                              >
                                <CheckCircle className="w-4 h-4" />
                                <span>ՃԻՇՏ ԷԻ (ԳԻՏԵԻ)</span>
                              </button>
                              <button
                                onClick={() => handleCheckAnswer("Սխալվեցի")}
                                className="flex-1 py-3.5 bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-sm font-sans tracking-wide rounded-2xl flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-rose-500/10 active:scale-95"
                              >
                                <XCircle className="w-4 h-4" />
                                <span>ՍԽԱԼՎԵՑԻ</span>
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      /* STANDARD MULTIPLE CHOICE OR WRITE SHOWN WITH VISUAL CARD QUESTION */
                      <div className="space-y-6">
                        <div className="bg-[#151515] rounded-2xl p-6 border border-[#222222] max-w-xl mx-auto text-center space-y-3">
                          <p className="text-xs font-mono text-accent uppercase font-bold tracking-widest">
                            ԻՆՉՊԵ՞Ս ԿԳՐՎԻ ԱՅՍ ԹԻՎԸ՝
                          </p>
                          <p className="text-4xl md:text-5xl font-black text-white leading-tight font-sans">
                            {getQuestionLabel()}
                          </p>
                          {(gameMode === 'armToEs' || gameMode === 'esToArm') && (
                            <p className="text-xs text-slate-500 font-mono tracking-wide">
                              Թվային ակնարկ՝ #{gameQuestNum.toLocaleString()}
                            </p>
                          )}
                        </div>

                        {gameFormat === 'mc' ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                            {gameOptions.map((option, idx) => {
                              const isOptionSelected = userSelectedAnswer === option;
                              let cardStyle = "border-[#222222] bg-black text-slate-300 hover:bg-neutral-900 hover:border-accent";
                              
                              if (gameAnswered) {
                                const isCorrectOption = option === correctAnswerStr;
                                if (isCorrectOption) {
                                  cardStyle = "bg-emerald-500/15 border-emerald-500/70 text-emerald-400 font-bold";
                                } else if (isOptionSelected) {
                                  cardStyle = "bg-rose-500/15 border-rose-500/70 text-rose-400";
                                } else {
                                  cardStyle = "opacity-40 border-black bg-black";
                                }
                              } else if (isOptionSelected) {
                                cardStyle = "border-accent bg-accent/10 text-accent font-bold";
                              }

                              return (
                                <button
                                  key={idx}
                                  disabled={gameAnswered}
                                  onClick={() => {
                                    setUserSelectedAnswer(option);
                                    handleCheckAnswer(option);
                                  }}
                                  className={`w-full py-4 px-5 rounded-2xl border text-left text-sm font-bold transition duration-200 ease-in flex justify-between items-center cursor-pointer ${cardStyle} font-mono`}
                                >
                                  <span className="leading-snug">{option}</span>
                                  {gameAnswered && option === correctAnswerStr && (
                                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 ml-2" />
                                  )}
                                  {gameAnswered && isOptionSelected && option !== correctAnswerStr && (
                                    <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0 ml-2" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="space-y-4 max-w-xl mx-auto">
                            <div className="flex gap-2">
                              <input
                                type="text"
                                disabled={gameAnswered}
                                placeholder={
                                  gameMode === 'numToArm' || gameMode === 'esToArm'
                                    ? "Մուտքագրեք տեքստը հայերենով..."
                                    : "Մուտքագրեք տեքստը իսպաներենով..."
                                }
                                value={userTypedAnswer}
                                onChange={(e) => setUserTypedAnswer(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' && userTypedAnswer.trim() && !gameAnswered) {
                                    handleCheckAnswer(userTypedAnswer);
                                  }
                                }}
                                className="flex-1 bg-black border border-[#222222] rounded-2xl px-5 py-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-accent font-medium font-mono"
                              />
                              
                              {!gameAnswered && (
                                <button
                                  onClick={() => handleCheckAnswer(userTypedAnswer)}
                                  disabled={!userTypedAnswer.trim()}
                                  className={`px-6 rounded-2xl font-black text-xs font-mono tracking-wider transition ${
                                    userTypedAnswer.trim()
                                      ? 'bg-accent text-white hover:bg-accent/95 cursor-pointer'
                                      : 'bg-black border border-[#222222] text-slate-500 cursor-not-allowed'
                                  }`}
                                >
                                  ՈՒՂԱՐԿԵԼ
                                </button>
                              )}
                            </div>

                            {/* Spanish Special Character Helper row */}
                            {(gameMode === 'numToEs' || gameMode === 'armToEs') && !gameAnswered && (
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-[10px] font-mono text-slate-400 mr-2 uppercase font-semibold">Հատուկ տառեր՝</span>
                                {SPANISH_ACCENT_KEYS.map(char => (
                                  <button
                                    key={char}
                                    onClick={() => setUserTypedAnswer(prev => prev + char)}
                                    className="bg-black hover:bg-neutral-900 text-slate-200 font-mono text-xs px-3 py-1.5 rounded-lg border border-[#222222] active:scale-90 transition cursor-pointer font-bold animate-none"
                                  >
                                    {char}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Bottom Result feedback panel after answering */}
                  <div className="mt-8 z-10 pt-4 border-t border-[#222222]">
                    {gameAnswered ? (
                      <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className={`p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
                          answerIsCorrect 
                            ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
                            : 'bg-rose-500/10 border border-rose-500/30 text-rose-400'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            {answerIsCorrect ? (
                              <>
                                <CheckCircle className="w-5 h-5 text-emerald-400" />
                                <span className="font-bold text-sm text-emerald-400 font-mono">Լիովին ճիշտ է: (+10 միավոր)</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-5 h-5 text-rose-400" />
                                <span className="font-bold text-sm text-rose-400 font-mono">Այնքան էլ ճիշտ չէ...</span>
                              </>
                            )}
                          </div>
                          
                          <div className="text-xs text-slate-300 pt-1 space-y-1 font-mono">
                            <p>Ճիշտ թարգմանությունը՝ <span className="font-bold text-[#FF6C22]">"{correctAnswerStr}"</span></p>
                            <p>Հայերեն՝ <span className="text-accent font-semibold">"{getArmenianNumberWords(gameQuestNum)}"</span> [{getArmenianPhonetic(gameQuestNum)}]</p>
                            <p>Իսպաներեն՝ <span className="text-accent font-semibold">"{getSpanishNumberWords(gameQuestNum)}"</span></p>
                          </div>
                        </div>

                        <div className="flex gap-2 w-full md:w-auto self-end">
                          <button
                            onClick={() => speakSpanish(getSpanishNumberWords(gameQuestNum))}
                            className="px-4 py-2 bg-black hover:bg-neutral-900 text-slate-300 text-xs font-mono rounded-xl border border-[#222222] flex items-center justify-center gap-1.5 flex-1 md:flex-none cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Լսել</span>
                          </button>
                          
                          <button
                            onClick={handleNextQuestion}
                            className="px-5 py-2.5 bg-accent hover:bg-accent/90 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 flex-1 md:flex-none transition active:scale-95 shadow-md shadow-accent/20 cursor-pointer font-sans"
                          >
                            <span>Հաջորդ հարցը</span>
                            <SkipForward className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="text-center text-xs text-slate-500 font-mono">
                        {gameFormat === 'flashcard' 
                          ? "Գուշակեք թիվը մտքում, իսկ արդյունքը տեսնելու համար կտտացրեք քարտին:" 
                          : "Ընտրեք ճիշտ տարբերակը կամ մուտքագրեք արժեքը և սեղմեք Enter:"}
                      </div>
                    )}
                  </div>

                </div>

                {/* Round logs / History widgets */}
                <div className="bg-[#111111] p-6 rounded-3xl border border-[#222222] space-y-4 shadow" id="game-history">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <BookMarked className="w-4 h-4 text-accent" />
                      <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider">Ռաունդների պատմություն (վերջին 20)</h4>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">{historyLog.length} գրառումներ</span>
                  </div>

              {historyLog.length === 0 ? (
                <div className="text-slate-500 py-6 text-center text-xs font-mono italic">
                  Խաղացեք մի քանի ռաունդ, և նախորդ պատասխանները կցուցադրվեն այստեղ՝ նյութն ամրապնդելու համար:
                </div>
              ) : (
                <div className="overflow-x-auto font-mono">
                  <table className="w-full text-left text-xs text-slate-400">
                    <thead>
                      <tr className="border-b border-[#222222] text-[10px] uppercase font-mono tracking-widest text-slate-500">
                        <th className="py-2.5 px-3">Թիվ</th>
                        <th className="py-2.5 px-3">Հարցում</th>
                        <th className="py-2.5 px-3">Ձեր պատասխանը</th>
                        <th className="py-2.5 px-3">Ճիշտ է</th>
                        <th className="py-2.5 px-3">Կարգավիճակ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#222222]">
                      {historyLog.map((log) => (
                        <tr key={log.id} className="hover:bg-black/35 transition">
                          <td className="py-2.5 px-3 font-mono text-accent font-bold">
                            #{log.num.toLocaleString()}
                          </td>
                          <td className="py-2.5 px-3 font-medium text-slate-200">
                            {log.question}
                          </td>
                          <td className="py-2.5 px-3 font-mono italic">
                            {log.userAnswer}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-emerald-400 font-semibold">
                            {log.correctAnswer}
                          </td>
                          <td className="py-2.5 px-3">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono ${
                                log.isCorrect 
                                  ? 'bg-emerald-500/10 text-emerald-400' 
                                  : 'bg-rose-500/10 text-rose-400'
                            }`}>
                              {log.isCorrect ? 'SUCCESS' : 'WRONG'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </>
        )}
      </motion.div>
    )}

      </main>

      {/* Decorative clean footer */}
      <footer className="mt-16 text-center text-slate-600 text-[11px] font-mono border-t border-[#222222] pt-8 max-w-5xl mx-auto px-4">
        <p>Արտասանություն և Թվեր — Clean React Educational Application.</p>
        <p className="mt-1">Օգտագործեք Կոնստրուկտորը՝ բանաձևերը վերծանելու և մինչև 100 000 բարդ առաջադրանքները մեկ հպումով լուծելու համար:</p>
      </footer>
    </div>
  );
}
