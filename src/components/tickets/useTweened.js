import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../animations/gsap';

// Moves a list of numbers from what is on screen to the new values, like Power BI does when a filter changes.
// `series` identifies the list: when it changes, the new one grows from zero.
// With `inPlace` the first values are shown as they are, without growing.
export default function useTweened(values, { play = true, series = '', inPlace = false, duration = 0.8 } = {}) {
  const [shown, setShown] = useState(() => ({ series, values: inPlace ? values : values.map(() => 0) }));
  const latest = useRef(shown);
  const target = values.join();

  useEffect(() => {
    if (!play) return undefined;
    const to = target.split(',').map(Number);
    const from = latest.current.series === series && latest.current.values.length === to.length ? latest.current.values : to.map(() => 0);
    const show = (progress) => {
      latest.current = { series, values: progress === 1 ? to : to.map((value, index) => from[index] + (value - from[index]) * progress) };
      setShown(latest.current);
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = { progress: 0 };
    const tween = gsap.to(state, { progress: 1, duration: reduce ? 0.001 : duration, ease: 'power2.inOut', onUpdate: () => show(state.progress) });
    return () => tween.kill();
  }, [target, series, play, duration]);

  return shown.series === series && shown.values.length === values.length ? shown.values : values.map(() => 0);
}
