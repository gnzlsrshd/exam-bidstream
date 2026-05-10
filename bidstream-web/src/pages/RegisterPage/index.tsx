import { FunctionComponent } from "react";
import UserAuthForm, { UserAuthFormType } from "../../components/UserAuthForm";

interface OwnProps {}

type Props = OwnProps;

const RegisterPage: FunctionComponent<Props> = (props) => {
  return (
    <UserAuthForm
      header="Register"
      rightLink={{ label: "Login", url: "/auth/login" }}
      type={UserAuthFormType.REGISTER}
    />
  );
};

export default RegisterPage;
