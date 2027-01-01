import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
// eslint-disable-next-line import-x/no-extraneous-dependencies -- It is part of the classic preset.
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import Content from '@theme-original/DocItem/Content';
import type { Props } from '@theme/DocItem/Content';
import useLibrary from '../../useLibrary';

// Adds a link to the example app below the title of pages with examples.
export default function DocItemContent({ children }: Props) {
  const { siteConfig } = useDocusaurusContext();
  const { metadata } = useDoc();
  const group = useLibrary().groups[metadata.id];

  return (
    <Content>
      {group && (
        <p>
          <Link
            href={`pathname://${siteConfig.customFields?.appUrl}examples/${group}`}
          >
            Open in example app
          </Link>
        </p>
      )}
      {children}
    </Content>
  );
}
