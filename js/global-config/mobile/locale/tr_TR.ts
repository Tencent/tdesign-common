/* eslint-disable no-template-curly-in-string */
// Türkçe-Türkiye Turkish
import 'dayjs/locale/tr';

export default {
  actionSheet: {
    cancel: 'İptal',
  },
  calendar: {
    confirm: 'Onayla',
    title: 'Tarih Seç',
    weekdays: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
    monthTitle: '{month} {year}',
    months: [
      'Ocak',
      'Şubat',
      'Mart',
      'Nisan',
      'Mayıs',
      'Haziran',
      'Temmuz',
      'Ağustos',
      'Eylül',
      'Ekim',
      'Kasım',
      'Aralık',
    ],
  },
  cascader: {
    title: 'Başlık',
    placeholder: 'Seçenek seçin',
    filterPlaceholder: 'Ara',
    empty: 'Eşleşen seçenek yok',
  },
  dropdownMenu: {
    reset: 'Sıfırla',
    confirm: 'Onayla',
  },
  dateTimePicker: {
    dayjsLocale: 'tr',
    title: 'Tarih Seç',
    cancel: 'İptal',
    confirm: 'Onayla',
    format: 'DD.MM.YYYY HH:mm:ss',
    months: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
    yearLabel: '',
    monthLabel: '',
    dateLabel: '',
    hourLabel: '',
    minuteLabel: '',
    secondLabel: '',
  },
  form: {
    errorMessage: {
      date: '${name} geçersiz',
      url: '${name} geçersiz',
      required: '${name} zorunludur',
      whitespace: '${name} boş bırakılamaz',
      max: '${name} en fazla ${validate} karakter olabilir',
      min: '${name} en az ${validate} karakter olmalıdır',
      len: '${name} tam olarak ${validate} karakter olmalıdır',
      enum: '${name} şu değerlerden biri olmalıdır: ${validate}',
      idcard: '${name} geçersiz',
      telnumber: '${name} geçersiz',
      pattern: '${name} geçersiz',
      validator: '${name} geçersiz',
      boolean: '${name} boolean türünde olmalıdır',
      number: '${name} bir sayı olmalıdır',
    },
    colonText: ':',
  },
  picker: {
    cancel: 'İptal',
    confirm: 'Onayla',
  },
  pullDownRefresh: {
    loadingTexts: ['Yenilemek için çekin', 'Yenilemek için bırakın', 'Yenileniyor...', 'Yenileme tamamlandı'],
  },
  rate: {
    texts: ['Kötü', 'Vasat', 'Orta', 'İyi', 'Mükemmel'],
    valueText: '{value} puan',
    noValueText: 'Puan yok',
  },
  tabBar: {
    newsAriaLabel: 'Yeni mesaj var',
    moreNewsAriaLabel: 'Çok sayıda yeni mesaj var',
    haveMoreNewsAriaLabel: '{value}+ yeni mesaj var',
    haveNewsAriaLabel: '{value} yeni mesaj var',
  },
  table: {
    empty: 'Veri Yok',
    confirmText: 'Onayla',
    resetText: 'Sıfırla',
    searchResultText:
      '"{result}" arandı. Öğe bulunamadı. | "{result}" arandı. 1 öğe bulundu. | "{result}" arandı. {count} öğe bulundu.',
    clearFilterResultButtonText: 'Temizle',
    loadingText: 'yükleniyor...',
  },
  list: {
    loading: 'yükleniyor...',
    loadingMoreText: 'Daha fazla yüklemek için dokunun',
    pulling: 'Yenilemek için aşağı çekin...',
    loosing: 'Yenilemek için bırakın...',
    success: 'Yenileme başarılı',
  },
  upload: {
    progress: {
      uploadingText: 'Yükleniyor...',
      waitingText: 'Bekleniyor',
      failText: 'Başarısız',
      successText: 'Başarılı',
      reloadText: 'Yeniden Yükle',
    },
  },
  guide: {
    next: 'Sonraki',
    skip: 'Atla',
    finish: 'Bitir',
    back: 'Geri',
  },
  comment: {
    collapsedText: 'Yanıtları göster',
    expandMoreText: 'Daha fazla yanıt göster',
    collapseText: 'Yanıtları gizle',
  },
  typography: {
    expandText: 'daha fazla',
    collapseText: 'daralt',
    copiedText: 'kopyalandı',
  },
  qrcode: {
    expiredText: 'süresi doldu',
    refreshText: 'yenile',
    scannedText: 'tarandı',
  },
  attachments: {
    status: {
      pending: 'Yükleniyor...',
      fail: 'Yükleme başarısız',
    },
  },
  chatActionbar: {
    actionBar: {
      replay: 'yeniden oluştur',
      copy: 'kopyala',
      good: 'beğen',
      bad: 'beğenme',
      share: 'paylaş',
      quote: 'alıntıla',
    },
  },
  chatRecord: {
    holdToTalk: 'Konuşmak için basılı tutun',
    requestAuth: 'Lütfen mikrofon iznine izin verin',
    releaseToCancel: 'İptal etmek için bırakın',
    releaseToSend: 'Göndermek için bırakın, iptal etmek için yukarı kaydırın',
    cancelText: 'İptal',
    sendText: 'Gönder',
    busyTip: 'Ses tanınıyor, lütfen bekleyin...',
    recognizeFailTip: 'Ses tanıma başarısız oldu, lütfen tekrar deneyin',
    missingPluginTip: 'Ses tanıma eklentisi WechatSI eksik',
    authSettingFail: 'Kayıt izni ayarları alınamadı',
    openSettingFail: 'Ayarlar açılamadı',
    systemMicTitle: 'Mikrofon kullanılamıyor',
    systemMicContent:
      'Telefonunuzun sisteminde "WeChat" için mikrofon izni devre dışı bırakılmış.\n\n' +
      'Sistem ayarlarından etkinleştirin:\n' +
      '- iOS: Ayarlar > WeChat > Mikrofon\n' +
      '- Android: Ayarlar > Uygulama Yönetimi > WeChat > İzinler > Mikrofon\n\n' +
      'Etkinleştirdikten sonra mini programa dönün ve tekrar deneyin.',
  },
  chatSender: {
    placeholder: 'lütfen mesaj girin...',
    sendText: 'gönder',
    stopText: 'durdur',
  },
  chatThinking: {
    status: {
      pending: 'düşünüyor...',
      complete: 'düşünme işlemi tamamlandı',
      stop: 'düşünme durduruldu',
    },
  },
};
