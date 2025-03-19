import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import Login from "./components/Login";
import {LoginContext} from './context/contexte';
import Main from './components/Main';
import Menu from './components/Menu';
import Footer from './components/Footer';

export default class App extends Component {

  static contextType = LoginContext;    // associam el contexte  


  render() {
    if (!this.context.dadesLogin.token) {
      return <Login accio={this.context.guardaDadesLogin} />;
    }
    return (
      <div>
     <Main/>
      </div>
    );
  }
}
