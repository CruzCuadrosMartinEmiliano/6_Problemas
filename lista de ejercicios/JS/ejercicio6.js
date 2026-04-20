function adivinar(){
    var fechanac=parseFloat(document.getElementById("fecha").value);
    var edad = 2026-fechanac;
    if(fechanac.length>4){
        alert("lo siento no existen fechas de nacimiento con mas de 4 digitos");
        return;

    }
    alert("usted tiene "+edad+" años de edad");
}