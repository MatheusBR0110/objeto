let carro ={
marca:"Toyota",
modelo: "Corola",
ano: 2020,
ligar:function(){
    console.log("o carro ligou")
},
mostrarInfo: function(){
    console.log(`Marca: ${this.marca},\nModelo: ${this.moelo}`)
}
};
carro.ligar();
carro.mostrarInfo();