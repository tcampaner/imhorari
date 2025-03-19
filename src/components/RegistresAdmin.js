import React, { useContext, useState, useEffect } from 'react';
import {AG_GRID_LOCALE_CAT,URL_REST} from '../config/constants';
import {URL_API} from '../config/constants';
import { LoginContext } from '../context/contexte';
import { useNavigate } from 'react-router';
import {Button,Alert, Row, Col, Form, Badge, Container} from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import {Avui,FaMesos} from '../lib/Utils';
import {FaSearch,FaPlusCircle} from 'react-icons/fa';

import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'; 
import Select from '../lib/Select';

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

export default function RegistresAdmin() {
    const contexte=useContext(LoginContext);
    const navigate=useNavigate();
    const [registres, setRegistres] = useState([]);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [desde, setDesde] = useState(FaMesos(1));
    const [fins, setFins] = useState(Avui);
    const [empleatseleccionat, setEmpleatSeleccionat] = useState(-1);
    const [mostraseleccio, setMostraSeleccio] = useState(false);

    useEffect(() => {
        setLoading(true);
        filtrar();
    }, []);

    const cellDobleClickListener=(e)=>{
        console.log(e);
        let d=e.data.DATA;
        let dt=d.substring(0,10);
        navigate("/registresadmin/"+e.data.CPERSONA+"/"+dt+"/"+e.data.ENTRADA);
       }

    const filtrar = () => {
        setLoading(true);
        fetch(URL_API + '/registrejornada/interval/'+desde+'/'+fins+'/'+
            empleatseleccionat, {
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
                    setMostraSeleccio(true);
                }
                setLoading(false);
            })
            .catch(function (error) {
                setError(true);
                setLoading(false);
            })
    }

    const onChangeSelect=(e)=>{ 
        setEmpleatSeleccionat(e.target.value);
        setMostraSeleccio(false);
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
                    <Col xs="6">
                                <Form.Group>
                                    <Form.Label align="right">Empleat</Form.Label>
                                    <Select valor={empleatseleccionat}
                                        accio={onChangeSelect}
                                        name="empleatseleccionat"
                                        clau="CPERSONA"
                                        display="NOM"
                                        ajaxurl={URL_API + "/user"}
                                        hint="Totes les persones"
                                    />
                                </Form.Group>
                            </Col>
                    </Row>
                    <Row>
                        <Col xs={4}>
                            <Form>
                                <Form.Group controlId="desde">
                                    <Form.Label>Desde</Form.Label>
                                    <Form.Control type="date" value={desde} onChange={(e) => {setDesde(e.target.value); setMostraSeleccio(false)}} />
                                </Form.Group>
                            </Form>
                        </Col>
                        <Col xs={4}>
                            <Form>
                                <Form.Group controlId="fins">
                                    <Form.Label>Fins</Form.Label>
                                    <Form.Control type="date" value={fins} onChange={(e) =>{ setFins(e.target.value); setMostraSeleccio(false);}} />
                                </Form.Group>
                            </Form>
                        </Col>
                        <Col xs={1}>
                            <Button onClick={filtrar}><FaSearch/></Button>
                        </Col>
                        {empleatseleccionat!="-1" && 
                        <Col xs={1}>
                            <Button variant="success" onClick={()=>navigate("/registresadmin/"+empleatseleccionat+"/-1/-1")}><FaPlusCircle/></Button>
                        </Col>
                      } 
                    </Row>
                    <Row>
                        <Col>
                        <br/>
                            <div className="ag-theme-alpine" style={{ height: 400, width: '100%' }}>
                                {mostraseleccio && 
                                <AgGridReact
                                    localeText={AG_GRID_LOCALE_CAT}
                                    rowData={registres}
                                    onCellDoubleClicked={cellDobleClickListener}
                                    //pagination={true}
                                    //paginationPageSize={10}
                                    //domLayout='autoHeight'
                                    defaultColDef={{
                                        sortable: true,
                                        filter: false,
                                        resizable: true,
                                    }}
                                    columnDefs={[
                                        { headerName: "Us.", field: "CPERSONA", filter:true,initialWidth:70 },
                                        { headerName: "Data", field: "DATA", filter:  true, valueFormatter: p => dateFormatter(p.data.DATA),initialWidth:100 },
                                        { headerName: "Entr.", field: "ENTRADA",initialWidth:65 },
                                        { headerName: "Sort.", field: "SORTIDA",initialWidth:65 },
                                        { headerName: "Obs", field: "OBS", filter:  true },
                                    ]}
                                />
                             }
                            </div>
                        </Col>
                    </Row>
                </Container>
            );
        }  
    }
}