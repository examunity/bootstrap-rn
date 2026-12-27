import React from 'react';
import { LayoutChangeEvent } from 'react-native';
import {
  makeTheme,
  makeUtilities,
  StyleSheet,
  Provider,
  Body,
  PortalHost,
  ScrollView,
  Text,
  View,
} from 'bootstrap-rn';
import examples from '../examples';

const params = new URLSearchParams(window.location.search);
const name = params.get('example') ?? '';
const mode = params.get('theme') === 'dark' ? 'dark' : 'light';

StyleSheet.build(makeTheme(undefined, { mode }), mode);

const utilities = StyleSheet.create(makeUtilities({}));

// Lets the docs adjust the height of the iframe to the example.
const handleLayout = (event: LayoutChangeEvent) => {
  if (window.parent !== window) {
    window.parent.postMessage(
      { type: 'preview-height', height: event.nativeEvent.layout.height },
      '*',
    );
  }
};

function Preview() {
  const Example = examples[name];

  return (
    <Provider utilities={utilities}>
      <Body>
        <ScrollView>
          <View styleName="p-3" onLayout={handleLayout}>
            {Example ? <Example /> : <Text>Unknown example: {name}</Text>}
          </View>
        </ScrollView>
      </Body>
      <PortalHost />
    </Provider>
  );
}

export default Preview;
