/**
 * ============================================================================
 *  src/index.js  —  THE FRONTEND ENTRY POINT
 * ============================================================================
 *  This is the very first file that runs in the browser. Its only job is to
 *  render the <App /> component into the single <div id="root"> that exists
 *  in public/index.html, wrapped with the "providers" every part of the app
 *  needs access to:
 *    - <BrowserRouter>  -> enables page navigation via react-router-dom
 *                          without full page reloads.
 *    - <Provider store={store}> -> makes the Redux store (src/Redux/store.js)
 *                          available to any component via useSelector/useDispatch.
 * ============================================================================
 */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./Redux/store";

// Find the DOM node React will take over (see public/index.html: <div id="root">).
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <Provider store={store}>
      <App />
    </Provider>
  </BrowserRouter>
);
