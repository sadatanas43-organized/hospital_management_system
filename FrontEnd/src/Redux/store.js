/**
 * ============================================================================
 *  src/Redux/store.js
 * ============================================================================
 *  Creates the single global Redux "store" - the object that actually
 *  holds the entire application's state and lets components subscribe to
 *  changes. This file also adds two extra behaviours on top of a bare
 *  Redux store:
 *    1. redux-thunk middleware, so our action creators (see the action.js
 *       file inside each Redux slice folder) are allowed to be async
 *       functions instead of plain objects.
 *    2. Saving/restoring state to the browser's localStorage, so a page
 *       refresh doesn't wipe out things like "who is logged in".
 * ============================================================================
 */

import {
  legacy_createStore as createStore,
  applyMiddleware,
  compose,
} from "redux";
import thunk from "redux-thunk";
import { rootReducer } from "./index.js";

/**
 * saveToLocalStorage(store)
 * Serialises the entire Redux state to a JSON string and writes it to
 * localStorage under the key "store", so it survives a page refresh.
 */
function saveToLocalStorage(store) {
  try {
    const serializedStore = JSON.stringify(store);
    window.localStorage.setItem("store", serializedStore);
  } catch (e) {
    console.log(e);
  }
}

/**
 * loadFromLocalStorage()
 * Reads back whatever was saved by saveToLocalStorage() above, so the
 * store can be initialised with the previous session's state instead of
 * starting from scratch on every refresh.
 */
function loadFromLocalStorage() {
  try {
    const serializedStore = window.localStorage.getItem("store");
    if (serializedStore === null) return undefined; // nothing saved yet
    return JSON.parse(serializedStore);
  } catch (e) {
    console.log(e);
    return undefined;
  }
}

// If the Redux DevTools browser extension is installed, use it (so we can
// inspect every dispatched action in the browser); otherwise fall back to
// plain `compose` so the app still works without the extension.
const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

// Whatever was saved from a previous session (or undefined on first visit).
const persistedState = loadFromLocalStorage();

export const store = createStore(
  rootReducer,
  persistedState,
  composeEnhancers(applyMiddleware(thunk))
);

// Every time ANY action changes the state, immediately persist the new
// state back to localStorage.
store.subscribe(() => saveToLocalStorage(store.getState()));
