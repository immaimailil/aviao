/* 
RELATÓRIO DE AUDITORIA VIP
Auditor: Maísa Cisz Lorenzini

1. Por que o código quebrou na linha do constructor do PassageiroVIP? O que faltava e para que serve?
R: O código quebrou porque estava faltando a chamada 'super(nome, cpfPassado)'. 
Em JavaScript, quando criamos uma classe que herda (extends) de outra, como o PassageiroVIP 
herda de Passageiro, somos obrigados a chamar o construtor da classe Pai dentro do construtor 
da classe Filha. Se não chamamos o 'super', o objeto não consegue ser inicializado corretamente 
na memória, pois a classe base (Passageiro) não sabe que dados criar. Sem o super, ocorre um 
ReferenceError antes mesmo do código rodar.

2. Por que o método exibirCredencial() deu erro de privacidade? Como resolvemos isso usando o conceito de Getter?
R: O erro ocorreu porque o campo #cpf é um 'Private Field' (campo privado) definido APENAS 
dentro da classe Passageiro. O PassageiroVIP não "enxerga" os campos privados da classe mãe por padrão. 
Para ter acesso a esse dado privado de forma segura, a classe mãe deve fornecer um meio de leitura 
pública, que é o Getter. A solução foi usar 'this.lerCpf' (o getter criado na classe mãe) 
dentro do método da classe filha para exibir o CPF.

3. Por que a linha cliente1.#cpf = "000..." é considerada uma falha de segurança (Encapsulamento)?
R: Tentava-se acessar uma propriedade privada (#cpf) diretamente de fora da classe. 
Em JavaScript moderno (ES2022+), isso é IMPOSSÍVEL. Tentar fazer isso viola o princípio do 
Encapsulamento, que é proteger os dados sensíveis. Se permitíssemos alterar o CPF diretamente, 
qualquer um poderia falsificar a identidade do passageiro. O código original estava tentando 
quebrar a proteção de dados, algo que um sistema de aeroporto NUNCA pode permitir.
*/

class Passageiro {
    #cpf;
    
    constructor(nome, cpfPassado) {
        this.nome = nome;
        this.#cpf = cpfPassado;
    }

    get lerCpf() {
        return this.#cpf;
    }
}

class PassageiroVIP extends Passageiro {
    constructor(nome, cpfPassado, categoriaLounge) {
        // CORREÇÃO 1: Chamamos o super para inicializar a classe Pai (Passageiro)
        super(nome, cpfPassado); 
        
        this.categoriaLounge = categoriaLounge; 
    }

    exibirCredencial() {
        // CORREÇÃO 2: Acessei o CPF através do Getter público (this.lerCpf)
        console.log(`Passageiro VIP: ${this.nome} | CPF: ${this.lerCpf} | Lounge: ${this.categoriaLounge}`);
    }
}


try {
    console.log("========================================");
    console.log("Iniciando sistema de embarque VIP...");
    console.log("========================================");
    
    let cliente1 = new PassageiroVIP("Ana Souza", "111.222.333-44", "Diamante");
    
    cliente1.exibirCredencial();

    console.log("\n✅ Auditoria concluída com sucesso!");
    console.log("   Sistema pronto para produção!");

} catch (erro) {
    console.error("ALERTA CRÍTICO NO PORTÃO DE EMBARQUE:", erro.message);
}

console.log("\n========================================");
console.log("Testando integração com Módulo de Voos:");
console.log("========================================");

const voo123 = new Voo("G3-1050", "São Paulo", "14:30");
voo123.adicionarPassageiro(cliente1);
voo123.listarPassageiros();