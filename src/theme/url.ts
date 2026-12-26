import type { ThemeVariables } from '../types';

// Url that contains theme variables, e.g. url("…fill='#{$btn-close-color}'…").
export default function url(value: string) {
  return (t: ThemeVariables): string =>
    `url("${value.replace(/#{\$(.*?)}/g, (_, key) => t[key])}")`;
}
