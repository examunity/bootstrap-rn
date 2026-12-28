import React from 'react';
import { Heading } from 'bootstrap-rn';
import examples from '../../examples';
import { useParams } from '../libs/react-router';
import Sample from './Sample';
import { titles } from './sections';

// Returns e.g. "Always open" for "alwaysOpen".
const getTitle = (name: string) =>
  name
    .replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`)
    .replace(/^./, (letter) => letter.toUpperCase());

function Examples() {
  const { group = '' } = useParams();

  return (
    <>
      <Heading size={2}>{titles[group] ?? group}</Heading>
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
