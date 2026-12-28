import React from 'react';
import { Heading, Link, Paragraph } from 'bootstrap-rn';
import examples from '../../examples';
import { useParams } from '../libs/react-router';
import Sample from './Sample';
import { docsUrls, titles } from './sections';

// Returns e.g. "Always open" for "alwaysOpen".
const getTitle = (name: string) =>
  name
    .replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`)
    .replace(/^./, (letter) => letter.toUpperCase());

function Examples() {
  const { group = '' } = useParams();
  const docsUrl = docsUrls[group];

  return (
    <>
      <Heading size={2}>{titles[group] ?? group}</Heading>
      {docsUrl && (
        <Paragraph>
          <Link to={docsUrl} external>
            View code and props in the docs
          </Link>
        </Paragraph>
      )}
      {Object.entries(examples)
        .filter(([name]) => name.startsWith(`${group}/`))
        .map(([name, Example]) => (
          <Sample key={name} title={getTitle(name.split('/')[1])}>
            <Example />
          </Sample>
        ))}
    </>
  );
}

export default Examples;
