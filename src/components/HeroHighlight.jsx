import Icon from './Icon';

// The project's key idea, set large under the hero image.
export default function HeroHighlight({ children }) {
  return <p className="cs-hero-highlight"><Icon name="spark" /><span>{children}</span></p>;
}
