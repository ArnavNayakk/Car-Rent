import React from "react";
import Icons from "./index";

export function Icon({ name, size = 18, className = "", ariaLabel }) {
  const Comp = Icons[name];
  if (!Comp) return null;

  return ariaLabel ? (
    <Comp size={size} className={className} role="img" aria-label={ariaLabel} />
  ) : (
    <Comp size={size} className={className} aria-hidden="true" />
  );
}
