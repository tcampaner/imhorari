import React, { Component } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Toast,ToastContainer} from "react-bootstrap";

export default class Torra extends Component {
  
    constructor(props) {
        super(props);  //missatge,tipus,mostrar,tancaError()
        this.state = {mostrar:false };
      }  

      componentDidMount(){
        this.setState({mostrar:this.props.mostrar})    
      }

      componentDidUpdate(prevProp) {
        if (prevProp.mostrar!==this.props.mostrar) {
          console.log(this.props);
          this.setState({mostrar:this.props.mostrar})  
        }
      }

  setShow=(v)=> {
   this.setState({mostrar:v});
   this.props.tancaError();
  }

  render() {
      return (
        <ToastContainer className="p-3" position="middle-center">
          <Toast onClose={() => this.setShow(false)} bg="warning" show={this.state.mostrar} delay={1500} autohide={this.props.notanquis ? false : true}>
            <Toast.Header>
              <strong className="me-auto">{this.props.tipus}</strong>
            </Toast.Header>
            <Toast.Body>{this.props.missatge}</Toast.Body>
          </Toast>
          </ToastContainer>
      )
  }
}

