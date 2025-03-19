import React from 'react';
import { Table } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';


const Taula = ({registres}) => {
  return (
    <Table striped bordered hover size="sm">
      <thead>
        <tr>
          <th style={{width: "75px"}}>Entrada</th>
          <th style={{width: "75px"}}>Sortida</th>
          <th>Obs</th>
        </tr>
      </thead>
      <tbody>
        {registres.map((item) => (
          <tr key={item.id}>
            <td>{item.ENTRADA}</td>
            <td>{item.SORTIDA}</td>
            <td>{item.OBS}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default Taula;