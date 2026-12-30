/* eslint-disable no-template-curly-in-string */
// 德语（德国）German (Germany)
import 'dayjs/locale/de';

export default {
  actionSheet: {
    cancel: 'Abbrechen',
  },
  calendar: {
    confirm: 'Bestätigen',
    title: 'Datum auswählen',
    weekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
    monthTitle: '{month} {year}',
    months: [
      'Januar',
      'Februar',
      'März',
      'April',
      'Mai',
      'Juni',
      'Juli',
      'August',
      'September',
      'Oktober',
      'November',
      'Dezember',
    ],
  },
  cascader: {
    title: 'Titel',
    placeholder: 'Optionen auswählen',
    filterPlaceholder: 'Suchen',
    empty: 'Keine passenden Optionen',
  },
  dropdownMenu: {
    reset: 'Zurücksetzen',
    confirm: 'Bestätigen',
  },
  dateTimePicker: {
    dayjsLocale: 'de',
    title: 'Datum auswählen',
    cancel: 'Abbrechen',
    confirm: 'Bestätigen',
    format: 'DD.MM.YYYY HH:mm:ss',
    months: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    yearLabel: '',
    monthLabel: '',
    dateLabel: '',
    hourLabel: '',
    minuteLabel: '',
    secondLabel: '',
  },
  form: {
    errorMessage: {
      date: '${name} ist ungültig',
      url: '${name} ist ungültig',
      required: '${name} ist erforderlich',
      whitespace: '${name} darf nicht leer sein',
      max: '${name} darf nicht länger als ${validate} Zeichen sein',
      min: '${name} muss mindestens ${validate} Zeichen lang sein',
      len: '${name} muss genau ${validate} Zeichen lang sein',
      enum: '${name} muss einer der folgenden Werte sein: ${validate}',
      idcard: '${name} ist ungültig',
      telnumber: '${name} ist ungültig',
      pattern: '${name} ist ungültig',
      validator: '${name} ist ungültig',
      boolean: '${name} ist kein boolescher Wert',
      number: '${name} muss eine Zahl sein',
    },
    colonText: ':',
  },
  picker: {
    cancel: 'Abbrechen',
    confirm: 'Bestätigen',
  },
  pullDownRefresh: {
    loadingTexts: [
      'Zum Aktualisieren nach unten ziehen',
      'Zum Aktualisieren loslassen',
      'Wird aktualisiert...',
      'Aktualisierung abgeschlossen',
    ],
  },
  rate: {
    texts: ['Sehr schlecht', 'Schlecht', 'Mittelmäßig', 'Gut', 'Sehr gut'],
    valueText: 'Bewertung: {value}',
    noValueText: 'Keine Bewertung',
  },
  tabBar: {
    newsAriaLabel: 'Neue Nachricht',
    moreNewsAriaLabel: 'Viele neue Nachrichten',
    haveMoreNewsAriaLabel: 'Nachrichten: {value}+',
    haveNewsAriaLabel: 'Nachrichten: {value}',
  },
  table: {
    empty: 'Keine Daten',
    confirmText: 'Bestätigen',
    resetText: 'Zurücksetzen',
    searchResultText:
      'Suche „{result}“. Keine Treffer. | Suche „{result}“. 1 Treffer. | Suche „{result}“. {count} Treffer.',
    clearFilterResultButtonText: 'Filter löschen',
    loadingText: 'Wird geladen...',
  },
  list: {
    loading: 'Wird geladen...',
    loadingMoreText: 'Tippen, um mehr zu laden',
    pulling: 'Zum Aktualisieren nach unten ziehen...',
    loosing: 'Zum Aktualisieren loslassen...',
    success: 'Aktualisierung abgeschlossen',
  },
  upload: {
    progress: {
      uploadingText: 'Wird hochgeladen...',
      waitingText: 'Ausstehend',
      failText: 'Hochladen fehlgeschlagen',
      successText: 'Erfolgreich hochgeladen',
      reloadText: 'Erneut hochladen',
    },
  },
  guide: {
    next: 'Weiter',
    skip: 'Überspringen',
    finish: 'Fertig',
    back: 'Zurück',
  },
  comment: {
    collapsedText: 'Antworten anzeigen',
    expandMoreText: 'Weitere Antworten anzeigen',
    collapseText: 'Einklappen',
  },
  typography: {
    expandText: 'Mehr',
    collapseText: 'Einklappen',
    copiedText: 'Kopiert',
  },
  qrcode: {
    expiredText: 'Abgelaufen',
    refreshText: 'Aktualisieren',
    scannedText: 'Gescannt',
  },
  attachments: {
    status: {
      pending: 'Wird hochgeladen...',
      fail: 'Hochladen fehlgeschlagen',
    },
  },
  chatActionbar: {
    actionBar: {
      replay: 'Neu generieren',
      copy: 'Kopieren',
      good: 'Gefällt mir',
      bad: 'Gefällt mir nicht',
      share: 'Teilen',
      quote: 'Zitieren',
    },
  },
  chatRecord: {
    holdToTalk: 'Zum Sprechen gedrückt halten',
    requestAuth: 'Bitte erlauben Sie den Zugriff auf das Mikrofon.',
    releaseToCancel: 'Zum Abbrechen loslassen',
    releaseToSend: 'Zum Senden loslassen, zum Abbrechen nach oben wischen',
    cancelText: 'Abbrechen',
    sendText: 'Senden',
    busyTip: 'Sprache wird erkannt, bitte warten...',
    recognizeFailTip: 'Spracherkennung fehlgeschlagen. Bitte versuchen Sie es erneut.',
    missingPluginTip: 'Das Spracherkennungs-Plugin WechatSI fehlt.',
    authSettingFail: 'Die Einstellungen für die Aufnahmeberechtigung konnten nicht abgerufen werden.',
    openSettingFail: 'Die Einstellungen konnten nicht geöffnet werden.',
    systemMicTitle: 'Mikrofon nicht verfügbar',
    systemMicContent:
      'Der Mikrofonzugriff für WeChat ist auf Ihrem Smartphone deaktiviert.\n\n' +
      'Aktivieren Sie ihn in den Systemeinstellungen:\n' +
      '- iOS: Einstellungen > WeChat > Mikrofon\n' +
      '- Android: Einstellungen > Apps > WeChat > Berechtigungen > Mikrofon\n\n' +
      'Kehren Sie dann zum Miniprogramm zurück und versuchen Sie es erneut.',
  },
  chatSender: {
    placeholder: 'Nachricht eingeben...',
    sendText: 'Senden',
    stopText: 'Stoppen',
  },
  chatThinking: {
    status: {
      pending: 'Denkt nach...',
      complete: 'Denkprozess abgeschlossen',
      stop: 'Denkprozess gestoppt',
    },
  },
};
