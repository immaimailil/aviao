class Voo {
    constructor(numeroVoo, destino, horaPartida) {
        this.numeroVoo = numeroVoo;
        this.destino = destino;
        this.horaPartida = horaPartida;
        this.passageiros = [];
        this.status = "Programado";
    }

    adicionarPassageiro(passageiro) {
        this.passageiros.push(passageiro);
        console.log(`✅ Passageiro ${passageiro.nome} adicionado ao voo ${this.numeroVoo}`);
    }

    listarPassageiros() {
        console.log(`\n📋 Passageiros do Voo ${this.numeroVoo} (${this.destino}):`);
        this.passageiros.forEach(p => {
            console.log(`   - ${p.nome}`);
        });
    }

    exportarManifesto() {
        return {
            voo: this.numeroVoo,
            destino: this.destino,
            hora: this.horaPartida,
            totalPassageiros: this.passageiros.length,
            lista: this.passageiros.map(p => p.nome)
        };
    }
}

if (typeof module !== 'undefined') {
    module.exports = Voo;
}