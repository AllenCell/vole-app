import type { Volume } from "@aics/vole-core";
import { Button, Tooltip } from "antd";
import React, { type ReactElement, useState } from "react";

import { TOOLTIP_TRIGGER } from "../../shared/constants.js";

import ViewerIcon from "../shared/ViewerIcon.js";
import RecordingModal from "./RecordingModal/index.js";

type RecordingButtonProps = Omit<React.ComponentProps<typeof RecordingModal>, "open" | "setIsOpen" | "volume"> & {
  volume: Volume | null;
};

export default function RecordingButton(props: RecordingButtonProps): ReactElement {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <Tooltip placement="bottom" title="Record" trigger={TOOLTIP_TRIGGER}>
        <Button
          className="ant-btn-icon-only btn-borderless"
          onClick={() => setIsModalOpen(true)}
          disabled={!props.volume}
        >
          <ViewerIcon type="camera" />
        </Button>
      </Tooltip>

      {props.volume && (
        <RecordingModal {...props} open={isModalOpen} setIsOpen={setIsModalOpen} volume={props.volume} />
      )}
    </div>
  );
}
