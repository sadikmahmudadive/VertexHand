import { Fragment } from "react";

/* A big heading pre-split into words, so each word can rise out of a mask
   (Reveal.jsx sets data-in when it scrolls into view). `lines` become <br /> breaks. */
export default function SplitHeading({ lines, as: Tag = "h2" }) {
  let wi = 0;
  return (
    <Tag className="big split">
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line.split(/\s+/).filter(Boolean).map((word, i) => (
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
