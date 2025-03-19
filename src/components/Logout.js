import React,{useContext} from 'react';
import { Container,Form, Button, Row, Col} from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { LoginContext } from '../context/contexte'; 

export default function Login() {
    const contexte=useContext(LoginContext);

    const onSubmit = (e) => {
        e.preventDefault();
        contexte.guardaDadesLogin({token:null,cpersona:'',nom:'',email:'',password:''});
        window.location.assign('/imhorari');
    }

    return (<Container fluid>
        <br/>
        <Form onSubmit={onSubmit}>
            <Row><Col><h4>Sortir de l'aplicació?</h4></Col></Row>
            <Row>
                <Col xs={6}>
                    <hr />
                </Col>
            </Row>
            <Row>
                <Col xs="2">
                    <Button variant="primary" type="submit">Sortir</Button>
                </Col>
            </Row>
        </Form>
    </Container>
    )
}