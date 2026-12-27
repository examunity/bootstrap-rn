import React from 'react';
import { Carousel, Heading, Text, View } from 'bootstrap-rn';

const SLIDES = [
  { title: 'First slide', background: 'bg-primary' },
  { title: 'Second slide', background: 'bg-success' },
  { title: 'Third slide', background: 'bg-danger' },
];

export default function CarouselNoWrap() {
  return (
    <Carousel wrap={false} indicators={false}>
      {SLIDES.map(({ title, background }) => (
        <Carousel.Item key={title}>
          <View style={{ height: 250 }} styleName={background} />
          <Carousel.Caption>
            <Heading size={5}>{title}</Heading>
            <Text>Some text for the slide.</Text>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
