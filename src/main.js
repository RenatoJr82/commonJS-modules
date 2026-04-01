const {getFullName, productType} = require("./services/products");// processo de desestruturação (declara somente alguns objetos da função)
const products = require("./services/products")
const config = require("./services/config");
const database = require("./services/database");

async function main() {
    console.log("carrinho compras");

    getFullName("1", "teclado");
    products.getFullName("2", "teclado");
    console.log(productType)
    // product.getFullName("508", "keyboard");
    // product.getFullName("408", "mousepad");
    // product.getProductLabel("mouse");
  
    database.connectToDatabase("my-data");
}

main();