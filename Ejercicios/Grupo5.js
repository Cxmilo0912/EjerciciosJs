//Grupo 5
//

//Objeto de Productos
const Producto = [
  { nombre: "Camisa", enOferta: true },
  { nombre: "Pantalón", enOferta: false },
  { nombre: "Zapatos", enOferta: true },
  { nombre: "Chaqueta", enOferta: false },
  { nombre: "Gorra", enOferta: true }
];


//Funcion Flecha
const filtrarEnOferta = (productos) => {
  //Uso de filter
  return Producto.filter(producto => producto.enOferta === true);
};

//Llamada a la función para obtener productos en oferta
const productosEnOferta = filtrarEnOferta(Producto);

//Impresion de los productos en oferta
console.log(productosEnOferta);