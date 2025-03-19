import React,{useContext} from 'react';
import { LoginContext } from "../context/contexte";
import {
  Link,
} from "react-router";

import {
  Navbar,
  Nav,
  Container,
} from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from "../img/Logo.jpg";


function  Menu() {

    const contexte = useContext(LoginContext);
    return (
      <div>
        <div className="row">  
          <div className="col-md-12">
            <Navbar
              className="color-nav"
              bg="dark"
              data-bs-theme="dark"
              expand="lg"
              sticky="top"
            >
              <Container>
                <Navbar.Brand href="/">

                  <img src={logo} alt="BaleArcs" height="44"></img>

                </Navbar.Brand>
                <Navbar.Text>
                    {contexte.dadesLogin.nom ? contexte.dadesLogin.nom : 'Usuari no registrat'}
                </Navbar.Text>
                <Navbar.Toggle />
                <Navbar.Collapse className="justify-content-end">
                <Nav className="mr-auto">
                  {!contexte.dadesLogin.nom && <Link className="nav-link" to="/login">Login</Link>}
                  {contexte.dadesLogin.nom && <Link className="nav-link" to="/marcar">Marcatge</Link>}
                  {contexte.dadesLogin.nom && contexte.dadesLogin.administrador==='S' && <Link className="nav-link" to="/registresadmin">Registres (Adm)</Link>}
                  {contexte.dadesLogin.nom && contexte.dadesLogin.administrador==='N' && <Link className="nav-link" to="/registres">Registres</Link>}
                  {contexte.dadesLogin.nom && <Link className="nav-link" to="/logout">Sortir</Link>}  
                </Nav>
                </Navbar.Collapse>
              </Container>
            </Navbar>
          </div>
        </div>
      </div>
    );
  }

export default  Menu;




