import React, { Component } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container,Button,Modal,Row,Col,Form } from "react-bootstrap";

export default class Confirma extends Component {

    constructor(props) {
        super(props); //partipaper, papers, descripcioPartida,mostra / guarda,cancela
        this.state = {
            mostra:true,
            error:false,
            missatge:'Confirmar?',
            header:'Atenció!'
        }
    }

    componentDidMount() {
        console.log(this.props);
        if (this.props.missatge) {
          this.setState({missatge:this.props.missatge});
        } 
        if (this.props.header) {
            this.setState({header:this.props.header});
          } 
      }
    
cancelar=()=>{
  this.props.cancela();
}

guardar=()=>{
  this.props.confirma();
}


    render() {
        return (
            <Modal
                show={true}
                onHide={this.amagar}
                backdrop="static"
                keyboard={false}
                centered
            >
                <Modal.Header>
                    <Modal.Title>{this.state.header}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {this.state.missatge}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={this.cancelar}>
                        Cancel·lar
                    </Button>
                      <Button variant="primary" onClick={this.guardar}>
                        Confirmar
                      </Button>
                </Modal.Footer>
            </Modal>
        );
    }
}