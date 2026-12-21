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
  overlay: {
    timestamp: {
      visible: boolean;
      getText: (frame: number) => string;
      fontSizePx: number;
      fontFamily: string;
      marginPx: number;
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
    this.offscreenCanvas = new OffscreenCanvas(options.source.dimensionsPx[0], options.source.dimensionsPx[1]);

    this.setFrame = this.setFrame.bind(this);
    this.getCanvas = this.getCanvas.bind(this);
  }

  private drawTimestamp(frame: number): void {
    if (!this.options.overlay.timestamp.visible) {
      return;
    }
    const ctx = this.offscreenCanvas.getContext("2d");
    if (!ctx) {
      return;
    }
    ctx.save();

    // Draw timestamp text
    const text = this.options.overlay.timestamp.getText(frame);
    const fontSize = this.options.overlay.timestamp.fontSizePx;
    ctx.font = `${fontSize}px ${this.options.overlay.timestamp.fontFamily}`;
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillStyle = "white";
    const textLines = text.split("\n");
    for (let i = 0; i < textLines.length; i++) {
      ctx.fillText(
        textLines[i],
        this.offscreenCanvas.width - this.options.overlay.timestamp.marginPx,
        this.options.overlay.timestamp.marginPx + i * fontSize * 1.5
      );
    }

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
    this.drawTimestamp(frame);
  }

  public getCanvas(): OffscreenCanvas {
    return this.offscreenCanvas;
  }
}
