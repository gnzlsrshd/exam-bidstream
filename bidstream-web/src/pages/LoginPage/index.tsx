import { FunctionComponent } from "react";
import UserAuthForm, { UserAuthFormType } from "../../components/UserAuthForm";

interface OwnProps {}

type Props = OwnProps;

const LoginPage: FunctionComponent<Props> = (props) => {
  return (
    <UserAuthForm
      header="Login"
      rightLink={{ label: "Register", url: "/auth/register" }}
      type={UserAuthFormType.LOGIN}
    />
  );
};

export default LoginPage;
