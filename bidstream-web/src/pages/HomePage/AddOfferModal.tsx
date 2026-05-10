import { FunctionComponent, useMemo, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { Bid } from "../../types/Bid";

interface OwnProps {
  onHide: () => void;
  item?: Bid;
}

type Props = OwnProps;

const AddOfferModal: FunctionComponent<Props> = ({ onHide, item }) => {
  const show = useMemo(() => Boolean(item), [item]);

  return (
    <>
      <Modal show={show} onHide={onHide}>
        <Modal.Header closeButton>
          <Modal.Title>{item?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="bidstream.offer.amount">
              <Form.Label>Bid Price</Form.Label>
              <Form.Control type="text" placeholder="Bid Price" autoFocus />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Cancel
          </Button>
          <Button variant="primary" onClick={onHide}>
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddOfferModal;
