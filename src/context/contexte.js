import React from 'react';

const LoginContext = React.createContext();
const LoginProvider = LoginContext.Provider;

class Contexte extends React.Component{

    constructor(props) {
        super(props)
        this.state={
					dadesLogin:{token:null,cpersona:'',nom:'',email:'',password:'',administrador:'N'},
        }  
	}

	componentDidMount() {
	// Mira si hi ha dades de login guardades a local storage, si es així les carrega
    let dadesloginString = localStorage.getItem("tokenhorari");
    if (dadesloginString) {
      let dadesloginjson = JSON.parse(dadesloginString);
      this.setState({
        dadesLogin:dadesloginjson
			});  //actualitzam dades
		}
	}


	guardaDadesLogin=(dades)=>{
	console.log(dades);
    this.setState({
      dadesLogin:dades
    });  //actualitzam dades
    localStorage.setItem("tokenhorari", JSON.stringify(dades));  //guardam a session storage
	}

	render(){
		return(
			<LoginProvider value={{...this.state,guardaDadesLogin:this.guardaDadesLogin}}>
				{this.props.children}
			</LoginProvider>
		);
	}
}

export {LoginContext,Contexte};
