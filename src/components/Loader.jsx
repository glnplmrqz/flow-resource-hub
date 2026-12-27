import './Loader.css';

export default function Loader() {
  return (
    <div className="fh-preloader" role="status" aria-label="Loading Flow Resource Hub">
      <div className="fh-loader-container">
        <div className="fh-dot fh-dot-1" />
        <div className="fh-dot fh-dot-2" />
        <div className="fh-dot fh-dot-3" />
      </div>

      <svg xmlns="http://www.w3.org/2000/svg" version="1.1" className="fh-loader-svg" aria-hidden="true">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 21 -7"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}