import classNames from "classnames";
import { Size } from "../types/size.types";
import { ButtonProps, ButtonShape } from "./button.types";

const sizeClasses: Record<Size, string> = {
  tiny: "btn-xs",
  small: "btn-sm",
  normall: "",
  large: "btn-lg",
};

const shapeClasses: Record<ButtonShape, string> = {
  wide: "btn-wide",
  full: "btn-block",
  square: "btn-square",
  default: "",
};

export const Button: React.FC<ButtonProps> = ({
  variant,
  size = "normall",
  isDisabled = false,
  isOutline = false,
  isLoading = false,
  isLink = false,
  animatedIcon = false,
  shape = "default",
  loadingType = "spiner",
  loadingText = "Sending Request...",
  type = "button",
  children,
  className,
  ...rest
}: ButtonProps) => {
  const classes = classNames(
    "btn",
    className,
    { [`btn-${variant}`]: variant },
    { "btn-outline": isOutline },
    { "btn-link": isLink },
    { "pointer-events-none opacity-80": isLoading },
    { "animated-icon": animatedIcon },
    { [`${shapeClasses[shape]}`]: shape },
    { [`${sizeClasses[size]}`]: size }
  );
  return (
    <button type={type} disabled={isDisabled} {...rest} className={classes}>
      {isLoading ? loadingText : children}
    </button>
  );
};
