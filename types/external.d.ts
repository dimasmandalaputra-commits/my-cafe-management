declare module "compressorjs" {
  export default class Compressor {
    constructor(
      file: File,
      options: {
        quality?: number;
        convertSize?: number;
        success(result: Blob | File): void;
        error?(error: Error): void;
      }
    );
  }
}

declare module "flatpickr/dist/l10n/id.js" {
  export const Indonesian: any;
}
