import React from 'react';
import { Link, Paragraph } from 'bootstrap-rn';

export default function TypographyParagraph() {
  return (
    <>
      <Paragraph lead>A lead paragraph stands out from the others.</Paragraph>
      <Paragraph>
        A regular paragraph with <Link>a link</Link> inside of the text.
      </Paragraph>
    </>
  );
}
