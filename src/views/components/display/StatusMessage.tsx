interface StatusMessageProps {
  message: string;
  error?: boolean;
  className?: string;
  id?: string;
}

/**
 * Status message component
 * @param param1 Props object containing message, error, className, and id
 * @param param1.message Status message to display
 * @param param1.error Whether the message is an error
 * @param param1.className CSS class for the message
 * @param param1.id HTML id attribute for the message
 * @returns JSX element representing the status message
 * @environment node
 */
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
