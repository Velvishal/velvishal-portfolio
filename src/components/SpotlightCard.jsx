import { useCallback, useRef } from 'react';

export default function SpotlightCard({
  as: Component = 'div',
  className = '',
  children,
  onMouseMove,
  ...props
}) {
  const cardRef = useRef(null);

  const handleMouseMove = useCallback(
    (e) => {
      const node = cardRef.current;
      if (node) {
        const rect = node.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        node.style.setProperty('--spot-x', `${x}px`);
        node.style.setProperty('--spot-y', `${y}px`);
      }
      if (onMouseMove) {
        onMouseMove(e);
      }
    },
    [onMouseMove]
  );

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
