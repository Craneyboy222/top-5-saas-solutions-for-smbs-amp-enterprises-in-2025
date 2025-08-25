import React from 'react';
import { IconType } from 'react-icons';

interface IconProps {
  component: IconType;
  size?: number;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ component: Component, size = 24, color = 'currentColor' }) => {
  return <Component size={size} color={color} aria-hidden="true" />;
};

export default Icon;
