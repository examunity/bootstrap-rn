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
import Content from './components/Content';
import Forms from './components/Forms';
import FormikForms from './components/FormikForms';
import FormLayouts from './components/FormLayouts';
import SampleAccordion from './components/SampleAccordion';
import SampleAlerts from './components/SampleAlerts';
import SampleBadges from './components/SampleBadges';
import SampleButtons from './components/SampleButtons';
import SampleButtonGroup from './components/SampleButtonGroup';
import SampleBreadcrumb from './components/SampleBreadcrumb';
import SampleCards from './components/SampleCards';
import SampleGrid from './components/SampleGrid';
import SampleHelpers from './components/SampleHelpers';
import SampleImages from './components/SampleImages';
import SampleListGroup from './components/SampleListGroup';
import SampleModal from './components/SampleModal';
import SampleNav from './components/SampleNav';
import SampleNavbar from './components/SampleNavbar';
import SamplePagination from './components/SamplePagination';
import SamplePopovers from './components/SamplePopovers';
import SampleProgress from './components/SampleProgress';
import SamplePlaceholders from './components/SamplePlaceholders';
import SampleSpinners from './components/SampleSpinners';
import SampleTable from './components/SampleTable';
import SampleToasts from './components/SampleToasts';
import SampleTooltips from './components/SampleTooltips';
import SampleOffcanvas from './components/SampleOffcanvas';
import SampleDropdown from './components/SampleDropdown';
import SampleCarousel from './components/SampleCarousel';
import SampleCollapse from './components/SampleCollapse';
import Utilities from './components/Utilities';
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

const utilities = StyleSheet.create(
  makeUtilities((u) => ({
    // Test overwrite utility styles.
    justifyContent: {
      ...u.justifyContent,
      class: 'jc',
    },
    alignItems: {
      ...u.alignItems,
      class: 'ai',
    },
    alignContent: {
      ...u.alignContent,
      class: 'ac',
    },
    alignSelf: {
      ...u.alignSelf,
      class: 'as',
    },
    // Test add utility styles.
    marginLeft: {
      ...u.marginStart,
      class: 'ml',
    },
    marginRight: {
      ...u.marginEnd,
      class: 'mr',
    },
    negativeMarginLeft: {
      ...u.negativeMarginStart,
      class: 'ml',
    },
    negativeMarginRight: {
      ...u.negativeMarginEnd,
      class: 'mr',
    },
    paddingLeft: {
      ...u.paddingStart,
      class: 'pl',
    },
    paddingRight: {
      ...u.paddingEnd,
      class: 'pr',
    },
  })),
);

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
                <Route index element={<Content />} />
                <Route path="forms" element={<Forms />} />
                <Route path="form-layouts" element={<FormLayouts />} />
                <Route path="accordion" element={<SampleAccordion />} />
                <Route path="alerts" element={<SampleAlerts />} />
                <Route path="badges" element={<SampleBadges />} />
                <Route path="breadcrumb" element={<SampleBreadcrumb />} />
                <Route path="buttons" element={<SampleButtons />} />
                <Route path="button-group" element={<SampleButtonGroup />} />
                <Route path="cards" element={<SampleCards />} />
                <Route path="carousel" element={<SampleCarousel />} />
                <Route path="collapse" element={<SampleCollapse />} />
                <Route path="dropdown" element={<SampleDropdown />} />
                <Route path="grid" element={<SampleGrid />} />
                <Route path="helpers" element={<SampleHelpers />} />
                <Route path="images" element={<SampleImages />} />
                <Route path="list-group" element={<SampleListGroup />} />
                <Route path="modal" element={<SampleModal />} />
                <Route path="nav" element={<SampleNav />} />
                <Route path="navbar" element={<SampleNavbar />} />
                <Route path="offcanvas" element={<SampleOffcanvas />} />
                <Route path="pagination" element={<SamplePagination />} />
                <Route path="placeholders" element={<SamplePlaceholders />} />
                <Route path="popovers" element={<SamplePopovers />} />
                <Route path="progress" element={<SampleProgress />} />
                <Route path="spinners" element={<SampleSpinners />} />
                <Route path="table" element={<SampleTable />} />
                <Route path="toasts" element={<SampleToasts />} />
                <Route path="tooltips" element={<SampleTooltips />} />
                <Route path="utilities" element={<Utilities />} />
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
