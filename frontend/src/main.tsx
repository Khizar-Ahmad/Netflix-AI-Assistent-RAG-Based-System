import React from "react";
import ReactDOM from "react-dom/client";
// import Router from "./Router";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import store from "./store/store";


import "./index.css";
import Router from "./Router";

export const queryClient = new QueryClient();
const rootElement = document.getElementById("root") as HTMLElement;
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <Router />
        
      </QueryClientProvider>
    </Provider>
  </React.StrictMode>
);
