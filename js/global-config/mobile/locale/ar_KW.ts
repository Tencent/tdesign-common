/* eslint-disable no-template-curly-in-string */
// 文件有效，为国际化做准备
import 'dayjs/locale/ar';

export default {
  actionSheet: {
    cancel: 'إلغاء',
  },
  calendar: {
    confirm: 'تأكيد',
    title: 'اختر التاريخ',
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
    empty: 'لا توجد خيارات مطابقة',
  },
  dropdownMenu: {
    reset: 'إعادة تعيين',
    confirm: 'تأكيد',
  },
  dateTimePicker: {
    dayjsLocale: 'ar',
    title: 'اختر التاريخ',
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
    monthLabel: 'شهر',
    dateLabel: 'يوم',
    hourLabel: 'ساعة',
    minuteLabel: 'دقيقة',
    secondLabel: 'ثانية',
  },
  form: {
    errorMessage: {
      date: 'قيمة ${name} غير صالحة',
      url: 'قيمة ${name} غير صالحة',
      whitespace: 'لا يمكن أن تكون قيمة ${name} فارغة',
      required: 'يلزم إدخال ${name}',
      max: 'يجب ألا يتجاوز ${name} ${validate} حرفًا',
      min: 'يجب ألا يقل ${name} عن ${validate} حرفًا',
      len: 'يجب أن يكون طول ${name} ${validate} حرفًا بالضبط',
      enum: 'يجب أن تكون قيمة ${name} إحدى القيم التالية: ${validate}',
      idcard: 'قيمة ${name} غير صالحة',
      telnumber: 'قيمة ${name} غير صالحة',
      pattern: 'قيمة ${name} غير صالحة',
      validator: 'قيمة ${name} غير صالحة',
      boolean: 'يجب أن تكون قيمة ${name} قيمة منطقية',
      number: 'يجب أن تكون قيمة ${name} رقمًا',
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
    texts: ['سيئ جدًا', 'مخيّب للآمال', 'عادي', 'جيد', 'ممتاز'],
    valueText: '{value} درجة',
    noValueText: 'لم يتم التقييم بعد',
  },
  tabBar: {
    newsAriaLabel: 'هناك رسائل جديدة',
    moreNewsAriaLabel: 'هناك الكثير من الرسائل',
    haveMoreNewsAriaLabel: 'هناك أكثر من {value} رسالة',
    haveNewsAriaLabel: 'هناك {value} رسالة',
  },
  table: {
    empty: 'لا توجد بيانات',
    confirmText: 'تأكيد',
    resetText: 'إعادة تعيين',
    searchResultText:
      'لا نتائج للبحث عن "{result}" | نتيجة واحدة للبحث عن "{result}" | {count} نتيجةً للبحث عن "{result}"',
    clearFilterResultButtonText: 'مسح',
    loadingText: 'جارٍ التحميل',
  },
  list: {
    loading: 'جارٍ التحميل...',
    loadingMoreText: 'انقر لتحميل المزيد',
    pulling: 'اسحب للتحديث...',
    loosing: 'أفلت للتحديث...',
    success: 'تم التحديث بنجاح',
  },
  upload: {
    progress: {
      uploadingText: 'جارٍ الرفع...',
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
    expiredText: 'انتهت الصلاحية',
    refreshText: 'تحديث',
    scannedText: 'تم مسح الرمز',
  },
  attachments: {
    status: {
      pending: 'جارٍ الرفع...',
      fail: 'فشل الرفع',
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
    releaseToCancel: 'أفلت للإلغاء',
    releaseToSend: 'أفلت للإرسال، واسحب للأعلى للإلغاء',
    cancelText: 'إلغاء',
    sendText: 'إرسال',
    busyTip: 'جارٍ التعرّف، يرجى الانتظار…',
    recognizeFailTip: 'فشل التعرّف على الصوت، يرجى المحاولة مرة أخرى',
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
    placeholder: 'يرجى إدخال رسالة...',
    sendText: 'إرسال',
    stopText: 'إيقاف',
  },
  chatThinking: {
    status: {
      pending: 'جارٍ التفكير...',
      complete: 'انتهى التفكير',
      stop: 'تم إيقاف التفكير',
    },
  },
};
