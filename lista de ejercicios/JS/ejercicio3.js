function descuentaso(){
    var total= parseFloat(document.getElementById("Totalcompra").value);
    if(isNaN(total)||total<=0){
        alert("Lo siento usted no puede ingresar una compra total de 0");
        return;
    }
    var totalmenoseldes= total*0.15;
    var preciofinal= total - totalmenoseldes;
    alert("El precio final con el descuento es de: "+preciofinal);

}