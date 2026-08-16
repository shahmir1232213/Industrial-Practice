import './LoadingSpinner.scss';

export const LoadingSpinner = (): JSX.Element => {
  return (
    <div
      className="loading-spinner"
      aria-label="Loading..."
      role="status"
    >
      {Array(12)
        .fill(null)
        .map((_, index) => (
          <div
            key={index}
            className={`loading-dot dot-${index}`}
          />
        ))}
    </div>
  );
};

export default LoadingSpinner;