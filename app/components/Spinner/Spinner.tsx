type SpinnerProps = {
  fullScreen?: boolean;
  isOverlay?: boolean;
};

const Spinner = ({ fullScreen, isOverlay }: SpinnerProps) => {
  return (
    <div
      className={`grid ${fullScreen ? 'h-screen w-screen' : 'h-full w-full'} place-items-center overflow-hidden bg-white ${isOverlay ? 'absolute left-0 top-0 z-50 bg-opacity-60' : ''}`}
    >
      <span className="loading loading-spinner loading-lg text-primary"></span>
    </div>
  );
};

export default Spinner;
