function calcular(){
    var woman=parseFloat(document.getElementById("mujer").value);
    var man=parseFloat(document.getElementById("hombre").value);
    var totalpersons= woman+man;
    var porwoman=(woman*100)/totalpersons;     // estas variables las estoy utilizando para calcular el porcentaje de hombres y mujeres en el salon
    var porman=(man*100)/totalpersons;
    if(isNaN (woman)||isNaN(man)){
        alert("lo siento los campos no pueden ser diferentes a un numero");
        return;
    }
    alert("El porcentaje de mujeres es de: " +porwoman+"% El porcentaje de hombres en el salon es de: "+porman+"% de un total de "+totalpersons+" personas");
}