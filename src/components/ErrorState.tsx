interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

const ErrorState = ({ message, onRetry }: ErrorStateProps) => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center shadow-md">
        <h2 className="text-xl font-bold text-red-600">Something went wrong</h2>

        <p className="mt-3 text-gray-600">{message}</p>

        <button
          onClick={onRetry}
          className="mt-5 rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
        >
          Retry
        </button>
      </div>
    </div>
  );
};

export default ErrorState;
