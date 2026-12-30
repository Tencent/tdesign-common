/* eslint-disable no-template-curly-in-string */
// 文件有效，为国际化做准备
import 'dayjs/locale/ar';

export default {
  actionSheet: {
    cancel: 'إلغاء',
  },
  calendar: {
    confirm: 'تأكيد',
    title: 'انتقِ التاريخ',
    weekdays: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    monthTitle: '{month} {year}',
    months: [
      'يناير',
      'فبراير',
      'مارس',
      'أبريل',
      'مايو',
      'يونيو',
      'يوليو',
      'أغسطس',
      'سبتمبر',
      'أكتوبر',
      'نوفمبر',
      'ديسمبر',
    ],
  },
  cascader: {
    title: 'العنوان',
    placeholder: 'اختر الخيارات',
    filterPlaceholder: 'بحث',
    empty: 'لا توجد عناصر مطابقة',
  },
  dropdownMenu: {
    reset: 'إعادة الضبط',
    confirm: 'تأكيد',
  },
  dateTimePicker: {
    dayjsLocale: 'ar',
    title: 'انتقِ التاريخ',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    format: 'DD-MM-YYYY HH:mm:ss',
    months: [
      'يناير',
      'فبراير',
      'مارس',
      'أبريل',
      'مايو',
      'يونيو',
      'يوليو',
      'أغسطس',
      'سبتمبر',
      'أكتوبر',
      'نوفمبر',
      'ديسمبر',
    ],
    yearLabel: 'سنة',
    monthLabel: 'الشهر',
    dateLabel: 'التاريخ',
    hourLabel: 'الساعة',
    minuteLabel: 'دقيقة',
    secondLabel: 'ثانية',
  },
  form: {
    errorMessage: {
      date: 'الرجاء إدخال ${name} الصحيح',
      url: 'الرجاء إدخال ${name} الصحيح',
      whitespace: 'لا يمكن أن يكون ${name} فارغًا',
      required: '${name} مطلوب',
      max: 'يمكن أن يحتوي ${name} على ما يصل إلى ${validate} حرفًا',
      min: 'لا يمكن أن يكون ${name} أقل من ${validate} حرفًا',
      len: 'يجب أن يتكون ${name} من ${validate} حرفًا بالضبط',
      enum: '${name} يجب أن يكون واحدًا من ${validate} ',
      idcard: 'الرجاء إدخال ${name} الصحيح',
      telnumber: 'الرجاء إدخال ${name} الصحيح',
      pattern: 'الرجاء إدخال ${name} الصحيح',
      validator: '${name} غير صالح',
      boolean: '${name} ليس قيمة منطقية',
      number: 'يجب أن يكون ${name} رقمًا',
    },
    colonText: ':',
  },
  picker: {
    cancel: 'إلغاء',
    confirm: 'تأكيد',
  },
  pullDownRefresh: {
    loadingTexts: ['اسحب للتحديث', 'أفلت للتحديث', 'جارٍ التحديث', 'اكتمل التحديث'],
  },
  rate: {
    texts: ['سيء', 'مخيب', 'عادي', 'جيد', 'ممتاز'],
    valueText: '{value} نقطة',
    noValueText: 'لا توجد نقاط',
  },
  tabBar: {
    newsAriaLabel: 'هناك أخبار جديدة',
    moreNewsAriaLabel: 'هناك الكثير من الأخبار',
    haveMoreNewsAriaLabel: 'هناك {value}+ أخبار',
    haveNewsAriaLabel: 'هناك {value} أخبار',
  },
  table: {
    empty: 'لا توجد بيانات',
    confirmText: 'تأكيد',
    resetText: 'إعادة ضبط',
    searchResultText:
      'لا نتائج للبحث عن "{result}" | نتيجة واحدة للبحث عن "{result}" | {count} نتيجة للبحث عن "{result}"',
    clearFilterResultButtonText: 'مسح',
    loadingText: 'جاري التحميل',
  },
  list: {
    loading: 'التحميل...',
    loadingMoreText: 'انقر لتحميل المزيد',
    pulling: 'اسحب للتحديث...',
    loosing: 'أفلت للتحديث...',
    success: 'تم التحديث بنجاح',
  },
  upload: {
    progress: {
      uploadingText: 'جارٍ التحميل...',
      waitingText: 'في الانتظار',
      failText: 'فشل',
      successText: 'تم الرفع بنجاح',
      reloadText: 'إعادة الرفع',
    },
  },
  guide: {
    next: 'التالي',
    skip: 'تخطي',
    finish: 'إنهاء',
    back: 'العودة',
  },
  comment: {
    collapsedText: 'عرض الردود',
    expandMoreText: 'عرض المزيد من الردود',
    collapseText: 'طي',
  },
  typography: {
    expandText: 'توسيع',
    collapseText: 'طي',
    copiedText: 'تم النسخ',
  },
  qrcode: {
    expiredText: 'منتهي الصلاحية',
    refreshText: 'تحديث',
    scannedText: 'تم مسح الرمز',
  },
  attachments: {
    status: {
      pending: 'جارٍ التحميل...',
      fail: 'فشل التحميل',
    },
  },
  chatActionbar: {
    actionBar: {
      replay: 'تحديث',
      copy: 'نسخ',
      good: 'إعجاب',
      bad: 'عدم إعجاب',
      share: 'مشاركة',
      quote: 'اقتباس',
    },
  },
  chatRecord: {
    holdToTalk: 'اضغط مع الاستمرار للتحدث',
    requestAuth: 'يرجى منح إذن الميكروفون',
    releaseToCancel: 'اترك للإلغاء',
    releaseToSend: 'اترك للإرسال، اسحب للأعلى للإلغاء',
    cancelText: 'إلغاء',
    sendText: 'إرسال',
    busyTip: 'جارٍ التعرّف، يرجى الانتظار…',
    recognizeFailTip: 'فشل التعرّف على التسجيل، يرجى المحاولة مرة أخرى',
    missingPluginTip: 'إضافة التعرّف على الصوت WechatSI مفقودة',
    authSettingFail: 'فشل الحصول على إعدادات إذن التسجيل',
    openSettingFail: 'فشل فتح الإعدادات',
    systemMicTitle: 'لا يمكن استخدام الميكروفون',
    systemMicContent:
      'تم اكتشاف أن نظام الهاتف قد أوقف إذن الميكروفون لتطبيق "WeChat".\n\n' +
      'يرجى تفعيله من إعدادات النظام:\n' +
      '- iOS: الإعدادات > WeChat > الميكروفون\n' +
      '- Android: الإعدادات > إدارة التطبيقات > WeChat > الأذونات > الميكروفون\n\n' +
      'بعد التفعيل، عد إلى البرنامج المصغّر وحاول مرة أخرى.',
  },
  chatSender: {
    placeholder: 'الرجاء إدخال الرسالة...',
    sendText: 'إرسال',
    stopText: 'إيقاف',
  },
  chatThinking: {
    status: {
      pending: 'جاري التفكير...',
      complete: 'تم الانتهاء من التفكير',
      stop: 'تم إيقاف التفكير',
    },
  },
};
