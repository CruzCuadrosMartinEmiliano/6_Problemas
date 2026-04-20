function calcularganancia(){
    var money = parseFloat(document.getElementById("dinero").value);
    var meses = parseFloat(document.getElementById("month").value);
    if(isNaN (money) ||money<=0){
        alert("Porfavor ingrese un numero valido");
        return;
    }
    var cantidad = meses*0.02;
    var cantidadfinal= cantidad*money;
    alert("en esa cantidad meses usted ganara: "+cantidadfinal);

}