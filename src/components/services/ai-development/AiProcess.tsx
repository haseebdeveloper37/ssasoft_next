import type { CSSProperties } from "react";
import KeepCase from "@/components/KeepCase";
import type { AiPageContent } from "@/lib/ai-pages/types";
import Rich from "./Rich";

/** Radius of the outer ring the step nodes sit on (keep in sync with .aip-ring in globals.css). */
const RING_RADIUS = 340;

/** Spread steps evenly clockwise, starting top right, so an odd count puts one step at the bottom. */
const evenAngle = (index: number, count: number) => -90 + 180 / count + (360 / count) * index;

function placement(angle: number) {
  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const side = Math.abs(cos) < 0.15 ? "bottom" : cos > 0 ? "right" : "left";
  // Upper steps: the ring curves outward below them, so their labels sit further out to clear it.
  const upper = Math.sin(rad) < -0.5;
  const style = {
    "--x": `${Math.round(cos * RING_RADIUS)}px`,
    "--y": `${Math.round(Math.sin(rad) * RING_RADIUS)}px`,
  } as CSSProperties;
  return { side, upper, style };
}

export default function AiProcess({ content }: { content: AiPageContent["process"] }) {
  const steps = content.steps.map((step, i) => ({
    ...step,
    ...placement(step.angle ?? evenAngle(i, content.steps.length)),
  }));
  const hasBottom = steps.some((step) => step.side === "bottom");

  return (
    <section className="aip" aria-labelledby="aip-heading">
      <div className="ai-container">
        <div className="aip-head">
          <p className="aip-kicker">{content.kicker}</p>
          <h2 id="aip-heading">
            <Rich text={content.title} />
          </h2>
          <p>{content.text}</p>
        </div>

        <div className={`aip-diagram${hasBottom ? "" : " aip-diagram--compact"}`}>
          <div className="aip-ring" aria-hidden="true" />
          <div className="aip-disc" aria-hidden="true" />
          <div className="aip-core" aria-hidden="true">
            <p className="aip-core-title">
              <Rich text={content.center.title} />
            </p>
            <p className="aip-core-text">{content.center.text}</p>
          </div>

          <ol className="aip-steps">
            {steps.map((step) => (
              <li key={step.title} className={`aip-step aip-step--${step.side}${step.upper ? " aip-step--upper" : ""}`} style={step.style}>
                <span className="aip-node">
                  <img src={step.icon} alt="" width={step.size} height={step.size} />
                </span>
                <span className="aip-connector" aria-hidden="true" />
                <div className="aip-label">
                  <h3><KeepCase text={step.title} /></h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
