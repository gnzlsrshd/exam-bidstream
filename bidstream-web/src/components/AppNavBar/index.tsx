import { FunctionComponent, useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import styles from "./styles.module.scss";
import { Link } from "react-router-dom";
import { useAuth } from "../../store/user";
import AddBalanceModal from "./AddBalanceModal";

const AppNavBar: FunctionComponent = () => {
  const { logout, user, meGet } = useAuth();
  const [showAddBalance, setShowAddbalance] = useState(false);
  useEffect(() => {
    if (user && user.balance === 0) {
      setShowAddbalance(true);
    }
  }, [user]);
  useEffect(() => {
    meGet();
  }, [meGet]);
  return (
    <>
      <Navbar expand="lg" bg="primary" data-bs-theme="dark">
        <Container>
          <Navbar.Brand to="/" as={Link}>
            Bidstream
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="navbarScroll">
            <div className="me-auto my-2 my-lg-0" />

            <Nav className="d-flex" style={{ maxHeight: "100px" }} navbarScroll>
              <Nav.Link href="#" active disabled>
                Balance: {user?.balance || 0}$
              </Nav.Link>
              <NavDropdown
                title={<div className={styles.avatar} />}
                className={styles.navDropDown}
                id="navbarScrollingDropdown"
              >
                <NavDropdown.Item as={Link} to="/create">
                  Create New Item
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => setShowAddbalance(true)}>
                  Add Balance
                </NavDropdown.Item>
                <NavDropdown.Item href="#">Deposit</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <AddBalanceModal
        show={showAddBalance}
        onHide={() => setShowAddbalance(false)}
      />
    </>
  );
};

export default AppNavBar;
