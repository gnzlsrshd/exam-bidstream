import { FunctionComponent, useCallback, useMemo, useState } from "react";
import Table from "react-bootstrap/Table";
import styles from "./bid-list.module.scss";
import { Bid } from "../../types/Bid";
import { Button } from "react-bootstrap";
import BidDurationInterval from "./BidDurationInterval";
import AddOfferModal from "./AddOfferModal";
import { useAuth } from "../../store/user";
import { useBid } from "../../store/bid";
import BidModal from "./BidModal";

interface OwnProps {
  data: Bid[];
}

type Props = OwnProps;

const BidList: FunctionComponent<Props> = ({ data }) => {
  const { user } = useAuth();
  const { updateBid, deleteBid, bidList } = useBid();
  const [addOfferSelected, setAddOfferSelected] = useState<Bid>();
  const [bidSelected, setBidSelected] = useState<Bid>();

  const renderBidButton = useCallback((item: Bid) => {
    return (
      <>
        {new Date(item.endDateTime) > new Date() ? (
          <Button
            size="sm"
            style={{ minWidth: 100 }}
            onClick={() => setBidSelected(item)}
          >
            Bid
          </Button>
        ) : (
          <span className="text-success">Completed</span>
        )}
      </>
    );
  }, []);

  const renderOwnBidButtons = useCallback(
    (item: Bid) => {
      return (
        <div className={styles.actionsContainer}>
          {item.status === "draft" ? (
            <Button
              size="sm"
              variant="success"
              style={{ minWidth: 100 }}
              onClick={() => updateBid({ ...item, status: "published" })}
            >
              Publish
            </Button>
          ) : (
            <Button
              size="sm"
              variant="warning"
              style={{ minWidth: 100 }}
              onClick={() => updateBid({ ...item, status: "draft" })}
            >
              Draft
            </Button>
          )}
          <Button
            size="sm"
            variant="danger"
            style={{ minWidth: 100 }}
            onClick={() => deleteBid(item)}
          >
            Delete
          </Button>
        </div>
      );
    },
    [deleteBid, updateBid]
  );

  const renderBidItem = useCallback(
    (item: Bid) => {
      const { name, currentPrice, endDateTime, id } = item;
      return (
        <tr key={`bid-item-${id}`}>
          <td key={`bid-id-${id}`}>{id}</td>
          <td key={`bid-name-${id}`}>{name}</td>
          <td key={`bid-price-${id}`}>{currentPrice.toLocaleString()}$</td>
          <td key={`bid-duration-${id}`}>
            <BidDurationInterval endDateTime={endDateTime} />
          </td>
          <td key={`bid-actions-${id}`}>
            {user?.id !== item.UserId
              ? renderBidButton(item)
              : renderOwnBidButtons(item)}
          </td>
        </tr>
      );
    },
    [renderBidButton, renderOwnBidButtons, user?.id]
  );

  const hideAddOffer = useCallback(() => setAddOfferSelected(undefined), []);

  const stateBidSelected = useMemo(() => {
    return bidList?.find((e) => bidSelected?.id === e.id);
  }, [bidList, bidSelected?.id]);

  return (
    <>
      <Table responsive className={styles.tableContainer}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Current Price</th>
            <th>Duration</th>
            <th>Bid</th>
          </tr>
        </thead>
        <tbody>{data.map(renderBidItem)}</tbody>
      </Table>
      <AddOfferModal item={addOfferSelected} onHide={hideAddOffer} />
      <BidModal
        item={stateBidSelected}
        onHide={() => setBidSelected(undefined)}
      />
    </>
  );
};

export default BidList;
