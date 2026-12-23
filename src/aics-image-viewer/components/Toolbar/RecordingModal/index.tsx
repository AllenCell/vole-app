import type { AxisName as VCAxisName, View3d, Volume, VolumeDims } from "@aics/vole-core";
import { Button, Input, InputNumber, Modal, Radio, Tooltip } from "antd";
import React, { type ReactElement, useCallback, useEffect, useMemo, useRef, useState } from "react";

import { TOOLTIP_TRIGGER } from "../../../shared/constants";
import type { XYZ } from "../../../shared/types";
import { clamp } from "../../../shared/utils/math";
import type PlayControls from "../../../shared/utils/playControls";
import { select, useViewerState } from "../../../state/store";
import { ViewMode } from "../../../state/types";
import { FlexColumnAlignCenter, FlexRowAlignCenter } from "../../shared/utils";
import { RangeMode, RecordingAxis, RecordingMode, type RecordingOverlayOptions, VideoQuality } from "./types";
import {
  getApproximateVideoFilesizeMb,
  getCanvasDimensions,
  getDefaultFullCrop,
  getDurationLabel,
  getExportDimensions,
  getFrameCount,
  getTotalSteps,
  getVolumeTimestamp,
  useCrop,
  useViewportDimensions,
} from "./utils";

import type { RecordingOptions } from "../../../shared/utils/recorders/CanvasRecorder";
import type CanvasRecorder from "../../../shared/utils/recorders/CanvasRecorder";
import ImageSequenceRecorder from "../../../shared/utils/recorders/ImageSequenceRecorder";
import Mp4VideoRecorder from "../../../shared/utils/recorders/Mp4VideoRecorder";
import { SettingsContainer, SettingsItem } from "../../shared/SettingsContainer";
import StyledInlineProgress from "../../shared/StyledInlineProgress";
import CanvasOverlayRenderer from "./CanvasOverlayRenderer";
import RecordingCropPreview from "./RecordingCropPreview";
import RecordingDimensionControls from "./RecordingDimensionControls";
import RecordingRangeControl from "./RecordingRangeControl";

import styles from "./styles.module.css";

// Maximum image resolution (width or height) in pixels
const MAX_IMAGE_RESOLUTION = 8192;

const enum RecordingHtmlIds {
  FINAL_DIMENSIONS_TEXT = "recording-modal-final-dimensions-text",
  FPS_INPUT = "recording-modal-fps-input",
  VIDEO_QUALITY_RADIO = "recording-modal-video-quality-radio",
  IMAGE_FILENAME_INPUT = "recording-modal-image-filename-input",
}

type RecordingModalProps = {
  view3d: View3d;
  volume: Volume;
  playControls: PlayControls;
  open: boolean;
  setIsOpen: (open: boolean) => void;
  setCanvasResolution(resolution: [number, number] | null): void;
  multiscaleIndex?: number;
  multiscaleDims?: VolumeDims[];
};

const RECORDING_CARD_SETTINGS_INDENT_PX = 5;
const RECORDING_SETTINGS_INDENT_PX = 18;

const VIEW_MODE_TO_AXIS = {
  [ViewMode.xy]: "z" as VCAxisName,
  [ViewMode.xz]: "y" as VCAxisName,
  [ViewMode.yz]: "x" as VCAxisName,
};
const RECORDING_AXIS_TO_AXIS: Record<RecordingAxis, VCAxisName> = {
  [RecordingAxis.T]: "t" as VCAxisName,
  [RecordingAxis.X]: "x" as VCAxisName,
  [RecordingAxis.Y]: "y" as VCAxisName,
  [RecordingAxis.Z]: "z" as VCAxisName,
};

export default function RecordingModal(props: RecordingModalProps): ReactElement {
  //////////////////////////////////////////////////////////
  //// MARK: State
  //////////////////////////////////////////////////////////

  const changeViewerSetting = useViewerState(select("changeViewerSetting"));
  const viewMode = useViewerState(select("viewMode"));

  const originalFrameRef = useRef(0);
  const originalSliceRef = useRef<XYZ<number>>({ x: 0.5, y: 0.5, z: 0.5 });
  const modalContainerRef = useRef<HTMLDivElement | null>(null);
  const exportModalRef = useRef<HTMLDivElement | null>(null);

  const {
    open: isModalOpen,
    setIsOpen: _setIsModalOpen,
    view3d,
    volume,
    playControls,
    setCanvasResolution,
    multiscaleIndex,
    multiscaleDims,
  } = props;

  const [image, setImage] = useState<string>();

  const [isRecording, setIsRecording] = useState(false);
  const [isPlayingCloseAnimation, setIsPlayingCloseAnimation] = useState(false);
  const [percentComplete, setPercentComplete] = useState(0);
  const recorderRef = useRef<CanvasRecorder<any> | null>(null);
  const [errorText, setErrorText] = useState("");
  const [recordingMode, setRecordingMode] = useState(RecordingMode.SCREENSHOT);

  //// Multiscale level and axis
  const useExactScaleLevel = useViewerState(select("useExactScaleLevel"));
  const scaleLevelIndex = useViewerState(select("scaleLevelIndex"));
  const [targetScaleLevel, setTargetScaleLevel] = useState<number>(
    useExactScaleLevel ? scaleLevelIndex : (multiscaleIndex ?? 0)
  );
  // Modifying the selected targetScaleLevel or starting the recording will
  // temporarily override the selected scale level state; these refs are used to
  // reset it afterwards.
  const prevUseExactScaleLevelRef = useRef(useExactScaleLevel);
  const prevScaleLevelIndexRef = useRef(scaleLevelIndex);

  const [recordingAxis, setRecordingAxis] = useState(RecordingAxis.T);

  //// Frame range
  const totalSteps = getTotalSteps(multiscaleDims, targetScaleLevel, recordingAxis);
  const [rangeMode, setRangeMode] = useState(RangeMode.ALL);
  // Uses 1-based indexing to match rest of Vol-E UI.
  const [customMin, setCustomMin] = useState(1);
  const [customMax, setCustomMax] = useState(totalSteps);
  const [frameIncrement, setFrameIncrement] = useState(1);

  //// Dimensions and cropping
  const viewportDimensions = useViewportDimensions(view3d, async () => {
    view3d.capture((dataUrl: string) => setImage(dataUrl));
  });
  const [dimensionsInput, setDimensionsInput] = useState<[number, number]>(viewportDimensions);
  const [aspectRatio, setAspectRatio] = useState<number | null>(1);
  const [showTimestamp, setShowTimestamp] = useState(true);
  const exportDimensions = useMemo(
    () => getExportDimensions(dimensionsInput, recordingMode === RecordingMode.VIDEO_MP4),
    [dimensionsInput, recordingMode]
  );
  const [percentCrop, setPercentCrop] = useCrop(
    viewportDimensions,
    dimensionsInput,
    setDimensionsInput,
    aspectRatio,
    isRecording
  );

  const sizeWarningText = useMemo(() => {
    const { canvasDimensionsPx } = getCanvasDimensions(exportDimensions, percentCrop);
    if (exportDimensions[0] > MAX_IMAGE_RESOLUTION || exportDimensions[1] > MAX_IMAGE_RESOLUTION) {
      return "The frame size is too large (max 8192)";
    } else if (canvasDimensionsPx[0] > MAX_IMAGE_RESOLUTION || canvasDimensionsPx[1] > MAX_IMAGE_RESOLUTION) {
      return "The crop is too small for the selected resolution.";
    }
    return undefined;
  }, [exportDimensions, percentCrop]);

  //// Image prefix
  const defaultImagePrefix = useMemo(() => {
    return `${volume.imageInfo.imageInfo.name}-${exportDimensions[0]}x${exportDimensions[1]}`;
  }, [exportDimensions, volume]);

  const [imagePrefixInput, setImagePrefixInput] = useState(defaultImagePrefix);
  const [useDefaultImagePrefix, setUseDefaultImagePrefix] = useState(true);

  const imagePrefix = useMemo((): string => {
    if (useDefaultImagePrefix) {
      if (recordingMode === RecordingMode.IMAGE_SEQUENCE || recordingMode === RecordingMode.SCREENSHOT) {
        // Add separator between prefix and frame number
        return defaultImagePrefix + "-";
      } else {
        return defaultImagePrefix;
      }
    } else {
      return imagePrefixInput;
    }
  }, [useDefaultImagePrefix, defaultImagePrefix, imagePrefixInput, recordingMode]);

  //// Video settings
  const [fps, setFps] = useState(12);
  const [videoQuality, setVideoQuality] = useState(VideoQuality.MEDIUM);

  //// Overlay config
  const [timestampText, setTimestampText] = useState("");

  const overlayOptions: RecordingOverlayOptions["overlay"] = useMemo(() => {
    // Scale text by the dimension size; at 1000px, the font size will be 16px.
    const maxDim = Math.max(exportDimensions[0], exportDimensions[1]);
    const fontScale = maxDim / 1000;
    return {
      timestamp: {
        fontSizePx: 16 * fontScale,
        fontFamily: '"Open Sans", Lato, sans-serif',
        marginPx: 8 * fontScale,
        visible: showTimestamp,
        getText: (currSlice: number) => {
          let allSlices = useViewerState.getState().slice;
          if (recordingAxis !== RecordingAxis.T && recordingMode !== RecordingMode.SCREENSHOT) {
            // currSlice param is spatial. Normalize to [0, 1] range and
            // apply, since useViewerState.slice does not update during
            // recording.
            allSlices = { ...allSlices, [RECORDING_AXIS_TO_AXIS[recordingAxis]]: currSlice / totalSteps };
          }
          const timestamp = getVolumeTimestamp(volume, recordingAxis, viewMode, allSlices);
          setTimestampText(timestamp);
          return timestamp;
        },
      },
    };
  }, [showTimestamp, recordingAxis, recordingMode, totalSteps, volume, viewMode, exportDimensions]);

  //////////////////////////////////////////////////////////
  //// MARK: State Handlers
  //////////////////////////////////////////////////////////

  useEffect(() => {
    // Update timestamp text whenever the modal is open and not recording;
    // during recording it is updated by the overlay getText callback.
    if (!isRecording && isModalOpen) {
      setTimestampText(getVolumeTimestamp(volume, recordingAxis, viewMode, useViewerState.getState().slice));
    }
  }, [isRecording, isModalOpen, volume, recordingAxis, viewMode, multiscaleIndex]);

  // Bound max and min by the total number of steps, only when the modal is
  // open. This prevents the bounds from changing unexpectedly if the user
  // toggles between multiple view modes and back while the modal is closed.
  useEffect(() => {
    if (isModalOpen) {
      setCustomMin((min) => clamp(min, 0, totalSteps));
      setCustomMax((max) => clamp(max, 0, totalSteps));
    }
  }, [isModalOpen, totalSteps]);

  // Validate selected axis against view mode, only when the modal is open. This
  // prevents changes to the view mode from updating user selections while the
  // modal is closed.
  useEffect(() => {
    if (!isModalOpen) {
      return;
    }
    // TODO: Also allow planar view modes when triple-axis view is selected
    // const isTripleAxisView = ...
    if (viewMode !== ViewMode.xy && recordingAxis === RecordingAxis.Z) {
      setRecordingAxis(RecordingAxis.T);
    }
    if (viewMode !== ViewMode.xz && recordingAxis === RecordingAxis.Y) {
      setRecordingAxis(RecordingAxis.T);
    }
    if (viewMode !== ViewMode.yz && recordingAxis === RecordingAxis.X) {
      setRecordingAxis(RecordingAxis.T);
    }
  }, [isModalOpen, viewMode, recordingAxis]);

  // On open, stop any viewer motion and store initial state
  const currentMultiscaleRef = useRef(multiscaleIndex ?? 0);
  currentMultiscaleRef.current = multiscaleIndex ?? 0;
  useEffect(() => {
    if (isModalOpen) {
      setErrorText("");
      // Stop playback and motion
      changeViewerSetting("autorotate", false);
      playControls.pause();
      // Save the current frame, slice, and scale level to restore on close
      originalFrameRef.current = useViewerState.getState().time;
      originalSliceRef.current = useViewerState.getState().slice;
      prevUseExactScaleLevelRef.current = useViewerState.getState().useExactScaleLevel;
      prevScaleLevelIndexRef.current = useViewerState.getState().scaleLevelIndex;
      // Reset target scale level to whatever the onscreen scale level is
      setTargetScaleLevel(
        useViewerState.getState().useExactScaleLevel
          ? useViewerState.getState().scaleLevelIndex
          : currentMultiscaleRef.current
      );
      view3d.capture((dataUrl: string) => setImage(dataUrl));
    }
  }, [isModalOpen, changeViewerSetting, playControls, view3d]);

  /** Sets the slice in a [0, 1] normalized range for the given axis. */
  const setSlice = useCallback(
    async (axisName: "x" | "y" | "z", slice: number, useZRounding: boolean = true) => {
      const totalSlices = volume.imageInfo.volumeSize[axisName];

      if (axisName === "z") {
        view3d.setZSlice(volume, useZRounding ? Math.round(slice * totalSlices) : Math.floor(slice * totalSlices));
      } else {
        const oneSlice = 1 / totalSlices;
        const axisMin = slice;
        const axisMax = slice + oneSlice;
        view3d.setAxisClip(volume, axisName as VCAxisName, axisMin - 0.5, axisMax - 0.5, true);
      }
      // TODO: Remove once `view3d.setZSlice` returns a promise in vole-core v5.
      while (!volume.isLoaded()) {
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
    },
    [view3d, volume]
  );

  const restoreOriginalSlice = useCallback(() => {
    if (viewMode === ViewMode.threeD) {
      return;
    }
    const axisName = VIEW_MODE_TO_AXIS[viewMode];
    // Floor to match subscriber logic
    setSlice(axisName, originalSliceRef.current[axisName], false);
  }, [viewMode, setSlice]);

  // Restore the original frame + multiscale level on close.
  const setIsModalOpen = useCallback(
    (open: boolean): void => {
      if (!open) {
        useViewerState.setState({
          useExactScaleLevel: prevUseExactScaleLevelRef.current,
          scaleLevelIndex: prevScaleLevelIndexRef.current,
        });
        view3d.setTime(volume, originalFrameRef.current);
        restoreOriginalSlice();
      }
      _setIsModalOpen(open);
    },
    [_setIsModalOpen, view3d, volume, restoreOriginalSlice]
  );

  // Synchronize selected scale level to viewer state on change
  useEffect(() => {
    if (!isModalOpen) {
      return;
    }
    useViewerState.setState({ useExactScaleLevel: true, scaleLevelIndex: targetScaleLevel });
  }, [isModalOpen, targetScaleLevel]);

  // Update image after scale level changes
  useEffect(() => {
    view3d.capture((dataUrl) => setImage(dataUrl));
    // TODO: The current update may result in only partial image previews, since
    // multiscaleIndex updates as soon as any one channel may be loaded in.
    // Refreshing after a delay is a stopgap that should be removed once volume
    // event listeners adds support for channel loading events (vole-core v5).
    const timeout = setTimeout(() => {
      view3d.capture((dataUrl) => setImage(dataUrl));
    }, 1000);
    return () => clearTimeout(timeout);
  }, [view3d, multiscaleIndex]);

  //////////////////////////////////////////////////////////
  //// MARK: Callbacks
  //////////////////////////////////////////////////////////

  const stopRecording = useCallback(
    async (closeModal: boolean): Promise<void> => {
      recorderRef.current?.abort();
      // Reset the frame number (clean up!)
      await view3d.setTime(volume, originalFrameRef.current);
      restoreOriginalSlice();
      setIsRecording(false);
      recorderRef.current = null;
      setIsPlayingCloseAnimation(false);
      setPercentComplete(0);
      playControls.pause();
      setCanvasResolution(null);
      // Reset the image preview
      view3d.capture((dataUrl: string) => setImage(dataUrl));
      if (closeModal) {
        setIsModalOpen(false);
      }
    },
    [view3d, volume, playControls, restoreOriginalSlice, setCanvasResolution, setIsModalOpen]
  );

  const handleCancel = async (): Promise<void> => {
    if (!isRecording) {
      setIsModalOpen(false);
      return;
    }
    // TODO: Confirm with user before exiting
    await stopRecording(true);
  };

  const handleStop = async (): Promise<void> => {
    await stopRecording(false);
    setErrorText("");
  };

  //// MARK: Recording

  const handleStartRecord = async (): Promise<void> => {
    if (!volume) {
      return;
    }
    setErrorText("");
    setIsRecording(true);

    if (recordingMode !== RecordingMode.SCREENSHOT) {
      // Set play axis for prefetching.
      playControls.playingAxis = RECORDING_AXIS_TO_AXIS[recordingAxis];
      playControls.onPlayingAxisChanged?.(RECORDING_AXIS_TO_AXIS[recordingAxis]);
      // Set explicit scale level, since otherwise playback drops to a lower res
      useViewerState.setState({ useExactScaleLevel: true, scaleLevelIndex: targetScaleLevel });
    }

    /** Min and max are both inclusive */
    let min: number, max: number;
    const currentFrame = useViewerState.getState().time;
    if (recordingMode === RecordingMode.SCREENSHOT) {
      min = currentFrame;
      max = currentFrame;
    } else {
      switch (rangeMode) {
        default:
        case RangeMode.ALL:
          min = 0;
          max = totalSteps - 1;
          break;
        case RangeMode.CUSTOM:
          // Clamp range values in case of unsafe input.
          // Also decrement to match 0-based indexing.
          min = clamp(customMin - 1, 0, totalSteps - 1);
          max = clamp(customMax - 1, min, totalSteps - 1);
      }
    }

    const { canvasDimensionsPx, canvasOffsetPx } = getCanvasDimensions(exportDimensions, percentCrop);
    setCanvasResolution(canvasDimensionsPx);

    const setFrame = async (frame: number): Promise<void> => {
      if (recordingMode === RecordingMode.SCREENSHOT || recordingAxis === RecordingAxis.T) {
        await view3d.setTime(volume, frame);
      } else {
        // TODO: Also handle triple slice indices
        // e.g. view3d.setTripleSliceIndex(...)
        const axisName = RECORDING_AXIS_TO_AXIS[recordingAxis];
        const slice = frame / totalSteps;
        await setSlice(axisName as VCAxisName, slice);
      }
      view3d.redraw(true);
      // Update cropping preview with frame
      view3d.capture((dataUrl) => setImage(dataUrl));
    };
    const getCanvas = (): HTMLCanvasElement => view3d.getCanvasDOMElement();

    // Create canvas overlay
    const canvasOverlay = new CanvasOverlayRenderer({
      source: {
        setFrame,
        getCanvas,
        offsetPx: canvasOffsetPx,
        dimensionsPx: exportDimensions,
      },
      overlay: overlayOptions,
    });

    const options: Partial<RecordingOptions> = {
      min,
      max,
      frameIncrement: rangeMode === RangeMode.CUSTOM ? frameIncrement : 1,
      prefix: imagePrefix,
      onCompleted: async () => {
        setPercentComplete(100);
        // TODO: Show success notification
        // Close the modal after a small delay so the success notification can be seen
        setIsPlayingCloseAnimation(true);
        setTimeout(() => stopRecording(true), 750);
        // Reset play axis
        playControls.pause();
        recorderRef.current = null;
      },
      onRecordedFrame: (frame: number) => {
        // Update the progress bar as frames are recorded.
        setPercentComplete(Math.floor(((frame - min) / (max - min)) * 100));
      },
      onError: (error: Error) => {
        console.error(error);
        if (recorder.isRecording()) {
          setErrorText(error.message);
          stopRecording(false);
        }
      },
    };
    if (recordingMode === RecordingMode.VIDEO_MP4) {
      recorderRef.current = new Mp4VideoRecorder(canvasOverlay.setFrame, canvasOverlay.getCanvas, {
        ...options,
        fps: fps,
        quality: videoQuality,
      });
    } else {
      // Screenshot and image sequence
      recorderRef.current = new ImageSequenceRecorder(canvasOverlay.setFrame, canvasOverlay.getCanvas, {
        ...options,
        minDigits: (totalSteps - 1).toString().length,
      });
    }
    const recorder = recorderRef.current;

    // Wrap in a timeout so the canvas resolution is applied before capturing
    // frames.
    await setTimeout(() => {
      if (!recorderRef.current) {
        return;
      }
      recorderRef.current.start().then(() => {
        if (recorderRef.current === recorder && !recorder.isRecording()) {
          // Encountered an error during startup, which will be output to the
          // onError callback and printed onscreen.
          stopRecording(false);
        }
      });
    }, 10);
  };

  //////////////////////////////////////////////////////////
  //// MARK: Listeners
  //////////////////////////////////////////////////////////

  // By default the toolbar captures scrolling events and translates vertical
  // scrolling into horizontal toolbar scrolling. Disable this for the recording modal so it can scroll.
  useEffect(() => {
    const container = modalContainerRef.current;
    const handleWheel = (e: WheelEvent): void => {
      e.stopPropagation();
    };
    container?.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container?.removeEventListener("wheel", handleWheel);
    };
  }, []);

  //////////////////////////////////////////////////////////
  //// MARK: Rendering
  //////////////////////////////////////////////////////////

  const videoQualityOptions = [
    { label: "High", value: VideoQuality.HIGH },
    { label: "Med", value: VideoQuality.MEDIUM },
    { label: "Low", value: VideoQuality.LOW },
  ];

  const isWebCodecsEnabled = Mp4VideoRecorder.isSupported();
  const customRangeFrames = getFrameCount(customMin, customMax, frameIncrement);
  const numFrames = rangeMode === RangeMode.CUSTOM ? customRangeFrames : totalSteps;
  const totalSeconds = numFrames / fps;

  const approximateFilesizeMb = getApproximateVideoFilesizeMb(totalSeconds, videoQuality, exportDimensions, numFrames);

  // Footer for the Export modal.
  // Layout: Optional Progress meter - Export/Stop Button - Cancel Button
  const actionButtonTitle = isRecording ? "Stop" : recordingMode === RecordingMode.SCREENSHOT ? "Save" : "Record";

  const modalFooter = (
    <div className={styles.modalFooter}>
      <div
        className={styles.flexRowWrap}
        style={{ alignItems: "center", justifyContent: "flex-end", flexWrap: "wrap" }}
      >
        {(percentComplete !== 0 || isRecording) && (
          <StyledInlineProgress percent={percentComplete} error={!!errorText} />
        )}
        <Button onClick={handleCancel} style={{ width: "76px" }} disabled={isPlayingCloseAnimation}>
          {isRecording ? "Cancel" : "Close"}
        </Button>
        <Button
          type={isRecording ? "default" : "primary"}
          onClick={isRecording ? handleStop : handleStartRecord}
          style={{ width: "76px" }}
          disabled={isPlayingCloseAnimation}
          id={isRecording ? "export-modal-stop-button" : "export-modal-export-button"}
        >
          {actionButtonTitle}
        </Button>
      </div>
      <div>
        {errorText && (
          <p style={{ color: "var(--color-text-error)", textAlign: "left", textWrap: "wrap" }}>{errorText}</p>
        )}
      </div>
    </div>
  );

  return (
    <div ref={modalContainerRef}>
      <Modal
        className={styles.exportModal}
        title="Record"
        open={isModalOpen}
        // Do not allow cancellation of modal by clicking outside it when recording
        mask={{ closable: !isRecording }}
        onCancel={handleCancel}
        footer={modalFooter}
        getContainer={() => modalContainerRef.current ?? document.body}
        style={{ width: "fit-content" }}
        width={1000}
      >
        <div className={styles.exportModalContent} ref={exportModalRef}>
          <div className={styles.exportModalSettingsContainer}>
            {/* Recording type (image/video) radio */}
            <FlexColumnAlignCenter>
              <Radio.Group
                className={styles.exportModeRadioGroup}
                value={recordingMode}
                optionType="button"
                onChange={(e) => setRecordingMode(e.target.value)}
                disabled={isRecording}
              >
                <Radio className={styles.exportModeRadio} value={RecordingMode.SCREENSHOT}>
                  Screenshot
                </Radio>
                {/* Optional tooltip here in case WebCodecs API is not enabled. */}
                <Tooltip
                  title={"Video recording isn't supported by this browser."}
                  open={isWebCodecsEnabled ? false : undefined}
                  trigger={TOOLTIP_TRIGGER}
                >
                  <Radio
                    className={styles.exportModeRadio}
                    value={RecordingMode.VIDEO_MP4}
                    disabled={isRecording || !isWebCodecsEnabled}
                  >
                    Video
                  </Radio>
                </Tooltip>
                <Radio className={styles.exportModeRadio} value={RecordingMode.IMAGE_SEQUENCE}>
                  Image Sequence
                </Radio>
              </Radio.Group>
            </FlexColumnAlignCenter>

            {recordingMode !== RecordingMode.SCREENSHOT && (
              <RecordingRangeControl
                totalFrames={totalSteps}
                rangeMode={rangeMode}
                customMin={customMin}
                customMax={customMax}
                frameIncrement={frameIncrement}
                setFrameIncrement={setFrameIncrement}
                setRangeMode={setRangeMode}
                setCustomMin={setCustomMin}
                setCustomMax={setCustomMax}
                isRecording={isRecording}
                indentPx={RECORDING_CARD_SETTINGS_INDENT_PX}
                multiscaleDims={multiscaleDims}
                scaleLevelIndex={targetScaleLevel}
                setScaleLevelIndex={setTargetScaleLevel}
                recordingAxis={recordingAxis}
                setRecordingAxis={setRecordingAxis}
              />
            )}
            <RecordingDimensionControls
              view3d={props.view3d}
              isRecording={isRecording}
              settingsIndentPx={RECORDING_CARD_SETTINGS_INDENT_PX}
              showTimestamp={showTimestamp}
              setShowTimestamp={setShowTimestamp}
              dimensions={dimensionsInput}
              setDimensions={setDimensionsInput}
              exportDimensions={exportDimensions}
              aspectRatio={aspectRatio}
              setAspectRatio={setAspectRatio}
              onClickSetToViewport={() => {
                setPercentCrop(getDefaultFullCrop());
                setDimensionsInput(viewportDimensions);
              }}
              percentCrop={percentCrop}
              sizeWarningText={sizeWarningText}
            />

            <SettingsContainer indentPx={RECORDING_SETTINGS_INDENT_PX} gapPx={6}>
              {/* Video settings */}
              {recordingMode === RecordingMode.VIDEO_MP4 && (
                <>
                  <SettingsItem label="Frames per second" htmlFor={RecordingHtmlIds.FPS_INPUT}>
                    <FlexRowAlignCenter $gap={6} style={{ alignItems: "center", paddingTop: 4 }}>
                      <InputNumber
                        id={RecordingHtmlIds.FPS_INPUT}
                        value={fps}
                        onChange={(value) => value !== null && Number.isFinite(value) && setFps(Math.max(0, value))}
                        min={1}
                        max={120}
                        disabled={isRecording}
                        width="175px"
                      />
                      <p className={styles.hintText}>({getDurationLabel(totalSeconds)})</p>
                    </FlexRowAlignCenter>
                  </SettingsItem>
                  <SettingsItem label="Video quality" htmlFor={RecordingHtmlIds.VIDEO_QUALITY_RADIO}>
                    <FlexRowAlignCenter $gap={6}>
                      <Radio.Group
                        className={styles.videoQualityRadioGroup}
                        id={RecordingHtmlIds.VIDEO_QUALITY_RADIO}
                        disabled={isRecording}
                        options={videoQualityOptions}
                        optionType="button"
                        value={videoQuality}
                        onChange={(e) => setVideoQuality(e.target.value)}
                      />
                      <p className={styles.hintText}>(~{approximateFilesizeMb})</p>
                    </FlexRowAlignCenter>
                  </SettingsItem>
                </>
              )}
              {/* Filename prefix */}
              <SettingsItem label={"Filename"} htmlFor={RecordingHtmlIds.IMAGE_FILENAME_INPUT}>
                <FlexRowAlignCenter $gap={6}>
                  <Input
                    id={RecordingHtmlIds.IMAGE_FILENAME_INPUT}
                    onChange={(event) => {
                      setImagePrefixInput(event.target.value);
                      setUseDefaultImagePrefix(false);
                    }}
                    value={imagePrefix}
                    disabled={isRecording}
                  />
                  <p>{recordingMode === RecordingMode.VIDEO_MP4 ? ".mp4" : "#.png"}</p>
                  <Button
                    disabled={isRecording || useDefaultImagePrefix}
                    onClick={() => {
                      setUseDefaultImagePrefix(true);
                    }}
                  >
                    Reset
                  </Button>
                </FlexRowAlignCenter>
              </SettingsItem>
            </SettingsContainer>
            <br />
          </div>
          <div className={styles.cropWindowContainer}>
            <RecordingCropPreview
              cropDimensionsPx={exportDimensions}
              width={"calc(min(500px, 30vw))"}
              height={"calc(min(500px, 30vw))"}
              image={image}
              isRecording={isRecording}
              percentCrop={percentCrop}
              setPercentCrop={setPercentCrop}
              aspectRatio={aspectRatio}
              overlayOptions={overlayOptions}
              timestampText={timestampText}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
