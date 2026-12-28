"use client";

import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { useId, useState, type CSSProperties } from "react";

type BeforeAfterSliderProps = {
  title: string;
  description: string;
  beforeSrc?: string;
  afterSrc?: string;
  beforeAlt?: string;
  afterAlt?: string;
};

export function BeforeAfterSlider({
  title,
  description,
  beforeSrc,
  afterSrc,
  beforeAlt = "Before dental treatment",
  afterAlt = "After dental treatment",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const sliderId = useId();
  const splitStyle: CSSProperties & { "--split": string } = {
    "--split": `${position}%`,
  };

  return (
    <figure className="before-after-case">
      <figcaption className="before-after-case__caption">
        <h2>{title}</h2>
        <p>{description}</p>
      </figcaption>
      <div className="before-after" style={splitStyle}>
        <div className="before-after__panel before-after__panel--before">
          {beforeSrc ? (
            <Image src={beforeSrc} alt={beforeAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" />
          ) : (
            <div className="before-after__placeholder">
              <strong>Before photo</strong>
              <span>Patient-consented image needed</span>
            </div>
          )}
          <span className="before-after__label">Before</span>
        </div>
        <div className="before-after__panel before-after__panel--after">
          {afterSrc ? (
            <Image src={afterSrc} alt={afterAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" />
          ) : (
            <div className="before-after__placeholder">
              <strong>After photo</strong>
              <span>Patient-consented image needed</span>
            </div>
          )}
          <span className="before-after__label">After</span>
        </div>
        <div className="before-after__divider" aria-hidden="true">
          <span><MoveHorizontal size={19} /></span>
        </div>
        <label className="visually-hidden" htmlFor={sliderId}>
          Reveal more of the after photograph
        </label>
        <input
          id={sliderId}
          className="before-after__range"
          type="range"
          min="0"
          max="100"
          step="1"
          value={position}
          aria-valuetext={`Before image: ${100 - position}% visible; after image: ${position}% visible`}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
      </div>
      <p className="before-after-case__hint">
        Drag the handle or use the arrow keys to compare the images.
      </p>
    </figure>
  );
}
