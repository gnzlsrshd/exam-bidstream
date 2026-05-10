import React, { FunctionComponent } from "react";
import Container from "react-bootstrap/Container";

interface OwnProps {}

type Props = OwnProps;

const CreateItem: FunctionComponent<Props> = (props) => {
  return (
    <Container>
      <div>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Illum,
        recusandae. Dignissimos officiis ipsum veniam consectetur, adipisci
        quibusdam rerum, in quae, tenetur quis eum omnis consequatur. Optio
        maiores illum aperiam explicabo?
      </div>
    </Container>
  );
};

export default CreateItem;
