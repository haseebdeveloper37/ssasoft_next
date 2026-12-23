import { Fragment } from "react";
import KeepCase from "@/components/KeepCase";
import type { RichText } from "@/lib/ai-pages/types";

/** Renders RichText: [words] -> gradient span, **words** -> <strong>, \n -> <br />. */
export default function Rich({ text }: { text: RichText }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]|\*\*[^*]+\*\*|\n)/).map((part, i) => {
        if (part === "\n") return <br key={i} />;
        if (part.startsWith("[") && part.endsWith("]"))
          return (
            <span key={i} className="gradient-text">
              {part
                .slice(1, -1)
                .split("\n")
                .map((line, j) => (
                  <Fragment key={j}>
                    {j > 0 && <br />}
                    <KeepCase text={line} />
                  </Fragment>
                ))}
            </span>
          );
        if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}><KeepCase text={part.slice(2, -2)} /></strong>;
        return <KeepCase key={i} text={part} />;
      })}
    </>
  );
}
