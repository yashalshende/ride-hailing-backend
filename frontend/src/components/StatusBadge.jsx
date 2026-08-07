import { statusTone, titleize } from "../lib/format";
import { Badge } from "./ui/badge";

export default function StatusBadge({ value, tone }) {
  const palette = {
    success: "success",
    info: "info",
    warning: "warning",
    danger: "danger",
    neutral: "default",
  };

  const resolvedTone = tone || statusTone(value);
  const label = titleize(String(value));

  return (
    <Badge aria-label={`Current status ${label}`} variant={palette[resolvedTone] || palette.neutral}>
      {label}
    </Badge>
  );
}
