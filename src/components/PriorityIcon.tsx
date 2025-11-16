import React from "react";
import type { PriorityValue } from "../hooks/useIncidents";
import highIcon from "../img/alarm-high.svg";
import mediumIcon from "../img/alarm-medium.svg";
import lowIcon from "../img/alarm-low.svg";

const ICONS: Record<PriorityValue, string> = {
  1: highIcon,
  2: mediumIcon,
  3: lowIcon,
};

interface Props {
  priority: PriorityValue;
  label: string;
}

export const PriorityIcon: React.FC<Props> = ({ priority, label }) => {
  const src = ICONS[priority];
  return (
    <img
      src={src}
      alt={`${label} priority`}
      className="priority-icon"
      width={20}
      height={20}
    />
  );
};
