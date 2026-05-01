# Dialog modal (React + TDD)

A small [Create React App](https://github.com/facebook/create-react-app) demo: a modal built with React state and the native `<dialog>` element, with automated tests driven by behavior (open → show content → close → trigger returns).

Testing uses React Testing Library and Jest DOM matchers (`getByRole` / `queryByRole`), focused on user-visible flows rather than implementation details.

## Scripts

From this directory:

- **`npm start`** — run the app locally (http://localhost:3000).
- **`npm test`** — run the test runner (interactive watch mode by default).
