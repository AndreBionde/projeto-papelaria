const { createApp } = Vue;

createApp({
  data() {
    return {
      contador: 0,
      menuAberto: false,
      // Dados do Cenário C - Micro/Pequeno Negócio
      produtos: [
        { id: 1, nome: "Caderno", preco: 15.0 },
        { id: 2, nome: "Apontador", preco: 1.2 },
        { id: 3, nome: "Estojo", preco: 8.5 },
      ],
      carrinho: [],
    };
  },
  methods: {
    // Métodos do Cenário C
    adicionarCarrinho(p) {
      this.carrinho.push(p);
    },
    removerCarrinho(idx) {
      this.carrinho.splice(idx, 1);
    },
  },
}).mount("#app");
