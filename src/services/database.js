//export default async (exportação padrão assincrona de funções)

exports.connectToDatabase = async (dataName) => {
    console.log("se conectando ao banco :" + dataName);
}

exports.disconnectDatabase = async () => {
    //lógica
    console.log("desconectando");
}