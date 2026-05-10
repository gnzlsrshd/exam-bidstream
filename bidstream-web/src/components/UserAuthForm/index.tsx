import React, {
  FunctionComponent,
  useCallback,
  useMemo,
  useState,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./styles.module.scss";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { AuthLoginForm } from "../../types/User";
import { useAuth } from "../../store/user";
import Alert from "react-bootstrap/Alert";

interface RightLink {
  label: string;
  url: string;
}

interface OwnProps {
  header: string;
  submitLabel?: string;
  rightLink?: RightLink;
  type: UserAuthFormType;
}

type Props = OwnProps;

export enum UserAuthFormType {
  LOGIN = "LOGIN",
  REGISTER = "REGISTER",
}

const UserAuthForm: FunctionComponent<Props> = ({
  header,
  submitLabel,
  rightLink,
  type,
}) => {
  const { login, loginError } = useAuth();
  const [formData, setFormData] = useState<AuthLoginForm>({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const onSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      try {
        await login(formData);
        navigate("/");
      } catch (err) {
        // logs some error here
      }
    },
    [formData, login, navigate]
  );

  const globalError = useMemo(() => {
    return loginError
      ?.filter((e) => !e.path)
      .map((e) => e.message || e.msg)
      .join("\n");
  }, [loginError]);

  const getError = useCallback(
    (field: string) => {
      return loginError?.find((e) => e.path === field);
    },
    [loginError]
  );

  const renderError = useCallback(
    (field: string) => {
      const error = getError(field);
      if (!error) {
        return null;
      }
      return (
        <Form.Text className="text-danger">
          {error.message || error.msg}
        </Form.Text>
      );
    },
    [getError]
  );

  return (
    <div className={styles.container}>
      <Card className={styles.cardContainer}>
        <Card.Body>
          {globalError && globalError !== "" ? (
            <Alert variant="danger">{globalError}</Alert>
          ) : null}
          <h1>{header}</h1>
          <Form onSubmit={onSubmit}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                isInvalid={Boolean(getError("email"))}
                type="email"
                placeholder="Email"
                onChange={(e) =>
                  setFormData((val) => ({ ...val, email: e.target.value }))
                }
              />
              {renderError("email")}
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                isInvalid={Boolean(getError("password"))}
                type="password"
                placeholder="Password"
                onChange={(e) =>
                  setFormData((val) => ({ ...val, password: e.target.value }))
                }
              />
              {renderError("password")}
            </Form.Group>
            <div className={styles.cardFooterContainer}>
              <Button variant="primary" type="submit">
                {submitLabel || header}
              </Button>
              {rightLink ? (
                <Link to={rightLink.url}>
                  <Button variant="link">{rightLink.label}</Button>
                </Link>
              ) : null}
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default UserAuthForm;
