interface StatusMessageProps {
  message: string;
  error?: boolean;
  className?: string;
  id?: string;
}

export function StatusMessage({
  message,
  error = false,
  className = "status-message",
  id,
}: StatusMessageProps) {
  return (
    <p
      id={id}
      className={`${className} ${error ? "error" : "muted"}`}
      role="status"
    >
      {message}
    </p>
  );
}
