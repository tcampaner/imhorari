import React, { useContext, useState, useEffect, act } from 'react';
import { LoginContext } from '../context/contexte';
import 'bootstrap/dist/css/bootstrap.min.css';


const Select = ({clau, valor, ajaxurl, accio, display, tuples, hint}) => {
    const contexte=useContext(LoginContext);
    const [tuplesState, setTuplesState] = useState([]);
    const [error, setError] = useState(false);

    useEffect(() => {
        if (tuples) {
            console.log(tuples);
            let tuplesFromApi = tuples.map(tupla => { return {valor: tupla[clau], display: tupla[display]} });
            setTuplesState([{valor: '', display: hint?hint:''}].concat(tuplesFromApi));
        } else {
            fetch(ajaxurl,
                { headers: { 'Authorization': 'Bearer '+contexte.dadesLogin.token }})
                .then(response => response.json())
                .then(response => {
                    let tuplesFromApi = response.result.map(tupla => { return {valor: tupla[clau], display: tupla[display]} });
                    console.log(tuplesFromApi);
                    setTuplesState([{valor: '-1', display: hint?hint:''}].concat(tuplesFromApi));
                })
                .catch(function (error) {
                    setError(true);
                })
        }
    },[tuples]);

    const omplirOptions = () => {
        console.log(tuplesState);
        return tuplesState.map(function(tupla){
            return <option key={tupla.valor} value={tupla.valor}>{tupla.display}</option>;
        }); 
    }

    const onChange = (e) => {
        accio({"target":{"name":clau,"value":e.currentTarget.value}}); //acció al pare  
        // espera un e.target.name i un e.target.value propietats inherents als inputs html
    }

    return (
        <select className="form-control" value={valor} onChange={onChange}>
            { //omplirOptions() 
              tuplesState.map(function(tupla){
                return <option key={tupla.valor} value={tupla.valor}>{tupla.display}</option>;
            })
            }
        </select>
    );
}

export default Select;