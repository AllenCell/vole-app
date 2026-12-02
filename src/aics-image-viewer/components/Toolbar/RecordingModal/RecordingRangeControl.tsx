import type { VolumeDims } from "@aics/vole-core";
import { Card, InputNumber, Radio, type RadioChangeEvent, Select, Space, Tooltip } from "antd";
import type { BaseOptionType } from "antd/es/select";
import React, { type ReactElement, useEffect, useMemo, useRef } from "react";

import { clamp } from "../../../shared/utils/math";
import { useViewerState } from "../../../state/store";
import { ViewMode } from "../../../state/types";
import { FlexRow, FlexRowAlignCenter } from "../../shared/utils";
import { RangeMode, RecordingAxis } from "./types";
import { getFrameCount } from "./utils";

import { SettingsContainer, SettingsItem } from "../../shared/SettingsContainer";

import styles from "./styles.module.css";

type RecordingRangeControlProps = {
  multiscaleDims?: VolumeDims[];
  scaleLevelIndex: number;
  setScaleLevelIndex: (scaleLevelIndex: number) => void;

  recordingAxis: RecordingAxis;
  setRecordingAxis: (recordingAxis: RecordingAxis) => void;

  totalFrames: number;
  rangeMode: RangeMode;
  customMin: number;
  customMax: number;
  frameIncrement: number;
  setFrameIncrement: (frameIncrement: number) => void;
  setRangeMode: (rangeMode: RangeMode) => void;
  setCustomMax: (customMin: number) => void;
  setCustomMin: (customMax: number) => void;

  isRecording: boolean;

  indentPx: number;
};

const enum RecordingRangeControlHtmlIds {
  RESOLUTION_SELECT = "recording-modal-resolution-select",
  FRAME_RANGE_RADIO = "recording-modal-frame-range-radio",
  FRAME_RANGE_RADIO_LABEL_ID = "recording-modal-frame-range-radio-label",
  FRAME_CUSTOM_RANGE_INPUT = "recording-modal-frame-custom-range-input",
  FRAME_CUSTOM_RANGE_FRAME_INCREMENT_INPUT = "recording-modal-frame-custom-range-frame-increment-input",
}

const RECORDING_AXIS_TO_DIM_INDEX: Record<RecordingAxis, number> = {
  [RecordingAxis.T]: 0,
  // C=1 skipped/not recordable
  [RecordingAxis.Z]: 2,
  [RecordingAxis.Y]: 3,
  [RecordingAxis.X]: 4,
};

/**
 * Styled card that allows users to select a frame range (all, current, or
 * custom) and shows additional controls for the custom frame range when
 * selected.
 */
export default function RecordingRangeControl(props: RecordingRangeControlProps): ReactElement {
  const {
    multiscaleDims,
    scaleLevelIndex,
    setScaleLevelIndex,
    recordingAxis,
    setRecordingAxis,
    // totalFrames,
    rangeMode,
    customMin,
    customMax,
    frameIncrement,
    setFrameIncrement,
    setRangeMode,
    setCustomMax,
    setCustomMin,
    isRecording,
  } = props;

  const containerRef = useRef<HTMLDivElement | null>(null);

  const viewMode = useViewerState.getState().viewMode;
  const axisOptions = useMemo(() => {
    const options: BaseOptionType[] = [
      {
        label: "T",
        value: RecordingAxis.T,
        disabled: false,
      },
      {
        label: "Z",
        value: RecordingAxis.Z,
        disabled: viewMode !== ViewMode.xy,
        title: "Requires XY view",
      },
      {
        label: "Y",
        value: RecordingAxis.Y,
        disabled: viewMode !== ViewMode.xz,
        title: "Requires XZ view",
      },
      {
        label: "X",
        value: RecordingAxis.X,
        disabled: viewMode !== ViewMode.yz,
        title: "Requires YZ view",
      },
    ];
    return options;
  }, [viewMode]);
  const totalFrames = multiscaleDims?.[scaleLevelIndex]?.shape?.[RECORDING_AXIS_TO_DIM_INDEX[recordingAxis]] ?? 0;
  const prevTotalFramesRef = useRef(totalFrames);

  useEffect(() => {
    if (totalFrames !== prevTotalFramesRef.current) {
      prevTotalFramesRef.current = totalFrames;
      setCustomMin(clamp(customMin, 1, totalFrames));
      setCustomMax(clamp(customMax, 1, totalFrames));
    }
  }, [totalFrames, customMin, customMax, setCustomMin, setCustomMax]);

  // Update min and max if total frames change

  const customRangeFrames = getFrameCount(customMin, customMax, frameIncrement);

  const onSetMin: (value: number) => void = (value) => {
    if (Number.isFinite(value)) {
      value = clamp(Math.round(value), 1, totalFrames);
      setCustomMin(value);
      setCustomMax(Math.max(value, customMax));
    }
  };

  const onSetMax: (value: number) => void = (value) => {
    if (Number.isFinite(value)) {
      value = clamp(Math.round(value), 1, totalFrames);
      setCustomMax(value);
      setCustomMin(Math.min(value, customMin));
    }
  };

  return (
    <Card size="small" title="Data resolution and range" ref={containerRef}>
      <SettingsContainer>
        <SettingsItem label="Axis" style={{ marginBottom: "6px" }}>
          <Radio.Group
            className={styles.rangeRadioGroup}
            value={recordingAxis}
            onChange={(e) => setRecordingAxis(e.target.value)}
          >
            <Space orientation="horizontal">
              {axisOptions.map((option) => (
                <Tooltip
                  title={option.title}
                  disabled={!option.disabled}
                  placement="top"
                  getPopupContainer={() => containerRef.current ?? document.body}
                  key={option.value}
                >
                  <Radio key={option.value} value={option.value} disabled={option.disabled}>
                    {option.label}
                  </Radio>
                </Tooltip>
              ))}
            </Space>
          </Radio.Group>
        </SettingsItem>

        {multiscaleDims !== undefined && multiscaleDims.length >= 1 && (
          <SettingsItem label="Resolution" htmlFor={RecordingRangeControlHtmlIds.RESOLUTION_SELECT}>
            <FlexRow ref={containerRef}>
              <Tooltip
                title="No other resolution available"
                disabled={multiscaleDims.length > 1}
                placement="right"
                getPopupContainer={() => containerRef.current ?? document.body}
              >
                <Select
                  id={RecordingRangeControlHtmlIds.RESOLUTION_SELECT}
                  value={scaleLevelIndex}
                  onChange={setScaleLevelIndex}
                  disabled={isRecording || multiscaleDims.length === 1}
                  options={multiscaleDims.map((dims, index) => {
                    const [_t, _c, z, y, x] = dims.shape;
                    return {
                      value: index,
                      label: `${x} × ${y} × ${z}`,
                      title: "",
                    };
                  })}
                  className={styles.scaleLevelSelect}
                  classNames={{ popup: { root: styles.scaleLevelSelectList } }}
                  getPopupContainer={() => containerRef.current ?? document.body}
                  placement={"bottomLeft"}
                />
              </Tooltip>
            </FlexRow>
          </SettingsItem>
        )}

        <SettingsItem
          label="Frame range"
          labelStyle={{ marginBottom: "auto" }}
          htmlFor={RecordingRangeControlHtmlIds.FRAME_RANGE_RADIO}
        >
          <Radio.Group
            className={styles.rangeRadioGroup}
            // TODO: Use fieldset + label to align with accessibility standards
            value={rangeMode}
            onChange={(e: RadioChangeEvent) => {
              setRangeMode(e.target.value);
            }}
            disabled={isRecording}
          >
            <Space orientation="vertical" align="start">
              <Radio value={RangeMode.ALL} id={RecordingRangeControlHtmlIds.FRAME_RANGE_RADIO}>
                All frames
                {rangeMode === RangeMode.ALL && (
                  <span className={styles.hintText} style={{ marginLeft: "6px" }}>
                    ({totalFrames} frames total)
                  </span>
                )}
              </Radio>
              <Radio value={RangeMode.CUSTOM}>Custom range</Radio>

              {rangeMode === RangeMode.CUSTOM ? (
                // Render the custom range input in the radio list if selected
                <SettingsContainer indentPx={props.indentPx} className={styles.customRangeSettingsContainer}>
                  <SettingsItem label="Range" htmlFor={RecordingRangeControlHtmlIds.FRAME_CUSTOM_RANGE_INPUT}>
                    <FlexRowAlignCenter className={styles.flexRowWrap}>
                      <InputNumber
                        id={RecordingRangeControlHtmlIds.FRAME_CUSTOM_RANGE_INPUT}
                        style={{ width: 60 }}
                        aria-label="min frame"
                        controls={false}
                        min={1}
                        max={totalFrames}
                        value={customMin}
                        onChange={(value) => value !== null && onSetMin(value)}
                        disabled={isRecording}
                      />
                      <p>-</p>
                      <InputNumber
                        style={{ width: 60 }}
                        aria-label="max frame"
                        controls={false}
                        min={customMin}
                        max={totalFrames}
                        value={customMax}
                        onChange={(value) => value !== null && onSetMax(value)}
                        disabled={isRecording}
                      />
                      <p>of {totalFrames}</p>
                    </FlexRowAlignCenter>
                  </SettingsItem>

                  <SettingsItem
                    label="Frame increment"
                    htmlFor={RecordingRangeControlHtmlIds.FRAME_CUSTOM_RANGE_FRAME_INCREMENT_INPUT}
                  >
                    <FlexRowAlignCenter $gap={6}>
                      <InputNumber
                        id={RecordingRangeControlHtmlIds.FRAME_CUSTOM_RANGE_FRAME_INCREMENT_INPUT}
                        value={frameIncrement}
                        onChange={(value) => value && setFrameIncrement(value)}
                        min={1}
                        max={totalFrames}
                        disabled={isRecording}
                        style={{ width: 60 }}
                      />
                      <p className={styles.hintText}>({customRangeFrames} frames total)</p>
                    </FlexRowAlignCenter>
                  </SettingsItem>
                </SettingsContainer>
              ) : null}
            </Space>
          </Radio.Group>
        </SettingsItem>
      </SettingsContainer>
    </Card>
  );
}
