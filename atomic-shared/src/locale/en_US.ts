/* eslint-disable camelcase */
import type { DeepPartial, GlobalConfigProvider } from '../components/config-provider.js';

/**
 * 英文语言包。
 *
 * 约定：只含 string 字段（locale 文案），行为默认值见 `defaultConfig`。
 */
export const en_US: DeepPartial<GlobalConfigProvider> = {
  pagination: {
    itemsPerPage: '{size} / page',
    jumpTo: 'Jump to',
    total: 'no items | 1 item | {count} items',
    totalPages: 'of {pages} pages',
  },
  table: {
    empty: 'Empty Data',
    loadingText: 'loading...',
    loadingMoreText: 'loading more',
  },
  select: {
    empty: 'No Data',
    loadingText: 'loading...',
  },
  combobox: {
    empty: 'No Data',
    loadingText: 'loading...',
  },
  autoComplete: {
    empty: 'No Data',
  },
  datePicker: {
    placeholder: 'Select date',
    clear: 'Clear',
    confirm: 'Confirm',
    preMonth: 'Previous Month',
    now: 'Now',
    nextMonth: 'Next Month',
    weekAbbreviation: 'W',
    months: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    quarters: ['Q1', 'Q2', 'Q3', 'Q4'],
    locale: 'en-US',
  },
  timePicker: {
    placeholder: 'Select time',
    confirm: 'Confirm',
    now: 'Now',
    anteMeridiem: 'AM',
    postMeridiem: 'PM',
  },
  dateRangePicker: {
    placeholder: ['Start date', 'End date'],
    separator: '~',
    clear: 'Clear',
  },
  tree: {
    empty: 'No Data',
  },
  empty: {
    titleText: {
      maintenance: 'Under Construction',
      success: 'Success',
      fail: 'Failure',
      empty: 'No Data',
      'network-error': 'Network Error',
    },
  },
  dialog: {
    cancel: 'Cancel',
    confirm: 'Confirm',
  },
  guide: {
    skip: 'Skip',
    prev: 'Previous',
    next: 'Next',
    finish: 'Finish',
  },
  colorPicker: {
    ariaLabel: 'Color picker',
    roledescription: '2D slider',
    hue: 'Hue',
    alpha: 'Alpha',
    saturationValue: 'Saturation: {value}',
    brightnessValue: 'Brightness: {value}',
    valueText: 'Saturation: {saturation}, Brightness: {brightness}, Hue: {hue}',
    valueTextBrightness: 'Brightness: {brightness}, Saturation: {saturation}, Hue: {hue}',
    hueValue: '{value}°',
    alphaValue: '{value}%',
  },
  upload: {
    sizeLimitMessage: 'File size must be less than {sizeLimit}',
    cancelUploadText: 'Cancel Upload',
    dragger: {
      dragDropText: 'Drop here',
      draggingText: 'Drag to this area',
      clickAndDragText: 'Click "Upload" or drag file to this area',
    },
    file: {
      fileNameText: 'File Name',
      fileSizeText: 'File Size',
      fileStatusText: 'Status',
      fileOperationText: 'Operation',
      fileOperationDateText: 'Uploaded',
    },
    progress: {
      uploadingText: 'Uploading',
      waitingText: 'Waiting',
      failText: 'Failed',
      successText: 'Success',
    },
    triggerUploadText: {
      fileInput: 'Upload',
      image: 'Click to upload',
      normal: 'Upload',
      reupload: 'Retry',
      continueUpload: 'Continue Upload',
      delete: 'Delete',
      uploading: 'Uploading',
    },
  },
};
