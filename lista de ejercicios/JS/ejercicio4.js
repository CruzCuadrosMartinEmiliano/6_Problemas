function promedio(){
    var calf1= parseFloat(document.getElementById("parcial").value);
    var calf2=parseFloat(document.getElementById("parcial2").value);
    var calf3=parseFloat(document.getElementById("parcial3").value);
    var calfFinal= (calf1+calf2+calf3)/3;
    if(isNaN(calf1)||isNaN(calf2)||isNaN(calf3)){
        alert("Usted no puede insertar letras o dejar campos vacios")
        return;
    }
    if(calf1>10||calf2>10||calf3>10){
        alert("No puedes sacar una calificacion mayor a 10 en algun parcial");
        return;
    }
    alert("EL promedio de sus 3 parciales es: "+calfFinal);

}
function Final(){
    var promediopar= parseFloat(document.getElementById("promedio_parcial").value);
    var calfexm=parseFloat(document.getElementById("calfex").value);
    var calftrabj=parseFloat(document.getElementById("calftrab").value);
    var sumex= (calfexm*3)/10;
    var sumtrab=(calftrabj*1.5)/10;
    var sumprom=(promediopar*5.5)/10;
    
    var calfinal= sumex+sumtrab+sumprom;
    alert("Su calificacion final de la materia de algoritmos es de: "+calfinal);
}