import { useEffect, useRef } from 'react';
import { useActionData, useMatches } from 'remix';

const SCRIPT =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let ready: Promise<any> | undefined;
function loadTurnstile() {
  if (!ready) {
    ready = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = SCRIPT;
      script.async = true;
      script.onload = () =>
        (window as any).turnstile.ready
          ? resolve((window as any).turnstile)
          : reject(new Error('Turnstile missing'));
      script.onerror = () => {
        ready = undefined;
        reject(new Error('Turnstile blocked'));
      };
      document.head.appendChild(script);
    });
  }
  return ready;
}

// Goes inside every form: a field only bots fill in, plus Cloudflare Turnstile,
// which stays invisible unless it needs the visitor to tick a box.
export default function SpamTrap() {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string>();
  const siteKey = useMatches()[0]?.data?.turnstileSiteKey;
  const actionData = useActionData();

  useEffect(() => {
    if (!siteKey) return;
    let gone = false;
    loadTurnstile()
      .then((turnstile) => {
        if (gone || !box.current) return;
        widget.current = turnstile.render(box.current, {
          sitekey: siteKey,
          appearance: 'interaction-only',
        });
      })
      .catch((error) => console.error(error));
    return () => {
      gone = true;
      if (widget.current) (window as any).turnstile?.remove(widget.current);
      widget.current = undefined;
    };
  }, [siteKey]);

  // Each check can be used once, so get a new one after every submit.
  useEffect(() => {
    if (actionData && widget.current)
      (window as any).turnstile?.reset(widget.current);
  }, [actionData]);

  return (
    <>
      <div className='hidden' aria-hidden='true'>
        <input type='text' name='website' tabIndex={-1} autoComplete='off' />
      </div>
      <div ref={box} />
    </>
  );
}
