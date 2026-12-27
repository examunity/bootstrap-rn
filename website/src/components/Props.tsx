import React from 'react';
import useLibrary from '../useLibrary';

type PropsProps = {
  // Name of the component without a dot, e.g. "ModalHeader".
  of: string;
};

export default function Props({ of }: PropsProps) {
  const component = useLibrary().props[of];

  if (!component) {
    throw new Error(`There is no interface "${of}Props".`);
  }

  const { props, inherited } = component;

  return (
    <>
      {props.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Prop</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {props.map((prop) => (
              <tr key={prop.name}>
                <td>
                  <code>{prop.name}</code>
                  {prop.required && ' (required)'}
                </td>
                <td>
                  <code>{prop.type}</code>
                </td>
                <td>{prop.defaultValue && <code>{prop.defaultValue}</code>}</td>
                <td>
                  {prop.description}
                  {prop.responsive && (
                    <>
                      {' '}
                      Also for each breakpoint, e.g. <code>{prop.name}Md</code>.
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {inherited.length > 0 && (
        <p>
          {props.length > 0 ? 'Also accepts' : 'Accepts'} all props of{' '}
          <code>{inherited.join(', ')}</code>.
        </p>
      )}
    </>
  );
}
