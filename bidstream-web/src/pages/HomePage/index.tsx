import { FunctionComponent, useEffect, useMemo, useState } from "react";
import Container from "react-bootstrap/Container";
import ToggleButton from "react-bootstrap/ToggleButton";
import ToggleButtonGroup from "react-bootstrap/ToggleButtonGroup";
import BidList from "./BidList";
import { useBid } from "../../store/bid";
import { Bid, BidStatus } from "../../types/Bid";
import { Alert } from "react-bootstrap";
import { socket } from "../../utils/socketIo";

interface OwnProps {}

type Props = OwnProps;

const HomePage: FunctionComponent<Props> = (props) => {
  const [status, setStatus] = useState<BidStatus[]>([]);
  const { bidList, fetchBid, fetchBidError, updateListBid, deleteListBid } =
    useBid();

  const handleChange = (val: BidStatus[]) =>
    setStatus(val.slice(val.length - 1));

  useEffect(() => {
    fetchBid(status[0]);
  }, [fetchBid, status]);

  useEffect(() => {
    const onUpdate = (data: Bid) => updateListBid(data);
    const onDelete = (data: Bid) => deleteListBid(data);
    socket.on("update-bid", onUpdate);
    socket.on("delete-bid", onDelete);
    return () => {
      socket.off("update-bid", onUpdate);
      socket.off("delete-bid", onDelete);
    };
  }, [updateListBid, deleteListBid]);

  const bidListFiltered = useMemo(() => {
    return (bidList || []).filter((e) => {
      const [cStatus] = status;
      if (!cStatus) {
        return true;
      }
      if (cStatus === "completed" && new Date(e.endDateTime) < new Date()) {
        return true;
      }
      if (cStatus === "ongoing" && new Date(e.endDateTime) > new Date()) {
        return true;
      }
    });
  }, [bidList, status]);

  return (
    <>
      <Container className="pt-5">
        {fetchBidError ? (
          <Alert variant="danger">
            {fetchBidError.map((e) => e.message || e.msg).join("\n")}
          </Alert>
        ) : null}
        <ToggleButtonGroup
          type="checkbox"
          value={status}
          onChange={handleChange}
          className="pb-2"
        >
          <ToggleButton id="tbg-btn-1" value={"ongoing"}>
            Ongoing
          </ToggleButton>
          <ToggleButton id="tbg-btn-2" value={"completed"}>
            Completed
          </ToggleButton>
        </ToggleButtonGroup>
        <BidList data={bidListFiltered} />
      </Container>
    </>
  );
};

export default HomePage;
