import { useActionData } from 'remix';

export function useFormState(form = 'main') {
  const data = useActionData();
  const mine = data?.form === form ? data : undefined;
  const state: 'idle' | 'success' | 'error' = mine?.subscription
    ? 'success'
    : mine?.error
    ? 'error'
    : 'idle';
  return { state, message: mine?.error ? mine.message : undefined };
}
