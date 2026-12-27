import type { CafeLocalePack } from './cafe.localized';

export const AR_CAFE_LOCALE: CafeLocalePack = {
  stepLabels: ['التحية', 'المشروب', 'الحجم', 'التحلية', 'الدفع', 'تم'],
  roleTitle: 'مايا · الباريستا',
  youSpeakLabel: 'أنت تتحدّث (بالإنجليزية)',
  initialPromptNative: 'اضغط جرس المنضدة أو اختر عبارة تحية لتبدأ الطلب.',
  actionPrompts: {
    step0: 'الخطوة 1: اضغط جرس المقهى أو ألقِ التحية على مايا',
    step1: 'الخطوة 2: اضغط الآلة بالأعلى أو البطاقة لطلب مشروبك',
    step2: 'الخطوة 3: اختر حجم الكوب ثم أكّد الطلب',
    step3: 'الخطوة 4: اختر قطعة حلوى من الخزانة (+$2) أو تخطّ',
    step4: 'الخطوة 5: اختر هنا أو سفري، ثم ادفع بالبطاقة أو نقدًا',
  },
  greetCards: [
    { title: 'رنّ الجرس وألقِ التحية', english: 'Hi Maya! Good morning!' },
    { title: 'جاهز للطلب بلطف', english: 'Hello! I am ready to order, please.' },
  ],
  drinks: {
    coffee: { label: 'Hot Coffee', native: 'قهوة ساخنة (قَهوَة سَاخِنَة)' },
    tea: { label: 'Iced Tea', native: 'شاي مثلّج (شَاي مُثَلَّج)' },
    juice: { label: 'Orange Juice', native: 'عصير برتقال طازج (عَصِير بُرتُقَال)' },
  },
  sizes: {
    small: { label: 'Small · $3', confirm: 'اختيار الحجم الصغير (Small)' },
    medium: { label: 'Medium · $4', confirm: 'اختيار الحجم الوسط (Medium)' },
    large: { label: 'Large · $5', confirm: 'اختيار الحجم الكبير (Large)' },
  },
  snacks: {
    croissant: { label: 'Croissant', native: 'كرواسون بالزبدة' },
    muffin: { label: 'Muffin', native: 'مافن بالتوت الأزرق' },
    donut: { label: 'Donut', native: 'دونات مزجّج' },
    none: { label: 'No Snack', native: 'مشروب فقط' },
  },
  dine: {
    here: 'هنا في المقهى (For Here)',
    togo: 'سفري معك (To Go)',
  },
  pay: {
    tapCard: 'الدفع بالبطاقة',
    payCash: 'الدفع نقدًا (Cash)',
    totalLabel: 'الإجمالي',
    handedLabel: 'المدفوع',
    changeLabel: 'الباقي',
    needMoreLabel: 'المتبقي',
    clear: 'مسح',
    handCashBtn: 'سلّم النقد',
    addMoreBtn: 'أضف المبلغ المطلوب',
  },
  baristaGuides: {
    afterGreet: 'رائع! اضغط الآن على القهوة أو الشاي المثلّج أو عصير البرتقال.',
    afterDrink: 'يُحضّر الآن! اختر حجم الكوب: Small أو Medium أو Large.',
    afterSize: 'اختيار موفق! هل تودّ قطعة حلوى من الخزانة أم لا؟',
    afterSnack: 'اختر «هنا» أو «سفري»، ثم أتمّ الدفع بالبطاقة أو النقد.',
    done: 'ممتاز! لقد طلبت مشروبك ودفعت بالإنجليزية بكل ثقة في المقهى.',
  },
  completeBanner: 'اكتملت المحاكاة! أنجزت الطلب والدفع بالإنجليزية (+50 XP).',
  replayHeading: 'إعادة سماع الحوار (اضغط أي سطر)',
  newSimBtn: 'محاكاة جديدة',
  shareChatBtn: 'شارك في الدردشة',
};
