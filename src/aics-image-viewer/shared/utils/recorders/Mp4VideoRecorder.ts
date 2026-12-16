import { BufferTarget, CanvasSource, getFirstEncodableVideoCodec, Mp4OutputFormat, Output, Quality } from "mediabunny";

import { VideoQuality } from "../../../components/Toolbar/RecordingModal/types";

import CanvasRecorder, { DEFAULT_RECORDING_OPTIONS, type RecordingOptions } from "./CanvasRecorder";

export enum VideoBitrate {
  HIGH = 1e8, // 100 Mbps
  MEDIUM = 1e7, // 10 Mbps
  LOW = 5e6, // 5 Mbps
}

export type VideoRecordingOptions = RecordingOptions & {
  /** Frames per second for video output. Default is 30 fps.*/
  fps: number;
  quality: VideoQuality;
};

const DEFAULT_OPTIONS: VideoRecordingOptions = {
  ...DEFAULT_RECORDING_OPTIONS,
  fps: 30,
  quality: VideoQuality.MEDIUM,
};

/**
 * Records frames to an MP4 file.
 */
export default class Mp4VideoRecorder extends CanvasRecorder<VideoRecordingOptions> {
  private output: Output<Mp4OutputFormat, BufferTarget>;
  private videoSource: CanvasSource | undefined;

  constructor(
    renderFrame: (frame: number) => Promise<void>,
    getCanvas: () => HTMLCanvasElement | OffscreenCanvas,
    options: Partial<VideoRecordingOptions>
  ) {
    super(renderFrame, getCanvas, { ...DEFAULT_OPTIONS, ...options });
    this.output = new Output({
      format: new Mp4OutputFormat(),
      target: new BufferTarget(),
    });
    this.output.setMetadataTags({
      date: new Date(),
    });
  }

  protected async setup(): Promise<void> {
    // avc preferred since it has better platform support. However,
    // it only works when the target canvas has even dimensions.
    // TODO: enforce even dimensions on View3D when recording starts.
    const codec = await getFirstEncodableVideoCodec(["avc", "av1", "vp9"], {
      width: this.getCanvas().width,
      height: this.getCanvas().height,
      quality: new Quality(this.options.quality),
    });
    if (!codec) {
      throw new Error("No encodable video codec found.");
    }

    this.videoSource = new CanvasSource(this.getCanvas(), {
      codec: codec,
      quality: new Quality(this.options.quality),
      // Video compression works by recording changes from one frame to the
      // next. Keyframes have the full frame data saved, so adding them in
      // ensures a smaller drop in frame quality. See
      // https://en.wikipedia.org/wiki/Key_frame for more details. Add a
      // keyframe every second. (1-2 seconds usually recommended)
      keyFrameInterval: 1,
      // Software-based encoding is less likely to have driver-related issues
      // and image artifacts.
      hardwareAcceleration: "prefer-software",
    });

    this.output.addVideoTrack(this.videoSource, { frameRate: this.options.fps });
    await this.output.start();
  }

  protected async recordFrame(frame: number): Promise<void> {
    // Account for frame skipping
    const frameIndex = Math.floor((frame - this.options.min) / this.options.frameIncrement);
    const fps = this.options.fps;
    const timestampSeconds = frameIndex / fps;
    const durationSeconds = 1 / fps;

    if (!this.isRecording()) {
      return;
    }
    await this.renderFrameCallback(frame);
    // Add the frame to the video encoder
    if (!this.videoSource) {
      throw new Error("Video source is not initialized.");
    }
    await this.videoSource.add(timestampSeconds, durationSeconds);
  }

  protected async onCompletedRecording(): Promise<void> {
    await this.output.finalize();
    const buffer = this.output.target.buffer;
    if (!buffer) {
      throw new Error("No video buffer found after finalizing the output.");
    }
    // Download the finished video file
    const videoBlob = new Blob([buffer], { type: "video/mp4" });
    const url = URL.createObjectURL(videoBlob);
    this.download(this.options.prefix + ".mp4", url);
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  public static isSupported(): boolean {
    // Check if WebCodecs API exists. `mediabunny` uses the WebCodecs API
    // internally.
    return typeof VideoEncoder === "function";
  }

  protected async cleanup(): Promise<void> {
    await super.cleanup();
    await this.output.cancel();
    if (this.videoSource) {
      this.videoSource.close();
    }
  }
}
