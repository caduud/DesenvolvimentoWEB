import Endereco from "./Endereco";
import Telefone from "./Telefone";
import Produto from "./Produto";
import Cliente from "./Cliente";
import Venda from "./Venda";

let endereco = new Endereco("Saldanha Marinho", 1, "Guarapuava", "PR");

let telefone = new Telefone("41", 999998888);

let cliente = new Cliente(
    "João Silva",
    12345678900,
    19900515,      
    "Masculino",
    endereco,
    telefone
);

let produto = new Produto(1, "Notebook", 3500.00);

let venda = new Venda(1001, 20260324, cliente, [produto]);

console.log("\n--cliente--");
console.log("nome:", venda.cliente.nome);
console.log("CPF:", venda.cliente.cpf);
console.log("sexo:", venda.cliente.sexo);
console.log("data de nascimento:", venda.cliente.data_nascimento);
console.log("\n--produto");
console.log(`produto: ${produto.descricao} - codigo: ${produto.codigo} - valor: R$ ${produto.valor}`);
console.log("\ntotal: R$", venda.calcularTotal());