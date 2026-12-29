/* eslint-disable no-template-curly-in-string */
// 越南语（越南）Vietnamese
import 'dayjs/locale/vi';

export default {
  actionSheet: {
    cancel: 'Hủy',
  },
  calendar: {
    confirm: 'Xác nhận',
    title: 'Chọn ngày',
    weekdays: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
    monthTitle: '{month} năm {year}',
    months: [
      'Tháng 1',
      'Tháng 2',
      'Tháng 3',
      'Tháng 4',
      'Tháng 5',
      'Tháng 6',
      'Tháng 7',
      'Tháng 8',
      'Tháng 9',
      'Tháng 10',
      'Tháng 11',
      'Tháng 12',
    ],
  },
  cascader: {
    title: 'Tiêu đề',
    placeholder: 'Chọn tùy chọn',
    filterPlaceholder: 'Tìm kiếm',
    empty: 'Không có tùy chọn phù hợp',
  },
  dropdownMenu: {
    reset: 'Đặt lại',
    confirm: 'Xác nhận',
  },
  dateTimePicker: {
    dayjsLocale: 'vi',
    title: 'Chọn ngày',
    cancel: 'Hủy',
    confirm: 'Xác nhận',
    format: 'DD/MM/YYYY HH:mm:ss',
    months: [
      'Thg 1',
      'Thg 2',
      'Thg 3',
      'Thg 4',
      'Thg 5',
      'Thg 6',
      'Thg 7',
      'Thg 8',
      'Thg 9',
      'Thg 10',
      'Thg 11',
      'Thg 12',
    ],
    yearLabel: '',
    monthLabel: '',
    dateLabel: '',
    hourLabel: '',
    minuteLabel: '',
    secondLabel: '',
  },
  form: {
    errorMessage: {
      date: '${name} không hợp lệ',
      url: '${name} không hợp lệ',
      required: '${name} là bắt buộc',
      whitespace: '${name} không được để trống',
      max: '${name} không được vượt quá ${validate} ký tự',
      min: '${name} phải có ít nhất ${validate} ký tự',
      len: '${name} phải có đúng ${validate} ký tự',
      enum: '${name} phải là một trong các giá trị: ${validate}',
      idcard: '${name} không hợp lệ',
      telnumber: '${name} không hợp lệ',
      pattern: '${name} không hợp lệ',
      validator: '${name} không hợp lệ',
      boolean: '${name} phải là giá trị logic',
      number: '${name} phải là số',
    },
    colonText: ':',
  },
  picker: {
    cancel: 'Hủy',
    confirm: 'Xác nhận',
  },
  pullDownRefresh: {
    loadingTexts: ['Kéo xuống để làm mới', 'Thả để làm mới', 'Đang làm mới...', 'Đã làm mới'],
  },
  rate: {
    texts: ['Rất tệ', 'Tệ', 'Bình thường', 'Tốt', 'Rất tốt'],
    valueText: '{value} điểm',
    noValueText: 'Chưa đánh giá',
  },
  tabBar: {
    newsAriaLabel: 'Có tin nhắn mới',
    moreNewsAriaLabel: 'Có nhiều tin nhắn mới',
    haveMoreNewsAriaLabel: 'Có {value}+ tin nhắn',
    haveNewsAriaLabel: 'Có {value} tin nhắn',
  },
  table: {
    empty: 'Không có dữ liệu',
    confirmText: 'Xác nhận',
    resetText: 'Đặt lại',
    searchResultText: 'Tìm kiếm “{result}”, tìm thấy {count} kết quả',
    clearFilterResultButtonText: 'Xóa bộ lọc',
    loadingText: 'Đang tải...',
  },
  list: {
    loading: 'Đang tải...',
    loadingMoreText: 'Nhấn để tải thêm',
    pulling: 'Kéo xuống để làm mới...',
    loosing: 'Thả để làm mới...',
    success: 'Đã làm mới',
  },
  upload: {
    progress: {
      uploadingText: 'Đang tải lên...',
      waitingText: 'Đang chờ tải lên',
      failText: 'Tải lên thất bại',
      successText: 'Tải lên thành công',
      reloadText: 'Tải lên lại',
    },
  },
  guide: {
    next: 'Tiếp theo',
    skip: 'Bỏ qua',
    finish: 'Hoàn thành',
    back: 'Quay lại',
  },
  comment: {
    collapsedText: 'Hiện câu trả lời',
    expandMoreText: 'Xem thêm câu trả lời',
    collapseText: 'Thu gọn',
  },
  typography: {
    expandText: 'Xem thêm',
    collapseText: 'Thu gọn',
    copiedText: 'Đã sao chép',
  },
  qrcode: {
    expiredText: 'Đã hết hạn',
    refreshText: 'Làm mới',
    scannedText: 'Đã quét',
  },
  attachments: {
    status: {
      pending: 'Đang tải lên...',
      fail: 'Tải lên thất bại',
    },
  },
  chatActionbar: {
    actionBar: {
      replay: 'Tạo lại',
      copy: 'Sao chép',
      good: 'Thích',
      bad: 'Không thích',
      share: 'Chia sẻ',
      quote: 'Trích dẫn',
    },
  },
  chatRecord: {
    holdToTalk: 'Nhấn giữ để nói',
    requestAuth: 'Vui lòng cho phép truy cập micrô.',
    releaseToCancel: 'Thả để hủy',
    releaseToSend: 'Thả để gửi, vuốt lên để hủy',
    cancelText: 'Hủy',
    sendText: 'Gửi',
    busyTip: 'Đang nhận dạng giọng nói, vui lòng chờ...',
    recognizeFailTip: 'Không thể nhận dạng giọng nói. Vui lòng thử lại.',
    missingPluginTip: 'Thiếu phần bổ trợ nhận dạng giọng nói WechatSI.',
    authSettingFail: 'Không thể lấy thông tin cài đặt quyền ghi âm.',
    openSettingFail: 'Không thể mở phần cài đặt.',
    systemMicTitle: 'Không thể sử dụng micrô',
    systemMicContent:
      'Quyền truy cập micrô của WeChat đã bị tắt trên điện thoại.\n\n' +
      'Vui lòng bật quyền này trong phần cài đặt hệ thống:\n' +
      '- iOS: Cài đặt > WeChat > Micrô\n' +
      '- Android: Cài đặt > Ứng dụng > WeChat > Quyền > Micrô\n\n' +
      'Sau đó, quay lại chương trình nhỏ và thử lại.',
  },
  chatSender: {
    placeholder: 'Vui lòng nhập tin nhắn...',
    sendText: 'Gửi',
    stopText: 'Dừng',
  },
  chatThinking: {
    status: {
      pending: 'Đang suy nghĩ...',
      complete: 'Đã suy nghĩ xong',
      stop: 'Đã dừng suy nghĩ',
    },
  },
};
