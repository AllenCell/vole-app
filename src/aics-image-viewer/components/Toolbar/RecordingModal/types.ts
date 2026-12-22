export const enum RangeMode {
  ALL,
  CUSTOM,
}

export const enum RecordingMode {
  SCREENSHOT,
  IMAGE_SEQUENCE,
  VIDEO_MP4,
}

export const enum VideoQuality {
  HIGH = "very-high",
  MEDIUM = "medium",
  LOW = "low",
}

export const enum RecordingAxis {
  T,
  X,
  Y,
  Z,
  // TODO: Turntable rotation
}

export type TimestampOverlayOptions = {
  visible: boolean;
  getText: (step: number) => string;
  fontSizePx: number;
  fontFamily: string;
  marginPx: number;
};

export type RecordingOverlayOptions = {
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
    timestamp: TimestampOverlayOptions;
  };
};
