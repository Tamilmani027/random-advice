# Random Advice

A simple, single-page web app that dishes out random advice with a "boomer uncle" twist. Click a button, get a random piece of advice fetched live from an API.

## APIs Used

- **[Advice Slip API](https://api.adviceslip.com/advice)** — used to fetch a random advice slip on each button click (`https://api.adviceslip.com/advice`).

## Features Implemented

- **Random advice fetch on click** — clicking the "Advice Me" button sends a `fetch` request to the Advice Slip API and displays the returned advice text.
- **Dynamic DOM update** — the advice text is inserted into the page by creating and appending a new `<p>` element inside the `.advice` container (replacing any previous content).
- **Error handling** — if the API request fails (network error or non-OK HTTP response), a red-colored error message ("Oops! Couldn't fetch advice. Please try again later.") is shown instead, and the error is logged to the console.
- **Responsive design** — media query at `620px` breakpoint adjusts font sizes, padding, and widths for header text, button, and advice box so the layout works on smaller screens.
- **Styled UI** —
  - Header with a soft aquamarine background, rounded bottom corners, and drop shadow.
  - Centered flex-based layout for the whole page.
  - Advice box with rounded corners, shadow, and a hover background color change (azure).
  - Button with bold text, rounded corners, shadow, and a subtle scale-up animation on hover.
- **Monospace typography** applied globally for a distinct, consistent look.
