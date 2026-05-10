import React, { FunctionComponent, useMemo, useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useAuth } from "../../store/user";
import { Alert } from "react-bootstrap";
import { errorHandler } from "../../utils/errorHandler";

interface OwnProps {
  // Add some types here
  show?: boolean;
  onHide?: () => void;
}

type Props = OwnProps;

const AddBalanceModal: FunctionComponent<Props> = ({ show, onHide }) => {
  const { meUpdate, user } = useAuth();
  const [amount, setAmount] = useState<string>();
  const [error, setError] = useState<string>();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(undefined);
    try {
      if (!amount) {
        throw new Error("Amount is required.");
      }
      const cAmount = Number.parseFloat(amount);
      if (isNaN(cAmount)) {
        throw new Error("Amount is not valid.");
      }
      const total = cAmount + (user?.balance || 0);
      await meUpdate({ balance: total });
      onHide && onHide();
    } catch (err) {
      setError(errorHandler(err));
    }
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>Add balance</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error ? <Alert variant="danger">{error}</Alert> : null}
          <Form.Group className="mb-3" controlId="amount">
            <Form.Label>Amount</Form.Label>
            <Form.Control
              type="text"
              placeholder="1$"
              onChange={(e) => setAmount(e.target.value || "")}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" type="submit">
            Submit
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default AddBalanceModal;
