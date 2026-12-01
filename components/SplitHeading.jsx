import { Fragment } from "react";

/* Heading pre-split into words so each word rises cleanly out of a mask
   (Reveal.jsx sets data-in when it scrolls into view). `lines` become <br /> breaks. */
export default function SplitHeading({
  lines,
  as: Tag = "h2",
  className = "h2-editorial split",
}) {
  let wi = 0;
  return (
    <Tag className={className}>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line
            .split(/\s+/)
            .filter(Boolean)
            .map((word, i) => (
              <Fragment key={i}>
                <span className="w">
                  <span style={{ "--wi": wi++ }}>{word}</span>
                </span>{" "}
              </Fragment>
            ))}
        </Fragment>
      ))}
    </Tag>
  );
}
