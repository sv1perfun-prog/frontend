import Notice from "./Notice";
import { linkButton } from "./styles";

type Props = { message: string; onRetry: () => void };

export default function QueryError({ message, onRetry }: Props) {
  return (
    <Notice tone="error" role="alert">
      {message} <button type="button" className={linkButton} onClick={onRetry}>Try again</button>
    </Notice>
  );
}
