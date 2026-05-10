import { FunctionComponent, useCallback, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import { useAuth } from "./store/user";
import RouteRedirectToAuth from "./components/RouteRedirectToAuth";
import "./App.css";
import RegisterPage from "./pages/RegisterPage";
import Layout from "./components/Layout";
import CreateItem from "./pages/CreateItem";

interface OwnProps {}

type Props = OwnProps;

const App: FunctionComponent<Props> = (props) => {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {user ? (
          <>
            <Route path="/" element={<Layout />}>
              <Route path="/" Component={HomePage} index />
              <Route path="/create" Component={CreateItem} />
            </Route>
          </>
        ) : (
          <>
            <Route path="/auth/login" Component={LoginPage} index />
            <Route path="/auth/register" Component={RegisterPage} />
            <Route path="*" Component={RouteRedirectToAuth} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
};

export default App;
