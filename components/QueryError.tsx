import Button from "./Button";
import Notice from "./Notice";

type Props = { message: string; onRetry: () => void };

export default function QueryError({ message, onRetry }: Props) {
  return (
    <Notice tone="error" role="alert">
      {message} <Button variant="link" onClick={onRetry}>Try again</Button>
    </Notice>
  );
}
