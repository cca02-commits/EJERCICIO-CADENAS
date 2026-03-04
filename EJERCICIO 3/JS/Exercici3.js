
function CONCATENAR () {


    let cadena1 = document.getElementById("cadena1").value;
    let cadena2 = document.getElementById("cadena2").value;

    let resultado = cadena1 + cadena2;

    document.getElementById("result").innerHTML = resultado;
    console.log(resultado)
}

function LONGITUD () {

    let cadena1 = document.getElementById("cadena1-1").value;

    let resultado = cadena1.length;

    document.getElementById("result1").innerHTML = resultado;
    console.log(resultado)

}

function REEMPLAZAR () {

    let cadena1 = document.getElementById("cadena1-2").value;
    
    let subcadena1 = document.getElementById("subcadena1").value;

    let subcadena2 = document.getElementById("subcadena2").value;
    
    let resultado = cadena1.replace(subcadena1, subcadena2);

    document.getElementById("result2").innerHTML = resultado;

}

function DIVIDIR () {

    let cadena = document.getElementById("cadena").value;

    let separador = document.getElementById("separador").value;

    let resultado = cadena.split(separador);

    document.getElementById("result3").innerHTML = resultado;
}