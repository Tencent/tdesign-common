/* eslint-disable no-template-curly-in-string */
// 葡萄牙语（巴西）Portuguese (Brazil)
import 'dayjs/locale/pt-br';

export default {
  actionSheet: {
    cancel: 'Cancelar',
  },
  calendar: {
    confirm: 'Confirmar',
    title: 'Selecione a data',
    weekdays: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    monthTitle: '{month} de {year}',
    months: [
      'janeiro',
      'fevereiro',
      'março',
      'abril',
      'maio',
      'junho',
      'julho',
      'agosto',
      'setembro',
      'outubro',
      'novembro',
      'dezembro',
    ],
  },
  cascader: {
    title: 'Título',
    placeholder: 'Selecione as opções',
    filterPlaceholder: 'Pesquisar',
    empty: 'Nenhuma opção encontrada',
  },
  dropdownMenu: {
    reset: 'Redefinir',
    confirm: 'Confirmar',
  },
  dateTimePicker: {
    dayjsLocale: 'pt-br',
    title: 'Selecione a data',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    format: 'DD/MM/YYYY HH:mm:ss',
    months: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    yearLabel: '',
    monthLabel: '',
    dateLabel: '',
    hourLabel: '',
    minuteLabel: '',
    secondLabel: '',
  },
  form: {
    errorMessage: {
      date: 'O campo “${name}” é inválido',
      url: 'O campo “${name}” é inválido',
      required: 'O campo “${name}” é obrigatório',
      whitespace: 'O campo “${name}” não pode estar vazio',
      max: '${name} não pode ter mais de ${validate} caracteres',
      min: '${name} deve ter pelo menos ${validate} caracteres',
      len: '${name} deve ter exatamente ${validate} caracteres',
      enum: '${name} deve ser um dos seguintes valores: ${validate}',
      idcard: 'O campo “${name}” é inválido',
      telnumber: 'O campo “${name}” é inválido',
      pattern: 'O campo “${name}” é inválido',
      validator: 'O campo “${name}” é inválido',
      boolean: '${name} deve ser um valor booleano',
      number: '${name} deve ser um número',
    },
    colonText: ':',
  },
  picker: {
    cancel: 'Cancelar',
    confirm: 'Confirmar',
  },
  pullDownRefresh: {
    loadingTexts: ['Puxe para atualizar', 'Solte para atualizar', 'Atualizando...', 'Atualização concluída'],
  },
  rate: {
    texts: ['Péssimo', 'Ruim', 'Regular', 'Bom', 'Excelente'],
    valueText: 'Nota: {value}',
    noValueText: 'Sem avaliação',
  },
  tabBar: {
    newsAriaLabel: 'Nova mensagem',
    moreNewsAriaLabel: 'Muitas mensagens novas',
    haveMoreNewsAriaLabel: 'Mensagens: {value}+',
    haveNewsAriaLabel: 'Mensagens: {value}',
  },
  table: {
    empty: 'Nenhum dado',
    confirmText: 'Confirmar',
    resetText: 'Redefinir',
    searchResultText:
      'Busca por “{result}”. Nenhum item encontrado. | Busca por “{result}”. 1 item encontrado. | Busca por “{result}”. {count} itens encontrados.',
    clearFilterResultButtonText: 'Limpar filtros',
    loadingText: 'Carregando...',
  },
  list: {
    loading: 'Carregando...',
    loadingMoreText: 'Toque para carregar mais',
    pulling: 'Puxe para atualizar...',
    loosing: 'Solte para atualizar...',
    success: 'Atualização concluída',
  },
  upload: {
    progress: {
      uploadingText: 'Fazendo upload...',
      waitingText: 'Aguardando envio',
      failText: 'Falha no envio',
      successText: 'Enviado com sucesso',
      reloadText: 'Enviar novamente',
    },
  },
  guide: {
    next: 'Próximo',
    skip: 'Pular',
    finish: 'Concluir',
    back: 'Voltar',
  },
  comment: {
    collapsedText: 'Mostrar respostas',
    expandMoreText: 'Mostrar mais respostas',
    collapseText: 'Recolher',
  },
  typography: {
    expandText: 'Mais',
    collapseText: 'Recolher',
    copiedText: 'Copiado',
  },
  qrcode: {
    expiredText: 'Expirado',
    refreshText: 'Atualizar',
    scannedText: 'Escaneado',
  },
  attachments: {
    status: {
      pending: 'Fazendo upload...',
      fail: 'Falha no envio',
    },
  },
  chatActionbar: {
    actionBar: {
      replay: 'Regenerar',
      copy: 'Copiar',
      good: 'Curtir',
      bad: 'Não curtir',
      share: 'Compartilhar',
      quote: 'Citar',
    },
  },
  chatRecord: {
    holdToTalk: 'Mantenha pressionado para falar',
    requestAuth: 'Permita o acesso ao microfone.',
    releaseToCancel: 'Solte para cancelar',
    releaseToSend: 'Solte para enviar ou deslize para cima para cancelar',
    cancelText: 'Cancelar',
    sendText: 'Enviar',
    busyTip: 'Reconhecendo a fala, aguarde...',
    recognizeFailTip: 'Falha no reconhecimento de fala. Tente novamente.',
    missingPluginTip: 'O plugin de reconhecimento de fala WechatSI está ausente.',
    authSettingFail: 'Não foi possível obter as configurações de permissão de gravação.',
    openSettingFail: 'Não foi possível abrir as configurações.',
    systemMicTitle: 'Não foi possível usar o microfone',
    systemMicContent:
      'O acesso do WeChat ao microfone está desativado no celular.\n\n' +
      'Ative o acesso nas configurações do sistema:\n' +
      '- iOS: Ajustes > WeChat > Microfone\n' +
      '- Android: Configurações > Apps > WeChat > Permissões > Microfone\n\n' +
      'Depois, volte ao miniprograma e tente novamente.',
  },
  chatSender: {
    placeholder: 'Digite sua mensagem...',
    sendText: 'Enviar',
    stopText: 'Parar',
  },
  chatThinking: {
    status: {
      pending: 'Pensando...',
      complete: 'Raciocínio concluído',
      stop: 'Raciocínio interrompido',
    },
  },
};
