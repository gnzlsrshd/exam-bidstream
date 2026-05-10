import { FunctionComponent, useMemo } from "react";
import { Navigate, useLocation } from "react-router-dom";

interface OwnProps {}

type Props = OwnProps;

const RouteRedirectToAuth: FunctionComponent<Props> = (props) => {
  const location = useLocation();

  const searchToObject = useMemo<string[][] & { pathname?: string }>(() => {
    if (!location?.search) {
      return {};
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return JSON.parse(
      '{"' +
        decodeURI(
          (location?.search || "")
            .substring(1)
            .replace(/&/g, '","')
            .replace(/=/g, '":"')
        ) +
        '"}'
    );
  }, [location?.search]);

  const search = useMemo(() => {
    const search = searchToObject;
    if (location?.pathname !== "/") {
      search.pathname = location?.pathname;
    }
    return new URLSearchParams(search).toString();
  }, [location?.pathname, searchToObject]);

  return (
    <Navigate
      to={{
        pathname: "/auth/login",
        search,
      }}
    />
  );
};

export default RouteRedirectToAuth;
