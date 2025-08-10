import classNames from "classnames";
import { Size } from "../types/size.types";
import { ProgressProps } from "./progress.types";

const sizeClasses: Record<Size, string> = {
  tiny: "progress-xs",
  small: "progress-sm",
  normall: "progress-md",
  large: "progress-lg",
};

export const Progress: React.FC<ProgressProps> = ({
  variant = "slate",
  size = "small",
  value,
  className,
}) => {
  const classes = classNames("progress", className, {
    [`${sizeClasses[size]}`]: size,
    [`progress-${variant}`]: variant,
  });
  return <progress value={value} max="100" className={classes}></progress>;
};
