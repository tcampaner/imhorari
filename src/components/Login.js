import React,{useState,useContext} from 'react';
import { Spinner,Container,Form, Button, Row, Col, Alert } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from "../img/Logo.jpg";
import {URL_API} from '../config/constants';
import { LoginContext } from '../context/contexte'; 

export default function Login({accio}) {
    const [email,setEmail]=useState('');   // Usuari de prova
    const [password,setPassword]=useState('');
    const [error,setError]=useState(false);
    const [loading,setLoading]=useState(false);
    const contexte=useContext(LoginContext);
    const [noautoritzat,setNoautoritzat] = useState(false);

    const centratStyle = {
        marginLeft:"auto",
        marginRight:"auto"
      };

    const ferLogin=()=>{
        let data = { 'EMAIL': email, 'PASSWORD': password }
        setLoading(true);
        fetch(URL_API + '/login',
            {
                method: 'POST', body: JSON.stringify(data),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
            .then(resposta => {
                return resposta.json()
            })
            .then(respostajson => {
                console.log(respostajson);
                if (respostajson.status === 'error') {
                    setError(true);  
                } else {
                    let token=respostajson.result.API_TOKEN;
                    let nom=respostajson.result.NOM;
                    let cpersona=respostajson.result.CPERSONA;
                    let administrador=respostajson.result.ADMINISTRADOR;
                    setError(false); 
                    // accio canvia el contexte al pare (menu) 
                    accio({token:token,cpersona:cpersona,nom:nom,email:email,password:password,administrador:administrador});
                }
                setLoading(false);
            })
            .catch(function (error) {
                setError(true);
                setLoading(false);
            })

    }

    const onSubmit = (e) => {
        e.preventDefault();
        ferLogin();
    }
    if (noautoritzat) {
        window.location.reload();
    } else {
        return (<Container>
            <Form onSubmit={onSubmit}>
                <Row><br /><br /></Row>
                <Row>
                    <Col xs={1}></Col>
                    <Col xs={2}>
                        <img src={logo} alt="Impremta Muro" height="44"></img>
                    </Col>
                    <Col xs={8}><h4>Registre de la jornada</h4></Col>
                </Row>
                <Row>
                    <Col xs={1}></Col>
                    <Col xs={10}><hr /></Col>
                </Row>
                <Row>
                    <Col xs={1}></Col>
                    <Col xs={10}>
                        <Form.Group>
                            <Form.Label align="right">Email</Form.Label>
                            <Form.Control type="email" value={email} required
                                autoFocus
                                name='email'
                                placeholder="Email"
                                size="50"
                                onChange={(e) => setEmail(e.target.value)} />
                        </Form.Group>
                    </Col>
                    <Col xs={1}></Col>
                </Row>
                <Row>
                    <Col xs={1}></Col>
                    <Col xs={10}>
                        <Form.Group>
                            <Form.Label>Password</Form.Label>
                            <Form.Control type="password" value={password} required
                                name="password"
                                autoFocus
                                placeholder="Password"
                                size="50"
                                onChange={(e) => setPassword(e.target.value)} />
                        </Form.Group>
                    </Col>
                    <Col xs={1}></Col>
                </Row>
                <Row>
                    <Col xs={1}></Col>
                    <Col xs={10}>
                        <hr />
                    </Col>
                    <Col xs={1}></Col>
                </Row>
                <Row>
                    <Col xs={4}></Col>
                    <Col xs="2">
                        <Button variant="primary" type="submit">Login</Button>
                    </Col>
                </Row>
                {error &&
                    <Row>
                        <Col xs={1}></Col>
                        <Col xs="10">
                        <br />
                        <Alert variant='warning'>
                            Error. Usuari o password incorrectes.
                        </Alert>
                    </Col></Row>
                }
                {loading &&
                    <div className={centratStyle}>
                        <Spinner />
                    </div>
                }
            </Form>
        </Container>
    )
}
}

