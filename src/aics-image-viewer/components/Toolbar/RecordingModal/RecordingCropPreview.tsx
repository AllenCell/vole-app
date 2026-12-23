import React, { type ReactElement, useEffect, useRef, useState } from "react";
import ReactCrop, { type Crop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";

import type { RecordingOverlayOptions } from "./types";

import styles from "./styles.module.css";

type RecordingCropPreviewProps = {
  cropDimensionsPx: [number, number];
  width: number | string;
  height: number | string;
  image: string | undefined;
  isRecording: boolean;
  percentCrop: Crop;
  setPercentCrop: (crop: Crop) => void;
  aspectRatio: number | null;
  overlayOptions: RecordingOverlayOptions["overlay"];
  timestampText: string;
};

export default function RecordingCropPreview(props: RecordingCropPreviewProps): ReactElement {
  const { aspectRatio, setPercentCrop, isRecording, overlayOptions } = props;

  // While dragging, ignore crops being passed by props
  const [isDragging, setIsDragging] = useState(false);
  const [currentCrop, setCurrentCrop] = useState(props.percentCrop);
  const crop = isDragging ? currentCrop : props.percentCrop;

  const [imageDimensions, setImageDimensions] = useState([1, 1]);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const observer = new ResizeObserver((size) => {
      size.forEach((entry) => {
        if (entry.target === imageRef.current) {
          const { width, height } = entry.contentRect;
          setImageDimensions([width, height]);
        }
      });
    });
    if (imageRef.current) {
      observer.observe(imageRef.current);
    }
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isDragging) {
      setCurrentCrop(props.percentCrop);
    }
  }, [isDragging, props.percentCrop]);

  //// MARK: Callbacks

  const handleOnChange = (_pixelCrop: Crop, percentCrop: Crop): void => {
    setCurrentCrop(percentCrop);
    setPercentCrop(percentCrop);
  };

  const textScale = (imageDimensions[0] * props.percentCrop.width) / 100 / props.cropDimensionsPx[0];
  const timestampElement = (
    <div
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        pointerEvents: "none",
        visibility: overlayOptions.timestamp.visible ? "visible" : "hidden",
      }}
    >
      <p
        style={{
          // TODO: scale these by onscreen dimensions
          fontSize: `${overlayOptions.timestamp.fontSizePx * textScale}px`,
          fontFamily: overlayOptions.timestamp.fontFamily,
          margin: `${overlayOptions.timestamp.marginPx * textScale}px`,
          whiteSpace: "nowrap",
        }}
      >
        {props.timestampText}
      </p>
    </div>
  );

  return (
    <div style={{ maxWidth: props.width, maxHeight: props.height }}>
      <ReactCrop
        crop={crop}
        onChange={handleOnChange}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        aspect={aspectRatio ?? undefined}
        style={{ objectFit: "contain" }}
        keepSelection={true}
        disabled={isRecording}
        renderSelectionAddon={() => {
          return timestampElement;
        }}
      >
        <img className={styles.cropImage} src={props.image} alt="Crop preview" ref={imageRef} />
      </ReactCrop>
    </div>
  );
}
