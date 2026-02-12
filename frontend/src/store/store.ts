import { combineReducers, configureStore } from "@reduxjs/toolkit";
import UserSlice from "./slices/userSlice";
import AuthSlice from "./slices/authSlice";

const rootReducer = combineReducers({
    auth: AuthSlice,
    user: UserSlice,
  });

  const loadState = () => {
    try {
      const serializedState = localStorage.getItem("state");
      if (serializedState === null) {
        return undefined;
      }
      return JSON.parse(serializedState);
    } catch (e) {
      return undefined;
    }
  };
  
  const persistedState = loadState();
  
  const store = configureStore({
    preloadedState: persistedState,
    reducer: rootReducer,
  //   middleware: (getDefaultMiddleware) =>
  //     getDefaultMiddleware({ serializableCheck: false, immutableCheck: false }),
  }
);

const saveState = (state: unknown) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem("state", serializedState);
  } catch (e) {
    console.log("Store Error -->", e);
  }
};

store.subscribe(() => {
  saveState(store.getState());
});


export default store;