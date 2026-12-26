# 🎨 Bootstrap RN

Bootstrap RN is a design framework for React Native. The library is inspired by Bootstrap and tries to bring best practices from the Sass/Css world to JavaScript. For that Bootstrap RN extends the React Native stylesheet object, so that it is possible to define variables, hover/focus/active states and media queries.

## Bootstrap version

Bootstrap RN follows Bootstrap **5.3.9**. Variables, maps and utilities are generated from the Sass files of Bootstrap. Not all components of Bootstrap exist yet, see [test/bootstrap/missing.ts](test/bootstrap/missing.ts) for the missing ones.

## Dark theme

`makeTheme` creates a theme with the dark variables of Bootstrap (e.g. `$body-bg-dark`). Build it with its own key to activate it:

```jsx
const themes = {
  light: makeTheme(variables),
  dark: makeTheme(variables, { mode: 'dark' }),
};

StyleSheet.build(themes.light, 'light');

function App() {
  const [mode, setMode] = useState('light');

  const changeMode = (nextMode) => {
    StyleSheet.build(themes[nextMode], nextMode);
    setMode(nextMode);
  };

  return (
    // The key renders all components again with the new styles.
    <Provider key={mode} utilities={utilities}>
      ...
    </Provider>
  );
}
```

Changing the `key` also resets the state of all components inside of the provider. Only one theme can be active at a time, and the setting of the system is not followed automatically.

## Differences to Bootstrap

The styles are the same as in Bootstrap as far as React Native supports them. Known differences:

- Box shadows, and with them focus rings, are only supported on web.
- Inputs have no validation icons.
- React Native has no `em` and `vh` units, so these sizes are calculated from the font size or fixed.
- There are no CSS variables. Override the variables of the theme instead.

All accepted differences are listed with a reason in [scripts/generate-theme/overrides.js](scripts/generate-theme/overrides.js) (variables and utilities) and in [test/bootstrap/cases](test/bootstrap/cases) (components).

## Development

| Command                                     | Description                                                                          |
| ------------------------------------------- | ------------------------------------------------------------------------------------ |
| `npm test`                                  | Unit tests. Also compares the theme and the native components with Bootstrap.        |
| `npm run test:render`                       | Compares the components on web with Bootstrap in Chromium.                           |
| `npm run test:render -- --update-snapshots` | Also saves the styles of Bootstrap, which `npm test` uses for the native components. |
| `npm run generate-theme`                    | Generates `src/theme/generated` from Bootstrap. Use `-- --check` to only check it.   |

The render tests need a browser. Install it once with `npx playwright install chromium`.

### Update Bootstrap

1. Change the version of `bootstrap` in `package.json` and install it.
2. Run `npm run generate-theme`. It stops at everything it can't convert. Add these cases to `scripts/generate-theme/overrides.js`.
3. Run `npm run test:render -- --update-snapshots` and `npm test`. They report all differences to the new version, including new classes. Fix the components, or add a case, an accepted difference or an entry in `test/bootstrap/missing.ts`.
