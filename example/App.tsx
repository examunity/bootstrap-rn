import React, { useContext, useEffect, useState } from 'react';
import {
  BackHandler,
  Platform,
  StatusBar,
  TextInputKeyPressEvent,
  View,
} from 'react-native';
import { FormikContext } from 'formik';
import {
  makeTheme,
  makeUtilities,
  // css,
  StyleSheet,
  Provider,
  Body,
  UseActionableProps,
  UseFormFieldProps,
  UseTabbableProps,
  PortalHost,
} from 'bootstrap-rn';
import {
  Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from './libs/react-router';
import Layout from './components/Layout';
import Examples from './components/Examples';
import FormikForms from './components/FormikForms';
import useLink from './hooks/useLink';
import useActive from './hooks/useActive';

// Test custom theme variables.
const variables = undefined; /* css`
  $primary: blue;
`; */

const themes = {
  light: makeTheme(variables),
  dark: makeTheme(variables, { mode: 'dark' }),
};

type Mode = keyof typeof themes;

StyleSheet.build(themes.light, 'light');

const utilities = StyleSheet.create(makeUtilities({}));

// TODO: Make components customizable
/* const components = {
  Button: StyleSheet.create({
    '.btn': css`
      ...
    `,
  }),
}; */

const modifiers = {
  useFormField<T>(props: T & UseFormFieldProps) {
    const formik = useContext(FormikContext);

    return {
      ...props,
      onKeyPress(event: TextInputKeyPressEvent) {
        if (props.onKeyPress) props.onKeyPress(event);

        // Submit form on enter
        // @ts-expect-error web only property
        if (formik && event.keyCode === 13) {
          event.preventDefault();

          const eventTarget = event.target;

          eventTarget.blur();

          formik.submitForm();
        }
      },
    };
  },
  useTabbable<T>(props: T & UseTabbableProps) {
    const active = useActive(props);
    return { ...props, active };
  },
  useActionable<T>(props: T & UseActionableProps) {
    const linkProps = useLink(props);
    return { ...linkProps };
  },
};

function BackHandlerSetup() {
  if (Platform.OS === 'web') {
    return null;
  }

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (location.pathname !== '/') {
        navigate(-1);
        return true;
      }
      return false;
    });

    return () => handler.remove();
  }, [location, navigate]);

  return null;
}

function App() {
  const [mode, setMode] = useState<Mode>('light');

  const toggleMode = () => {
    const nextMode = mode === 'light' ? 'dark' : 'light';

    StyleSheet.build(themes[nextMode], nextMode);
    setMode(nextMode);
  };

  return (
    <Router>
      <BackHandlerSetup />
      {/* The key renders all components again with the styles of the theme. */}
      <Provider key={mode} utilities={utilities} modifiers={modifiers}>
        <View style={{ backgroundColor: 'black', flex: 1 }}>
          <Body>
            <StatusBar barStyle="light-content" />
            <Routes>
              <Route
                path="/"
                element={<Layout mode={mode} onToggleMode={toggleMode} />}
              >
                <Route index element={<Examples />} />
                <Route path="examples/:group" element={<Examples />} />
                <Route path="formik" element={<FormikForms />} />
              </Route>
            </Routes>
          </Body>
        </View>
        <PortalHost />
      </Provider>
    </Router>
  );
}

export default App;
