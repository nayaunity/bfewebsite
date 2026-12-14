import portrait from "./generated/tool-portrait.json";
import "./generated/tool-portrait.css";

/** Shared, static collage. The real portrait is never regenerated or retouched. */
export default function ToolPortrait() {
  return <div dangerouslySetInnerHTML={{ __html: portrait.html }} />;
}
