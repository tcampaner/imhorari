import React,{useState,useContext, useEffect} from 'react';
import { Spinner,Container,Form, Button, Row, Col, Alert } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import {Avui,HoraActual, validarHora,horaAMinuts} from '../lib/Utils';
import { useParams, useNavigate } from "react-router";
import {URL_API} from '../config/constants';
import { LoginContext } from '../context/contexte';
import Torra from '../lib/Torra';
import "./Footer.css";
import Taula from './Taula';
import Confirma from '../lib/Confirma';

export default function RegistresAdminEdit() {
    const contexte=useContext(LoginContext);
    const navigate=useNavigate();
    const {cpe,dat,ent}= useParams();
    const [error,setError]=useState(false);
    const [loading,setLoading]=useState(false);
    const [cpersona,setCpersona]=useState(cpe);
    const [data,setData]=useState(dat);
    const [entrada,setEntrada]=useState(ent);
    const [sortida,setSortida]=useState('');
    const [obs,setObs]=useState('');
    const [missatge,setMissatge]=useState('');
    const [editable,setEditable]=useState(false);
    const [darreraSortida,setDarreraSortida]=useState('00:00');
    const [registres,setRegistres]=useState([]);
    const [edita,setEdita]=useState(true);
    const [modificat,setModificat]=useState(false);
    const [esborrant,setEsborrant]=useState(false);
    const [trobat,setTrobat]=useState(true);

    useEffect(() => {
             if (ent==='-1') {
                 setEdita(false);
                 setData(Avui());
                 setEntrada(HoraActual());
                 setCpersona(cpe);
            } else {
                carregaMarcatge();
                carregaRegistres();
            }  
    },[]);

    const carregaRegistres=()=>{
            setLoading(true);
            setEditable(false);
            fetch(URL_API + '/registrejornada/persona/' + cpersona
                +'/data/'+data,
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
                        setRegistres(marcatges);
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

    const carregaMarcatge=()=>{
        setLoading(true);
        setEditable(false);
        fetch(URL_API + '/registrejornada/' +cpe+'/'+dat+'/'+ent,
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
                    setSortida(respostajson.result.SORTIDA);
                    setObs(respostajson.result.OBS);
                    setTrobat(true); 
                } else {
                    setTrobat(false);
                } 
                setLoading(false);
            })
            .catch(function (error) {
                setError(true);
                setLoading(false);
            })
    }

    const borrar=()=>{
        setEditable(false);
        setEsborrant(false);
        fetch(URL_API + '/registrejornada/' +cpe+'/'+dat+'/'+ent,
            {
                method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + contexte.dadesLogin.token
            }})
            .then(resposta => {
                if (resposta.status === 204) {
                    setError(false);
                    setLoading(false);
                    navigate("/registresadmin");
                } else {
                    setError(true);
                }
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
        if (!edita) {
            insertar();
        } else {    
            modificar();
        }
    }

    const insertar = () => {
        // Insertar al servidor REST
        const nouRegistre = {CPERSONA: cpersona, 
            DATA:data, ENTRADA:entrada, SORTIDA:sortida, OBS:obs};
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
                    navigate("/registresadmin");
                } 
            })
            .catch(function (error) {
                console.log(error);
                setError(true);
            });
        }
    

    const modificar = () => {
        const nouRegistre = {CPERSONA: cpersona, 
            DATA:data, ENTRADA:entrada, SORTIDA:sortida, OBS:obs};
        fetch(URL_API+'/registrejornada/'+cpe+'/'+dat+'/'+ent,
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
                    setModificat(false);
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
        return true;
    }

    const onChangeSortida = (e) => {
        setModificat(true);
        let d = e.target.value;
        if (d.length===2 && sortida.length===1) {
            d = d + ':';
        }
        setSortida(d);
    }

    const onChangeEntrada= (e) => {
        setModificat(true);
        let d = e.target.value;
        if (d.length===2 && entrada.length===1) {
            d = d + ':';
        }
        setEntrada(d);
    }

    const confirmaBorrat=()=>{
        setEsborrant(true);
      }
    
    const cancelaBorrat=()=>{
        setEsborrant(false);
      }

    if (!trobat) {
        return <Alert variant="danger">No s'ha trobat el marcatge</Alert>;
    } else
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
                <h3>Marcatge de {cpersona}</h3>
                <hr/>
                <Form onSubmit={onSubmit} id="editaform">
                    <Row>
                        <Col xs="1"></Col>
                        <Col xs="10">
                                <Form.Group>
                                    <Form.Label align="right">Data</Form.Label>
                                    <Form.Control type="date" disabled={edita} value={data} onChange={(e)=>{setData(e.target.value); setModificat(true)}}/>
                                </Form.Group>
                        </Col>   
                        <Col xs="1"></Col>                    
                    </Row>
                    <Row>
                        <Col xs="1"></Col>
                        <Col xs="10">
                            <Form.Group>
                                <Form.Label align="right">Entrada</Form.Label>
                                <Form.Control type="text" value={entrada} onChange={onChangeEntrada} />
                            </Form.Group>
                        </Col>
                        <Col xs="1"></Col>
                    </Row>
                    <Row>
                        <Col xs="1"></Col>
                        <Col xs="10">
                            <Form.Group>
                                <Form.Label align="right">Sortida</Form.Label>
                                <Form.Control type="text" value={sortida} onChange={onChangeSortida} />
                            </Form.Group>
                        </Col>
                        <Col xs="1"></Col>
                    </Row>
                                        <Row>
                        <Col xs="1"></Col>
                        <Col xs="10">
                            <Form.Group>
                                <Form.Label align="right">Observacions</Form.Label>
                                <Form.Control type="text" value={obs} onChange={e=>{setObs(e.target.value); setModificat(true)}} />
                            </Form.Group>
                        </Col>
                        <Col xs="1"></Col>
                    </Row>
                    <Row><Col>&nbsp;</Col></Row>
                    <Row>
                        <Col xs="4"></Col>
                        <Col md="4">
                         {modificat &&
                            <input type="submit" className="btn btn-primary"
                                value={!edita ? "Guarda" : "Modifica"} />
                         }
                        </Col>
                       <Col md="3">
                         {edita && !modificat &&
                           <Button variant="danger" onClick={confirmaBorrat}>Esborrar</Button>
                          }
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
                {esborrant &&
                  <Confirma missatge="Segur que vols esborrar aquest marcatge?" header="Atenció!" confirma={borrar} cancela={cancelaBorrat}/>
                }
            </Container>
            
        );
    }
}
}