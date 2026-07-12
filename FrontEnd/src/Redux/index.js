/**
 * ============================================================================
 *  src/Redux/index.js
 * ============================================================================
 *  combineReducers() merges several smaller reducers into ONE big reducer,
 *  where each smaller reducer only owns its own "slice" of the overall
 *  Redux state tree. The key names below ("auth", "data") become the top
 *  level keys of the state object, so anywhere in the app you can read:
 *      state.auth  -> everything from Redux/auth/reducer.js
 *      state.data  -> everything from Redux/Datas/reducer.js
 * ============================================================================
 */

import { combineReducers } from "redux";
import authReducer from "./auth/reducer";
import dataReducer from "./Datas/reducer";

export const rootReducer = combineReducers({
  auth: authReducer,
  data: dataReducer,
});
