import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import { motionTokens } from '@animate-ui/react/utils/motion';
import { animate, inView } from 'motion';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const fallback = document.querySelector('#quote-submit');
const mount = document.querySelector('#quote-submit-mount');

if (fallback && mount && document.activeElement !== fallback) {
  flushSync(() => createRoot(mount).render(
    <Button className="btn btn-wa" type="submit" hoverScale={1.015} tapScale={0.97}>
      Enviar por WhatsApp
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14m-7-7 7 7-7 7" />
      </svg>
    </Button>
  ));
  if (mount.firstElementChild) fallback.hidden = true;
}

window.__motionAnimate = animate;

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const ease = motionTokens.ease.out;
  const belowFold = [...document.querySelectorAll('.rv')].filter(
    element => element.getBoundingClientRect().top >= innerHeight
  );
  inView(belowFold, element => {
    if (reducedMotion.matches || element.contains(document.activeElement)) return;
    const delay = Math.min(Number(element.style.getPropertyValue('--i')) || 0, 3) * 0.045;
    animate(element, { opacity: [0.3, 1], translate: ['0 12px', '0 0px'] }, {
      duration: 0.34, delay, ease
    });
  });
}
