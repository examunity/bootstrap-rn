// Native: Styles are merged in array order at runtime already (see
// cascadeStyle.web.ts).
export default function cascadeStyle<T>(style: T): T {
  return style;
}
