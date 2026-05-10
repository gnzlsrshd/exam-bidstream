import React, { FunctionComponent, useState } from "react";
import { Bid } from "../../types/Bid";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import BidDurationInterval from "./BidDurationInterval";
import Form from "react-bootstrap/Form";
import Alert from "react-bootstrap/Alert";
import { errorHandler } from "../../utils/errorHandler";
import { useBid } from "../../store/bid";

interface OwnProps {
  item?: Bid;
  onHide: () => void;
}

type Props = OwnProps;

const BidModal: FunctionComponent<Props> = ({ item, onHide }) => {
  const { bidOffer } = useBid();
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
      if (item) {
        await bidOffer({ id: item?.id, amount: cAmount });
      }
      onHide && onHide();
    } catch (err) {
      setError(errorHandler(err));
    }
  };

  return (
    <Modal show={Boolean(item)} onHide={onHide}>
      <Form className="pt-3" onSubmit={onSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>Bid {item?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error ? <Alert variant="danger">{error}</Alert> : null}
          <div>Current Price: {item?.currentPrice}$</div>
          <div>
            Duration:{" "}
            {item ? (
              <BidDurationInterval endDateTime={item?.endDateTime} />
            ) : null}
          </div>
          <Form.Group className="mb-3" controlId="bidstream.bid.amount">
            <Form.Label>Bid Amount</Form.Label>
            <Form.Control
              type="text"
              placeholder={`${(item?.currentPrice || 0) + 1 || ""}$`}
              onChange={(e) => setAmount(e.target.value || "")}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" type="submit">
            Submit Bid
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default BidModal;
