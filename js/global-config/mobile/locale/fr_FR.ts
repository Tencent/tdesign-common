/* eslint-disable no-template-curly-in-string */
// 法语（法国）French (France)
import 'dayjs/locale/fr';

export default {
  actionSheet: {
    cancel: 'Annuler',
  },
  calendar: {
    confirm: 'Confirmer',
    title: 'Sélectionner une date',
    weekdays: ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'],
    monthTitle: '{month} {year}',
    months: [
      'janvier',
      'février',
      'mars',
      'avril',
      'mai',
      'juin',
      'juillet',
      'août',
      'septembre',
      'octobre',
      'novembre',
      'décembre',
    ],
  },
  cascader: {
    title: 'Titre',
    placeholder: 'Sélectionner des options',
    filterPlaceholder: 'Rechercher',
    empty: 'Aucune option correspondante',
  },
  dropdownMenu: {
    reset: 'Réinitialiser',
    confirm: 'Confirmer',
  },
  dateTimePicker: {
    dayjsLocale: 'fr',
    title: 'Sélectionner une date',
    cancel: 'Annuler',
    confirm: 'Confirmer',
    format: 'DD/MM/YYYY HH:mm:ss',
    months: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
    yearLabel: '',
    monthLabel: '',
    dateLabel: '',
    hourLabel: '',
    minuteLabel: '',
    secondLabel: '',
  },
  form: {
    errorMessage: {
      date: '${name} est invalide',
      url: '${name} est invalide',
      required: '${name} est obligatoire',
      whitespace: '${name} ne peut pas être vide',
      max: '${name} ne peut pas dépasser ${validate} caractères',
      min: '${name} doit contenir au moins ${validate} caractères',
      len: '${name} doit contenir exactement ${validate} caractères',
      enum: "${name} doit être l'une des valeurs suivantes : ${validate}",
      idcard: '${name} est invalide',
      telnumber: '${name} est invalide',
      pattern: '${name} est invalide',
      validator: '${name} est invalide',
      boolean: "${name} n'est pas un booléen",
      number: '${name} doit être un nombre',
    },
    colonText: ' :',
  },
  picker: {
    cancel: 'Annuler',
    confirm: 'Confirmer',
  },
  pullDownRefresh: {
    loadingTexts: [
      'Tirez pour actualiser',
      'Relâchez pour actualiser',
      'Actualisation en cours...',
      'Actualisation terminée',
    ],
  },
  rate: {
    texts: ['Très mauvais', 'Mauvais', 'Moyen', 'Bon', 'Excellent'],
    valueText: 'Note : {value}',
    noValueText: 'Aucune note',
  },
  tabBar: {
    newsAriaLabel: 'Nouveau message',
    moreNewsAriaLabel: 'Nombreux messages',
    haveMoreNewsAriaLabel: 'Plus de {value} messages',
    haveNewsAriaLabel: 'Nombre de messages : {value}',
  },
  table: {
    empty: 'Aucune donnée',
    confirmText: 'Confirmer',
    resetText: 'Réinitialiser',
    searchResultText:
      'Recherche « {result} » : aucun résultat. | Recherche « {result} » : 1 résultat trouvé. | Recherche « {result} » : {count} résultats trouvés.',
    clearFilterResultButtonText: 'Effacer',
    loadingText: 'Chargement...',
  },
  list: {
    loading: 'Chargement...',
    loadingMoreText: 'Appuyez pour charger la suite',
    pulling: 'Tirez pour actualiser...',
    loosing: 'Relâchez pour actualiser...',
    success: 'Actualisation terminée',
  },
  upload: {
    progress: {
      uploadingText: 'Téléversement en cours...',
      waitingText: 'En attente',
      failText: 'Échec du téléversement',
      successText: 'Téléversement réussi',
      reloadText: 'Réessayer',
    },
  },
  guide: {
    next: 'Suivant',
    skip: 'Passer',
    finish: 'Terminer',
    back: 'Retour',
  },
  comment: {
    collapsedText: 'Afficher les réponses',
    expandMoreText: 'Voir plus de réponses',
    collapseText: 'Masquer les réponses',
  },
  typography: {
    expandText: 'Voir plus',
    collapseText: 'Réduire',
    copiedText: 'Copié',
  },
  qrcode: {
    expiredText: 'Expiré',
    refreshText: 'Actualiser',
    scannedText: 'Scanné',
  },
  attachments: {
    status: {
      pending: 'Téléversement en cours...',
      fail: 'Échec du téléversement',
    },
  },
  chatActionbar: {
    actionBar: {
      replay: 'Régénérer',
      copy: 'Copier',
      good: "J'aime",
      bad: "Je n'aime pas",
      share: 'Partager',
      quote: 'Citer',
    },
  },
  chatRecord: {
    holdToTalk: 'Maintenez le bouton enfoncé pour parler',
    requestAuth: 'Autorisez l’accès au microphone',
    releaseToCancel: 'Relâchez pour annuler',
    releaseToSend: 'Relâchez pour envoyer, glissez vers le haut pour annuler',
    cancelText: 'Annuler',
    sendText: 'Envoyer',
    busyTip: 'Reconnaissance vocale en cours, veuillez patienter...',
    recognizeFailTip: 'Échec de la reconnaissance vocale. Veuillez réessayer.',
    missingPluginTip: 'Le module de reconnaissance vocale WechatSI est manquant',
    authSettingFail: 'Impossible de récupérer les paramètres d’autorisation d’enregistrement',
    openSettingFail: 'Impossible d’ouvrir les paramètres',
    systemMicTitle: 'Impossible d’utiliser le microphone',
    systemMicContent:
      'L’accès de WeChat au microphone est désactivé sur votre téléphone.\n\n' +
      'Activez-le dans les paramètres du système :\n' +
      '- iOS : Réglages > WeChat > Microphone\n' +
      '- Android : Paramètres > Applications > WeChat > Autorisations > Microphone\n\n' +
      'Revenez ensuite au mini-programme et réessayez.',
  },
  chatSender: {
    placeholder: 'Saisissez un message...',
    sendText: 'Envoyer',
    stopText: 'Arrêter',
  },
  chatThinking: {
    status: {
      pending: 'Réflexion en cours...',
      complete: 'Réflexion terminée',
      stop: 'Réflexion interrompue',
    },
  },
};
