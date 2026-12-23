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

  // Onscreen image dimensions, used to scale overlay text
  const [imageDimensions, setImageDimensions] = useState([1, 1]);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      entries.forEach((entry) => {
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

  // Scale based on the largest dimension of the image
  const textScale =
    imageDimensions[0] > imageDimensions[1]
      ? (imageDimensions[0] * props.percentCrop.width) / 100 / props.cropDimensionsPx[0]
      : (imageDimensions[1] * props.percentCrop.height) / 100 / props.cropDimensionsPx[1];
  const timestampElement = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        position: "absolute",
        gap: 0,
        top: 0,
        right: 0,
        pointerEvents: "none",
        visibility: overlayOptions.timestamp.visible ? "visible" : "hidden",
        margin: `${overlayOptions.timestamp.marginPx * textScale}px`,
      }}
    >
      {props.timestampText.split("\n").map((line, index) => (
        <p
          key={index}
          style={{
            margin: 0,
            fontSize: `${overlayOptions.timestamp.fontSizePx * textScale}px`,
            fontFamily: overlayOptions.timestamp.fontFamily,
            color: "#ffffff",
            whiteSpace: "nowrap",
          }}
        >
          {line}
        </p>
      ))}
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
        renderSelectionAddon={() => timestampElement}
      >
        <img className={styles.cropImage} src={props.image} alt="Crop preview" ref={imageRef} />
      </ReactCrop>
    </div>
  );
}
