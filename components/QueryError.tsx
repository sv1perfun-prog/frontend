type Props = { message: string; onRetry: () => void };

export default function QueryError({ message, onRetry }: Props) {
  return (
    <p className="notice error" role="alert">
      {message} <button type="button" className="link-button" onClick={onRetry}>Try again</button>
    </p>
  );
}
