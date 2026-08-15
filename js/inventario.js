const SLOT_BASE = 10;

const MOCHILA_PADRAO = {
    id: "sem_mochila",
    nome: "Sem Mochila",
    capacidade: SLOT_BASE
};


/* =====================================================
   ESTADO
===================================================== */

let estadoInventario =
    JSON.parse(
        localStorage.getItem(
            "rocha_estado_inventario"
        ) || "null"
    );


if (!estadoInventario) {

    estadoInventario = {

        personagem: {
            nome:
                localStorage.getItem(
                    "rocha_nome_personagem"
                ) || "SOBREVIVENTE",

            hp: 100,
            hpMax: 100,

            fome: 100,
            fomeMax: 100,

            sede: 100,
            sedeMax: 100,

            stamina: 100,
            staminaMax: 100,

            dias: 1
        },


        mochila: MOCHILA_PADRAO,


        equipamento: {
            arma: null,
            mochila: null,
            municao: null,
            corpo: null,
            mao: null
        },


        itens: [

            {
                id: "faca",
                quantidade: 1,
                quantidadeAtual: 100,
                durabilidade: 100
            },

            {
                id: "bandagem",
                quantidade: 3,
                durabilidade: 100
            },

            {
                id: "comida_enlatada",
                quantidade: 2,
                quantidadeAtual: 100,
                durabilidade: 100
            },

            {
                id: "agua",
                quantidade: 2,
                quantidadeAtual: 100,
                durabilidade: 100
            },

            {
                id: "sucata",
                quantidade: 5,
                durabilidade: 100
            }

        ]

    };

    salvarEstado();

}


/* =====================================================
   FUNÇÕES BÁSICAS
===================================================== */

function salvarEstado() {

    localStorage.setItem(
        "rocha_estado_inventario",
        JSON.stringify(
            estadoInventario
        )
    );

}


function obterItem(id) {

    return ITENS_ROCHA[id];

}


function slotsUsados() {

    return estadoInventario.itens.length;

}


function capacidadeAtual() {

    return estadoInventario.mochila.capacidade;

}


function itemEquipado(id) {

    return Object.values(
        estadoInventario.equipamento
    ).includes(id);

}


/* =====================================================
   AVISO
===================================================== */

function mostrarAviso(
    titulo,
    texto
) {

    const box =
        document.getElementById(
            "aviso"
        );

    if (!box)
        return;


    document.getElementById(
        "avisoTitulo"
    ).textContent =
        titulo;


    document.getElementById(
        "avisoTexto"
    ).textContent =
        texto;


    box.classList.add(
        "ativo"
    );


    clearTimeout(
        window._avisoTimer
    );


    window._avisoTimer =
        setTimeout(
            () => {

                box.classList.remove(
                    "ativo"
                );

            },
            2600
        );

}


/* =====================================================
   INVENTÁRIO
===================================================== */

function removerQuantidade(
    index,
    quantidade = 1
) {

    const entrada =
        estadoInventario.itens[index];


    if (!entrada)
        return false;


    entrada.quantidade -=
        quantidade;


    if (
        entrada.quantidade <= 0
    ) {

        estadoInventario.itens.splice(
            index,
            1
        );

    }


    return true;

}


function removerPorId(
    id
) {

    const index =
        estadoInventario.itens.findIndex(
            item =>
                item.id === id
        );


    if (index === -1)
        return false;


    return removerQuantidade(
        index
    );

}


function adicionarItem(
    id
) {

    const existente =
        estadoInventario.itens.find(
            item =>
                item.id === id
        );


    if (existente) {

        existente.quantidade++;

        return true;

    }


    if (
        slotsUsados() >=
        capacidadeAtual()
    ) {

        mostrarAviso(
            "🎒 INVENTÁRIO CHEIO",
            `${capacidadeAtual()} de ${capacidadeAtual()} espaços ocupados.`
        );

        return false;

    }


    estadoInventario.itens.push({

        id: id,

        quantidade: 1,

        quantidadeAtual:
            obterItem(id).quantidade
            || 100,

        durabilidade: 100

    });


    return true;

}


/* =====================================================
   EQUIPAR ARMA
===================================================== */

function equiparArma(
    id
) {

    const item =
        obterItem(id);


    if (
        !item ||
        item.categoria !== "armas"
    )
        return;


    if (
        estadoInventario.equipamento.arma
    ) {

        adicionarItem(
            estadoInventario.equipamento.arma
        );

    }


    removerPorId(id);


    estadoInventario.equipamento.arma =
        id;


    salvarEstado();

    renderizar();

    fecharDetalhes();


    mostrarAviso(
        "⚔️ ARMA EQUIPADA",
        item.nome
    );

}


/* =====================================================
   DESEQUIPAR ARMA
===================================================== */

function desequiparArma() {

    const id =
        estadoInventario.equipamento.arma;


    if (!id)
        return;


    if (
        !adicionarItem(id)
    )
        return;


    estadoInventario.equipamento.arma =
        null;


    salvarEstado();

    renderizar();

    mostrarAviso(
        "⚔️ DESEQUIPADA",
        obterItem(id).nome
    );

}


/* =====================================================
   MOCHILA
===================================================== */

function equiparMochila(
    id
) {

    const nova =
        obterItem(id);


    if (
        !nova ||
        nova.tipo !== "Mochila"
    )
        return;


    const atual =
        estadoInventario.mochila;


    if (
        nova.capacidade <=
        atual.capacidade
    ) {

        mostrarAviso(
            "⚠️ MOCHILA NÃO É MAIOR",
            `Atual: ${atual.capacidade} espaços.`
        );

        return;

    }


    removerPorId(id);


    if (
        atual.id !==
        "sem_mochila"
    ) {

        adicionarItem(
            atual.id
        );

    }


    estadoInventario.mochila = {

        id: id,

        nome: nova.nome,

        capacidade:
            nova.capacidade

    };


    estadoInventario.equipamento.mochila =
        id;


    salvarEstado();

    renderizar();

    fecharDetalhes();


    mostrarAviso(
        "🎒 MOCHILA EQUIPADA",
        `${nova.nome}: ${nova.capacidade} espaços.`
    );

}


function desequiparMochila() {

    const mochila =
        estadoInventario.mochila;


    if (
        mochila.id ===
        "sem_mochila"
    )
        return;


    if (
        slotsUsados() >
        SLOT_BASE
    ) {

        mostrarAviso(
            "⚠️ NÃO PODE DESEQUIPAR",
            `Você possui ${slotsUsados()} itens e sem mochila teria apenas ${SLOT_BASE}.`
        );

        return;

    }


    if (
        !adicionarItem(
            mochila.id
        )
    )
        return;


    estadoInventario.mochila =
        MOCHILA_PADRAO;


    estadoInventario.equipamento.mochila =
        null;


    salvarEstado();

    renderizar();

}


/* =====================================================
   COMIDA
===================================================== */

function comer(
    index,
    porcentagem
) {

    const entrada =
        estadoInventario.itens[index];


    if (!entrada)
        return;


    const item =
        obterItem(entrada.id);


    if (
        item.categoria !==
        "comida"
    )
        return;


    const atual =
        entrada.quantidadeAtual ??
        item.quantidade ??
        100;


    const consumo =
        Math.min(
            porcentagem,
            atual
        );


    const recuperacao =
        item.fomeMaxima *
        (consumo / 100);


    estadoInventario.personagem.fome =
        Math.min(
            estadoInventario.personagem.fomeMax,

            estadoInventario.personagem.fome +
            recuperacao
        );


    entrada.quantidadeAtual =
        atual - consumo;


    entrada.durabilidade =
        Math.max(
            0,
            entrada.durabilidade -
            consumo
        );


    if (
        entrada.quantidadeAtual <= 0
    ) {

        removerQuantidade(
            index
        );

    }


    salvarEstado();

    renderizar();

    fecharDetalhes();


    mostrarAviso(
        "🍖 ALIMENTO CONSUMIDO",
        `Fome +${Math.round(recuperacao)}`
    );

}


/* =====================================================
   BEBIDA
===================================================== */

function beber(
    index,
    porcentagem
) {

    const entrada =
        estadoInventario.itens[index];


    if (!entrada)
        return;


    const item =
        obterItem(entrada.id);


    if (
        item.categoria !==
        "bebida"
    )
        return;


    const atual =
        entrada.quantidadeAtual ??
        item.quantidade ??
        100;


    const consumo =
        Math.min(
            porcentagem,
            atual
        );


    const recuperacao =
        item.sedeMaxima *
        (consumo / 100);


    estadoInventario.personagem.sede =
        Math.min(
            estadoInventario.personagem.sedeMax,

            estadoInventario.personagem.sede +
            recuperacao
        );


    entrada.quantidadeAtual =
        atual - consumo;


    entrada.durabilidade =
        Math.max(
            0,
            entrada.durabilidade -
            consumo
        );


    if (
        entrada.quantidadeAtual <= 0
    ) {

        removerQuantidade(
            index
        );

    }


    salvarEstado();

    renderizar();

    fecharDetalhes();


    mostrarAviso(
        "💧 BEBIDA CONSUMIDA",
        `Sede +${Math.round(recuperacao)}`
    );

}


/* =====================================================
   MÉDICOS
===================================================== */

function usarMedico(
    index
) {

    const entrada =
        estadoInventario.itens[index];


    if (!entrada)
        return;


    const item =
        obterItem(entrada.id);


    if (
        item.categoria !==
        "medico"
    )
        return;


    estadoInventario.personagem.hp =
        Math.min(
            estadoInventario.personagem.hpMax,

            estadoInventario.personagem.hp +
            item.cura
        );


    entrada.durabilidade =
        Math.max(
            0,
            (entrada.durabilidade ?? 100) -
            100
        );


    removerQuantidade(
        index
    );


    salvarEstado();

    renderizar();

    fecharDetalhes();


    mostrarAviso(
        "🩹 MÉDICO UTILIZADO",
        `Vida +${item.cura}`
    );

}


/* =====================================================
   DESCARTAR
===================================================== */

function descartar(
    index
) {

    const entrada =
        estadoInventario.itens[index];


    if (!entrada)
        return;


    const item =
        obterItem(entrada.id);


    if (
        itemEquipado(
            entrada.id
        )
    ) {

        mostrarAviso(
            "⚠️ ITEM EQUIPADO",
            "Desequipe o item antes de descartá-lo."
        );

        return;

    }


    estadoInventario.itens.splice(
        index,
        1
    );


    salvarEstado();

    renderizar();

    fecharDetalhes();


    mostrarAviso(
        "🗑️ DESCARTADO",
        item.nome
    );

}


/* =====================================================
   MUNIÇÃO
===================================================== */

function equiparMunicao(
    index
) {

    const entrada =
        estadoInventario.itens[index];


    if (!entrada)
        return;


    const item =
        obterItem(
            entrada.id
        );


    if (
        item.categoria !==
        "municao"
    )
        return;


    const armaId =
        estadoInventario.equipamento.arma;


    if (!armaId) {

        mostrarAviso(
            "⚠️ NENHUMA ARMA",
            "Equipe uma arma antes de equipar munição."
        );

        return;

    }


    const arma =
        obterItem(
            armaId
        );


    if (
        arma.calibre !==
        item.calibre
    ) {

        mostrarAviso(
            "⚠️ CALIBRE INCORRETO",
            `A arma utiliza ${arma.calibre}.`
        );

        return;

    }


    estadoInventario.equipamento.municao =
        item.id;


    salvarEstado();

    renderizar();

    fecharDetalhes();


    mostrarAviso(
        "🔸 MUNIÇÃO EQUIPADA",
        `${item.nome} — calibre ${item.calibre}`
    );

}


/* =====================================================
   DETALHES
===================================================== */

function mostrarDetalhes(
    index
) {

    const entrada =
        estadoInventario.itens[index];


    if (!entrada)
        return;


    const item =
        obterItem(
            entrada.id
        );


    const detalhes =
        document.getElementById(
            "detalhes"
        );


    const titulo =
        document.getElementById(
            "detalhesTitulo"
        );


    const texto =
        document.getElementById(
            "detalhesTexto"
        );


    titulo.textContent =
        `${item.icone} ${item.nome}`;


    let informacoes = `

        <b>Tipo:</b> ${item.tipo}<br>

        <b>Peso:</b> ${item.peso} kg<br>

    `;


    if (
        item.dano
    ) {

        informacoes +=
            `<b>Dano:</b> ${item.dano}<br>`;

    }


    if (
        item.calibre
    ) {

        informacoes +=
            `<b>Calibre:</b> ${item.calibre}<br>`;

    }


    if (
        item.capacidade
    ) {

        informacoes +=
            `<b>Capacidade:</b> ${item.capacidade} slots<br>`;

    }


    if (
        item.categoria ===
        "comida"
    ) {

        informacoes += `

            <b>Quantidade:</b>
            ${Math.round(
                entrada.quantidadeAtual ??
                100
            )}%<br>

            <b>Fome:</b>
            +${item.fomeMaxima}<br>

        `;

    }


    if (
        item.categoria ===
        "bebida"
    ) {

        informacoes += `

            <b>Quantidade:</b>
            ${Math.round(
                entrada.quantidadeAtual ??
                100
            )}%<br>

            <b>Sede:</b>
            +${item.sedeMaxima}<br>

        `;

    }


    if (
        item.categoria ===
        "medico"
    ) {

        informacoes +=
            `<b>Cura:</b> +${item.cura}<br>`;

    }


    if (
        item.durabilidade !==
        undefined
    ) {

        informacoes += `

            <b>Durabilidade:</b>
            ${Math.round(
                entrada.durabilidade ??
                item.durabilidade
            )}%

        `;

    }


    informacoes += `

        <br>

        ${item.descricao}

    `;


    texto.innerHTML =
        informacoes;


    /*
    ================================================
    BOTÕES
    ================================================
    */

    const botoes =
        document.querySelector(
            ".botoes"
        );


    botoes.innerHTML =
        "";


    /*
    ARMAS
    */

    if (
        item.categoria ===
        "armas"
    ) {

        adicionarBotao(
            botoes,
            "⚔️ EQUIPAR",
            "equipar",
            () =>
                equiparArma(
                    item.id
                )
        );


        adicionarBotao(
            botoes,
            "🗑️ DESCARTAR",
            "descartar",
            () =>
                descartar(
                    index
                )
        );

    }


    /*
    COMIDA
    */

    else if (
        item.categoria ===
        "comida"
    ) {

        adicionarBotao(
            botoes,
            "🍖 METADE",
            "usar",
            () =>
                comer(
                    index,
                    50
                )
        );


        adicionarBotao(
            botoes,
            "🍖 TUDO",
            "usar",
            () =>
                comer(
                    index,
                    100
                )
        );


        adicionarBotao(
            botoes,
            "🗑️ DESCARTAR",
            "descartar",
            () =>
                descartar(
                    index
                )
        );

    }


    /*
    BEBIDA
    */

    else if (
        item.categoria ===
        "bebida"
    ) {

        adicionarBotao(
            botoes,
            "💧 METADE",
            "usar",
            () =>
                beber(
                    index,
                    50
                )
        );


        adicionarBotao(
            botoes,
            "💧 TUDO",
            "usar",
            () =>
                beber(
                    index,
                    100
                )
        );


        adicionarBotao(
            botoes,
            "🗑️ DESCARTAR",
            "descartar",
            () =>
                descartar(
                    index
                )
        );

    }


    /*
    MÉDICOS
    */

    else if (
        item.categoria ===
        "medico"
    ) {

        adicionarBotao(
            botoes,
            "🩹 USAR",
            "usar",
            () =>
                usarMedico(
                    index
                )
        );


        adicionarBotao(
            botoes,
            "🗑️ DESCARTAR",
            "descartar",
            () =>
                descartar(
                    index
                )
        );

    }


    /*
    MUNIÇÃO
    */

    else if (
        item.categoria ===
        "municao"
    ) {

        adicionarBotao(
            botoes,
            "🔸 EQUIPAR",
            "equipar",
            () =>
                equiparMunicao(
                    index
                )
        );


        adicionarBotao(
            botoes,
            "🗑️ DESCARTAR",
            "descartar",
            () =>
                descartar(
                    index
                )
        );

    }


    /*
    MOCHILA
    */

    else if (
        item.tipo ===
        "Mochila"
    ) {

        adicionarBotao(
            botoes,
            "🎒 EQUIPAR",
            "equipar",
            () =>
                equiparMochila(
                    item.id
                )
        );


        adicionarBotao(
            botoes,
            "🗑️ DESCARTAR",
            "descartar",
            () =>
                descartar(
                    index
                )
        );

    }


    /*
    RECURSOS
    */

    else {

        adicionarBotao(
            botoes,
            "🗑️ DESCARTAR",
            "descartar",
            () =>
                descartar(
                    index
                )
        );

    }


    detalhes.classList.add(
        "ativo"
    );

}


function adicionarBotao(
    container,
    texto,
    classe,
    acao
) {

    const botao =
        document.createElement(
            "button"
        );


    botao.className =
        `botao ${classe}`;


    botao.textContent =
        texto;


    botao.onclick =
        acao;


    container.appendChild(
        botao
    );

}


function fecharDetalhes() {

    const detalhes =
        document.getElementById(
            "detalhes"
        );


    if (detalhes) {

        detalhes.classList.remove(
            "ativo"
        );

    }

}


/* =====================================================
   RENDER
===================================================== */

function renderizar() {

    const p =
        estadoInventario.personagem;


    document.getElementById(
        "nomePersonagem"
    ).textContent =
        p.nome;


    document.getElementById(
        "diasVivo"
    ).textContent =
        `☠️ ${p.dias}º DIA VIVO`;


    document.getElementById(
        "hpTexto"
    ).textContent =
        `${Math.round(p.hp)}/${p.hpMax}`;


    document.getElementById(
        "staminaTexto"
    ).textContent =
        `${Math.round(p.stamina)}/${p.staminaMax}`;


    document.getElementById(
        "mochilaNome"
    ).textContent =
        estadoInventario.mochila.nome;


    document.getElementById(
        "mochilaCapacidade"
    ).textContent =
        `${slotsUsados()} de ${capacidadeAtual()}`;


    renderizarEquipamentos();

    renderizarItens();

}


function renderizarEquipamentos() {

    const arma =
        estadoInventario.equipamento.arma;


    const mochila =
        estadoInventario.equipamento.mochila;


    const slotArma =
        document.getElementById(
            "slotArma"
        );


    const slotMochila =
        document.getElementById(
            "slotMochila"
        );


    slotArma.textContent =
        arma
            ? obterItem(arma).icone
            : "⚔️";


    slotMochila.textContent =
        mochila
            ? obterItem(mochila).icone
            : "🎒";


    slotArma.onclick =
        () => {

            if (arma) {

                desequiparArma();

            }

        };


    slotMochila.onclick =
        () => {

            if (mochila) {

                desequiparMochila();

            }

        };

}


function renderizarItens() {

    const area =
        document.getElementById(
            "listaItens"
        );


    area.innerHTML =
        "";


    estadoInventario.itens.forEach(
        (entrada, index) => {

            const item =
                obterItem(
                    entrada.id
                );


            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "item";


            let extra = "";


            if (
                item.categoria ===
                "comida"
                ||
                item.categoria ===
                "bebida"
            ) {

                extra = `

                    <small class="quantidadeItem">

                        ${Math.round(
                            entrada.quantidadeAtual ??
                            100
                        )}%

                    </small>

                `;

            }


            if (
                entrada.durabilidade !==
                undefined
            ) {

                extra += `

                    <div class="durabilidade">

                        <div
                        class="durabilidadeFill"
                        style="
                        width:${Math.max(
                            0,
                            Math.min(
                                100,
                                entrada.durabilidade
                            )
                        )}%;
                        ">
                        </div>

                    </div>

                `;

            }


            div.innerHTML = `

                <div class="itemIcon">

                    ${item.icone}

                </div>


                <div class="itemInfo">

                    <strong>
                        ${item.nome}
                    </strong>

                    <small>
                        ${item.tipo}
                        • ${item.peso} kg
                    </small>

                    ${extra}

                </div>


                <div class="itemQtd">

                    x${entrada.quantidade}

                </div>

            `;


            div.addEventListener(
                "click",
                () =>
                    mostrarDetalhes(
                        index
                    )
            );


            area.appendChild(
                div
            );

        }
    );

}


/* =====================================================
   LIXEIRA
===================================================== */

document.getElementById(
    "lixeira"
).addEventListener(
    "click",
    () => {

        mostrarAviso(
            "🗑️ LIXEIRA",
            "Toque em um item para abrir as opções de descarte."
        );

    }
);


/* =====================================================
   INICIALIZAÇÃO
===================================================== */

window.addEventListener(
    "load",
    renderizar
);
