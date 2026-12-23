import { Fragment } from "react";

/**
 * Brand and product names whose casing must survive the site-wide heading capitalisation
 * (`h1-h6 { text-transform: capitalize }` in globals.css), which would turn "iOS" into "IOS".
 * Longer names come first so "iPadOS" is matched before "iPad".
 */
const BRAND_WORDS = /\b(iPadOS|iPhone|iPad|iPaaS|iOS|macOS|watchOS|tvOS|gRPC|eLearning|eCommerce|jQuery)\b/;
const SPLIT = new RegExp(BRAND_WORDS.source, "g");

/** Renders text with brand names wrapped in a span that opts out of heading capitalisation. */
export default function KeepCase({ text }: { text: string }) {
  if (!BRAND_WORDS.test(text)) return <>{text}</>;
  return (
    <>
      {text.split(SPLIT).map((part, i) =>
        // split() with a capture group puts the matched brand words at odd indexes.
        i % 2 === 1 ? (
          <span key={i} className="keep-case">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
