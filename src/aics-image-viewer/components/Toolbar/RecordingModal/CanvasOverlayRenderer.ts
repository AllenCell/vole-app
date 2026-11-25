import { FOOTER_FONT_SIZE_PX, FOOTER_HEIGHT_PX } from "./constants";

export type CanvasOverlayOptions = {
  source: {
    setFrame: (frame: number) => Promise<void>;
    getCanvas: () => HTMLCanvasElement;
    /** Dimensions of the area to sample from in the source canvas, in pixels.*/
    dimensionsPx: [number, number];
    /**
     * Offset of the area to sample from in the source canvas, in pixels, from
     * the top left corner.
     */
    offsetPx: [number, number];
  };
  footer: {
    timestamp: {
      visible: boolean;
      getText: (frame: number) => string;
    };
  };
};

/**
 * Composites a source canvas to an offscreen canvas so that additional overlays
 * (scale bars, timestamps) can be drawn on top of it.
 */
export default class CanvasOverlayRenderer {
  private offscreenCanvas: OffscreenCanvas;

  constructor(private options: CanvasOverlayOptions) {
    // TODO: When footer is enabled, resize the offscreen canvas to account for
    // it (e.g. add height).
    const footerHeight = options.footer.timestamp.visible ? FOOTER_HEIGHT_PX : 0;
    this.offscreenCanvas = new OffscreenCanvas(
      options.source.dimensionsPx[0],
      options.source.dimensionsPx[1] + footerHeight
    );

    this.setFrame = this.setFrame.bind(this);
    this.getCanvas = this.getCanvas.bind(this);
  }

  private drawFooter(frame: number): void {
    if (!this.options.footer.timestamp.visible) {
      return;
    }
    const ctx = this.offscreenCanvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const text = this.options.footer.timestamp.getText(frame);
    ctx.save();
    // Draw footer bar
    ctx.fillStyle = "black";
    ctx.fillRect(0, this.offscreenCanvas.height - FOOTER_HEIGHT_PX, this.offscreenCanvas.width, FOOTER_HEIGHT_PX);

    // Draw timestamp text
    ctx.font = `${FOOTER_FONT_SIZE_PX}px sans-serif`;
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    ctx.fillStyle = "white";
    ctx.fillText(text, this.offscreenCanvas.width - 16, this.offscreenCanvas.height - 10);
    ctx.restore();
  }

  public async setFrame(frame: number): Promise<void> {
    await this.options.source.setFrame(frame);

    // Copy source canvas into offscreen canvas with dims at offset
    const [offsetX, offsetY] = this.options.source.offsetPx;
    const [width, height] = this.options.source.dimensionsPx;

    const ctx = this.offscreenCanvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(this.options.source.getCanvas(), offsetX, offsetY, width, height, 0, 0, width, height);
    }

    // TODO: Draw footer for scale bar and timestamp
    this.drawFooter(frame);
  }

  public getCanvas(): OffscreenCanvas {
    return this.offscreenCanvas;
  }
}
