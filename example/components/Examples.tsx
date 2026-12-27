import React from 'react';
import { Heading } from 'bootstrap-rn';
import examples from '../../examples';
import { useParams } from '../libs/react-router';
import Sample from './Sample';

// Folders of the examples, e.g. "buttonGroup".
export const groups = [
  ...new Set(Object.keys(examples).map((name) => name.split('/')[0])),
];

// Returns e.g. "Button group" for "buttonGroup".
export const getTitle = (name: string) =>
  name
    .replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`)
    .replace(/^./, (letter) => letter.toUpperCase());

function Examples() {
  const { group = groups[0] } = useParams();

  return (
    <>
      <Heading size={2}>{getTitle(group)}</Heading>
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
