import React from 'react';
import {
    BrowserRouter,
    Routes,
    Route
  } from 'react-router';
  import Home from "./Home";
  import Logout from "./Logout";
  import { LoginContext } from "../context/contexte";
  import logo from "../img/Logo.jpg";
  import Registres from "./Registres";
  import Menu from './Menu';
  import RegistresAdmin from './RegistresAdmin';
  import RegistresAdminEdit from './RegistresAdminEdit';
import Footer from './Footer';

const Main = () => {
    return (
        <BrowserRouter basename='/imhorari'>
            <Menu/>
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route exact path="/" element={<Home />}/>
                <Route path="/marcar" element={<Home />}/>
                <Route path="/registres" element={<Registres />}/>
                <Route path="/registresadmin" element={<RegistresAdmin />}/>
                <Route path="/registresadmin/:cpe/:dat/:ent" element={<RegistresAdminEdit />}/>
                <Route path="/logout" element={<Logout/>} />
                <Route path="*" element={<h1>No Trobat</h1>} />
            </Routes>
        </BrowserRouter>
    );
};

export default Main;