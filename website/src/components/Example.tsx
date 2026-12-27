import React, { useEffect, useRef, useState } from 'react';
import { useColorMode } from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useIsBrowser from '@docusaurus/useIsBrowser';
import CodeBlock from '@theme/CodeBlock';
import getSnackUrl from '../getSnackUrl';
import useLibrary from '../useLibrary';
import styles from './Example.module.css';

type ExampleProps = {
  // Path in the examples folder, e.g. "alert/colors".
  name: string;
  // Fixed height for overlays, otherwise the height of the content is used.
  height?: number;
};

export default function Example({ name, height }: ExampleProps) {
  const { siteConfig } = useDocusaurusContext();
  const { examples, version, sdkVersion } = useLibrary();
  const { colorMode } = useColorMode();
  const isBrowser = useIsBrowser();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [contentHeight, setContentHeight] = useState(100);

  const code = examples[name];

  if (!code) {
    throw new Error(`There is no example "${name}".`);
  }

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        event.source === frameRef.current?.contentWindow &&
        event.data?.type === 'preview-height'
      ) {
        setContentHeight(Math.ceil(event.data.height));
      }
    };

    window.addEventListener('message', handleMessage);

    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const previewUrl = `${siteConfig.customFields?.previewUrl}?example=${name}&theme=${colorMode}`;

  return (
    <div className={styles.example}>
      <div
        className={styles.preview}
        style={{ height: height ?? contentHeight }}
      >
        {/* The color mode is only known in the browser. */}
        {isBrowser && (
          <iframe
            ref={frameRef}
            className={styles.frame}
            src={previewUrl}
            title={`Preview of ${name}`}
            loading="lazy"
          />
        )}
      </div>
      <CodeBlock language="tsx" className={styles.code}>
        {code}
      </CodeBlock>
      <a
        href={getSnackUrl({ name, code, version, sdkVersion })}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in Snack (iOS, Android and web)
      </a>
    </div>
  );
}
