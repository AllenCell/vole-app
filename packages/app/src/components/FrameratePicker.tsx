import React, { type ReactElement } from "react";

import { isValidFramerate } from "../shared/framerate.js";
import { select, useViewerState } from "../state/store.js";

import NumericInput from "./shared/NumericInput/index.js";

const INPUT_ID = "target-framerate-input";

export default function FrameratePicker(): ReactElement {
  const targetFramerate = useViewerState(select("targetFramerate"));
  const changeViewerSetting = useViewerState(select("changeViewerSetting"));

  const onChange = (value: number): void => {
    if (isValidFramerate(value)) {
      changeViewerSetting("targetFramerate", value);
    }
  };

  return (
    <>
      <label htmlFor={INPUT_ID}>Playback frame rate (FPS)</label>
      <NumericInput id={INPUT_ID} min={0} step={2} precision={0.001} value={targetFramerate} onChange={onChange} />
    </>
  );
}
