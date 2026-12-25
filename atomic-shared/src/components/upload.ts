export interface UploadConfig {
  cancelUploadText?: string;
  dragger?: {
    clickAndDragText?: string;
    dragDropText?: string;
    draggingText?: string;
  };
  file?: {
    fileNameText?: string;
    fileOperationDateText?: string;
    fileOperationText?: string;
    fileSizeText?: string;
    fileStatusText?: string;
  };
  progress?: {
    failText?: string;
    successText?: string;
    uploadingText?: string;
    waitingText?: string;
  };
  sizeLimitMessage?: string;
  triggerUploadText?: {
    fileInput?: string;
    image?: string;
    normal?: string;
    reupload?: string;
    continueUpload?: string;
    delete?: string;
    uploading?: string;
  };
}
