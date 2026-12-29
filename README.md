# 🎨 Bootstrap RN

Bootstrap RN is a design framework for React Native. The library is inspired by Bootstrap and tries to bring best practices from the Sass/Css world to JavaScript. For that Bootstrap RN extends the React Native stylesheet object, so that it is possible to define variables, hover/focus/active states and media queries.

## Bootstrap version

Bootstrap RN follows Bootstrap **5.3.9**. Variables, maps and utilities are generated from the Sass files of Bootstrap. All components of Bootstrap are available, except the color input and Scrollspy. The few classes without a counterpart are listed with a reason in [test/bootstrap/missing.ts](test/bootstrap/missing.ts).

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
- There is no color input, as React Native has none, and no Scrollspy, which has no styles of its own and only follows the scroll position with JavaScript.
- All columns of a table have the same width. Set `flex` or `width` on the cells of a column to change it. A `responsive` table needs a `minWidth`, otherwise its columns shrink instead of scrolling.
- Images don't get their height from the file. Set a size, or an `aspectRatio` together with `fluid`.
- Modals, offcanvas, tooltips and popovers open and close with a transition, so their content is removed shortly after closing. Collapses, accordions and navbars also have a transition, but only hide their content. Other changes, e.g. the color of a pressed button or the width of a progress bar, only have a transition on web. Set the variable of a transition to `none` to disable it, e.g. `$transition-collapse`. There are no transitions if the user prefers reduced motion.
- The `wave` animation of placeholders is drawn with the background color of the body on iOS and Android, so it is visible on other backgrounds.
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

### Docs

The docs in [website](website) and the example app show the same files from [examples](examples). To add an example, create a file there and use it in a page with `<Example name="alert/colors" />`. The navigation has the same sections and titles as the docs of Bootstrap 5. Add new pages to [sidebars.js](website/sidebars.js) and new folders of examples to [sections.ts](example/components/sections.ts). The pages of the docs and the example app link to each other, so the name of a page has to match its title in `sections.ts`, e.g. `checks-radios` for "Checks & radios". The props are read from the TypeScript interfaces, including the comments above them.

Install the dependencies in the root, `example` and `website`. Then run these commands in `website`:

| Command                  | Description                                                                 |
| ------------------------ | --------------------------------------------------------------------------- |
| `npm run build-previews` | Exports the example app, which renders the previews. Needed before `start`. |
| `npm run build-app`      | Exports the complete example app, which is linked in the navbar.            |
| `npm start`              | Starts the docs.                                                            |
| `npm run build`          | Builds the previews, the example app and the docs.                          |

To see changes in the previews immediately, start the example app with `npm run web` and the docs with `PREVIEW_URL=http://localhost:8081/`.

"Open in Snack" uses the version of `package.json` from npm, so examples with new features only work there after a release.

Every push to `master` that changes the docs or the library deploys them to [GitHub Pages](https://examunity.github.io/bootstrap-rn/), together with the [example app](https://examunity.github.io/bootstrap-rn/app/), see [docs.yml](.github/workflows/docs.yml).

### Update Bootstrap

1. Change the version of `bootstrap` in `package.json` and install it.
2. Run `npm run generate-theme`. It stops at everything it can't convert. Add these cases to `scripts/generate-theme/overrides.js`.
3. Run `npm run test:render -- --update-snapshots` and `npm test`. They report all differences to the new version, including new classes. Fix the components, or add a case, an accepted difference or an entry in `test/bootstrap/missing.ts`.
