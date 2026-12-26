import { isFunction } from 'lodash-es';
/* eslint-disable no-param-reassign */
import log from '../log/log';
import { UploadFile, XhrOptions } from './types';
import { getCurrentDate } from './utils';

export default function xhr({
  method = 'POST',
  action,
  withCredentials = false,
  headers = {},
  data = {},
  file,
  files = [],
  name = 'file',
  useMockProgress = true,
  mockProgressDuration = 300,
  formatRequest,
  onError,
  onProgress,
  onSuccess,
}: XhrOptions) {
  // support files
  const innerFiles: UploadFile[] = files || [];
  let percent = 0;

  // eslint-disable-next-line no-shadow
  const xhr = new XMLHttpRequest();
  if (withCredentials) {
    xhr.withCredentials = true;
  }

  let timer1: ReturnType<typeof setInterval>;
  let timer2: ReturnType<typeof setTimeout>;
  let finished = false;
  const stopMockProgress = () => {
    finished = true;
    clearInterval(timer1);
    clearTimeout(timer2);
  };

  if (useMockProgress && files[0]?.status === 'progress') {
    // 超过 500 毫秒再开启虚拟进度
    timer2 = setTimeout(() => {
      if (finished) return;
      // 只有真实进度一直不存在时才需要模拟进度
      timer1 = setInterval(() => {
        if (finished) return;
        if (percent + 10 < 100) {
          percent = Math.max(percent + 10, percent);
          if (files[0] && percent !== files[0].percent) {
            files[0].percent = percent;
            onProgress({
              percent,
              file: file || innerFiles[0],
              files: innerFiles.map((file) => ({ ...file, percent })),
              type: 'mock',
              XMLHttpRequest: xhr,
            });
          }
        } else {
          clearInterval(timer1);
        }
      }, mockProgressDuration);
    }, mockProgressDuration);
  }

  let requestData: { [key: string]: any } = {};
  if (data) {
    const extraData = isFunction(data) ? data(innerFiles) : data;
    Object.assign(requestData, extraData);
  }
  innerFiles.forEach((file, index) => {
    const fileField = innerFiles.length > 1 ? `${name}[${index}]` : name;
    requestData[fileField] = file.raw;
  });
  if (innerFiles.length === 1) {
    requestData[name] = innerFiles[0].raw;
  } else {
    requestData[name] = innerFiles.map((file) => file.raw);
  }
  requestData.length = innerFiles.length;

  if (formatRequest) {
    requestData = formatRequest(requestData);
  }

  // set send data
  const formData = new FormData();
  Object.keys(requestData).forEach((key) => {
    const dataValue = requestData[key];
    if (Array.isArray(dataValue)) {
      dataValue.forEach((value) => {
        formData.append(key, value);
      });
    } else {
      formData.append(key, dataValue);
    }
  });

  xhr.open(method, action, true);
  // custom request headers
  Object.keys(headers).forEach((key) => {
    xhr.setRequestHeader(key, headers[key]);
  });

  xhr.onerror = (event: ProgressEvent) => {
    stopMockProgress();
    onError({ event, file, files: innerFiles, XMLHttpRequest: xhr });
  };

  xhr.ontimeout = (event) => {
    stopMockProgress();
    onError({ event, file, files: innerFiles, XMLHttpRequest: xhr });
  };

  xhr.onabort = stopMockProgress;

  if (xhr.upload) {
    xhr.upload.onprogress = (event: ProgressEvent) => {
      const realPercent = event.total > 0 ? Math.round((event.loaded / event.total) * 100) : 0;

      if (realPercent <= percent) return;
      percent = realPercent;
      // 同步真实进度到文件对象，确保进度展示和回调数据一致
      innerFiles.forEach((item) => {
        item.percent = percent;
      });
      const progressFiles = innerFiles.map((item) => ({ ...item, percent }));
      onProgress({
        event,
        percent,
        file: file || progressFiles[0],
        files: progressFiles,
        type: 'real',
        XMLHttpRequest: xhr,
      });
    };
  }

  // eslint-disable-next-line consistent-return
  xhr.onload = (event: ProgressEvent) => {
    stopMockProgress();
    let response: { [key: string]: any } = {};
    response.XMLHttpRequest = xhr;
    const isFail = xhr.status < 200 || xhr.status >= 300;
    if (isFail) {
      return onError({
        event,
        file,
        files: innerFiles,
        response,
        XMLHttpRequest: xhr,
      });
    }
    const text = xhr.responseText || xhr.response;
    try {
      response = JSON.parse(text);
    } catch (e) {
      response = text;
      log.error('Upload', 'response does not a valid json');
    }
    innerFiles.forEach((file) => {
      file.percent = 100;
      file.status = 'success';
      // 如果上传请求返回结果没有上传日期，则使用电脑当前日期显示
      file.uploadTime = response?.uploadTime || getCurrentDate();
    });
    if (typeof response === 'object') {
      response.XMLHttpRequest = xhr;
    }
    onSuccess({
      event,
      file: file || innerFiles[0],
      files: [...innerFiles],
      XMLHttpRequest: xhr,
      response,
    });
  };

  xhr.send(formData);
  // @ts-ignore
  xhr.upload.requestParams = requestData;
  // @ts-ignore
  xhr.upload.requestHeaders = headers;

  return xhr;
}
