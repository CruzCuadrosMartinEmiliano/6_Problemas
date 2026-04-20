function gananciatotal(){
    var sueldito = parseFloat(document.getElementById("sueldo").value);
    var Novent = parseFloat(document.getElementById("venta").value);
    if(isNaN(sueldito)||sueldito<=0){
        alert("lo siento debe ingresar un valor mayor a 0");
        return;
    }
    if(isNaN(Novent)){
        alert("lo siento solo puedo ingresar numeros");
        return;
    }
    var algo= sueldito*0.10;
    var extramoney = algo * Novent;
    var gananciaporcomisiontotal = sueldito + extramoney;
    alert("Su sueldo total con comision es de: "+gananciaporcomisiontotal);
}