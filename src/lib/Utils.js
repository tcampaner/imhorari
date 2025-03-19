export const Avui=()=> {
    var d = new Date(),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear();
  
    if (month.length < 2) 
        month = '0' + month;
    if (day.length < 2) 
        day = '0' + day;
  
    return [year, month, day].join('-');
  }

  export const PrincipiAny=()=> {
    var d = new Date(),
        year = d.getFullYear();
  
    return [year, '01', '01'].join('-');
  }

  export const DataHora=()=> {
    //return d.toLocaleString('en-GB')
    var d = new Date(),
      month = '' + (d.getMonth() + 1),
      day = '' + d.getDate(),
      year = d.getFullYear(),
      hour = '' + d.getHours(),
      minutes = '' + d.getMinutes(),
      seconds = '' + d.getSeconds();
    console.log(hour,minutes,seconds);
    if (month.length < 2)
      month = '0' + month;
    if (day.length < 2)
      day = '0' + day;
    if (hour.length < 2)
      hour = '0' + hour;
    if (minutes.length < 2)
      minutes = '0' + minutes;
    if (seconds.length < 2)
      seconds = '0' + seconds;        

    return [year, month, day].join('-')+' '+[hour,minutes,seconds].join(':');
  }

  export const HoraActual=()=> {
    //return d.toLocaleString('en-GB')
    var d = new Date(),
      hour = '' + d.getHours(),
      minutes = '' + d.getMinutes(),
      seconds = '' + d.getSeconds();
    if (hour.length < 2)
      hour = '0' + hour;
    if (minutes.length < 2)
      minutes = '0' + minutes;       

    return [hour,minutes].join(':');
  }

  export const FaUnAny=()=> {
    var d = new Date(new Date().setFullYear(new Date().getFullYear() - 1)),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear();
  
    if (month.length < 2) 
        month = '0' + month;
    if (day.length < 2) 
        day = '0' + day;
  
    return [year, month, day].join('-');
  }

  export const FaMesos=(mesos)=> {
    var d = new Date(new Date().setMonth(new Date().getMonth() - mesos)),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear();
  
    if (month.length < 2) 
        month = '0' + month;
    if (day.length < 2) 
        day = '0' + day;
  
    return [year, month, day].join('-');
  }

  export const getDatePicker=()=> {
    function Datepicker() {}
    Datepicker.prototype.init = function (params) {
      this.eInput = document.createElement('input');
      this.eInput.setAttribute("type", "date");
      this.eInput.value = params.value;
      this.eInput.classList.add('ag-input');
      this.eInput.style.height = '100%';
    };
    Datepicker.prototype.getGui = function () {
      return this.eInput;
    };
    Datepicker.prototype.afterGuiAttached = function () {
      this.eInput.focus();
      this.eInput.select();
    };
    Datepicker.prototype.getValue = function () {
      return this.eInput.value;
    };
    Datepicker.prototype.destroy = function () {};
    Datepicker.prototype.isPopup = function () {
      return false;
    };
    return Datepicker;
  }

  export const getDatePicker2=()=> {
    function Datepicker() {}
    Datepicker.prototype.init = function (params) {
      this.eInput = document.createElement('input');
      this.eInput.setAttribute("type", "date");
      this.eInput.value = params.value;
      this.eInput.classList.add('ag-input');
      this.eInput.style.height = '100%';
    };
    Datepicker.prototype.getGui = function () {
      return this.eInput;
    };
    Datepicker.prototype.afterGuiAttached = function () {
      this.eInput.focus();
      this.eInput.select();
    };
    Datepicker.prototype.getValue = function () {
      let input=this.eInput.value;
      if (input!=='') {
        var dateParts = input.split('/');
        return `${dateParts[0]}-${dateParts[1]}-${dateParts[2]}`;
        } else {
          return input;
        }
    };
    Datepicker.prototype.destroy = function () {};
    Datepicker.prototype.isPopup = function () {
      return false;
    };
    return Datepicker;
  }

  export const dateFormatter2=(params)=> {
    var dateAsString = params.value;
    if (dateAsString!=='') {
    dateAsString=dateAsString.substr(0,10);  
    var dateParts = dateAsString.split('-');
    //console.log(dateParts);
    return `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;
    } else {
      return '';
    }  
  }
  
  export const currencyFormatter=(params)=> {
    var formatted=params.value;
    if (formatted!=='') {
      var v = parseFloat(params.value);
      formatted = v.toFixed(2);
    }
    return formatted;
  }

  export const yesnoFormatter=(params)=> {
    var formatted=params.value;
    if (formatted==='S') {
        return 'Si';
    } else {
      return 'No';
    }
  }

  export const dateFormatter=(params)=> {
    var dateAsString = params.value;
    if (dateAsString!=='') {
    var dateParts = dateAsString.split('/');
    return `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
    } else {
      return '';
    }
    
  }

 export const filterParamsData= {
    debounceMs: 500,
    suppressAndOrCondition: true,
    comparator: function (filterLocalDateAtMidnight, cellValue) {
      if (cellValue == null) {
        return 0;
      }
      var dateParts = cellValue.split('/');
      var year = Number(dateParts[0]);
      var month = Number(dateParts[1]) - 1;
      var day = Number(dateParts[2]);
      var cellDate = new Date(year, month, day);
  
      if (cellDate < filterLocalDateAtMidnight) {
        return -1;
      } else if (cellDate > filterLocalDateAtMidnight) {
        return 1;
      } else {
        return 0;
      }
    },
  }

export const validarHora=(hora)=> {
    const regex = /^([01][0-9]|2[0-3]):([0-5][0-9])$/;
    return regex.test(hora);
}

export const horaAMinuts=(hora)=> {
  const [horas, minutos] = hora.split(":").map(num => parseInt(num, 10));
  return horas * 60 + minutos;
}

export const minutsAHora=(minuts)=> {
  let h = Math.floor(minuts / 60);
  let m = minuts % 60;
  return `${h}:${m < 10 ? '0' : ''}${m}`;
}

export const diferenciaHores=(hora1,hora2)=> {
  const minuts1 = horaAMinuts(hora1);
  const minuts2 = horaAMinuts(hora2);
  return minuts2 - minuts1;
}



 