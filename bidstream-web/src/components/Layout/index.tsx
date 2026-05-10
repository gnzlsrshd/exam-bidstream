import { FunctionComponent } from "react";
import { Outlet } from "react-router-dom";
import AppNavBar from "../AppNavBar";

interface OwnProps {}

type Props = OwnProps;

const Layout: FunctionComponent<Props> = () => {
  return (
    <>
      <AppNavBar />
      <Outlet />
    </>
  );
};

export default Layout;
