const Loading = () => {
  return (
    <div className="flex h-dvh items-center justify-center">
      <span className="sr-only" role="status">
        Loading…
      </span>
      <span
        aria-hidden="true"
        className="h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-emerald-400"
      />
    </div>
  );
};

export default Loading;
