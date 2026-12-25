/* eslint-disable camelcase */
import type { DeepPartial, GlobalConfigProvider } from '../components/config-provider.js';

/**
 * 中文语言包。
 *
 * 约定：只含 string 字段（locale 文案），行为默认值见 `defaultConfig`。
 */
export const zh_CN: DeepPartial<GlobalConfigProvider> = {
  pagination: {
    itemsPerPage: '{size} 条/页',
    jumpTo: '跳至',
    total: '共 {count} 条数据',
    totalPages: '/ {pages} 页',
  },
  table: {
    empty: '暂无数据',
    loadingText: '正在加载中，请稍后',
    loadingMoreText: '点击加载更多',
  },
  select: {
    empty: '暂无数据',
    loadingText: '正在加载中，请稍后',
  },
  combobox: {
    empty: '暂无数据',
    loadingText: '正在加载中，请稍后',
  },
  autoComplete: {
    empty: '暂无数据',
  },
  datePicker: {
    placeholder: '请选择日期',
    clear: '清除',
    confirm: '确定',
    preMonth: '上个月',
    now: '当前',
    nextMonth: '下个月',
    weekAbbreviation: '周',
    months: ['1 月', '2 月', '3 月', '4 月', '5 月', '6 月', '7 月', '8 月', '9 月', '10 月', '11 月', '12 月'],
    quarters: ['一季度', '二季度', '三季度', '四季度'],
    locale: 'zh-CN',
  },
  timePicker: {
    placeholder: '请选择时间',
    confirm: '确定',
    now: '此刻',
    anteMeridiem: '上午',
    postMeridiem: '下午',
  },
  dateRangePicker: {
    placeholder: ['请选择开始日期', '请选择结束日期'],
    separator: '~',
    clear: '清除',
  },
  tree: {
    empty: '暂无数据',
  },
  empty: {
    titleText: {
      maintenance: '建设中',
      success: '成功',
      fail: '失败',
      empty: '暂无数据',
      'network-error': '网络错误',
    },
  },
  dialog: {
    cancel: '取消',
    confirm: '确认',
  },
  guide: {
    skip: '跳过',
    prev: '上一步',
    next: '下一步',
    finish: '完成',
  },
  colorPicker: {
    ariaLabel: '拾色器',
    roledescription: '2D 滑块',
    hue: '色相',
    alpha: '透明度',
    saturationValue: '饱和度：{value}',
    brightnessValue: '亮度：{value}',
    valueText: '饱和度：{saturation}，亮度：{brightness}，色相：{hue}',
    valueTextBrightness: '亮度：{brightness}，饱和度：{saturation}，色相：{hue}',
    hueValue: '{value}°',
    alphaValue: '{value}%',
  },
  upload: {
    sizeLimitMessage: '文件大小不能超过 {sizeLimit}',
    cancelUploadText: '取消上传',
    dragger: {
      dragDropText: '释放鼠标',
      draggingText: '拖拽到此区域',
      clickAndDragText: '点击上方“选择文件”或将文件拖拽到此区域',
    },
    file: {
      fileNameText: '文件名',
      fileSizeText: '文件大小',
      fileStatusText: '状态',
      fileOperationText: '操作',
      fileOperationDateText: '上传日期',
    },
    progress: {
      uploadingText: '上传中',
      waitingText: '待上传',
      failText: '上传失败',
      successText: '上传成功',
    },
    triggerUploadText: {
      fileInput: '选择文件',
      image: '点击上传图片',
      normal: '点击上传',
      reupload: '重新选择',
      continueUpload: '继续选择',
      delete: '删除',
      uploading: '上传中',
    },
  },
};
