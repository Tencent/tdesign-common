import type { ImageInfo } from '../components/image-viewer.js';

const isSameOrigin = (url: string) => {
  try {
    const imgUrl = new URL(url, window.location.href);
    return imgUrl.origin === window.location.origin;
  } catch {
    return false;
  }
};

const directDownload = (imgSrc: string, name: string) => {
  const a = document.createElement('a');
  a.download = name;
  a.href = imgSrc;
  a.click();
  a.remove();
};

const fileDownload = (obj: Blob | MediaSource, name: string) => {
  const url = URL.createObjectURL(obj);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

const canvasDownload = (imgSrc: string, name: string) => {
  const image = new Image();
  image.setAttribute('crossOrigin', 'anonymous');

  image.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;

    const context = canvas.getContext('2d');
    if (context) {
      context.drawImage(image, 0, 0, image.width, image.height);
    }

    const extension = name.split('.').pop()?.toLowerCase() || 'png';
    const mimeType = `image/${extension === 'jpg' ? 'jpeg' : extension}`;

    canvas.toBlob((blob) => {
      if (blob) fileDownload(blob, name);
    }, mimeType);
  };
  image.src = imgSrc;
};

/**
 * 下载图片。同源直接走 `<a download>`，跨域走 canvas 转 blob 再下载。
 * 传入 File 时直接用对象 URL 下载。
 */
export const downloadImage = (imgSrc: string | File): void => {
  const randomName = Math.random().toString(32).slice(2);

  if (imgSrc instanceof File) {
    fileDownload(imgSrc, imgSrc.name);
    return;
  }

  // 参考 https://github.com/Tencent/tdesign-vue-next/issues/2936
  const name = imgSrc?.split?.('?')?.[0]?.split?.('#')?.[0]?.split?.('/').pop() || randomName;

  if (isSameOrigin(imgSrc)) {
    directDownload(imgSrc, name);
  } else {
    canvasDownload(imgSrc, name);
  }
};

const isImageInfo = (image: string | File | ImageInfo): image is ImageInfo =>
  !!image && typeof image !== 'string' && !(image instanceof File);

/**
 * 将 `images` prop 规范化为统一的 `ImageInfo[]`。
 * string / File 会被当作主图，缩略图缺省回退到主图，download 缺省为 true。
 */
export const formatImages = (images: Array<string | File | ImageInfo> | undefined): ImageInfo[] => {
  if (!Array.isArray(images)) return [];
  return images.map((item) => {
    if (isImageInfo(item)) {
      return {
        download: true,
        thumbnail: item.mainImage,
        ...item,
      };
    }
    return {
      mainImage: item,
      thumbnail: item,
      download: true,
    };
  });
};
