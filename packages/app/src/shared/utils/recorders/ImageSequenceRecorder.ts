import CanvasRecorder, { DEFAULT_RECORDING_OPTIONS, type RecordingOptions } from "./CanvasRecorder.js";

export type ImageRecordingOptions = RecordingOptions & {
  /** Minimum digits for exported file numbers. If a frame number's string length
   * is smaller than this, pads the filename with 0 to reach the minimum.
   *
   * If no `minDigits` is provided, uses the number of digits in max.
   *
   * ex: if `minDigits=3`, then frame 12 will be saved as `012`.
   */
  minDigits?: number;
};

/**
 * Downloads each frame as a PNG image.
 */
export default class ImageSequenceRecorder extends CanvasRecorder<ImageRecordingOptions> {
  constructor(
    renderFrameCallback: (frame: number) => Promise<void>,
    getCanvas: () => HTMLCanvasElement | OffscreenCanvas,
    options: Partial<ImageRecordingOptions>
  ) {
    super(renderFrameCallback, getCanvas, { ...DEFAULT_RECORDING_OPTIONS, ...options });
  }

  protected async recordFrame(frame: number): Promise<void> {
    const minDigits = this.options.minDigits || this.options.max.toString().length || 1;

    await this.renderFrameCallback(frame);
    const canv = this.getCanvas();

    let dataUrl: string;
    if (canv instanceof HTMLCanvasElement) {
      dataUrl = canv.toDataURL("image/png");
    } else {
      // OffscreenCanvas
      try {
        const blob = await canv.convertToBlob();
        dataUrl = URL.createObjectURL(blob);
      } catch (error) {
        console.error(error);
        throw new Error(
          "Image capture failed; the resolution may be too high to render. See console for more details."
        );
      }
    }

    const frameSuffix: string = frame.toString().padStart(minDigits, "0");
    const downloadFilename = `${this.options.prefix}${frameSuffix}.png`;
    this.download(downloadFilename, dataUrl);
  }
}
