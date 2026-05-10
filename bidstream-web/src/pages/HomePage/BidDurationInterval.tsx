import { DateTime } from "luxon";
import {
  FunctionComponent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

interface OwnProps {
  endDateTime: Date;
}

type Props = OwnProps;

const BidDurationInterval: FunctionComponent<Props> = ({ endDateTime }) => {
  const [text, setText] = useState<string>("");
  const ref = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const generateText = useCallback((endDateTime: Date) => {
    return DateTime.fromJSDate(new Date(endDateTime))?.toRelative() || "";
  }, []);

  useEffect(() => {
    if (ref.current) {
      clearInterval(ref.current);
    }
    setText(generateText(endDateTime));
    ref.current = setInterval(() => {
      setText(generateText(endDateTime));
    }, 1000);
    return () => {
      if (ref.current) {
        clearInterval(ref.current);
      }
    };
  }, [endDateTime, generateText]);

  return <span>{text}</span>;
};

export default BidDurationInterval;
