const ITENS_ROCHA = {

    /* =====================================================
       ARMAS BRANCAS
    ===================================================== */

    faca: {
        id: "faca",
        nome: "Faca de Combate",
        icone: "🔪",
        categoria: "armas",
        tipo: "Arma branca",

        peso: 1.2,

        dano: 25,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Faca de combate leve. Silenciosa e eficiente em curta distância."
    },


    machado: {
        id: "machado",
        nome: "Machado",
        icone: "🪓",
        categoria: "armas",
        tipo: "Arma branca",

        peso: 3.5,

        dano: 45,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Machado pesado capaz de causar grande dano."
    },


    /* =====================================================
       ARMAS DE FOGO
    ===================================================== */

    pistola_9mm: {
        id: "pistola_9mm",
        nome: "Pistola 9mm",
        icone: "🔫",
        categoria: "armas",
        tipo: "Arma de fogo",

        peso: 2.4,

        dano: 35,

        calibre: "9mm",

        carregador: 15,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Pistola compacta que utiliza munição 9mm."
    },


    /* =====================================================
       MUNIÇÕES
    ===================================================== */

    municao_9mm: {
        id: "municao_9mm",
        nome: "Munição 9mm",
        icone: "🔸",
        categoria: "municao",
        tipo: "Munição",

        peso: 0.01,

        calibre: "9mm",

        quantidadePorCaixa: 15,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Munição compatível com armas de calibre 9mm."
    },


    municao_556: {
        id: "municao_556",
        nome: "Munição 5.56mm",
        icone: "🔸",
        categoria: "municao",
        tipo: "Munição",

        peso: 0.02,

        calibre: "5.56",

        quantidadePorCaixa: 30,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Munição de fuzil calibre 5.56mm."
    },


    municao_762: {
        id: "municao_762",
        nome: "Munição 7.62mm",
        icone: "🔸",
        categoria: "municao",
        tipo: "Munição",

        peso: 0.025,

        calibre: "7.62",

        quantidadePorCaixa: 20,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Munição pesada calibre 7.62mm."
    },


    /* =====================================================
       COMIDAS
    ===================================================== */

    comida_enlatada: {
        id: "comida_enlatada",
        nome: "Comida Enlatada",
        icone: "🥫",
        categoria: "comida",
        tipo: "Alimento",

        peso: 0.6,

        fomeMaxima: 40,

        quantidade: 100,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Alimento conservado. Pode ser consumido parcialmente ou completamente."
    },


    pao: {
        id: "pao",
        nome: "Pão",
        icone: "🍞",
        categoria: "comida",
        tipo: "Alimento",

        peso: 0.3,

        fomeMaxima: 25,

        quantidade: 100,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Alimento simples. Pode recuperar parte da fome."
    },


    carne: {
        id: "carne",
        nome: "Carne",
        icone: "🥩",
        categoria: "comida",
        tipo: "Alimento",

        peso: 0.8,

        fomeMaxima: 60,

        quantidade: 100,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Carne que recupera uma grande quantidade de fome."
    },


    /* =====================================================
       BEBIDAS
    ===================================================== */

    agua: {
        id: "agua",
        nome: "Garrafa de Água",
        icone: "💧",
        categoria: "bebida",
        tipo: "Bebida",

        peso: 0.5,

        sedeMaxima: 50,

        quantidade: 100,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Água potável. Pode ser bebida pela metade ou completamente."
    },


    refrigerante: {
        id: "refrigerante",
        nome: "Refrigerante",
        icone: "🥤",
        categoria: "bebida",
        tipo: "Bebida",

        peso: 0.5,

        sedeMaxima: 35,

        quantidade: 100,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Bebida que recupera sede, mas possui menor eficiência que água."
    },


    /* =====================================================
       MÉDICOS
    ===================================================== */

    bandagem: {
        id: "bandagem",
        nome: "Bandagem",
        icone: "🩹",
        categoria: "medico",
        tipo: "Médico",

        peso: 0.2,

        cura: 20,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Bandagem utilizada para tratar ferimentos leves."
    },


    kit_medico: {
        id: "kit_medico",
        nome: "Kit Médico",
        icone: "🧰",
        categoria: "medico",
        tipo: "Médico",

        peso: 1.5,

        cura: 60,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Kit médico completo para tratar ferimentos graves."
    },


    /* =====================================================
       RECURSOS
    ===================================================== */

    sucata: {
        id: "sucata",
        nome: "Sucata",
        icone: "🔩",
        categoria: "recursos",
        tipo: "Material",

        peso: 1,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Material encontrado durante a exploração."
    },


    /* =====================================================
       MOCHILAS
    ===================================================== */

    mochila_pequena: {
        id: "mochila_pequena",
        nome: "Mochila Pequena",
        icone: "🎒",
        categoria: "recursos",
        tipo: "Mochila",

        peso: 1.5,

        capacidade: 15,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Mochila simples com capacidade para 15 espaços."
    },


    mochila_media: {
        id: "mochila_media",
        nome: "Mochila Média",
        icone: "🎒",
        categoria: "recursos",
        tipo: "Mochila",

        peso: 2.2,

        capacidade: 25,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Mochila resistente com capacidade para 25 espaços."
    },


    mochila_grande: {
        id: "mochila_grande",
        nome: "Mochila Grande",
        icone: "🎒",
        categoria: "recursos",
        tipo: "Mochila",

        peso: 3.5,

        capacidade: 40,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Mochila grande com capacidade para 40 espaços."
    },


    mochila_militar: {
        id: "mochila_militar",
        nome: "Mochila Militar",
        icone: "🎒",
        categoria: "recursos",
        tipo: "Mochila",

        peso: 4.5,

        capacidade: 60,

        durabilidade: 100,
        durabilidadeMax: 100,

        descricao:
            "Mochila militar reforçada com capacidade para 60 espaços."
    }

};
