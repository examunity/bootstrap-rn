import { usePluginData } from '@docusaurus/useGlobalData';

export type Prop = {
  name: string;
  type: string;
  description: string;
  required?: boolean;
  // Also exists for each breakpoint, e.g. sizeMd.
  responsive?: boolean;
  defaultValue?: string;
};

// See plugins/library.js.
type Library = {
  version: string;
  sdkVersion: string;
  examples: Record<string, string>;
  // Folder of the examples by the id of the page, if it has any.
  groups: Record<string, string | undefined>;
  props: Record<string, { props: Prop[]; inherited: string[] }>;
};

export default function useLibrary() {
  return usePluginData('library') as Library;
}
