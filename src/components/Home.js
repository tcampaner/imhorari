import React,{useState,useContext, useEffect} from 'react';
import { Spinner,Container,Form, Button, Row, Col, Alert } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import {Avui,HoraActual, validarHora,horaAMinuts} from '../lib/Utils';
import {URL_API} from '../config/constants';
import { LoginContext } from '../context/contexte';
import Torra from '../lib/Torra';
import "./Footer.css";
import Taula from './Taula';

export default function Home() {
    const contexte=useContext(LoginContext);
    const [error,setError]=useState(false);
    const [loading,setLoading]=useState(false);
    const [cpersona,setCpersona]=useState(contexte.dadesLogin.cpersona);
    const [nom,setNom]=useState(contexte.dadesLogin.nom);
    const [dataAvui,setDataAvui]=useState(Avui());
    const [horaActual,setHoraActual]=useState(HoraActual());
    const [entrada,setEntrada]=useState('');
    const [sortida,setSortida]=useState('');
    const [obs,setObs]=useState('');
    const [registres,setRegistres]=useState([]);
    const [tipus,setTipus]=useState('Entrada');
    const [missatge,setMissatge]=useState('');
    const [editable,setEditable]=useState(false);
    const [darreraSortida,setDarreraSortida]=useState('00:00');

    useEffect(() => {
        setDataAvui(Avui());
        setHoraActual(HoraActual());
        setEntrada(HoraActual());
        setSortida(HoraActual());
        if (contexte.dadesLogin.cpersona) {
            carregaRegistres();
        }
    }, [contexte.dadesLogin.cpersona,Avui(),HoraActual()]);

    const carregaRegistres=()=>{
        setLoading(true);
        setEditable(false);
        fetch(URL_API + '/registrejornada/persona/' + contexte.dadesLogin.cpersona
            +'/data/'+dataAvui,
            {
                method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + contexte.dadesLogin.token
            }})
            .then(resposta => {
                if (resposta.status === 401) {
                    setError(true);
                } else {
                    setError(false);
                }
                return resposta.json()
            })
            .then(respostajson => {
                console.log(respostajson);
                if (respostajson.status === 'success') {
                    let marcatges=respostajson.result;
                    setTipus('Entrada');
                    setEntrada(HoraActual());
                    setSortida('');
                    setDarreraSortida('00:00');
                    setObs('');
                    setRegistres(marcatges);
                    if (marcatges.length>0) {
                        if (marcatges[marcatges.length-1].SORTIDA==='') {
                            setTipus('Sortida');
                            setEntrada(marcatges[marcatges.length-1].ENTRADA);
                            setSortida(HoraActual());
                            setObs(marcatges[marcatges.length-1].OBS);
                        }  else {
                            // Es una entrada
                            setDarreraSortida(marcatges[marcatges.length-1].SORTIDA);
                        }
                    }
                    setError(false); 
                } else {
                    setError(true);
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
        if (!validaMarcatge()) {
            return;
        }
        if (tipus==='Sortida') {
            modificar();
        } else {
            insertar();
        }
    }

    const insertar = () => {
        // Insertar al servidor REST
        const nouRegistre = {CPERSONA: contexte.dadesLogin.cpersona, 
            DATA:dataAvui, ENTRADA:entrada, OBS:obs};
        fetch(URL_API+'/registrejornada',
            {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + contexte.dadesLogin.token
                },
                body: JSON.stringify(nouRegistre)
            })
            .then(resposta => {
                console.log(resposta.status);
                if (resposta.status === 401) {
                    setError(true);
                } else {
                    setError(false);
                }
                return resposta.json();
            })
            .then(respostajson => {
                console.log(respostajson);
                if (respostajson.status === 'success') {
                    setMissatge('Entrada Marcada Correctament');
                    carregaRegistres();
                    setError(false);
                } 
            })
            .catch(function (error) {
                console.log(error);
                setError(true);
            });
        }
    

    const modificar = () => {

        const nouRegistre = {CPERSONA: contexte.dadesLogin.cpersona, 
            DATA:dataAvui, ENTRADA:entrada, SORTIDA:sortida, OBS:obs};
        fetch(URL_API+'/registrejornada/'+contexte.dadesLogin.cpersona+'/'+dataAvui
            +'/'+entrada,
            {
                method: 'PUT',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + contexte.dadesLogin.token
                },
                body: JSON.stringify(nouRegistre)
            })
            .then(resposta => {
                console.log(resposta.status);
                if (resposta.status === 401) {
                    setError(true);
                } else {
                    setError(false);
                }
                return resposta.json();
            })
            .then(respostajson => {
                if (respostajson.status === 'success') {
                    setMissatge('Sortida Marcada Correctament');
                    carregaRegistres();
                    setError(false);
                } 
            })
            .catch(function (error) {
                console.log(error);
                setError(true);
            });
    }

    const validaMarcatge = () => {
        if (!validarHora(entrada)) {
            setMissatge('Hora d\'entrada incorrecta');
            return false;
        }
        // Validam que l'entrada està després de l'última sortida
        if (tipus === 'Entrada') {
            if (darreraSortida!=='00:00') {
                let minutsEntrada = horaAMinuts(entrada);
                let minutsDarreraSortida = horaAMinuts(darreraSortida);
                if (minutsEntrada < minutsDarreraSortida) {
                    setMissatge('L\'entrada no pot ser anterior a l\'última sortida');
                    return false;
                }
            }
        }
        if (tipus === 'Sortida') {
            if (!validarHora(sortida)) {
                setMissatge('Hora de sortida incorrecta');
                return false;
            }
            let minutsEntrada = horaAMinuts(entrada);
            let minutsSortida = horaAMinuts(sortida);
            if (minutsSortida < minutsEntrada) {
                setMissatge('La sortida no pot ser anterior a l\'entrada');
                return false;
            }
        }
        return true;
    }

    const onChangeSortida = (e) => {
        let d = e.target.value;
        if (d.length===2 && sortida.length===1) {
            d = d + ':';
        }
        setSortida(d);
    }

    const onChangeEntrada= (e) => {
        let d = e.target.value;
        if (d.length===2 && entrada.length===1) {
            d = d + ':';
        }
        setEntrada(d);
    }


    if (error) {
        contexte.guardaDadesLogin({token:null,cpersona:'',nom:'',email:'',password:''});
        return <Alert variant="danger">Usuari no autoritzat</Alert>;
    } else
    {
     if (loading) {
        return <Alert variant="info">Descarregant....</Alert>;
     } else {

        return (
            <Container>
                <hr/>
                <h3>{tipus}</h3>
                <hr/>
                <Form onSubmit={onSubmit} id="editaform">
                    <Row>
                        <Col xs="2"></Col>
                        <Col xs="8">
                                <Form.Group>
                                    <Form.Control type="date" disabled value={dataAvui}  readOnly/>
                                </Form.Group>
                        </Col>   
                        <Col xs="2"></Col>                    
                    </Row>
                    <Row>
                        <Col xs="1"></Col>
                        <Col xs="10">
                            <Form.Group>
                                <Form.Label align="right">Entrada</Form.Label>
                                <Form.Control type="text" value={entrada} onChange={onChangeEntrada}  disabled={tipus==='Sortida' || !editable || contexte.dadesLogin.cpersona==='TCS'}/>
                            </Form.Group>
                        </Col>
                        <Col xs="1"></Col>
                    </Row>
                    {tipus==='Sortida' &&
                    <Row>
                        <Col xs="1"></Col>
                        <Col xs="10">
                            <Form.Group>
                                <Form.Label align="right">Sortida</Form.Label>
                                <Form.Control type="text" value={sortida} onChange={onChangeSortida} disabled={!editable || contexte.dadesLogin.cpersona==='TCS'} />
                            </Form.Group>
                        </Col>
                        <Col xs="1"></Col>
                    </Row>
                    }
                                        <Row>
                        <Col xs="1"></Col>
                        <Col xs="10">
                            <Form.Group>
                                <Form.Label align="right">Observacions</Form.Label>
                                <Form.Control type="text" value={obs} onChange={e=>setObs(e.target.value)} />
                            </Form.Group>
                        </Col>
                        <Col xs="1"></Col>
                    </Row>
                    <Row><Col>&nbsp;</Col></Row>
                    <Row>
                        <Col xs="4"></Col>
                        <Col xs="4">
                            <input type="submit" className="btn btn-primary"
                                value={"Marcar "+tipus} />
                        </Col>
                    </Row>
                    <Row>
                        <Col xs="1"></Col>
                        <Col xs="10">
                            <hr />
                          <Taula registres={registres}/>
                        </Col>
                        <Col xs="1"></Col>
                    </Row>
                </Form>
                <Torra mostrar={missatge!==''} missatge={missatge} tipus="Avis" tancaError={()=>setMissatge('')}/>
                <footer className="footer" onClick={()=>setEditable(!editable)}>
                    <div className="footer-right">
                        <p className="name"> Impremta Muro &copy; 2025</p>
                    </div>
                </footer>
            </Container>
            
        );
    }
}
}