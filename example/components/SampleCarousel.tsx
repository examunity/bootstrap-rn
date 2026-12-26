import React from 'react';
import { Carousel, css, Heading, StyleSheet, Text, View } from 'bootstrap-rn';
import type { CarouselProps } from 'bootstrap-rn';
import Sample from './Sample';

const styles = StyleSheet.create({
  slide: css`
    height: 250px;
  `,
});

const SLIDES = [
  { title: 'First slide', background: 'bg-primary' },
  { title: 'Second slide', background: 'bg-success' },
  { title: 'Third slide', background: 'bg-danger' },
];

function SampleSlides(props: Omit<CarouselProps, 'children'>) {
  return (
    <Carousel {...props}>
      {SLIDES.map(({ title, background }) => (
        <Carousel.Item key={title}>
          <View style={styles.slide} styleName={background} />
          <Carousel.Caption>
            <Heading size={5}>{title}</Heading>
            <Text>Some text for the slide.</Text>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

function SampleCarousel() {
  return (
    <>
      <Heading size={2}>Carousel</Heading>
      <Sample title="Slide">
        <SampleSlides />
      </Sample>
      <Sample title="Fade with an interval">
        <SampleSlides fade interval={3000} />
      </Sample>
      <Sample title="Without wrap and indicators">
        <SampleSlides wrap={false} indicators={false} />
      </Sample>
    </>
  );
}

export default SampleCarousel;
