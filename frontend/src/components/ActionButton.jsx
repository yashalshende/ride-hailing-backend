import { Button } from "./ui/button";

const variantMap = {
  primary: "default",
  accent: "accent",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  danger: "destructive",
};

const sizeMap = {
  md: "default",
  sm: "sm",
  lg: "lg",
};

export default function ActionButton({ children, variant = "primary", size = "md", ...props }) {
  return (
    <Button variant={variantMap[variant] || "default"} size={sizeMap[size] || "default"} {...props}>
      {children}
    </Button>
  );
}
