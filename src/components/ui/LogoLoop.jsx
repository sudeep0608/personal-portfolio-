import { useRef, useEffect } from 'react';
import './LogoLoop.css';

export default function LogoLoop({
  logos = [],
  duration = 20,
  direction = 'left',
  reverseOnHover = false,
  pausable = false,
  className = ''
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      const container = containerRef.current;
      const content = container.querySelector('.logo-loop-content');
      const clone = content.cloneNode(true);
      container.appendChild(clone);
    }
  }, []);

  const styles = {
    '--duration': `${duration}s`,
    '--direction': direction === 'left' ? 'normal' : 'reverse',
  };

  return (
    <div
      ref={containerRef}
      className={`logo-loop-container ${pausable ? 'pausable' : ''} ${reverseOnHover ? 'reverse-on-hover' : ''} ${className}`}
      style={styles}
    >
      <div className="logo-loop-content">
        {logos.map((logo, index) => (
          <div key={index} className="logo-item">
            {typeof logo === 'string' ? <img src={logo} alt={`Logo ${index}`} /> : logo}
          </div>
        ))}
      </div>
    </div>
  );
}
