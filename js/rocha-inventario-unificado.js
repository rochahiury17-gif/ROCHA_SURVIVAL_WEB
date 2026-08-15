/* ============================================================
   ROCHA SURVIVAL
   INVENTÁRIO UNIFICADO V3
   ============================================================ */

(function(){

"use strict";

const INVENTARIO_KEY =
    "rochaInventarioV2";

const EQUIP_KEY =
    "rochaEquipamentosV2";

const CAPACIDADE =
    Number(
        window.ROCHA_CAPACIDADE_MAXIMA || 30
    );


function inventario(){

    try{

        return JSON.parse(
            localStorage.getItem(
                INVENTARIO_KEY
            ) || "{}"
        ) || {};

    }catch(e){

        return {};

    }

}


function salvarInventario(inv){

    localStorage.setItem(
        INVENTARIO_KEY,
        JSON.stringify(inv)
    );

}


function equipamentos(){

    try{

        return JSON.parse(
            localStorage.getItem(
                EQUIP_KEY
            ) || "{}"
        ) || {};

    }catch(e){

        return {};

    }

}


function salvarEquipamentos(e){

    localStorage.setItem(
        EQUIP_KEY,
        JSON.stringify(e)
    );

}


function dadosItens(){

    return (

        window.ROCHA_ITENS_V2 ||

        window.ROCHA_ITENS ||

        window.ITENS ||

        window.itens ||

        window.dadosItens ||

        {}

    );

}


function item(id){

    return dadosItens()[id] || {};

}


function nome(id){

    return (

        item(id).nome ||

        item(id).name ||

        id
            .replace(/_/g," ")
            .replace(/\b\w/g,
                x => x.toUpperCase())

    );

}


function icone(id){

    return (

        item(id).icone ||

        item(id).icon ||

        item(id).emoji ||

        "📦"

    );

}


function peso(id){

    return Number(

        item(id).peso ||

        item(id).weight ||

        0

    ) || 0;

}


function dano(id){

    return Number(

        item(id).dano ||

        item(id).damage ||

        item(id).ataque ||

        0

    ) || 0;

}


function tipo(id){

    return String(

        item(id).tipo ||

        item(id).categoria ||

        item(id).category ||

        ""

    ).toLowerCase();

}


function ehArma(id){

    const t =
        tipo(id);

    return (

        item(id).arma === true ||

        item(id).weapon === true ||

        dano(id) > 0 ||

        /arma|weapon/.test(t) ||

        /faca|machado|pistola|escopeta/.test(id)

    );

}


function podeEquipar(id){

    const d =
        item(id);

    return (

        ehArma(id) ||

        d.equipavel === true ||

        d.equipable === true ||

        typeof window.equiparItemRochaV2 ===
            "function" ||

        typeof window.equiparArmaRochaV2 ===
            "function"

    );

}


function estaEquipado(id){

    const eq =
        equipamentos();

    return (

        eq.arma === id ||

        eq.item === id ||

        Object.values(eq)
            .includes(id)

    );

}


function pesoTotal(){

    const inv =
        inventario();

    let total = 0;

    Object.keys(inv)
        .forEach(id => {

            total +=
                peso(id) *
                Number(inv[id] || 0);

        });

    return total;

}


function categoria(id){

    const t =
        tipo(id);

    if(

        /muni|ammo|cartucho/.test(t) ||

        /municao|cartucho/.test(id)

    ){

        return "MUNIÇÕES";

    }


    if(

        ehArma(id)

    ){

        return "ARMAS";

    }


    if(

        /agua|comida|alimento|cura|consum/.test(t) ||

        /agua|bandagem|comida|medic/.test(id)

    ){

        return "CONSUMÍVEIS";

    }


    if(

        /ferrament/.test(t)

    ){

        return "FERRAMENTAS";

    }


    if(

        /mochila|colete|equip|roupa/.test(t)

    ){

        return "EQUIPAMENTOS";

    }


    return "OUTROS";

}


function escapeHTML(valor){

    return String(valor)
        .replace(/[&<>'"]/g,

            function(c){

                return {

                    "&":"&amp;",
                    "<":"&lt;",
                    ">":"&gt;",
                    "'":"&#39;",
                    '"':"&quot;"

                }[c];

            }

        );

}


/* ============================================================
   MODAL
   ============================================================ */

function criarModal(){

    let painel =
        document.getElementById(
            "rochaInventarioUnico"
        );


    if(!painel){

        painel =
            document.createElement(
                "div"
            );

        painel.id =
            "rochaInventarioUnico";

        document.body.appendChild(
            painel
        );

    }


    painel.innerHTML = `

        <div class="rv-box">

            <div class="rv-header">

                <div class="rv-top">

                    <div>

                        <div class="rv-title">
                            🎒 INVENTÁRIO
                        </div>

                        <div class="rv-sub">
                            ARSENAL • RECURSOS • EQUIPAMENTOS
                        </div>

                    </div>

                    <button
                        class="rv-close"
                        data-rv-close
                    >
                        ×
                    </button>

                </div>


                <div class="rv-weight">

                    <div class="rv-weight-row">

                        <span>
                            CARGA DA MOCHILA
                        </span>

                        <strong
                            data-rv-weight
                        >
                            0 / ${CAPACIDADE} kg
                        </strong>

                    </div>


                    <div class="rv-bar">

                        <i
                            data-rv-bar
                        ></i>

                    </div>

                </div>

            </div>


            <div
                class="rv-tabs"
                data-rv-tabs
            ></div>


            <div
                class="rv-content"
                data-rv-content
            ></div>


            <div class="rv-footer">

                <button
                    data-rv-close
                >
                    ✕ FECHAR INVENTÁRIO
                </button>

            </div>

        </div>

    `;


    painel
        .querySelectorAll(
            "[data-rv-close]"
        )
        .forEach(

            botao => {

                botao.onclick =
                    fecharInventario;

            }

        );


    return painel;

}


/* ============================================================
   RENDER
   ============================================================ */

function renderInventario(
    filtro = "TODOS"
){

    const painel =
        criarModal();


    const conteudo =
        painel.querySelector(
            "[data-rv-content]"
        );


    const tabs =
        painel.querySelector(
            "[data-rv-tabs]"
        );


    const inv =
        inventario();


    const defs =
        dadosItens();


    const categorias = [

        "TODOS",
        "ARMAS",
        "MUNIÇÕES",
        "CONSUMÍVEIS",
        "FERRAMENTAS",
        "EQUIPAMENTOS",
        "OUTROS"

    ];


    tabs.innerHTML =
        categorias.map(

            cat => `

                <button
                    class="rv-tab ${
                        cat === filtro
                            ? "active"
                            : ""
                    }"
                    data-rv-cat="${cat}"
                >
                    ${cat}
                </button>

            `

        ).join("");


    tabs
        .querySelectorAll(
            "[data-rv-cat]"
        )
        .forEach(

            botao => {

                botao.onclick = function(){

                    renderInventario(
                        this.dataset.rvCat
                    );

                };

            }

        );


    const pesoAtual =
        pesoTotal();


    const percentual =
        Math.min(

            100,

            (
                pesoAtual /
                CAPACIDADE
            ) * 100

        );


    painel.querySelector(
        "[data-rv-weight]"
    ).textContent =

        `${pesoAtual.toFixed(2)} / ${CAPACIDADE} kg`;


    painel.querySelector(
        "[data-rv-bar]"
    ).style.width =

        percentual + "%";


    const ids =

        Object.keys(inv)

        .filter(

            id =>

                Number(inv[id]) > 0 &&

                defs[id] &&

                (
                    filtro === "TODOS" ||

                    categoria(id) === filtro
                )

        );


    if(!ids.length){

        conteudo.innerHTML = `

            <div class="rv-empty">

                <div style="font-size:48px">
                    📦
                </div>

                <strong>
                    BAÚ VAZIO
                </strong>

                <div>
                    Nenhum item nesta categoria.
                </div>

            </div>

        `;

        return;

    }


    const grupos = {};


    ids.forEach(

        id => {

            const cat =
                categoria(id);

            if(!grupos[cat])
                grupos[cat] = [];

            grupos[cat].push(id);

        }

    );


    conteudo.innerHTML =

        Object.entries(grupos)

        .map(

            ([cat, lista]) => `

                <section>

                    <div class="rv-section-title">

                        ◈ ${cat}

                    </div>

                    <div class="rv-grid">

                        ${
                            lista
                                .map(criarCard)
                                .join("")
                        }

                    </div>

                </section>

            `

        )

        .join("");


    conteudo
        .querySelectorAll(
            "[data-rv-action]"
        )
        .forEach(

            botao => {

                botao.onclick =
                    function(){

                        executarAcao(

                            this.dataset.rvAction,

                            this.dataset.id

                        );

                    };

            }

        );

}


/* ============================================================
   CARD
   ============================================================ */

function criarCard(id){

    const d =
        item(id);


    const inv =
        inventario();


    const quantidade =
        Number(inv[id] || 0);


    const wt =
        peso(id);


    const dmg =
        dano(id);


    const equipado =
        estaEquipado(id);


    const pode =
        podeEquipar(id);


    const descricao =

        d.descricao ||

        d.description ||

        "";


    let badges = "";


    if(dmg > 0){

        badges += `

            <span class="rv-badge">
                ⚔ DANO ${dmg}
            </span>

        `;

    }


    if(wt > 0){

        badges += `

            <span class="rv-badge">
                ⚖ ${wt.toFixed(2)} kg
            </span>

        `;

    }


    return `

        <article class="rv-card">

            <div class="rv-icon">

                ${icone(id)}

            </div>


            <div>

                <div class="rv-name">

                    ${escapeHTML(
                        nome(id)
                    )}

                </div>


                <div class="rv-meta">

                    Quantidade:
                    <b>${quantidade}</b>

                    ${
                        descricao

                        ?

                        `<br>
                        ${escapeHTML(
                            String(descricao)
                                .slice(0,90)
                        )}`

                        :

                        ""
                    }

                </div>


                <div class="rv-badges">

                    ${badges}

                </div>

            </div>


            <div class="rv-actions">

                ${
                    pode

                    ?

                    `

                    <button

                        class="rv-btn ${
                            equipado
                                ? "rv-equipped"
                                : "rv-equip"
                        }"

                        data-rv-action="equip"

                        data-id="${id}"

                    >

                        ${
                            equipado

                                ?

                                "✓ EQUIPADO"

                                :

                                "⚡ EQUIPAR"
                        }

                    </button>

                    `

                    :

                    ""

                }


                <button

                    class="rv-btn rv-drop"

                    data-rv-action="drop"

                    data-id="${id}"

                >

                    🗑 SOLTAR

                </button>

            </div>

        </article>

    `;

}


/* ============================================================
   AÇÕES
   ============================================================ */

function executarAcao(
    acao,
    id
){

    if(acao === "drop"){

        if(

            typeof window.soltarItemRochaV2 ===
            "function"

        ){

            window.soltarItemRochaV2(
                id,
                1
            );

        }else{

            const inv =
                inventario();

            inv[id] =
                Math.max(

                    0,

                    Number(inv[id] || 0) - 1

                );


            if(!inv[id])
                delete inv[id];


            salvarInventario(inv);

        }


        renderInventario();

        return;

    }


    if(acao === "equip"){

        try{

            if(

                typeof window.equiparItemRochaV2 ===
                "function"

            ){

                window.equiparItemRochaV2(
                    id
                );

            }

            else if(

                typeof window.equiparArmaRochaV2 ===
                "function"

            ){

                window.equiparArmaRochaV2(
                    id
                );

            }

        }catch(e){

            console.warn(
                "Equipamento:",
                e
            );

        }


        const eq =
            equipamentos();


        if(ehArma(id)){

            eq.arma =
                id;

        }


        eq.item =
            id;


        salvarEquipamentos(
            eq
        );


        renderInventario();

    }

}


/* ============================================================
   ABRIR / FECHAR
   ============================================================ */

function abrirInventario(){

    const painel =
        criarModal();


    painel.classList.add(
        "rv-active"
    );


    renderInventario();

}


function fecharInventario(){

    const painel =
        document.getElementById(
            "rochaInventarioUnico"
        );


    if(painel){

        painel.classList.remove(
            "rv-active"
        );

    }

}


/* ============================================================
   API GLOBAL
   ============================================================ */

window.abrirInventario =
    abrirInventario;

window.abrirInventarioCompletoRocha =
    abrirInventario;

window.abrirMochilaV2 =
    abrirInventario;

window.renderRochaInventarioV2 =
    renderInventario;


/* ============================================================
   LOBBY
   ============================================================ */

function montarPaginaLobby(){

    const root =
        document.getElementById(
            "rochaInvV3Page"
        );


    if(!root)
        return;


    root.innerHTML = `

        <div class="rv-box">

            <div class="rv-header">

                <div class="rv-title">
                    🎒 INVENTÁRIO
                </div>

                <div class="rv-sub">
                    MESMA MOCHILA DO ROCHA SURVIVAL
                </div>


                <div class="rv-weight">

                    <div class="rv-weight-row">

                        <span>
                            CARGA
                        </span>

                        <strong
                            data-page-weight
                        >
                            0 / ${CAPACIDADE} kg
                        </strong>

                    </div>


                    <div class="rv-bar">

                        <i
                            data-page-bar
                        ></i>

                    </div>

                </div>

            </div>


            <div
                class="rv-tabs"
                data-page-tabs
            ></div>


            <div
                class="rv-content"
                data-page-content
            ></div>


            <div class="rv-footer">

                <button
                    onclick="history.back()"
                >
                    ← VOLTAR AO LOBBY
                </button>

            </div>

        </div>

    `;


    renderPaginaLobby(
        "TODOS"
    );

}


function renderPaginaLobby(
    filtro
){

    const root =
        document.getElementById(
            "rochaInvV3Page"
        );


    if(!root)
        return;


    const inv =
        inventario();


    const defs =
        dadosItens();


    const tabs =
        root.querySelector(
            "[data-page-tabs]"
        );


    const conteudo =
        root.querySelector(
            "[data-page-content]"
        );


    const categorias = [

        "TODOS",
        "ARMAS",
        "MUNIÇÕES",
        "CONSUMÍVEIS",
        "FERRAMENTAS",
        "EQUIPAMENTOS",
        "OUTROS"

    ];


    tabs.innerHTML =

        categorias.map(

            cat => `

                <button

                    class="rv-tab ${
                        cat === filtro
                            ? "active"
                            : ""
                    }"

                    data-page-cat="${cat}"

                >

                    ${cat}

                </button>

            `

        ).join("");


    tabs
        .querySelectorAll(
            "[data-page-cat]"
        )
        .forEach(

            b => {

                b.onclick =
                    () =>

                        renderPaginaLobby(
                            b.dataset.pageCat
                        );

            }

        );


    const pesoAtual =
        pesoTotal();


    root.querySelector(
        "[data-page-weight]"
    ).textContent =

        `${pesoAtual.toFixed(2)} / ${CAPACIDADE} kg`;


    root.querySelector(
        "[data-page-bar]"
    ).style.width =

        Math.min(

            100,

            pesoAtual /
            CAPACIDADE *
            100

        ) + "%";


    const ids =

        Object.keys(inv)

        .filter(

            id =>

                Number(inv[id]) > 0 &&

                defs[id] &&

                (
                    filtro === "TODOS" ||

                    categoria(id) === filtro
                )

        );


    if(!ids.length){

        conteudo.innerHTML = `

            <div class="rv-empty">

                <div style="font-size:48px">
                    📦
                </div>

                <strong>
                    BAÚ VAZIO
                </strong>

            </div>

        `;

        return;

    }


    conteudo.innerHTML = `

        <div class="rv-grid">

            ${
                ids
                    .map(criarCard)
                    .join("")
            }

        </div>

    `;


    conteudo
        .querySelectorAll(
            "[data-rv-action]"
        )
        .forEach(

            botao => {

                botao.onclick =
                    () => {

                        executarAcao(

                            botao.dataset.rvAction,

                            botao.dataset.id

                        );

                        renderPaginaLobby(
                            filtro
                        );

                    };

            }

        );

}


window.rochaRenderInventoryPage =
    renderPaginaLobby;


if(
    document.readyState ===
    "loading"
){

    document.addEventListener(
        "DOMContentLoaded",
        montarPaginaLobby
    );

}else{

    montarPaginaLobby();

}


console.log(
    "✅ ROCHA INVENTÁRIO UNIFICADO V3 ATIVO"
);


})();
