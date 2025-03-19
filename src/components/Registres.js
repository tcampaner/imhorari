import React, { useContext, useState, useEffect } from 'react';
import {AG_GRID_LOCALE_CAT,URL_REST} from '../config/constants';
import {URL_API} from '../config/constants';
import { LoginContext } from '../context/contexte';
import {Button,Alert, Row, Col, Form, Badge, Container} from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import {Avui,FaMesos} from '../lib/Utils';
import {FaSearch} from 'react-icons/fa';

import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'; 

// Register all Community features
ModuleRegistry.registerModules([AllCommunityModule]);

const dateFormatter=(data)=> {
    var dateAsString = data.substring(0, 10);
    if (dateAsString && dateAsString!=='') {
    var dateParts = dateAsString.split('-');
    return `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
    } else {
      return '';
    }
  }

export default function Registres() {
    const contexte=useContext(LoginContext);
    const [registres, setRegistres] = useState([]);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [desde, setDesde] = useState(FaMesos(1));
    const [fins, setFins] = useState(Avui);

    useEffect(() => {
        setLoading(true);
        filtrar();
    }, []);

    const filtrar = () => {
        setLoading(true);
        fetch(URL_API + '/registrejornada/interval/'+desde+'/'+fins+'/'+
            contexte.dadesLogin.cpersona, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + contexte.dadesLogin.token
            }
        })
            .then(resposta => {
                if (resposta.status === 401) {
                    setError(true);
                } else {
                    setError(false);
                }
                return resposta.json();
            })
            .then(respostajson => {
                if (respostajson.status === 'error') {
                    setError(true);
                } else {
                    console.log(respostajson.result);
                    setRegistres(respostajson.result);
                }
                setLoading(false);
            })
            .catch(function (error) {
                setError(true);
                setLoading(false);
            })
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
                    <Row>
                        <Col>
                            <h2>Registres</h2>
                        </Col>
                    </Row>
                    <Row>
                        <Col xs={5}>
                            <Form>
                                <Form.Group controlId="desde">
                                    <Form.Label>Desde</Form.Label>
                                    <Form.Control type="date" value={desde} onChange={(e) => setDesde(e.target.value)} />
                                </Form.Group>
                            </Form>
                        </Col>
                        <Col xs={5}>
                            <Form>
                                <Form.Group controlId="fins">
                                    <Form.Label>Fins</Form.Label>
                                    <Form.Control type="date" value={fins} onChange={(e) => setFins(e.target.value)} />
                                </Form.Group>
                            </Form>
                        </Col>
                        <Col xs={2}>
                            <Button onClick={filtrar}><FaSearch/></Button>
                        </Col>
                    </Row>
                    <Row>
                        <Col>
                        <br/>
                            <div className="ag-theme-alpine" style={{ height: 400, width: '100%' }}>
                                <AgGridReact
                                    localeText={AG_GRID_LOCALE_CAT}
                                    rowData={registres}
                                    //pagination={true}
                                    //paginationPageSize={10}
                                    //domLayout='autoHeight'
                                    defaultColDef={{
                                        sortable: true,
                                        filter: false,
                                        resizable: true,
                                    }}
                                    columnDefs={[
                                        { headerName: "Data", field: "DATA", filter:  true, valueFormatter: p => dateFormatter(p.data.DATA),initialWidth:100 },
                                        { headerName: "Entr.", field: "ENTRADA",initialWidth:70 },
                                        { headerName: "Sort.", field: "SORTIDA",initialWidth:70 },
                                        { headerName: "Obs", field: "OBS", filter:  true },
                                    ]}
                                />
                            </div>
                        </Col>
                    </Row>
                </Container>
            );
        }  
    }
}