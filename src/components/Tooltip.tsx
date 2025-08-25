import React from 'react';
import { useState, useRef } from 'react';
import { usePopper } from 'react-popper';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  const [visible, setVisible] = useState(false);
  const [referenceElement, setReferenceElement] = useState<HTMLSpanElement | null>(null);
  const [popperElement, setPopperElement] = useState<HTMLDivElement | null>(null);
  const { styles, attributes } = usePopper(referenceElement, popperElement, {
    placement: 'top',
  });

  return (
    <span
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      ref={setReferenceElement}
      className="inline-flex"
    >
      {children}
      {visible && (
        <div
          ref={setPopperElement}
          style={styles.popper}
          {...attributes.popper}
          className="bg-gray-900 text-white text-sm rounded-md p-2 shadow-lg"
          role="tooltip"
        >
          {text}
        </div>
      )}
    </span>
  );
};

export default Tooltip;
