

import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

import * as THREE from
'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

const canvas = document.getElementById("game");

const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true
});

renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);

renderer.shadowMap.enabled = true;

const scene = new THREE.Scene();

const gltfLoader = new GLTFLoader();

scene.background = new THREE.Color(0x182018);

const camera = new THREE.PerspectiveCamera(
    70,
    innerWidth / innerHeight,
    0.1,
    1000
);

camera.position.set(0, 5, 8);

const light = new THREE.HemisphereLight(
    0xffffff,
    0x334433,
    2
);

scene.add(light);

const sun = new THREE.DirectionalLight(
    0xffffff,
    2
);

sun.position.set(10, 20, 10);
sun.castShadow = true;

scene.add(sun);

const groundGeometry =
    new THREE.PlaneGeometry(200, 200);

const groundMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x355c35
    });

const ground =
    new THREE.Mesh(
        groundGeometry,
        groundMaterial
    );

ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;

scene.add(ground);


// PLAYER
const playerGroup = new THREE.Group();

const bodyGeometry =
    new THREE.CapsuleGeometry(
        0.45,
        1.1,
        8,
        16
    );

const bodyMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x2979ff
    });

const body =
    new THREE.Mesh(
        bodyGeometry,
        bodyMaterial
    );

body.position.y = 1;

body.castShadow = true;

playerGroup.add(body);


// cabeça
const headGeometry =
    new THREE.SphereGeometry(.38, 16, 16);

const headMaterial =
    new THREE.MeshStandardMaterial({
        color: 0xf0c39a
    });

const head =
    new THREE.Mesh(
        headGeometry,
        headMaterial
    );

head.position.y = 1.9;

head.castShadow = true;

playerGroup.add(head);

playerGroup.position.set(0, 0, 0);


scene.add(playerGroup);

// ============================================================
// ROCHA SURVIVAL — LOOT TEST SYSTEM
// ============================================================

window.ROCHA_LOOT_TEST = {
    drops: [],
    nextId: 1
};

const ROCHA_LOOT_TEST_RANGE = 2.4;


// ------------------------------------------------------------
// CRIA UI DE TESTE
// ------------------------------------------------------------

const lootTestPanel = document.createElement("div");

lootTestPanel.id = "rochaLootTestPanel";

lootTestPanel.innerHTML = `
    <button id="rochaSpawnLootTest">
        📦 SPAWN LOOT TESTE
    </button>

    <div id="rochaLootNearby">
        NENHUM LOOT PRÓXIMO
    </div>

    <button id="rochaOpenLootTest" style="display:none">
        📦 ABRIR LOOT
    </button>
`;

const rochaLootModal =
    document.createElement("div");

rochaLootModal.id =
    "rochaLootModal";

rochaLootModal.innerHTML = `
    <div id="rochaLootBox">

        <div id="rochaLootTitle">
            📦 LOOT
        </div>

        <div id="rochaLootIcon">
            📦
        </div>

        <div id="rochaLootName">
            Item
        </div>

        <div id="rochaLootAmount">
            Quantidade: 1
        </div>

        <div class="rochaLootDivider"></div>

        <button id="rochaLootTakeOne">
            ✋ PEGAR 1
        </button>

        <div id="rochaLootQuantityArea">

            <div>
                QUANTIDADE
            </div>

            <div id="rochaLootQuantityRow">

                <button
                    id="rochaLootMinus"
                    type="button">
                    −
                </button>

                <input
                    id="rochaLootQuantity"
                    type="number"
                    min="1"
                    value="1">

                <button
                    id="rochaLootPlus"
                    type="button">
                    +
                </button>

            </div>

        </div>

        <button id="rochaLootTakeQuantity">
            📦 PEGAR QUANTIDADE
        </button>

        <button id="rochaLootClose">
            FECHAR
        </button>

    </div>
`;

document.body.appendChild(
    rochaLootModal
);


Object.assign(
    rochaLootModal.style,
    {
        position: "fixed",
        inset: "0",
        zIndex: "1000000",
        display: "none",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,.72)",
        backdropFilter: "blur(12px)",
        pointerEvents: "auto"
    }
);

const rochaLootBox =
    document.getElementById(
        "rochaLootBox"
    );

Object.assign(
    rochaLootBox.style,
    {
        width: "min(88vw, 390px)",
        padding: "22px",
        borderRadius: "24px",
        border: "1px solid rgba(100,255,145,.45)",
        background: "linear-gradient(145deg, rgba(10,24,16,.98), rgba(3,10,7,.98))",
        boxShadow: "0 0 50px rgba(50,255,110,.18)",
        color: "#fff",
        textAlign: "center",
        fontFamily: "Arial,sans-serif"
    }
);

const lootTitle =
    document.getElementById(
        "rochaLootTitle"
    );

Object.assign(
    lootTitle.style,
    {
        fontSize: "22px",
        fontWeight: "900",
        letterSpacing: "2px",
        color: "#75ff9b",
        marginBottom: "18px"
    }
);

const lootIcon =
    document.getElementById(
        "rochaLootIcon"
    );

Object.assign(
    lootIcon.style,
    {
        fontSize: "64px",
        marginBottom: "8px"
    }
);

const lootName =
    document.getElementById(
        "rochaLootName"
    );

Object.assign(
    lootName.style,
    {
        fontSize: "19px",
        fontWeight: "900",
        marginBottom: "6px"
    }
);

const lootAmount =
    document.getElementById(
        "rochaLootAmount"
    );

Object.assign(
    lootAmount.style,
    {
        fontSize: "14px",
        color: "#9eeab2",
        marginBottom: "15px"
    }
);

const lootDivider =
    document.querySelector(
        ".rochaLootDivider"
    );

Object.assign(
    lootDivider.style,
    {
        height: "1px",
        background: "rgba(255,255,255,.1)",
        margin: "14px 0"
    }
);

const lootQuantityArea =
    document.getElementById(
        "rochaLootQuantityArea"
    );

Object.assign(
    lootQuantityArea.style,
    {
        margin: "15px 0"
    }
);

const lootQuantityRow =
    document.getElementById(
        "rochaLootQuantityRow"
    );

Object.assign(
    lootQuantityRow.style,
    {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        marginTop: "8px"
    }
);

const lootQuantity =
    document.getElementById(
        "rochaLootQuantity"
    );

Object.assign(
    lootQuantity.style,
    {
        width: "80px",
        height: "42px",
        borderRadius: "10px",
        border: "1px solid rgba(100,255,145,.35)",
        background: "rgba(0,0,0,.45)",
        color: "#fff",
        textAlign: "center",
        fontSize: "18px",
        fontWeight: "900"
    }
);

[
    "rochaLootTakeOne",
    "rochaLootTakeQuantity",
    "rochaLootClose",
    "rochaLootMinus",
    "rochaLootPlus"
].forEach(id => {

    const el =
        document.getElementById(id);

    Object.assign(
        el.style,
        {
            width: "100%",
            minHeight: "44px",
            marginTop: "8px",
            borderRadius: "12px",
            border: "1px solid rgba(100,255,145,.35)",
            background: "rgba(20,60,35,.8)",
            color: "#fff",
            fontWeight: "900",
            fontSize: "14px"
        }
    );
});

document.getElementById(
    "rochaLootClose"
).style.background =
    "rgba(120,30,30,.55)";

const minus =
    document.getElementById(
        "rochaLootMinus"
    );

const plus =
    document.getElementById(
        "rochaLootPlus"
    );

Object.assign(
    minus.style,
    {
        width: "44px",
        marginTop: "0",
        fontSize: "22px"
    }
);

Object.assign(
    plus.style,
    {
        width: "44px",
        marginTop: "0",
        fontSize: "22px"
    }
);

Object.assign(
    lootTestPanel.style,
    {
        position: "fixed",
        left: "50%",
        bottom: "135px",
        transform: "translateX(-50%)",
        zIndex: "999999",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "8px",
        pointerEvents: "none"
    }
);

document.body.appendChild(
    lootTestPanel
);


const spawnButton =
    document.getElementById(
        "rochaSpawnLootTest"
    );

const openLootButton =
    document.getElementById(
        "rochaOpenLootTest"
    );

const nearbyLabel =
    document.getElementById(
        "rochaLootNearby"
    );

let rochaLootAberto = null;

function rochaAtualizarMenuLoot() {

    const loot =
        rochaLootAberto;

    if (!loot) {
        return;
    }

    const item =
        loot.item || {};

    document.getElementById(
        "rochaLootIcon"
    ).textContent =
        item.icone || "📦";

    document.getElementById(
        "rochaLootName"
    ).textContent =
        item.nome || loot.id;

    document.getElementById(
        "rochaLootAmount"
    ).textContent =
        "Quantidade disponível: " +
        loot.quantidade;

    const input =
        document.getElementById(
            "rochaLootQuantity"
        );

    input.max =
        loot.quantidade;

    let valor =
        Number(input.value) || 1;

    valor =
        Math.max(
            1,
            Math.min(
                loot.quantidade,
                valor
            )
        );

    input.value =
        valor;
}

function rochaAbrirLoot() {

    const loot =
        rochaLootMaisProximo();

    if (!loot) {
        return;
    }

    rochaLootAberto =
        loot;

    rochaAtualizarMenuLoot();

    rochaLootModal.style.display =
        "flex";

    console.log(
        "📦 LOOT ABERTO:",
        loot.item.nome,
        loot.quantidade
    );
}

function rochaFecharLoot() {

    rochaLootAberto =
        null;

    rochaLootModal.style.display =
        "none";
}

function rochaPegarQuantidade(
    quantidade
) {

    const loot =
        rochaLootAberto;

    if (!loot) {
        return;
    }

    quantidade =
        Math.floor(
            Number(quantidade) || 1
        );

    quantidade =
        Math.max(
            1,
            Math.min(
                loot.quantidade,
                quantidade
            )
        );

    if (
        typeof window.adicionarItemRochaV2 !==
        "function"
    ) {

        console.error(
            "❌ adicionarItemRochaV2 não disponível."
        );

        return;
    }

    let adicionados = 0;

    for (
        let i = 0;
        i < quantidade;
        i++
    ) {

        const resultado =
            window.adicionarItemRochaV2(
                loot.id,
                1
            );

        if (
            resultado === false
        ) {
            break;
        }

        adicionados++;
    }

    if (
        adicionados <= 0
    ) {

        console.warn(
            "⚠️ Nenhum item foi adicionado."
        );

        return;
    }

    loot.quantidade -=
        adicionados;

    console.log(
        "✋ LOOT PEGADO:",
        loot.id,
        adicionados,
        "restante:",
        loot.quantidade
    );

    if (
        loot.quantidade <= 0
    ) {

        rochaRemoverLoot(
            loot
        );

        rochaFecharLoot();

    } else {

        rochaAtualizarMenuLoot();

    }

    if (
        typeof window.renderRochaInventarioV2 ===
        "function"
    ) {

        window.renderRochaInventarioV2();

    }
}




[
    spawnButton,
    openLootButton
].forEach(btn => {

    if (!btn) return;

    Object.assign(
        btn.style,
        {
            pointerEvents: "auto",
            padding: "12px 20px",
            borderRadius: "14px",
            border: "1px solid #55ff88",
            background: "rgba(5,15,8,.94)",
            color: "#7dff9b",
            fontWeight: "900",
            fontSize: "14px",
            boxShadow: "0 0 20px rgba(50,255,100,.25)"
        }
    );

});

Object.assign(
    nearbyLabel.style,
    {
        padding: "7px 12px",
        borderRadius: "10px",
        background: "rgba(0,0,0,.75)",
        color: "#fff",
        fontSize: "12px",
        fontWeight: "800"
    }
);


// ------------------------------------------------------------
// DESCOBRIR ITENS DISPONÍVEIS
// ------------------------------------------------------------

function rochaLootItensDisponiveis() {

    const itens =
        window.ROCHA_ITENS_V2 || {};

    return Object.keys(itens)
        .filter(id => itens[id]);
}


// ------------------------------------------------------------
// ESCOLHER ITEM ALEATÓRIO
// ------------------------------------------------------------

function rochaLootItemAleatorio() {

    const ids =
        rochaLootItensDisponiveis();

    if (!ids.length) {
        return null;
    }

    const id =
        ids[
            Math.floor(
                Math.random() * ids.length
            )
        ];

    return {
        id: id,
        item: window.ROCHA_ITENS_V2[id]
    };
}


// ------------------------------------------------------------
// CRIAR VISUAL
// ------------------------------------------------------------

function rochaCriarLootVisual(
    loot
) {

    const item =
        loot.item || {};

    const grupo =
        new THREE.Group();

    const corpo =
        new THREE.Mesh(
            new THREE.OctahedronGeometry(
                0.32,
                1
            ),
            new THREE.MeshStandardMaterial({
                color: 0x42ff75,
                emissive: 0x0b5c20,
                emissiveIntensity: 1.5,
                metalness: .55,
                roughness: .2
            })
        );

    corpo.castShadow = true;

    grupo.add(corpo);


    const aura =
        new THREE.Mesh(
            new THREE.SphereGeometry(
                0.5,
                16,
                16
            ),
            new THREE.MeshBasicMaterial({
                color: 0x45ff80,
                transparent: true,
                opacity: .12
            })
        );

    grupo.add(aura);


    grupo.position.set(
        playerGroup.position.x +
            (Math.random() - .5) * 4,

        .45,

        playerGroup.position.z +
            (Math.random() - .5) * 4
    );


    grupo.userData.rochaLoot =
        true;

    grupo.userData.lootId =
        loot.uid;


    scene.add(grupo);

    loot.mesh = grupo;

    loot.baseY = .45;
    loot.tempo = Math.random() * 10;

    return loot;
}


// ------------------------------------------------------------
// SPAWN LOOT
// ------------------------------------------------------------

function rochaSpawnLoot(
    itemId = null,
    quantidade = 1
) {

    let escolhido;

    if (itemId) {

        const item =
            (
                window.ROCHA_ITENS_V2 ||
                {}
            )[itemId];

        if (!item) {
            console.warn(
                "❌ Item não encontrado:",
                itemId
            );

            return null;
        }

        escolhido = {
            id: itemId,
            item: item
        };

    } else {

        escolhido =
            rochaLootItemAleatorio();

    }


    if (!escolhido) {

        console.warn(
            "❌ Nenhum item disponível para spawn."
        );

        return null;
    }


    const loot = {

        uid:
            "loot_test_" +
            Date.now() +
            "_" +
            window.ROCHA_LOOT_TEST.nextId++,

        id:
            escolhido.id,

        item:
            escolhido.item,

        quantidade:
            quantidade,

        mesh:
            null,

        baseY:
            .45,

        tempo:
            0

    };


    rochaCriarLootVisual(
        loot
    );


    window.ROCHA_LOOT_TEST.drops.push(
        loot
    );


    console.log(
        "📦 LOOT SPAWN:",
        loot.id,
        loot.item.nome,
        "x" + loot.quantidade
    );


    return loot;
}


// ------------------------------------------------------------
// REMOVER LOOT
// ------------------------------------------------------------

function rochaRemoverLoot(
    loot
) {

    if (!loot) {
        return;
    }


    if (loot.mesh) {

        scene.remove(
            loot.mesh
        );


        loot.mesh.traverse(
            obj => {

                if (
                    obj.geometry &&
                    obj.geometry.dispose
                ) {
                    obj.geometry.dispose();
                }

                if (
                    obj.material &&
                    obj.material.dispose
                ) {
                    obj.material.dispose();
                }

            }
        );
    }


    if (rochaLootAberto === loot) {
        rochaFecharLoot();
    }

    const index =
        window.ROCHA_LOOT_TEST.drops.indexOf(
            loot
        );


    if (index >= 0) {

        window.ROCHA_LOOT_TEST.drops.splice(
            index,
            1
        );
    }
}


// ------------------------------------------------------------
// LOOT MAIS PRÓXIMO
// ------------------------------------------------------------

function rochaLootMaisProximo() {

    let melhor = null;
    let distanciaMenor =
        ROCHA_LOOT_TEST_RANGE;


    window.ROCHA_LOOT_TEST.drops
        .forEach(loot => {

            if (
                !loot ||
                !loot.mesh
            ) {
                return;
            }


            const distancia =
                playerGroup.position.distanceTo(
                    loot.mesh.position
                );


            if (
                distancia <
                distanciaMenor
            ) {

                distanciaMenor =
                    distancia;

                melhor =
                    loot;
            }

        });


    return melhor;
}


// ------------------------------------------------------------
// PEGAR LOOT
// ------------------------------------------------------------

function rochaPegarLoot() {

    rochaAbrirLoot();

}


// ------------------------------------------------------------
// BOTÃO SPAWN
// ------------------------------------------------------------

spawnButton.addEventListener(
    "pointerdown",
    function(e) {

        e.preventDefault();
        e.stopPropagation();

        rochaSpawnLoot();

    }
);


// ------------------------------------------------------------
// BOTÃO PEGAR
// ------------------------------------------------------------

openLootButton.addEventListener(
    "pointerdown",
    function(e) {

        e.preventDefault();
        e.stopPropagation();

        rochaAbrirLoot();

    }
);



document.getElementById(
    "rochaLootTakeOne"
).addEventListener(
    "pointerdown",
    function(e) {

        e.preventDefault();
        e.stopPropagation();

        rochaPegarQuantidade(1);

    }
);

document.getElementById(
    "rochaLootTakeQuantity"
).addEventListener(
    "pointerdown",
    function(e) {

        e.preventDefault();
        e.stopPropagation();

        const input =
            document.getElementById(
                "rochaLootQuantity"
            );

        rochaPegarQuantidade(
            input.value
        );

    }
);

document.getElementById(
    "rochaLootMinus"
).addEventListener(
    "pointerdown",
    function(e) {

        e.preventDefault();
        e.stopPropagation();

        const input =
            document.getElementById(
                "rochaLootQuantity"
            );

        input.value =
            Math.max(
                1,
                Number(input.value || 1) - 1
            );

    }
);

document.getElementById(
    "rochaLootPlus"
).addEventListener(
    "pointerdown",
    function(e) {

        e.preventDefault();
        e.stopPropagation();

        const input =
            document.getElementById(
                "rochaLootQuantity"
            );

        const max =
            rochaLootAberto
                ? rochaLootAberto.quantidade
                : 1;

        input.value =
            Math.min(
                max,
                Number(input.value || 1) + 1
            );

    }
);

document.getElementById(
    "rochaLootClose"
).addEventListener(
    "pointerdown",
    function(e) {

        e.preventDefault();
        e.stopPropagation();

        rochaFecharLoot();

    }
);


// ------------------------------------------------------------
// ATUALIZAÇÃO
// ------------------------------------------------------------

function rochaAtualizarLootTeste() {

    const agora =
        performance.now() / 1000;


    const proximo =
        rochaLootMaisProximo();


    window.ROCHA_LOOT_TEST.drops
        .forEach(loot => {

            if (
                !loot.mesh
            ) {
                return;
            }


            loot.tempo += .016;


            loot.mesh.rotation.y += .025;


            loot.mesh.position.y =
                loot.baseY +
                Math.sin(
                    agora * 3 +
                    loot.uid.length
                ) * .08;


            const aura =
                loot.mesh.children[1];


            if (aura) {

                const escala =
                    1 +
                    Math.sin(
                        agora * 4
                    ) * .12;


                aura.scale.setScalar(
                    escala
                );
            }

        });


    if (proximo) {

        nearbyLabel.textContent =
            "📦 " +
            proximo.item.nome +
            " × " +
            proximo.quantidade;


        openLootButton.style.display =
            "block";

    } else {

        nearbyLabel.textContent =
            window.ROCHA_LOOT_TEST.drops.length
                ? "📦 LOOT NO MUNDO — APROXIME-SE"
                : "NENHUM LOOT PRÓXIMO";


        openLootButton.style.display =
            "none";
    }


    requestAnimationFrame(
        rochaAtualizarLootTeste
    );
}


window.ROCHA_LOOT_TEST.spawn =
    rochaSpawnLoot;

window.ROCHA_LOOT_TEST.pickup =
    rochaPegarLoot;


// ------------------------------------------------------------
// SPAWN INICIAL PARA TESTE
// ------------------------------------------------------------

setTimeout(
    function() {

        console.log(
            "🧪 CRIANDO LOOT INICIAL DE TESTE..."
        );

        rochaSpawnLoot();
        rochaSpawnLoot();
        rochaSpawnLoot();

    },
    1200
);


rochaAtualizarLootTeste();

console.log(
    "✅ ROCHA LOOT TEST SYSTEM ATIVO"
);


scene.add(playerGroup);

// ============================================================
// ROCHA SURVIVAL — SISTEMA DE ITENS DROPADOS NO MUNDO
// ============================================================

window.ROCHA_MUNDO = window.ROCHA_MUNDO || {};

const ROCHA_DROPS_KEY = "rochaDropsMundoV1";
const rochaDropsMundo = new Map();

window.ROCHA_MUNDO.drops = rochaDropsMundo;
window.ROCHA_MUNDO.scene = scene;
window.ROCHA_MUNDO.player = playerGroup;

function rochaSalvarDrops() {

    const dados = [];

    rochaDropsMundo.forEach((drop, uid) => {

        if (!drop || !drop.mesh) return;

        dados.push({
            uid: uid,
            id: drop.id,
            quantidade: drop.quantidade,
            x: drop.mesh.position.x,
            y: drop.mesh.position.y,
            z: drop.mesh.position.z
        });

    });

    try {
        localStorage.setItem(
            ROCHA_DROPS_KEY,
            JSON.stringify(dados)
        );
    } catch(e) {
        console.warn(
            "⚠️ Não foi possível salvar os drops:",
            e
        );
    }
}

function rochaCriarTexturaItem(texto) {

    const canvas = document.createElement("canvas");

    canvas.width = 256;
    canvas.height = 256;

    const ctx = canvas.getContext("2d");

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "rgba(8,15,12,.94)";

    ctx.beginPath();
    ctx.roundRect(
        20,
        20,
        216,
        216,
        48
    );
    ctx.fill();

    ctx.strokeStyle = "#63ff91";
    ctx.lineWidth = 7;

    ctx.beginPath();
    ctx.roundRect(
        20,
        20,
        216,
        216,
        48
    );
    ctx.stroke();

    ctx.font = "120px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(
        texto || "📦",
        128,
        132
    );

    const texture =
        new THREE.CanvasTexture(canvas);

    texture.needsUpdate = true;

    return texture;
}

function rochaCriarDropVisual(
    id,
    quantidade,
    x,
    y,
    z,
    uid
) {

    const itens =
        window.ROCHA_ITENS_V2 || {};

    const item =
        itens[id] || {};

    const grupo =
        new THREE.Group();

    grupo.position.set(
        x,
        y,
        z
    );

    const geometria =
        new THREE.BoxGeometry(
            0.48,
            0.48,
            0.48
        );

    const material =
        new THREE.MeshStandardMaterial({
            map: rochaCriarTexturaItem(
                item.icone || "📦"
            ),
            transparent: true,
            metalness: 0.45,
            roughness: 0.28,
            emissive: 0x103d20,
            emissiveIntensity: 0.8
        });

    const cubo =
        new THREE.Mesh(
            geometria,
            material
        );

    cubo.castShadow = true;
    cubo.receiveShadow = true;

    grupo.add(cubo);

    const anelGeometria =
        new THREE.RingGeometry(
            0.38,
            0.46,
            32
        );

    const anelMaterial =
        new THREE.MeshBasicMaterial({
            color: 0x4dff88,
            transparent: true,
            opacity: 0.72,
            side: THREE.DoubleSide
        });

    const anel =
        new THREE.Mesh(
            anelGeometria,
            anelMaterial
        );

    anel.rotation.x =
        -Math.PI / 2;

    anel.position.y =
        -0.22;

    grupo.add(anel);

    grupo.userData.rochaDrop = true;
    grupo.userData.uid = uid;
    grupo.userData.id = id;
    grupo.userData.quantidade = quantidade;

    scene.add(grupo);

    return {
        uid: uid,
        id: id,
        quantidade: quantidade,
        mesh: grupo,
        baseY: y,
        born: performance.now()
    };
}

window.ROCHA_MUNDO.criarDrop =
function(id, quantidade = 1) {

    if (!id) {
        console.warn(
            "❌ Drop sem ID."
        );
        return false;
    }

    quantidade =
        Math.max(
            1,
            Math.floor(
                Number(quantidade) || 1
            )
        );

    const px =
        playerGroup.position.x;

    const pz =
        playerGroup.position.z;

    const angulo =
        Math.random() *
        Math.PI *
        2;

    const distancia =
        1.15 +
        Math.random() * 0.45;

    const x =
        px +
        Math.cos(angulo) *
        distancia;

    const z =
        pz +
        Math.sin(angulo) *
        distancia;

    const uid =
        "drop_" +
        Date.now() +
        "_" +
        Math.random()
            .toString(36)
            .slice(2, 8);

    const drop =
        rochaCriarDropVisual(
            id,
            quantidade,
            x,
            0.42,
            z,
            uid
        );

    rochaDropsMundo.set(
        uid,
        drop
    );

    rochaSalvarDrops();

    console.log(
        "📦 DROP 3D CRIADO:",
        id,
        quantidade,
        drop.mesh.position
    );

    return true;
};

window.ROCHA_MUNDO.removerDrop =
function(uid) {

    const drop =
        rochaDropsMundo.get(uid);

    if (!drop) {
        return false;
    }

    if (drop.mesh) {

        scene.remove(
            drop.mesh
        );

        drop.mesh.traverse(
            obj => {

                if (
                    obj.geometry &&
                    typeof obj.geometry.dispose ===
                    "function"
                ) {
                    obj.geometry.dispose();
                }

                if (
                    obj.material &&
                    typeof obj.material.dispose ===
                    "function"
                ) {

                    if (
                        obj.material.map &&
                        typeof obj.material.map.dispose ===
                        "function"
                    ) {
                        obj.material.map.dispose();
                    }

                    obj.material.dispose();
                }

            }
        );
    }

    rochaDropsMundo.delete(
        uid
    );

    rochaSalvarDrops();

    return true;
};

function rochaCarregarDrops() {

    let lista = [];

    try {

        lista =
            JSON.parse(
                localStorage.getItem(
                    ROCHA_DROPS_KEY
                ) || "[]"
            );

    } catch(e) {

        console.warn(
            "⚠️ Drops salvos inválidos."
        );

        return;
    }

    if (!Array.isArray(lista)) {
        return;
    }

    lista.forEach(dados => {

        if (
            !dados ||
            !dados.id ||
            !dados.uid
        ) {
            return;
        }

        const drop =
            rochaCriarDropVisual(
                dados.id,
                Number(dados.quantidade) || 1,
                Number(dados.x) || 0,
                Number(dados.y) || 0.42,
                Number(dados.z) || 0,
                dados.uid
            );

        rochaDropsMundo.set(
            dados.uid,
            drop
        );

    });

    console.log(
        "📦 DROPS RESTAURADOS:",
        rochaDropsMundo.size
    );
}

window.ROCHA_MUNDO.carregarDrops =
    rochaCarregarDrops;


// ============================================================
// BOTÃO PEGAR
// ============================================================

const rochaPickupBtn =
    document.createElement("button");

rochaPickupBtn.id =
    "rochaPickupButton";

rochaPickupBtn.type =
    "button";

rochaPickupBtn.innerHTML =
    "✋ PEGAR";

Object.assign(
    rochaPickupBtn.style,
    {
        position: "fixed",
        left: "50%",
        bottom: "118px",
        transform: "translateX(-50%)",
        zIndex: "99999",
        display: "none",
        padding: "14px 28px",
        border: "1px solid rgba(99,255,145,.85)",
        borderRadius: "16px",
        background: "rgba(5,18,11,.94)",
        color: "#7dff9c",
        fontWeight: "900",
        fontSize: "16px",
        letterSpacing: "1px",
        boxShadow: "0 0 24px rgba(60,255,120,.35)",
        backdropFilter: "blur(12px)",
        cursor: "pointer"
    }
);

document.body.appendChild(
    rochaPickupBtn
);

let rochaDropMaisProximo = null;

function rochaEncontrarDropProximo() {

    const raioMaximo = 2.25;

    let melhor = null;
    let menor = raioMaximo;

    rochaDropsMundo.forEach(drop => {

        if (
            !drop ||
            !drop.mesh
        ) {
            return;
        }

        const distancia =
            playerGroup.position.distanceTo(
                drop.mesh.position
            );

        if (
            distancia <= menor
        ) {

            menor =
                distancia;

            melhor =
                drop;
        }

    });

    return melhor;
}

function rochaAtualizarPickup() {

    const drop =
        rochaEncontrarDropProximo();

    rochaDropMaisProximo =
        drop;

    if (!drop) {

        rochaPickupBtn.style.display =
            "none";

        return;
    }

    const item =
        (
            window.ROCHA_ITENS_V2 &&
            window.ROCHA_ITENS_V2[
                drop.id
            ]
        ) || {};

    rochaPickupBtn.innerHTML =
        "✋ PEGAR " +
        (item.icone || "📦") +
        " " +
        (item.nome || drop.id) +
        (
            drop.quantidade > 1
                ? " × " + drop.quantidade
                : ""
        );

    rochaPickupBtn.style.display =
        "block";
}

rochaPickupBtn.addEventListener(
    "pointerdown",
    function(e) {

        e.preventDefault();
        e.stopPropagation();

        const drop =
            rochaDropMaisProximo;

        if (!drop) {
            return;
        }

        const id =
            drop.id;

        const quantidade =
            drop.quantidade;

        if (
            typeof window.adicionarItemRochaV2 !==
            "function"
        ) {

            console.error(
                "❌ API de adicionar item não encontrada."
            );

            return;
        }

        let adicionados = 0;

        for (
            let i = 0;
            i < quantidade;
            i++
        ) {

            const ok =
                window.adicionarItemRochaV2(
                    id,
                    1
                );

            if (ok !== false) {
                adicionados++;
            }

        }

        if (
            adicionados <= 0
        ) {
            return;
        }

        window.ROCHA_MUNDO.removerDrop(
            drop.uid
        );

        rochaDropMaisProximo =
            null;

        rochaPickupBtn.style.display =
            "none";

        if (
            typeof window.renderRochaInventarioV2 ===
            "function"
        ) {
            window.renderRochaInventarioV2();
        }

        if (
            typeof window.atualizarHUDSobrevivencia ===
            "function"
        ) {
            window.atualizarHUDSobrevivencia();
        }

        console.log(
            "✋ ITEM PEGADO:",
            id,
            adicionados
        );
    }
);


// ============================================================
// ANIMAÇÃO DOS DROPS
// ============================================================

function rochaAnimarDrops() {

    const agora =
        performance.now();

    rochaDropsMundo.forEach(drop => {

        if (
            !drop ||
            !drop.mesh
        ) {
            return;
        }

        const tempo =
            (
                agora -
                drop.born
            ) / 1000;

        drop.mesh.rotation.y =
            tempo * 1.6;

        drop.mesh.position.y =
            drop.baseY +
            Math.sin(
                tempo * 3
            ) * 0.08;

        const anel =
            drop.mesh.children[1];

        if (anel) {

            anel.scale.setScalar(
                1 +
                Math.sin(
                    tempo * 4
                ) * 0.08
            );
        }

    });

    rochaAtualizarPickup();

    requestAnimationFrame(
        rochaAnimarDrops
    );
}

window.ROCHA_MUNDO.iniciar =
function() {

    if (
        window.__ROCHA_DROPS_INICIADOS
    ) {
        return;
    }

    window.__ROCHA_DROPS_INICIADOS =
        true;

    rochaCarregarDrops();

    rochaAnimarDrops();
};

window.ROCHA_MUNDO.iniciar();



// SOBREVIVENTE REAL
gltfLoader.load(
    "./assets/Apocalyptic_survivor.glb",

    function(gltf) {

        const survivor = gltf.scene;

        survivor.scale.set(
            0.01,
            0.01,
            0.01
        );

        survivor.position.set(
            0,
            0,
            0
        );

        survivor.traverse(function(obj) {

            if (obj.isMesh) {
                obj.castShadow = true;
                obj.receiveShadow = true;
            }

        });

        playerGroup.add(survivor);

        body.visible = false;
        head.visible = false;

        document.getElementById("status").textContent =
            "SOBREVIVENTE REAL ONLINE";

    },

    undefined,

    function(error) {

        console.error("ERRO GLB:", error);

        document.getElementById("status").textContent =
            "ERRO AO CARREGAR SOBREVIVENTE";

    }
);




// ZUMBI

// =========================================================
// SISTEMA DE COMBATE
// =========================================================

let vidaJogador = 100;
let fomeJogador = 100;
let sedeJogador = 100;
let energiaJogador = 100;

let vidaZumbi = 100;

let ultimoAtaqueJogador = 0;
let ultimoAtaqueZumbi = 0;

const danoJogador = 25;
const danoZumbi = 10;

const intervaloJogador = 700;
const intervaloZumbi = 1200;

let jogadorMorto = false;
let zumbiMorto = false;

// ============================================================
// ROCHA SURVIVAL — ÁUDIO DINÂMICO DO ZUMBI
// ============================================================
// O volume depende da distância entre o zumbi e o jogador.
// Perto  = mais alto
// Longe  = mais baixo
// Morto  = para imediatamente
// ============================================================

const zombieAudio = new Audio(
    "assets/audio/zombie_sound.m4a"
);

zombieAudio.loop = true;
zombieAudio.preload = "auto";
zombieAudio.volume = 0;

let zombieAudioAtivo = false;
let zombieAudioLiberado = false;

function liberarAudioZombie() {

    if (zombieAudioLiberado) {
        return;
    }

    zombieAudioLiberado = true;

    // O navegador mobile pode exigir uma interação
    // do usuário antes de permitir áudio.
    zombieAudio.play()
        .then(() => {

            zombieAudio.pause();
            zombieAudio.currentTime = 0;
            zombieAudio.volume = 0;

        })
        .catch(() => {

            zombieAudioLiberado = false;

        });
}

function atualizarAudioZombie(distancia) {

    if (
        zumbiMorto ||
        jogadorMorto ||
        typeof zombieGroup === "undefined" ||
        !zombieGroup.visible
    ) {
        pararAudioZombie();
        return;
    }

    const distanciaMaxima = 12;
    const distanciaVolumeMaximo = 1.2;

    // Fora do raio de percepção sonora
    if (distancia >= distanciaMaxima) {

        pararAudioZombie();
        return;
    }

    // 0 = longe
    // 1 = perto
    let proximidade =
        1 -
        (
            (distancia - distanciaVolumeMaximo) /
            (distanciaMaxima - distanciaVolumeMaximo)
        );

    proximidade = Math.max(
        0,
        Math.min(1, proximidade)
    );

    // Curva suave para o volume.
    // O som cresce mais rapidamente quando o zumbi
    // realmente começa a ficar próximo.
    const volume =
        Math.pow(proximidade, 1.7) * 0.85;

    zombieAudio.volume = Math.max(
        0,
        Math.min(0.85, volume)
    );

    // Tenta iniciar somente quando realmente necessário.
    if (!zombieAudioAtivo) {

        zombieAudio.play()
            .then(() => {

                zombieAudioAtivo = true;

            })
            .catch(() => {

                // Se o navegador bloquear neste momento,
                // a próxima interação tentará novamente.

                zombieAudioAtivo = false;

            });
    }
}

function pararAudioZombie() {

    if (
        !zombieAudioAtivo &&
        zombieAudio.volume === 0
    ) {
        return;
    }

    zombieAudio.volume = 0;

    zombieAudio.pause();

    try {
        zombieAudio.currentTime = 0;
    } catch (erro) {
        // Ignora caso o áudio ainda não tenha carregado.
    }

    zombieAudioAtivo = false;
}

// Libera o áudio após a primeira interação do jogador.
// Necessário principalmente em navegadores Android.
document.addEventListener(
    "pointerdown",
    liberarAudioZombie,
    {
        once: true,
        passive: true
    }
);

document.addEventListener(
    "touchstart",
    liberarAudioZombie,
    {
        once: true,
        passive: true
    }
);


const zombieGroup = new THREE.Group();

/* ============================================================
   ROCHA ZUMBI — SPRITE SHEET
   O zombieGroup original continua sendo usado pela IA/combate.
   Somente o visual é substituído.
   ============================================================ */

const zombieSpriteSystem = {

    sprite: null,
    texture: null,

    animacao: "idle",
    frame: 0,
    acumulado: 0,

    carregando: false,

    configuracoes: {

        idle: {
            arquivo: "assets/zombies/Zombie - Idle Battle - Small.png",
            colunas: 21,
            linhas: 13,
            frames: 21,
            fps: 10
        },

        walk: {
            arquivo: "assets/zombies/Zombie - Walk - Small.png",
            colunas: 21,
            linhas: 10,
            frames: 21,
            fps: 12
        },

        attack: {
            arquivo: "assets/zombies/Zombie - Attack 1 - Small.png",
            colunas: 10,
            linhas: 10,
            frames: 10,
            fps: 14
        },

        hurt: {
            arquivo: "assets/zombies/Zombie - Hurt - Small.png",
            colunas: 5,
            linhas: 5,
            frames: 5,
            fps: 12
        },

        death: {
            arquivo: "assets/zombies/Zombie - Death - Small.png",
            colunas: 21,
            linhas: 9,
            frames: 21,
            fps: 12
        },

        intimidation: {
            arquivo: "assets/zombies/Zombie - Intimidation - Small.png",
            colunas: 10,
            linhas: 13,
            frames: 10,
            fps: 10
        }
    },

    inicializar() {

        const config = this.configuracoes.idle;

        const imagem = new Image();

        imagem.onload = () => {

            this.criarSprite(imagem);

            this.trocar("idle", true);

            console.log(
                "🧟 ROCHA ZUMBI SPRITES: ATIVO"
            );
        };

        imagem.onerror = () => {

            console.error(
                "❌ ERRO AO CARREGAR SPRITE DO ZUMBI:",
                config.arquivo
            );
        };

        imagem.src = config.arquivo;
    },

    criarSprite(imagem) {

        const canvas = document.createElement("canvas");

        canvas.width =
            Math.floor(
                imagem.width /
                this.configuracoes.idle.colunas
            );

        canvas.height =
            Math.floor(
                imagem.height /
                this.configuracoes.idle.linhas
            );

        const textura =
            new THREE.CanvasTexture(canvas);

        textura.needsUpdate = true;

        this.texture = textura;

        const material =
            new THREE.SpriteMaterial({
                map: textura,
                transparent: true,
                depthWrite: false,
                depthTest: true
            });

        this.sprite =
            new THREE.Sprite(material);

        /*
         * Tamanho do zumbi no mundo.
         */
        this.sprite.scale.set(
            2.7,
            2.7,
            1
        );

        this.sprite.position.y = 1.35;

        /*
         * Retira somente os objetos geométricos antigos.
         */
        while (zombieGroup.children.length > 0) {
            zombieGroup.remove(
                zombieGroup.children[0]
            );
        }

        zombieGroup.add(this.sprite);
    },

    trocar(nome, forcar = false) {

        if (!this.sprite || !this.texture) {
            return;
        }

        if (
            this.animacao === nome &&
            !forcar
        ) {
            return;
        }

        const config =
            this.configuracoes[nome];

        if (!config) {
            return;
        }

        this.animacao = nome;
        this.frame = 0;
        this.acumulado = 0;
        this.carregando = true;

        const imagem = new Image();

        imagem.onload = () => {

            this.configurarFrame(
                imagem,
                config,
                0
            );

            this.carregando = false;
        };

        imagem.onerror = () => {

            this.carregando = false;

            console.error(
                "❌ Falha ao carregar:",
                config.arquivo
            );
        };

        imagem.src = config.arquivo;
    },

    configurarFrame(
        imagem,
        config,
        frame
    ) {

        if (!this.texture) {
            return;
        }

        const largura =
            Math.floor(
                imagem.width /
                config.colunas
            );

        const altura =
            Math.floor(
                imagem.height /
                config.linhas
            );

        /*
         * As folhas analisadas possuem várias linhas.
         *
         * Neste primeiro estágio usamos a primeira linha,
         * que contém uma sequência horizontal de frames.
         */
        const coluna =
            frame % config.colunas;

        const linha = 0;

        const canvas =
            document.createElement("canvas");

        canvas.width = largura;
        canvas.height = altura;

        const ctx =
            canvas.getContext("2d");

        ctx.clearRect(
            0,
            0,
            largura,
            altura
        );

        ctx.drawImage(
            imagem,

            coluna * largura,
            linha * altura,

            largura,
            altura,

            0,
            0,

            largura,
            altura
        );

        this.texture.image = canvas;

        this.texture.needsUpdate = true;

        /*
         * Mantém o zumbi proporcional.
         */
        const proporcao =
            largura / altura;

        const alturaMundo = 2.7;

        this.sprite.scale.set(
            alturaMundo * proporcao,
            alturaMundo,
            1
        );
    },

    atualizar(delta) {

        if (
            !this.sprite ||
            !this.texture ||
            this.carregando
        ) {
            return;
        }

        const config =
            this.configuracoes[
                this.animacao
            ];

        if (!config) {
            return;
        }

        this.acumulado += delta;

        const intervalo =
            1 / config.fps;

        if (
            this.acumulado <
            intervalo
        ) {
            return;
        }

        this.acumulado = 0;

        this.frame++;

        /*
         * Attack / Hurt / Death
         */
        if (
            this.frame >=
            config.frames
        ) {

            if (
                this.animacao === "attack" ||
                this.animacao === "hurt"
            ) {

                this.trocar(
                    "idle",
                    true
                );

                return;
            }

            if (
                this.animacao === "death"
            ) {

                this.frame =
                    config.frames - 1;

            } else {

                this.frame = 0;
            }
        }

        /*
         * A imagem atual precisa ser recarregada
         * somente quando a animação muda.
         *
         * Aqui usamos a imagem armazenada pelo
         * elemento interno para evitar novas requisições.
         */
        if (this._imagemAtual) {

            this.configurarFrame(
                this._imagemAtual,
                config,
                this.frame
            );
        }
    },

    ataque() {

        this.trocar(
            "attack",
            true
        );
    },

    dano() {

        if (
            this.animacao !== "death"
        ) {

            this.trocar(
                "hurt",
                true
            );
        }
    },

    morte() {

        this.trocar(
            "death",
            true
        );
    },

    andar() {

        if (
            this.animacao !== "attack" &&
            this.animacao !== "hurt" &&
            this.animacao !== "death"
        ) {

            this.trocar(
                "walk"
            );
        }
    },

    parado() {

        if (
            this.animacao !== "attack" &&
            this.animacao !== "hurt" &&
            this.animacao !== "death"
        ) {

            this.trocar(
                "idle"
            );
        }
    }
};

/*
 * Corrige o carregamento para guardar a imagem
 * atualmente usada pela animação.
 */
const _trocarZombieSprite =
    zombieSpriteSystem.trocar.bind(
        zombieSpriteSystem
    );

zombieSpriteSystem.trocar =
function(nome, forcar = false) {

    if (!this.sprite || !this.texture) {
        return;
    }

    if (
        this.animacao === nome &&
        !forcar
    ) {
        return;
    }

    const config =
        this.configuracoes[nome];

    if (!config) {
        return;
    }

    this.animacao = nome;
    this.frame = 0;
    this.acumulado = 0;
    this.carregando = true;

    const imagem = new Image();

    imagem.onload = () => {

        this._imagemAtual = imagem;

        this.configurarFrame(
            imagem,
            config,
            0
        );

        this.carregando = false;
    };

    imagem.onerror = () => {

        this.carregando = false;

        console.error(
            "❌ Falha no sprite:",
            config.arquivo
        );
    };

    imagem.src = config.arquivo;
};

/* Inicializa */
zombieSpriteSystem.inicializar();

/* Posição original do zumbi */
zombieGroup.position.set(
    5,
    0,
    -5
);

scene.add(zombieGroup);



// JOYSTICK
const joystick =
    document.getElementById("joystick");

const stick =
    document.getElementById("stick");

let joystickActive = false;
let joyX = 0;
let joyY = 0;

function updateJoystick(x, y) {

    const rect =
        joystick.getBoundingClientRect();

    const cx =
        rect.left + rect.width / 2;

    const cy =
        rect.top + rect.height / 2;

    let dx = x - cx;
    let dy = y - cy;

    const max = 45;

    const distance =
        Math.sqrt(dx * dx + dy * dy);

    if (distance > max) {

        dx = dx / distance * max;
        dy = dy / distance * max;

    }

    joyX = dx / max;
    joyY = dy / max;

    stick.style.transform =
        `translate(${dx}px, ${dy}px)`;
}

function resetJoystick() {

    joystickActive = false;

    joyX = 0;
    joyY = 0;

    stick.style.transform =
        "translate(0,0)";
}

joystick.addEventListener(
    "pointerdown",
    e => {

        joystickActive = true;

        joystick.setPointerCapture(e.pointerId);

        updateJoystick(
            e.clientX,
            e.clientY
        );

    }
);

joystick.addEventListener(
    "pointermove",
    e => {

        if (!joystickActive) return;

        updateJoystick(
            e.clientX,
            e.clientY
        );

    }
);

joystick.addEventListener(
    "pointerup",
    resetJoystick
);

joystick.addEventListener(
    "pointercancel",
    resetJoystick
);



// =========================================================
// ATAQUE DO JOGADOR
// =========================================================

function atacar() {

    if (jogadorMorto || zumbiMorto) {
        return;
    }

    const agora = performance.now();

    if (
        agora - ultimoAtaqueJogador <
        intervaloJogador
    ) {
        return;
    }

    ultimoAtaqueJogador = agora;

    // ========================================================
    // ARMA EQUIPADA V2
    // ========================================================

    let arma = null;

    if (
        typeof armaEquipadaRochaV2 ===
        "function"
    ) {
        arma = armaEquipadaRochaV2();
    }

    // ========================================================
    // DISTÂNCIA
    // ========================================================

    const distancia =
        zombieGroup.position.distanceTo(
            playerGroup.position
        );

    // ========================================================
    // ALCANCE DA ARMA
    // ========================================================

    let alcance = 2.5;

    if (arma && arma.alcance) {
        alcance = Number(arma.alcance);
    }

    if (distancia > alcance) {

        console.log(
            "⚠️ Zumbi fora do alcance."
        );

        const status =
            document.getElementById("status");

        if (status) {
            status.textContent =
                "⚠️ ZUMBI FORA DO ALCANCE";
        }

        return;
    }

    // ========================================================
    // SEM ARMA
    // ========================================================

    if (!arma) {

        const dano = 8;

        vidaZumbi -= dano;

        if (vidaZumbi < 0) {
            vidaZumbi = 0;
        }

        console.log(
            "👊 ATAQUE DESARMADO:",
            dano
        );

        atualizarResultadoAtaque(
            "👊",
            "MÃOS",
            dano,
            null
        );

        aplicarImpactoZumbi();

        verificarMorteZumbi();

        return;
    }

    // ========================================================
    // DANO
    // ========================================================

    const dano =
        Number(arma.dano) || 10;

    // ========================================================
    // ARMA DE FOGO
    // ========================================================

    if (arma.municao) {

        // ----------------------------------------------------
        // SEM PROJÉTIL NO CARREGADOR
        // ----------------------------------------------------

        if (
            typeof rochaArmaCarregada ===
            "undefined"
        ) {
            rochaArmaCarregada = 0;
        }

        if (rochaArmaCarregada <= 0) {

            console.log(
                "🔄 Carregador vazio."
            );

            const recarregou =
                typeof recarregarArmaRochaV2 ===
                "function"
                    ? recarregarArmaRochaV2()
                    : false;

            if (
                !recarregou ||
                rochaArmaCarregada <= 0
            ) {

                console.log(
                    "❌ SEM MUNIÇÃO:",
                    arma.nome
                );

                const status =
                    document.getElementById(
                        "status"
                    );

                if (status) {
                    status.textContent =
                        "❌ SEM MUNIÇÃO — " +
                        arma.nome;
                }

                atualizarResultadoAtaque(
                    "⚠️",
                    arma.nome,
                    0,
                    0
                );

                return;
            }
        }

        // ----------------------------------------------------
        // DISPARO
        // ----------------------------------------------------

        rochaArmaCarregada--;

        vidaZumbi -= dano;

        if (vidaZumbi < 0) {
            vidaZumbi = 0;
        }

        console.log(
            "🔫 DISPARO:",
            arma.nome,
            "Dano:",
            dano,
            "Restante:",
            rochaArmaCarregada
        );

        atualizarResultadoAtaque(
            arma.icone || "🔫",
            arma.nome,
            dano,
            rochaArmaCarregada
        );

        aplicarImpactoZumbi();

        verificarMorteZumbi();

        return;
    }

    // ========================================================
    // ARMA CORPO A CORPO
    // ========================================================

    vidaZumbi -= dano;

    if (vidaZumbi < 0) {
        vidaZumbi = 0;
    }

    console.log(
        "⚔️ ATAQUE CORPO A CORPO:",
        arma.nome,
        "Dano:",
        dano
    );

    atualizarResultadoAtaque(
        arma.icone || "⚔️",
        arma.nome,
        dano,
        null
    );

    aplicarImpactoZumbi();

    verificarMorteZumbi();
}


// ============================================================
// RESULTADO VISUAL DO ATAQUE
// ============================================================

function atualizarResultadoAtaque(
    icone,
    nome,
    dano,
    municao
) {

    const vida =
        document.getElementById(
            "vidaZumbi"
        );

    if (vida) {
        vida.textContent =
            vidaZumbi;
    }

    const status =
        document.getElementById(
            "status"
        );

    if (!status) {
        return;
    }

    if (municao !== null) {

        status.textContent =
            icone +
            " " +
            nome +
            " • -" +
            dano +
            " HP • 🔫 " +
            municao;

    } else {

        status.textContent =
            icone +
            " " +
            nome +
            " • -" +
            dano +
            " HP";
    }
}


// ============================================================
// IMPACTO DO ZUMBI
// ============================================================

function aplicarImpactoZumbi() {

    if (
        typeof zombieSpriteSystem !== "undefined"
    ) {
        zombieSpriteSystem.dano();
    }


    zombieGroup.scale.set(
        1.25,
        1.25,
        1.25
    );

    setTimeout(() => {

        if (!zumbiMorto) {

            zombieGroup.scale.set(
                1,
                1,
                1
            );

        }

    }, 120);
}


// ============================================================
// MORTE DO ZUMBI
// ============================================================

function verificarMorteZumbi() {

    if (vidaZumbi <= 0) {

        // Para imediatamente o som quando o zumbi morre.
        pararAudioZombie();

        vidaZumbi = 0;

        zumbiMorto = true;

        // Para imediatamente o som quando o zumbi morre
        pararAudioZombie();
        if (
            typeof zombieSpriteSystem !== "undefined"
        ) {
            zombieSpriteSystem.morte();
        }


        scene.remove(
            zombieGroup
        );

        const vida =
            document.getElementById(
                "vidaZumbi"
            );

        if (vida) {
            vida.textContent =
                "MORTO";
        }

        const status =
            document.getElementById(
                "status"
            );

        if (status) {
            status.textContent =
                "💀 ZUMBI ELIMINADO";
        }

        console.log(
            "💀 ZUMBI ELIMINADO"
        );
    }
}

document.getElementById(
    "attackButton"
).addEventListener(
    "pointerdown",
    atacar
);


// LOOP

// ============================================================
// ROCHA — VIDA DO ZUMBI SOBRE O PERSONAGEM
// ============================================================

function atualizarVidaZumbiSobrePersonagem() {

    const etiqueta = document.getElementById("zombieWorldHealth");

    if (!etiqueta || typeof camera === "undefined" ||
        typeof zombieGroup === "undefined") {
        return;
    }

    if (zumbiMorto || !zombieGroup.visible) {
        etiqueta.style.display = "none";
        return;
    }

    const posicao = zombieGroup.position.clone();

    // Coloca a etiqueta acima da cabeça do zumbi
    posicao.y += 2.7;

    posicao.project(camera);

    const x = (posicao.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-posicao.y * 0.5 + 0.5) * window.innerHeight;

    // Se estiver atrás da câmera, esconde
    if (posicao.z > 1) {
        etiqueta.style.display = "none";
        return;
    }

    etiqueta.style.display = "block";
    etiqueta.style.left = x + "px";
    etiqueta.style.top = y + "px";

    const percentual = Math.max(
        0,
        Math.min(100, Math.round(vidaZumbi))
    );

    const valor = etiqueta.querySelector(".zombiePercent");

    if (valor) {
        valor.textContent = percentual + "% da vida";
    }
}


function animate() {

    if (
        typeof zombieSpriteSystem !== "undefined" &&
        typeof clock !== "undefined"
    ) {
        zombieSpriteSystem.atualizar(
            clock.getDelta()
        );
    }

    atualizarVidaZumbiSobrePersonagem();


    requestAnimationFrame(animate);

    if (joystickActive) {

        const velocidade = 0.09;

        playerGroup.position.x +=
            joyX * velocidade;

        playerGroup.position.z +=
            joyY * velocidade;

        // Faz o sobrevivente olhar para a direção do movimento
        if (Math.abs(joyX) > 0.05 || Math.abs(joyY) > 0.05) {

            const angulo =
                Math.atan2(joyX, joyY);

            playerGroup.rotation.y =
                angulo;

        }

    }

    const target =
        new THREE.Vector3(
            playerGroup.position.x,
            1,
            playerGroup.position.z
        );

    const desiredCamera =
        new THREE.Vector3(
            playerGroup.position.x,
            playerGroup.position.y + 4,
            playerGroup.position.z + 7
        );

    camera.position.lerp(
        desiredCamera,
        0.08
    );

    camera.lookAt(target);

    // =====================================================
    // IA + COMBATE DO ZUMBI
    // =====================================================

    if (!jogadorMorto && !zumbiMorto) {

        const distanciaZumbi =
            zombieGroup.position.distanceTo(
                playerGroup.position
            );

        // =====================================================
        // ÁUDIO DINÂMICO DO ZUMBI
        // Quanto mais perto, mais alto.
        // Quanto mais longe, mais baixo.
        // =====================================================
        atualizarAudioZombie(distanciaZumbi);

        const alcancePerseguicao = 12;
        const distanciaAtaque = 0.9;
        const velocidadeZumbi = 0.035;

        // PERSEGUIÇÃO
        if (
            distanciaZumbi < alcancePerseguicao &&
            distanciaZumbi > distanciaAtaque
        ) {

            if (
                typeof zombieSpriteSystem !== "undefined"
            ) {
                zombieSpriteSystem.andar();
            }


            const direcaoZumbi =
                playerGroup.position
                    .clone()
                    .sub(zombieGroup.position)
                    .normalize();

            direcaoZumbi.y = 0;

            zombieGroup.position.x +=
                direcaoZumbi.x * velocidadeZumbi;

            zombieGroup.position.z +=
                direcaoZumbi.z * velocidadeZumbi;
        }

        // OLHAR PARA O PLAYER
        zombieGroup.lookAt(
            playerGroup.position
        );

        // ATAQUE
        if (
            distanciaZumbi <= distanciaAtaque
        ) {

            const agora =
                performance.now();

            if (
                agora - ultimoAtaqueZumbi >=
                intervaloZumbi
            ) {

                ultimoAtaqueZumbi = agora;
                if (
                    typeof zombieSpriteSystem !== "undefined"
                ) {
                    zombieSpriteSystem.ataque();
                }


                vidaJogador -= danoZumbi;

                if (vidaJogador < 0)
                    vidaJogador = 0;

                document.getElementById(
                    "vidaJogador"
                ).textContent =
                    vidaJogador;

                // efeito de dano
                playerGroup.position.x +=
                    (Math.random() - 0.5) * 0.15;

                if (vidaJogador <= 0) {

                    jogadorMorto = true;

                    document.getElementById(
                        "deathScreen"
                    ).style.display =
                        "flex";
                }
            }
        }
    }

    renderer.render(
        scene,
        camera
    );
}

document.getElementById("status").textContent =
    "MUNDO 3D ONLINE";

animate();


addEventListener(
    "resize",
    () => {

        camera.aspect =
            innerWidth / innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            innerWidth,
            innerHeight
        );

    }
);



// =========================================================
// ROCHA SURVIVAL — CONTROLES DA HUD
// =========================================================

const runButton = document.getElementById("runButton");

if (runButton) {

    runButton.addEventListener("pointerdown", function(e) {

        e.preventDefault();

        if (typeof correrAtivo !== "undefined") {
            correrAtivo = true;
        }

    });

    runButton.addEventListener("pointerup", function() {

        if (typeof correrAtivo !== "undefined") {
            correrAtivo = false;
        }

    });

    runButton.addEventListener("pointercancel", function() {

        if (typeof correrAtivo !== "undefined") {
            correrAtivo = false;
        }

    });

    runButton.addEventListener("pointerleave", function() {

        if (typeof correrAtivo !== "undefined") {
            correrAtivo = false;
        }

    });
}


// =========================================================
// MENU
// =========================================================

const gameMenu =
    document.getElementById("gameMenu");

const menuButton =
    document.getElementById("menuButton");

const closeMenuButton =
    document.getElementById("closeMenuButton");

if (menuButton && gameMenu) {

    menuButton.addEventListener(
        "pointerdown",
        function(e) {

            e.preventDefault();

            gameMenu.style.display = "flex";

        }
    );

}

if (closeMenuButton && gameMenu) {

    closeMenuButton.addEventListener(
        "pointerdown",
        function(e) {

            e.preventDefault();

            gameMenu.style.display = "none";

        }
    );

}


// =========================================================
// ATUALIZAÇÃO VISUAL DAS STATS
// =========================================================

function atualizarHUDSobrevivencia() {

    const vida =
        Math.max(
            0,
            Math.min(100, vidaJogador)
        );

    const fome =
        Math.max(
            0,
            Math.min(100, fomeJogador)
        );

    const sede =
        Math.max(
            0,
            Math.min(100, sedeJogador)
        );

    const energia =
        Math.max(
            0,
            Math.min(100, energiaJogador)
        );

    const vidaValor =
        document.getElementById("vidaJogador");

    const fomeValor =
        document.getElementById("fomeValor");

    const sedeValor =
        document.getElementById("sedeValor");

    const energiaValor =
        document.getElementById("energiaValor");

    if (vidaValor)
        vidaValor.textContent = Math.round(vida);

    if (fomeValor)
        fomeValor.textContent = Math.round(fome);

    if (sedeValor)
        sedeValor.textContent = Math.round(sede);

    if (energiaValor)
        energiaValor.textContent = Math.round(energia);

    const vidaBar =
        document.getElementById("vidaBar");

    const fomeBar =
        document.getElementById("fomeBar");

    const sedeBar =
        document.getElementById("sedeBar");

    const energiaBar =
        document.getElementById("energiaBar");

    if (vidaBar)
        vidaBar.style.width = vida + "%";

    if (fomeBar)
        fomeBar.style.width = fome + "%";

    if (sedeBar)
        sedeBar.style.width = sede + "%";

    if (energiaBar)
        energiaBar.style.width = energia + "%";
}

atualizarHUDSobrevivencia();



// ============================================================
// ROCHA SURVIVAL — PAINÉIS FUNCIONAIS JS
// ============================================================

const survivalPanel =
    document.getElementById("survivalPanel");

const survivalPanelTitle =
    document.getElementById("survivalPanelTitle");

const survivalPanelContent =
    document.getElementById("survivalPanelContent");

const survivalPanelClose =
    document.getElementById("survivalPanelClose");

function fecharPainelSurvival() {

    if (survivalPanel) {
        survivalPanel.style.display = "none";
    }

}

function abrirPainelSurvival(titulo, conteudo) {

    if (!survivalPanel ||
        !survivalPanelTitle ||
        !survivalPanelContent) {
        return;
    }

    survivalPanelTitle.textContent = titulo;
    survivalPanelContent.innerHTML = conteudo;
    survivalPanel.style.display = "flex";
}


// ============================================================
// INVENTÁRIO
// ============================================================




// ============================================================
// PERSONAGEM
// ============================================================

function abrirPersonagem() {

    const vida =
        typeof vidaJogador !== "undefined"
            ? Math.round(vidaJogador)
            : 100;

    const fome =
        typeof fomeJogador !== "undefined"
            ? Math.round(fomeJogador)
            : 100;

    const sede =
        typeof sedeJogador !== "undefined"
            ? Math.round(sedeJogador)
            : 100;

    const energia =
        typeof energiaJogador !== "undefined"
            ? Math.round(energiaJogador)
            : 100;

    abrirPainelSurvival(
        "👤 PERSONAGEM",
        `
        <div class="panelItem">
            <span>❤️ Vida</span>
            <span class="panelValue">${vida}%</span>
        </div>

        <div class="panelItem">
            <span>🍖 Fome</span>
            <span class="panelValue">${fome}%</span>
        </div>

        <div class="panelItem">
            <span>💧 Sede</span>
            <span class="panelValue">${sede}%</span>
        </div>

        <div class="panelItem">
            <span>⚡ Energia</span>
            <span class="panelValue">${energia}%</span>
        </div>
        `
    );

}


// ============================================================
// CONFIGURAÇÕES
// ============================================================

function abrirConfiguracoes() {

    abrirPainelSurvival(
        "⚙️ CONFIGURAÇÕES",
        `
        <div class="panelItem">
            <span>🔊 Som</span>
            <span class="panelValue">ATIVO</span>
        </div>

        <div class="panelItem">
            <span>🎮 Controles</span>
            <span class="panelValue">TOQUE</span>
        </div>

        <div class="panelItem">
            <span>🌎 Modo</span>
            <span class="panelValue">SOBREVIVÊNCIA</span>
        </div>
        `
    );

}


// ============================================================
// INVENTÁRIO DENTRO DO MENU
// ============================================================

const menuInventoryButton =
    document.getElementById("menuInventoryButton");

if (menuInventoryButton) {

    menuInventoryButton.addEventListener(
        "pointerdown",
        function(e) {

            e.preventDefault();
            e.stopPropagation();

            if (gameMenu) {
                gameMenu.style.display = "none";
            }

            if (typeof abrirMochilaV2 === "function") {
                abrirMochilaV2();
            }

        }
    );

}


// ============================================================
// PERSONAGEM
// ============================================================

const menuCharacterButton =
    document.getElementById("menuCharacterButton");

if (menuCharacterButton) {

    menuCharacterButton.addEventListener(
        "pointerdown",
        function(e) {

            e.preventDefault();
            e.stopPropagation();

            if (gameMenu) {
                gameMenu.style.display = "none";
            }

            abrirPersonagem();

        }
    );

}


// ============================================================
// CONFIGURAÇÕES
// ============================================================

const menuConfigButton =
    document.getElementById("menuConfigButton");

if (menuConfigButton) {

    menuConfigButton.addEventListener(
        "pointerdown",
        function(e) {

            e.preventDefault();
            e.stopPropagation();

            if (gameMenu) {
                gameMenu.style.display = "none";
            }

            abrirConfiguracoes();

        }
    );

}


// ============================================================
// FECHAR PAINEL
// ============================================================

if (survivalPanelClose) {

    survivalPanelClose.addEventListener(
        "pointerdown",
        function(e) {

            e.preventDefault();
            e.stopPropagation();

            fecharPainelSurvival();

        }
    );

}


// ============================================================
// TOCAR FORA DO PAINEL = FECHAR
// ============================================================

if (survivalPanel) {

    survivalPanel.addEventListener(
        "pointerdown",
        function(e) {

            if (e.target === survivalPanel) {
                fecharPainelSurvival();
            }

        }
    );

}



// ============================================================
// ROCHA SURVIVAL — SISTEMA COMPLETO DE ITENS V1
// ============================================================

const ROCHA_ITENS = {

    // ========================================================
    // ARMAS
    // ========================================================

    faca: {
        id: "faca",
        nome: "Faca",
        categoria: "armas",
        icone: "🔪",
        peso: 0.4,
        descricao: "Faca simples para combate e coleta.",
        equipavel: true
    },

    machado: {
        id: "machado",
        nome: "Machado",
        categoria: "armas",
        icone: "🪓",
        peso: 2.5,
        descricao: "Machado para combate e coleta de madeira.",
        equipavel: true
    },

    pa: {
        id: "pa",
        nome: "Pá",
        categoria: "armas",
        icone: "⛏️",
        peso: 2.0,
        descricao: "Ferramenta pesada para exploração.",
        equipavel: true
    },

    pe_cabra: {
        id: "pe_cabra",
        nome: "Pé-de-cabra",
        categoria: "armas",
        icone: "🔧",
        peso: 1.8,
        descricao: "Ferramenta útil para exploração.",
        equipavel: true
    },

    martelo: {
        id: "martelo",
        nome: "Martelo",
        categoria: "armas",
        icone: "🔨",
        peso: 1.4,
        descricao: "Ferramenta para construção e reparos.",
        equipavel: true
    },

    pistola_9mm: {
        id: "pistola_9mm",
        nome: "Pistola 9mm",
        categoria: "armas",
        icone: "🔫",
        peso: 1.0,
        descricao: "Pistola semiautomática.",
        equipavel: true,
        municao: "9mm"
    },

    pistola_45: {
        id: "pistola_45",
        nome: "Pistola .45",
        categoria: "armas",
        icone: "🔫",
        peso: 1.1,
        descricao: "Pistola de calibre .45.",
        equipavel: true,
        municao: "45acp"
    },

    revolver_38: {
        id: "revolver_38",
        nome: "Revólver .38",
        categoria: "armas",
        icone: "🔫",
        peso: 1.0,
        descricao: "Revólver de seis disparos.",
        equipavel: true,
        municao: "38"
    },

    revolver_357: {
        id: "revolver_357",
        nome: "Revólver .357",
        categoria: "armas",
        icone: "🔫",
        peso: 1.2,
        descricao: "Revólver de alto dano.",
        equipavel: true,
        municao: "357"
    },

    escopeta_12: {
        id: "escopeta_12",
        nome: "Escopeta 12",
        categoria: "armas",
        icone: "🔫",
        peso: 3.2,
        descricao: "Escopeta para combate próximo.",
        equipavel: true,
        municao: "12ga"
    },

    submetralhadora_9mm: {
        id: "submetralhadora_9mm",
        nome: "Submetralhadora 9mm",
        categoria: "armas",
        icone: "🔫",
        peso: 2.7,
        descricao: "Arma automática compacta.",
        equipavel: true,
        municao: "9mm"
    },

    carabina_556: {
        id: "carabina_556",
        nome: "Carabina 5.56",
        categoria: "armas",
        icone: "🔫",
        peso: 3.0,
        descricao: "Carabina para combate à distância.",
        equipavel: true,
        municao: "556"
    },

    rifle_762: {
        id: "rifle_762",
        nome: "Rifle 7.62",
        categoria: "armas",
        icone: "🔫",
        peso: 4.0,
        descricao: "Rifle de alto alcance.",
        equipavel: true,
        municao: "762"
    },

    rifle_308: {
        id: "rifle_308",
        nome: "Rifle .308",
        categoria: "armas",
        icone: "🔫",
        peso: 4.1,
        descricao: "Rifle pesado para longas distâncias.",
        equipavel: true,
        municao: "308"
    },

    arco: {
        id: "arco",
        nome: "Arco",
        categoria: "armas",
        icone: "🏹",
        peso: 1.2,
        descricao: "Arma silenciosa de longo alcance.",
        equipavel: true,
        municao: "flecha"
    },

    besta: {
        id: "besta",
        nome: "Besta",
        categoria: "armas",
        icone: "🏹",
        peso: 2.8,
        descricao: "Arma silenciosa de projéteis.",
        equipavel: true,
        municao: "virote"
    },


    // ========================================================
    // MUNIÇÕES
    // ========================================================

    municao_9mm: {
        id: "municao_9mm",
        nome: "Munição 9mm",
        categoria: "municoes",
        icone: "🟢",
        peso: 0.012,
        descricao: "Munição compatível com armas 9mm.",
        calibre: "9mm",
        empilhavel: true
    },

    municao_45: {
        id: "municao_45",
        nome: "Munição .45 ACP",
        categoria: "municoes",
        icone: "🟡",
        peso: 0.015,
        descricao: "Munição de calibre .45 ACP.",
        calibre: "45acp",
        empilhavel: true
    },

    municao_38: {
        id: "municao_38",
        nome: "Munição .38",
        categoria: "municoes",
        icone: "🟠",
        peso: 0.011,
        descricao: "Munição de revólver .38.",
        calibre: "38",
        empilhavel: true
    },

    municao_357: {
        id: "municao_357",
        nome: "Munição .357",
        categoria: "municoes",
        icone: "🔴",
        peso: 0.016,
        descricao: "Munição de calibre .357.",
        calibre: "357",
        empilhavel: true
    },

    municao_12: {
        id: "municao_12",
        nome: "Cartucho 12 Gauge",
        categoria: "municoes",
        icone: "🟤",
        peso: 0.04,
        descricao: "Cartucho para escopeta calibre 12.",
        calibre: "12ga",
        empilhavel: true
    },

    municao_556: {
        id: "municao_556",
        nome: "Munição 5.56",
        categoria: "municoes",
        icone: "🟢",
        peso: 0.012,
        descricao: "Munição de calibre 5.56.",
        calibre: "556",
        empilhavel: true
    },

    municao_762: {
        id: "municao_762",
        nome: "Munição 7.62",
        categoria: "municoes",
        icone: "🟤",
        peso: 0.024,
        descricao: "Munição de calibre 7.62.",
        calibre: "762",
        empilhavel: true
    },

    municao_308: {
        id: "municao_308",
        nome: "Munição .308",
        categoria: "municoes",
        icone: "🟤",
        peso: 0.025,
        descricao: "Munição de calibre .308.",
        calibre: "308",
        empilhavel: true
    },

    flecha: {
        id: "flecha",
        nome: "Flecha",
        categoria: "municoes",
        icone: "🏹",
        peso: 0.025,
        descricao: "Flecha para arco.",
        calibre: "flecha",
        empilhavel: true
    },

    virote: {
        id: "virote",
        nome: "Virote",
        categoria: "municoes",
        icone: "🏹",
        peso: 0.035,
        descricao: "Virote para besta.",
        calibre: "virote",
        empilhavel: true
    },


    // ========================================================
    // COMIDAS
    // ========================================================

    pao: {
        id: "pao",
        nome: "Pão",
        categoria: "comidas",
        icone: "🍞",
        peso: 0.1,
        descricao: "Alimento simples.",
        fome: 12,
        consumivel: true
    },

    carne: {
        id: "carne",
        nome: "Carne",
        categoria: "comidas",
        icone: "🥩",
        peso: 0.3,
        descricao: "Carne encontrada durante a exploração.",
        fome: 28,
        consumivel: true
    },

    carne_cozida: {
        id: "carne_cozida",
        nome: "Carne Cozida",
        categoria: "comidas",
        icone: "🍖",
        peso: 0.3,
        descricao: "Carne preparada.",
        fome: 40,
        consumivel: true
    },

    enlatado: {
        id: "enlatado",
        nome: "Comida Enlatada",
        categoria: "comidas",
        icone: "🥫",
        peso: 0.35,
        descricao: "Alimento conservado.",
        fome: 30,
        consumivel: true
    },

    feijao: {
        id: "feijao",
        nome: "Feijão Enlatado",
        categoria: "comidas",
        icone: "🥫",
        peso: 0.4,
        descricao: "Alimento energético.",
        fome: 35,
        consumivel: true
    },

    biscoito: {
        id: "biscoito",
        nome: "Biscoito",
        categoria: "comidas",
        icone: "🍪",
        peso: 0.15,
        descricao: "Alimento leve.",
        fome: 15,
        consumivel: true
    },

    chocolate: {
        id: "chocolate",
        nome: "Chocolate",
        categoria: "comidas",
        icone: "🍫",
        peso: 0.1,
        descricao: "Alimento energético.",
        fome: 10,
        energia: 15,
        consumivel: true
    },


    // ========================================================
    // BEBIDAS
    // ========================================================

    agua: {
        id: "agua",
        nome: "Água",
        categoria: "bebidas",
        icone: "💧",
        peso: 0.5,
        descricao: "Garrafa de água.",
        sede: 35,
        consumivel: true
    },

    agua_grande: {
        id: "agua_grande",
        nome: "Garrafa Grande de Água",
        categoria: "bebidas",
        icone: "💧",
        peso: 1.0,
        descricao: "Garrafa grande de água.",
        sede: 70,
        consumivel: true
    },

    refrigerante: {
        id: "refrigerante",
        nome: "Refrigerante",
        categoria: "bebidas",
        icone: "🥤",
        peso: 0.35,
        descricao: "Bebida açucarada.",
        sede: 25,
        energia: 8,
        consumivel: true
    },

    suco: {
        id: "suco",
        nome: "Suco",
        categoria: "bebidas",
        icone: "🧃",
        peso: 0.3,
        descricao: "Bebida nutritiva.",
        sede: 30,
        fome: 5,
        consumivel: true
    },

    energetico: {
        id: "energetico",
        nome: "Energético",
        categoria: "bebidas",
        icone: "🥤",
        peso: 0.3,
        descricao: "Bebida que recupera energia.",
        sede: 20,
        energia: 30,
        consumivel: true
    },


    // ========================================================
    // MÉDICOS
    // ========================================================

    bandagem: {
        id: "bandagem",
        nome: "Bandagem",
        categoria: "medicos",
        icone: "🩹",
        peso: 0.1,
        descricao: "Recupera uma pequena quantidade de vida.",
        cura: 20,
        consumivel: true
    },

    kit_medico: {
        id: "kit_medico",
        nome: "Kit Médico",
        categoria: "medicos",
        icone: "🧰",
        peso: 0.8,
        descricao: "Kit médico completo.",
        cura: 60,
        consumivel: true
    },

    remedio: {
        id: "remedio",
        nome: "Remédio",
        categoria: "medicos",
        icone: "💊",
        peso: 0.05,
        descricao: "Item médico de emergência.",
        cura: 15,
        consumivel: true
    },


    // ========================================================
    // RECURSOS
    // ========================================================

    madeira: {
        id: "madeira",
        nome: "Madeira",
        categoria: "recursos",
        icone: "🪵",
        peso: 1.0,
        descricao: "Material básico de construção.",
        empilhavel: true
    },

    pedra: {
        id: "pedra",
        nome: "Pedra",
        categoria: "recursos",
        icone: "🪨",
        peso: 1.5,
        descricao: "Recurso básico encontrado no mapa.",
        empilhavel: true
    },

    sucata: {
        id: "sucata",
        nome: "Sucata",
        categoria: "recursos",
        icone: "🔩",
        peso: 0.8,
        descricao: "Material reaproveitável.",
        empilhavel: true
    },

    metal: {
        id: "metal",
        nome: "Metal",
        categoria: "recursos",
        icone: "⚙️",
        peso: 1.2,
        descricao: "Metal usado em fabricação.",
        empilhavel: true
    },

    tecido: {
        id: "tecido",
        nome: "Tecido",
        categoria: "recursos",
        icone: "🧵",
        peso: 0.2,
        descricao: "Material usado em fabricação.",
        empilhavel: true
    },

    corda: {
        id: "corda",
        nome: "Corda",
        categoria: "recursos",
        icone: "🪢",
        peso: 0.3,
        descricao: "Material para construção e fabricação.",
        empilhavel: true
    },

    plastico: {
        id: "plastico",
        nome: "Plástico",
        categoria: "recursos",
        icone: "🧴",
        peso: 0.2,
        descricao: "Material reciclável.",
        empilhavel: true
    },

    vidro: {
        id: "vidro",
        nome: "Vidro",
        categoria: "recursos",
        icone: "🫙",
        peso: 0.4,
        descricao: "Material encontrado em construções.",
        empilhavel: true
    },

    combustivel: {
        id: "combustivel",
        nome: "Combustível",
        categoria: "recursos",
        icone: "⛽",
        peso: 1.0,
        descricao: "Combustível para equipamentos.",
        empilhavel: true
    },


    // ========================================================
    // MATERIAIS ESPECIAIS
    // ========================================================

    pilha: {
        id: "pilha",
        nome: "Pilha",
        categoria: "materiais",
        icone: "🔋",
        peso: 0.1,
        descricao: "Usada em equipamentos eletrônicos.",
        empilhavel: true
    },

    ferramenta: {
        id: "ferramenta",
        nome: "Kit de Ferramentas",
        categoria: "materiais",
        icone: "🧰",
        peso: 1.5,
        descricao: "Ferramentas para reparos.",
        empilhavel: true
    },

    combustivel_lata: {
        id: "combustivel_lata",
        nome: "Galão de Combustível",
        categoria: "materiais",
        icone: "🛢️",
        peso: 5.0,
        descricao: "Galão de combustível.",
        empilhavel: false
    }

};


// ============================================================
// INVENTÁRIO DO JOGADOR
// ============================================================

let rochaInventario = JSON.parse(
    localStorage.getItem("rochaInventario") || "{}"
);


// ============================================================
// INVENTÁRIO INICIAL
// ============================================================

if (
    Object.keys(rochaInventario).length === 0
) {

    rochaInventario = {

        faca: 1,
        machado: 1,

        pistola_9mm: 1,
        escopeta_12: 1,

        municao_9mm: 30,
        municao_12: 8,
        municao_45: 12,
        municao_38: 10,
        municao_556: 20,

        pao: 3,
        carne: 2,
        enlatado: 3,

        agua: 5,
        refrigerante: 2,

        bandagem: 3,

        madeira: 15,
        pedra: 20,
        sucata: 10,
        metal: 8,
        tecido: 6,
        corda: 4

    };

    salvarInventarioRocha();
}


// ============================================================
// SALVAR
// ============================================================

function salvarInventarioRocha() {

    localStorage.setItem(
        "rochaInventario",
        JSON.stringify(rochaInventario)
    );

}


// ============================================================
// ADICIONAR ITEM
// ============================================================

function adicionarItemRocha(id, quantidade = 1) {

    if (!ROCHA_ITENS[id]) {
        console.warn("Item inexistente:", id);
        return false;
    }

    if (!rochaInventario[id]) {
        rochaInventario[id] = 0;
    }

    rochaInventario[id] += quantidade;

    if (rochaInventario[id] <= 0) {
        delete rochaInventario[id];
    }

    salvarInventarioRocha();

    return true;
}


// ============================================================
// REMOVER ITEM
// ============================================================

function removerItemRocha(id, quantidade = 1) {

    if (!rochaInventario[id]) {
        return false;
    }

    rochaInventario[id] -= quantidade;

    if (rochaInventario[id] <= 0) {
        delete rochaInventario[id];
    }

    salvarInventarioRocha();

    return true;
}


// ============================================================
// QUANTIDADE
// ============================================================

function quantidadeItemRocha(id) {

    return rochaInventario[id] || 0;

}


// ============================================================
// PESO TOTAL
// ============================================================

function pesoInventarioRocha() {

    let total = 0;

    for (const id in rochaInventario) {

        const item = ROCHA_ITENS[id];

        if (!item) continue;

        total +=
            item.peso *
            rochaInventario[id];
    }

    return total;

}


// ============================================================
// ABRIR INVENTÁRIO
// ============================================================


function abrirInventarioCompletoRocha() {
    if (typeof window.abrirInventarioUnico === "function") {
        window.abrirInventarioUnico();
    }
}
// ============================================================
// SUBSTITUIR A FUNÇÃO ANTIGA DO INVENTÁRIO



// ============================================================




// ============================================================
// TESTE DE COMPATIBILIDADE DE MUNIÇÃO
// ============================================================

function armaUsaMunicaoRocha(armaId, municaoId) {

    const arma =
        ROCHA_ITENS[armaId];

    const municao =
        ROCHA_ITENS[municaoId];

    if (!arma || !municao) {
        return false;
    }

    return (
        arma.municao &&
        municao.calibre &&
        arma.municao === municao.calibre
    );

}


// ============================================================
// CONSUMIR ITEM
// ============================================================

function consumirItemRocha(id) {

    const item =
        ROCHA_ITENS[id];

    if (!item || !item.consumivel) {
        return false;
    }

    if (!rochaInventario[id]) {
        return false;
    }

    if (
        item.cura &&
        typeof vidaJogador !== "undefined"
    ) {

        vidaJogador = Math.min(
            100,
            vidaJogador + item.cura
        );

    }

    if (
        item.fome &&
        typeof fomeJogador !== "undefined"
    ) {

        fomeJogador = Math.min(
            100,
            fomeJogador + item.fome
        );

    }

    if (
        item.sede &&
        typeof sedeJogador !== "undefined"
    ) {

        sedeJogador = Math.min(
            100,
            sedeJogador + item.sede
        );

    }

    if (
        item.energia &&
        typeof energiaJogador !== "undefined"
    ) {

        energiaJogador = Math.min(
            100,
            energiaJogador + item.energia
        );

    }

    removerItemRocha(id, 1);

    if (
        typeof atualizarHUDSobrevivencia ===
        "function"
    ) {

        atualizarHUDSobrevivencia();

    }

    return true;
}


// ============================================================
// EXPOR FUNÇÕES
// ============================================================

window.ROCHA_ITENS = ROCHA_ITENS;

window.rochaInventario =
    rochaInventario;

window.adicionarItemRocha =
    adicionarItemRocha;

window.removerItemRocha =
    removerItemRocha;

window.quantidadeItemRocha =
    quantidadeItemRocha;

window.pesoInventarioRocha =
    pesoInventarioRocha;

window.consumirItemRocha =
    consumirItemRocha;

window.armaUsaMunicaoRocha =
    armaUsaMunicaoRocha;

window.salvarInventarioRocha =
    salvarInventarioRocha;


// ============================================================
// ============================================================
// ROCHA — CORREÇÃO FINAL DA MOCHILA
// ============================================================

(function() {

    const botao =
        document.getElementById("backpackButton");

    if (!botao) {
        console.warn("🎒 backpackButton não encontrado.");
        return;
    }

    botao.addEventListener(
        "click",
        function(e) {

            e.preventDefault();
            e.stopPropagation();

            console.log(
                "🎒 MOCHILA → INVENTÁRIO ÚNICO"
            );

            if (
                typeof window.abrirInventario ===
                "function"
            ) {
                window.abrirInventario();
            } else {
                console.error(
                    "❌ window.abrirInventario não encontrado"
                );
            }

        },
        true
    );

})();

// ROCHA SURVIVAL — EXPANSÃO DE ITENS V2
// ADITIVO — NÃO REMOVE O SISTEMA EXISTENTE
// ============================================================

const ROCHA_ITENS_V2 = {

    // ========================================================
    // ARMAS
    // ========================================================

    faca_combate: {
        id: "faca_combate",
        nome: "Faca de Combate",
        categoria: "armas",
        icone: "🔪",
        peso: 0.5,
        dano: 15,
        distancia: 2,
        tipo: "corpo",
        equipavel: true
    },

    machado_pesado: {
        id: "machado_pesado",
        nome: "Machado Pesado",
        categoria: "armas",
        icone: "🪓",
        peso: 2.8,
        dano: 35,
        distancia: 2.5,
        tipo: "corpo",
        equipavel: true
    },

    pistola_9mm_v2: {
        id: "pistola_9mm_v2",
        nome: "Pistola 9mm",
        categoria: "armas",
        icone: "🔫",
        peso: 0.9,
        dano: 25,
        distancia: 30,
        municao: "9mm",
        capacidade: 15,
        tipo: "arma",
        equipavel: true
    },

    pistola_45_v2: {
        id: "pistola_45_v2",
        nome: "Pistola .45 ACP",
        categoria: "armas",
        icone: "🔫",
        peso: 1.1,
        dano: 35,
        distancia: 30,
        municao: "45acp",
        capacidade: 12,
        tipo: "arma",
        equipavel: true
    },

    revolver_38_v2: {
        id: "revolver_38_v2",
        nome: "Revólver .38",
        categoria: "armas",
        icone: "🔫",
        peso: 1.0,
        dano: 30,
        distancia: 28,
        municao: "38",
        capacidade: 6,
        tipo: "arma",
        equipavel: true
    },

    revolver_357_v2: {
        id: "revolver_357_v2",
        nome: "Revólver .357",
        categoria: "armas",
        icone: "🔫",
        peso: 1.2,
        dano: 45,
        distancia: 32,
        municao: "357",
        capacidade: 6,
        tipo: "arma",
        equipavel: true
    },

    escopeta_12_v2: {
        id: "escopeta_12_v2",
        nome: "Escopeta Calibre 12",
        categoria: "armas",
        icone: "🔫",
        peso: 3.2,
        dano: 70,
        distancia: 18,
        municao: "12ga",
        capacidade: 6,
        tipo: "arma",
        equipavel: true
    },

    smg_9mm_v2: {
        id: "smg_9mm_v2",
        nome: "SMG 9mm",
        categoria: "armas",
        icone: "🔫",
        peso: 2.5,
        dano: 22,
        distancia: 35,
        municao: "9mm",
        capacidade: 30,
        tipo: "arma",
        equipavel: true
    },

    rifle_556_v2: {
        id: "rifle_556_v2",
        nome: "Rifle 5.56",
        categoria: "armas",
        icone: "🔫",
        peso: 3.4,
        dano: 50,
        distancia: 70,
        municao: "556",
        capacidade: 30,
        tipo: "arma",
        equipavel: true
    },

    rifle_762_v2: {
        id: "rifle_762_v2",
        nome: "Rifle 7.62",
        categoria: "armas",
        icone: "🔫",
        peso: 4.0,
        dano: 65,
        distancia: 80,
        municao: "762",
        capacidade: 20,
        tipo: "arma",
        equipavel: true
    },

    rifle_308_v2: {
        id: "rifle_308_v2",
        nome: "Rifle .308",
        categoria: "armas",
        icone: "🔫",
        peso: 4.2,
        dano: 80,
        distancia: 100,
        municao: "308",
        capacidade: 10,
        tipo: "arma",
        equipavel: true
    },

    arco_v2: {
        id: "arco_v2",
        nome: "Arco",
        categoria: "armas",
        icone: "🏹",
        peso: 1.5,
        dano: 30,
        distancia: 45,
        municao: "flecha",
        capacidade: 1,
        tipo: "arma",
        equipavel: true
    },

    besta_v2: {
        id: "besta_v2",
        nome: "Besta",
        categoria: "armas",
        icone: "🏹",
        peso: 2.5,
        dano: 45,
        distancia: 55,
        municao: "virote",
        capacidade: 1,
        tipo: "arma",
        equipavel: true
    },

    // ========================================================
    // MUNIÇÕES
    // ========================================================

    municao_9mm_v2: {
        id: "municao_9mm_v2",
        nome: "Munição 9mm",
        categoria: "municoes",
        icone: "🔵",
        peso: 0.01,
        calibre: "9mm",
        empilhavel: true
    },

    municao_45_v2: {
        id: "municao_45_v2",
        nome: "Munição .45 ACP",
        categoria: "municoes",
        icone: "🟡",
        peso: 0.015,
        calibre: "45acp",
        empilhavel: true
    },

    municao_38_v2: {
        id: "municao_38_v2",
        nome: "Munição .38",
        categoria: "municoes",
        icone: "🟠",
        peso: 0.012,
        calibre: "38",
        empilhavel: true
    },

    municao_357_v2: {
        id: "municao_357_v2",
        nome: "Munição .357",
        categoria: "municoes",
        icone: "🟠",
        peso: 0.014,
        calibre: "357",
        empilhavel: true
    },

    municao_12_v2: {
        id: "municao_12_v2",
        nome: "Cartucho 12 Gauge",
        categoria: "municoes",
        icone: "🟤",
        peso: 0.04,
        calibre: "12ga",
        empilhavel: true
    },

    municao_556_v2: {
        id: "municao_556_v2",
        nome: "Munição 5.56",
        categoria: "municoes",
        icone: "🟢",
        peso: 0.012,
        calibre: "556",
        empilhavel: true
    },

    municao_762_v2: {
        id: "municao_762_v2",
        nome: "Munição 7.62",
        categoria: "municoes",
        icone: "🟤",
        peso: 0.02,
        calibre: "762",
        empilhavel: true
    },

    municao_308_v2: {
        id: "municao_308_v2",
        nome: "Munição .308",
        categoria: "municoes",
        icone: "⚫",
        peso: 0.018,
        calibre: "308",
        empilhavel: true
    },

    flecha_v2: {
        id: "flecha_v2",
        nome: "Flecha",
        categoria: "municoes",
        icone: "🏹",
        peso: 0.05,
        calibre: "flecha",
        empilhavel: true
    },

    virote_v2: {
        id: "virote_v2",
        nome: "Virote",
        categoria: "municoes",
        icone: "🏹",
        peso: 0.06,
        calibre: "virote",
        empilhavel: true
    },

    // ========================================================
    // COMIDAS
    // ========================================================

    pao_v2: {
        id: "pao_v2",
        nome: "Pão",
        categoria: "comidas",
        icone: "🍞",
        peso: 0.1,
        fome: 15,
        consumivel: true,
        empilhavel: true
    },

    carne_v2: {
        id: "carne_v2",
        nome: "Carne",
        categoria: "comidas",
        icone: "🥩",
        peso: 0.3,
        fome: 25,
        consumivel: true,
        empilhavel: true
    },

    carne_cozida_v2: {
        id: "carne_cozida_v2",
        nome: "Carne Cozida",
        categoria: "comidas",
        icone: "🍖",
        peso: 0.3,
        fome: 40,
        cura: 5,
        consumivel: true,
        empilhavel: true
    },

    enlatado_v2: {
        id: "enlatado_v2",
        nome: "Comida Enlatada",
        categoria: "comidas",
        icone: "🥫",
        peso: 0.4,
        fome: 35,
        consumivel: true,
        empilhavel: true
    },

    fruta_v2: {
        id: "fruta_v2",
        nome: "Fruta",
        categoria: "comidas",
        icone: "🍎",
        peso: 0.15,
        fome: 15,
        sede: 5,
        consumivel: true,
        empilhavel: true
    },

    barra_energetica_v2: {
        id: "barra_energetica_v2",
        nome: "Barra Energética",
        categoria: "comidas",
        icone: "🍫",
        peso: 0.08,
        fome: 20,
        energia: 25,
        consumivel: true,
        empilhavel: true
    },

    // ========================================================
    // BEBIDAS
    // ========================================================

    agua_v2: {
        id: "agua_v2",
        nome: "Água",
        categoria: "bebidas",
        icone: "💧",
        peso: 0.5,
        sede: 35,
        energia: 5,
        consumivel: true,
        empilhavel: true
    },

    refrigerante_v2: {
        id: "refrigerante_v2",
        nome: "Refrigerante",
        categoria: "bebidas",
        icone: "🥤",
        peso: 0.4,
        sede: 20,
        energia: 10,
        consumivel: true,
        empilhavel: true
    },

    energetico_v2: {
        id: "energetico_v2",
        nome: "Bebida Energética",
        categoria: "bebidas",
        icone: "⚡",
        peso: 0.3,
        sede: 20,
        energia: 35,
        consumivel: true,
        empilhavel: true
    },

    suco_v2: {
        id: "suco_v2",
        nome: "Suco",
        categoria: "bebidas",
        icone: "🧃",
        peso: 0.4,
        sede: 25,
        fome: 5,
        consumivel: true,
        empilhavel: true
    },

    // ========================================================
    // CURA
    // ========================================================

    bandagem_v2: {
        id: "bandagem_v2",
        nome: "Bandagem",
        categoria: "cura",
        icone: "🩹",
        peso: 0.1,
        cura: 20,
        consumivel: true,
        empilhavel: true
    },

    medkit_v2: {
        id: "medkit_v2",
        nome: "Medkit",
        categoria: "cura",
        icone: "🧰",
        peso: 0.5,
        cura: 50,
        consumivel: true,
        empilhavel: true
    },

    kit_medico_v2: {
        id: "kit_medico_v2",
        nome: "Kit Médico Avançado",
        categoria: "cura",
        icone: "🏥",
        peso: 1.0,
        cura: 100,
        consumivel: true,
        empilhavel: true
    },

    // ========================================================
    // RECURSOS
    // ========================================================

    madeira_v2: {
        id: "madeira_v2",
        nome: "Madeira",
        categoria: "recursos",
        icone: "🪵",
        peso: 1.0,
        empilhavel: true
    },

    pedra_v2: {
        id: "pedra_v2",
        nome: "Pedra",
        categoria: "recursos",
        icone: "🪨",
        peso: 1.0,
        empilhavel: true
    },

    ferro_v2: {
        id: "ferro_v2",
        nome: "Ferro",
        categoria: "recursos",
        icone: "🔩",
        peso: 1.0,
        empilhavel: true
    },

    sucata_v2: {
        id: "sucata_v2",
        nome: "Sucata",
        categoria: "recursos",
        icone: "⚙️",
        peso: 0.8,
        empilhavel: true
    },

    tecido_v2: {
        id: "tecido_v2",
        nome: "Tecido",
        categoria: "recursos",
        icone: "🧵",
        peso: 0.2,
        empilhavel: true
    },

    couro_v2: {
        id: "couro_v2",
        nome: "Couro",
        categoria: "recursos",
        icone: "🟫",
        peso: 0.4,
        empilhavel: true
    },

    plastico_v2: {
        id: "plastico_v2",
        nome: "Plástico",
        categoria: "recursos",
        icone: "🧴",
        peso: 0.2,
        empilhavel: true
    },

    eletronicos_v2: {
        id: "eletronicos_v2",
        nome: "Componentes Eletrônicos",
        categoria: "recursos",
        icone: "🔌",
        peso: 0.3,
        empilhavel: true
    }
};


// ============================================================
// INVENTÁRIO V2 — INTEGRAÇÃO SEM APAGAR O INVENTÁRIO ATUAL
// ============================================================

const rochaInventarioV2 =
    JSON.parse(
        localStorage.getItem("rochaInventarioV2") || "{}"
    );


// ============================================================
// ADICIONAR ITENS V2
// ============================================================

// ============================================================
// ADICIONAR ITENS V2 — COM CAPACIDADE
// ============================================================

const ROCHA_CAPACIDADE_MAXIMA = 30;

function adicionarItemRochaV2(id, quantidade = 1) {

    const item = ROCHA_ITENS_V2[id];

    if (!item) {
        console.warn("Item V2 inexistente:", id);
        return false;
    }

    quantidade = Number(quantidade);

    if (!Number.isFinite(quantidade) || quantidade === 0) {
        return false;
    }

    // Permite remover itens normalmente.
    if (quantidade < 0) {

        rochaInventarioV2[id] =
            (rochaInventarioV2[id] || 0) + quantidade;

        if (rochaInventarioV2[id] <= 0) {
            delete rochaInventarioV2[id];
        }

        localStorage.setItem(
            "rochaInventarioV2",
            JSON.stringify(rochaInventarioV2)
        );

        return true;
    }

    const pesoAtual = pesoInventarioRochaV2();

    const pesoAdicionar =
        (item.peso || 0) * quantidade;

    const pesoFinal =
        pesoAtual + pesoAdicionar;

    if (pesoFinal > ROCHA_CAPACIDADE_MAXIMA) {

        const espaco =
            ROCHA_CAPACIDADE_MAXIMA - pesoAtual;

        const quantidadeMaxima =
            item.peso > 0
                ? Math.floor(espaco / item.peso)
                : quantidade;

        console.warn(
            "🎒 MOCHILA CHEIA:",
            item.nome,
            "Pode adicionar:",
            Math.max(0, quantidadeMaxima)
        );

        return false;
    }

    rochaInventarioV2[id] =
        (rochaInventarioV2[id] || 0) + quantidade;

    localStorage.setItem(
        "rochaInventarioV2",
        JSON.stringify(rochaInventarioV2)
    );

    console.log(
        "🎒 ITEM ADICIONADO:",
        item.nome,
        "x" + quantidade,
        "| Peso:",
        pesoInventarioRochaV2().toFixed(2),
        "/",
        ROCHA_CAPACIDADE_MAXIMA,
        "kg"
    );

    return true;
}


// ============================================================
// PESO V2
// ============================================================

function pesoInventarioRochaV2() {

    let peso = 0;

    for (const id in rochaInventarioV2) {

        const item = ROCHA_ITENS_V2[id];

        if (!item) continue;

        peso +=
            item.peso *
            rochaInventarioV2[id];
    }

    return peso;
}


// ============================================================
// SOLTAR ITEM V2
// ============================================================

function soltarItemRochaV2(id, quantidade = 1) {

    console.log("🗑️ DROP INICIADO:", id, quantidade);

    if (!id) {
        console.warn("❌ ID do item inválido");
        return false;
    }

    const atual =
        Number(rochaInventarioV2[id] || 0);

    console.log("🎒 QUANTIDADE ATUAL:", atual);

    if (atual <= 0) {
        console.warn("❌ Item não encontrado no inventário:", id);
        return false;
    }

    quantidade =
        Math.max(
            1,
            Math.floor(
                Number(quantidade) || 1
            )
        );

    const remover =
        Math.min(
            quantidade,
            atual
        );

    rochaInventarioV2[id] =
        atual - remover;

    // --------------------------------------------------------
    // CRIA O ITEM FISICAMENTE NO MUNDO 3D
    // --------------------------------------------------------
    if (
        window.ROCHA_MUNDO &&
        typeof window.ROCHA_MUNDO.criarDrop === "function"
    ) {
        window.ROCHA_MUNDO.criarDrop(
            id,
            remover
        );
    }

    if (
        rochaInventarioV2[id] <= 0
    ) {
        delete rochaInventarioV2[id];
    }

    localStorage.setItem(
        "rochaInventarioV2",
        JSON.stringify(
            rochaInventarioV2
        )
    );

    console.log(
        "🗑️ ITEM SOLTO:",
        id,
        "quantidade:",
        remover
    );

    console.log(
        "🎒 INVENTÁRIO AGORA:",
        rochaInventarioV2
    );

    /*
     * Atualiza imediatamente a mochila.
     */
    if (
        typeof window.renderRochaInventarioV2 ===
        "function"
    ) {
        window.renderRochaInventarioV2();
    }

    /*
     * Atualiza HUD, se existir.
     */
    if (
        typeof atualizarHUDSobrevivencia ===
        "function"
    ) {
        atualizarHUDSobrevivencia();
    }

    return true;
}

// ============================================================
// EXPOR API V2
// ============================================================

window.ROCHA_ITENS_V2 =
    ROCHA_ITENS_V2;

window.rochaInventarioV2 =
    rochaInventarioV2;

window.adicionarItemRochaV2 =
    adicionarItemRochaV2;

window.soltarItemRochaV2 =
    soltarItemRochaV2;

window.pesoInventarioRochaV2 =
    pesoInventarioRochaV2;

window.equiparArmaRochaV2 =
    equiparArmaRochaV2;

window.armaEquipadaRochaV2 =
    armaEquipadaRochaV2;

window.encontrarMunicaoRochaV2 =
    encontrarMunicaoRochaV2;

window.recarregarArmaRochaV2 =
    recarregarArmaRochaV2;

window.consumirItemRochaV2 =
    consumirItemRochaV2;

console.log(
    "✅ ROCHA SURVIVAL — SISTEMA DE ITENS V2 CARREGADO"
);






// ============================================================
// ROCHA SURVIVAL — CONTROLE ÚNICO DA MOCHILA
// NÃO ALTERA MAPA / PLAYER / COMBATE
// ============================================================

(function() {

    const botao = document.getElementById("backpackButton");

    if (!botao) {
        console.warn("🎒 backpackButton não encontrado");
        return;
    }

    // Clona o botão para eliminar listeners antigos.
    const novoBotao = botao.cloneNode(true);
    botao.parentNode.replaceChild(novoBotao, botao);

    novoBotao.addEventListener("click", function(e) {

        e.preventDefault();
        e.stopPropagation();

        if (typeof window.abrirMochilaV2 === "function") {

            window.abrirMochilaV2();

            console.log("🎒 Mochila V2 aberta");

        } else {

            console.error(
                "❌ abrirMochilaV2 ainda não está disponível"
            );

        }

    }, false);

    console.log("✅ Controle único da mochila instalado");

})();


// ============================================================
// ROCHA SURVIVAL — MOCHILA V2 FUNCIONAL
// INTEGRA V1 + V2 SEM APAGAR SISTEMA EXISTENTE
// ============================================================

(function() {

    console.log("🎒 Inicializando Mochila V2...");

    // --------------------------------------------------------
    // CRIAR PAINEL
    // --------------------------------------------------------

    let painel = document.getElementById(
        "rochaInventoryV2Panel"
    );

    if (!painel) {

        painel = document.createElement("div");

        painel.id = "rochaInventoryV2Panel";

        painel.innerHTML = `
            <div class="rochaInvBox">

                <div class="rochaInvHeader">

                    <div>
                        <div class="rochaInvTitle">
                            🎒 MOCHILA
                        </div>

                        <div
                            id="rochaInvWeight"
                            class="rochaInvWeight">
                            Peso: 0 / 30 kg
                        </div>

                        <div
                            class="rochaInvWeightBar">
                            <div
                                id="rochaInvWeightFill"
                                class="rochaInvWeightFill">
                            </div>
                        </div>
                    </div>

                    <button
                        id="rochaInvClose">
                        ✕
                    </button>

                </div>

                <div
                    id="rochaInvContent"
                    class="rochaInvContent">
                </div>

            </div>
        `;

        document.body.appendChild(painel);
    }


    // --------------------------------------------------------
    // ESTILO
    // --------------------------------------------------------

    if (!document.getElementById(
        "rochaInventoryV2Style"
    )) {

        const style =
            document.createElement("style");

        style.id =
            "rochaInventoryV2Style";

        style.textContent = `

        #rochaInventoryV2Panel {

            position: fixed;

            inset: 0;

            z-index: 1000;

            display: none;

            align-items: center;

            justify-content: center;

            background:
                rgba(0,0,0,.82);

            backdrop-filter:
                blur(8px);

            font-family:
                Arial,sans-serif;

            color: white;
        }

        .rochaInvBox {

            width:
                min(94vw,430px);

            max-height:
                88vh;

            overflow:
                hidden;

            display:
                flex;

            flex-direction:
                column;

            background:
                linear-gradient(
                    145deg,
                    rgba(24,34,28,.98),
                    rgba(5,9,7,.99)
                );

            border:
                1px solid
                rgba(255,255,255,.15);

            border-radius:
                22px;

            box-shadow:
                0 25px 80px
                rgba(0,0,0,.75);
        }

        .rochaInvHeader {

            display:
                flex;

            justify-content:
                space-between;

            align-items:
                center;

            padding:
                16px;

            border-bottom:
                1px solid
                rgba(255,255,255,.1);
        }

        .rochaInvTitle {

            font-size:
                21px;

            font-weight:
                900;
        }

        .rochaInvWeight {

            margin-top:
                4px;

            font-size:
                12px;

            opacity:
                .65;
        }

        #rochaInvClose {

            width:
                42px;

            height:
                42px;

            border:
                0;

            border-radius:
                12px;

            background:
                rgba(255,255,255,.1);

            color:
                white;

            font-size:
                18px;
        }

        .rochaInvContent {

            padding:
                14px;

            overflow-y:
                auto;
        }

        .rochaInvWeightBar {

            width: 100%;
            height: 7px;
            margin-top: 7px;

            overflow: hidden;

            border-radius: 20px;

            background:
                rgba(255,255,255,.08);
        }

        .rochaInvWeightFill {

            width: 0%;

            height: 100%;

            border-radius: 20px;

            background:
                #4ade80;

            transition:
                width .25s ease,
                background .25s ease;
        }


        .rochaInvCategory {

            margin:
                12px 0 8px;

            padding:
                8px 10px;

            border-radius:
                10px;

            background:
                rgba(255,255,255,.06);

            font-size:
                13px;

            font-weight:
                900;
        }

        .rochaInvItem {

            display:
                flex;

            align-items:
                center;

            gap:
                10px;

            padding:
                10px;

            margin-bottom:
                8px;

            border-radius:
                14px;

            background:
                rgba(255,255,255,.055);

            border:
                1px solid
                rgba(255,255,255,.06);
        }

        .rochaInvIcon {

            width:
                45px;

            height:
                45px;

            display:
                flex;

            align-items:
                center;

            justify-content:
                center;

            border-radius:
                12px;

            background:
                rgba(255,255,255,.07);

            font-size:
                25px;

            flex-shrink:
                0;
        }

        .rochaInvInfo {

            flex:
                1;

            min-width:
                0;
        }

        .rochaInvName {

            font-size:
                14px;

            font-weight:
                900;
        }

        .rochaInvDetails {

            margin-top:
                3px;

            font-size:
                11px;

            opacity:
                .6;
        }

        .rochaInvActions {

            display:
                flex;

            gap:
                5px;

            flex-wrap:
                wrap;

            justify-content:
                flex-end;
        }

        .rochaInvAction {

            border:
                0;

            border-radius:
                9px;

            padding:
                8px 9px;

            background:
                rgba(255,255,255,.1);

            color:
                white;

            font-size:
                11px;

            font-weight:
                800;
        }

        .rochaInvAction:active {

            transform:
                scale(.94);
        }

        .rochaInvEquipped {

            border:
                1px solid
                rgba(80,220,120,.5);

            background:
                rgba(30,150,70,.18);
        }

        .rochaInvEmpty {

            text-align:
                center;

            padding:
                35px 15px;

            opacity:
                .65;

            font-size:
                14px;
        }

        `;

        document.head.appendChild(style);
    }


    // --------------------------------------------------------
    // CATEGORIAS
    // --------------------------------------------------------

    const categorias = {

        armas:
            "🔫 ARMAS",

        municoes:
            "🧨 MUNIÇÕES",

        comidas:
            "🍖 COMIDAS",

        bebidas:
            "🥤 BEBIDAS",

        cura:
            "🩹 CURA",

        recursos:
            "⛏️ RECURSOS"

    };


    // --------------------------------------------------------
    // PEGAR TODOS OS ITENS
    // --------------------------------------------------------

    function todosItens() {

        const resultado = {};

        if (
            typeof ROCHA_ITENS !==
            "undefined"
        ) {

            Object.assign(
                resultado,
                ROCHA_ITENS
            );
        }

        if (
            typeof ROCHA_ITENS_V2 !==
            "undefined"
        ) {

            Object.assign(
                resultado,
                ROCHA_ITENS_V2
            );
        }

        return resultado;
    }


    // --------------------------------------------------------
    // PEGAR QUANTIDADE
    // --------------------------------------------------------

    function quantidade(id) {

        let total = 0;

        if (
            typeof rochaInventario !==
            "undefined"
        ) {

            total +=
                rochaInventario[id] ||
                0;
        }

        if (
            typeof rochaInventarioV2 !==
            "undefined"
        ) {

            total +=
                rochaInventarioV2[id] ||
                0;
        }

        return total;
    }


    // --------------------------------------------------------
    // PESO
    // --------------------------------------------------------

    function pesoTotal() {

        let peso = 0;

        const itens =
            todosItens();

        for (
            const id in itens
        ) {

            const qtd =
                quantidade(id);

            if (!qtd)
                continue;

            peso +=
                (itens[id].peso || 0)
                * qtd;
        }

        return peso;
    }


    // --------------------------------------------------------
    // RENDER
    // --------------------------------------------------------

    function render() {

        const content =
            document.getElementById(
                "rochaInvContent"
            );

        const weight =
            document.getElementById(
                "rochaInvWeight"
            );

        if (!content)
            return;

        const itens =
            todosItens();

        let html = "";

        let encontrou =
            false;

        for (
            const categoria in categorias
        ) {

            const lista =
                Object.keys(itens)
                .filter(id => {

                    const item =
                        itens[id];

                    return (
                        item &&
                        item.categoria ===
                            categoria &&
                        quantidade(id) > 0
                    );

                });

            if (
                lista.length === 0
            )
                continue;

            encontrou = true;

            html += `
                <div
                    class="rochaInvCategory">
                    ${categorias[categoria]}
                </div>
            `;

            lista.forEach(id => {

                const item =
                    itens[id];

                const qtd =
                    quantidade(id);

                const equipada =
                    typeof rochaArmaEquipada !==
                    "undefined" &&
                    rochaArmaEquipada === id;

                let detalhes =
                    `Qtd: ${qtd}`;

                if (
                    item.dano
                ) {
                    detalhes +=
                        ` • Dano: ${item.dano}`;
                }

                if (
                    item.municao
                ) {
                    detalhes +=
                        ` • ${item.municao}`;
                }

                if (
                    item.cura
                ) {
                    detalhes +=
                        ` • ❤️ +${item.cura}`;
                }

                if (
                    item.fome
                ) {
                    detalhes +=
                        ` • 🍖 +${item.fome}`;
                }

                if (
                    item.sede
                ) {
                    detalhes +=
                        ` • 💧 +${item.sede}`;
                }

                if (
                    item.energia
                ) {
                    detalhes +=
                        ` • ⚡ +${item.energia}`;
                }

                let actions = "";

                if (
                    item.categoria ===
                    "armas"
                ) {

                    actions += `

                        <button
                            class="
                            rochaInvAction
                            ${equipada ?
                            "rochaInvEquipped" :
                            ""}"
                            data-action="equip"
                            data-id="${id}">
                            ${equipada ?
                            "✓ EQUIPADA" :
                            "EQUIPAR"}
                        </button>

                    `;

                    if (
                        equipada &&
                        item.municao
                    ) {

                        actions += `

                            <button
                                class="rochaInvAction"
                                data-action="reload"
                                data-id="${id}">
                                🔄
                            </button>

                        `;
                    }
                }

                if (
                    item.consumivel
                ) {

                    let texto =
                        "USAR";

                    if (
                        item.categoria ===
                        "comidas"
                    ) {
                        texto =
                            "🍖 COMER";
                    }

                    if (
                        item.categoria ===
                        "bebidas"
                    ) {
                        texto =
                            "🥤 BEBER";
                    }

                    if (
                        item.categoria ===
                        "cura"
                    ) {
                        texto =
                            "🩹 USAR";
                    }

                    actions += `

                        <button
                            class="rochaInvAction"
                            data-action="consume"
                            data-id="${id}">
                            ${texto}
                        </button>

                    `;
                }

                html += `

                    <div
                        class="rochaInvItem">

                        <div
                            class="rochaInvIcon">
                            ${item.icone || "📦"}
                        </div>

                        <div
                            class="rochaInvInfo">

                            <div
                                class="rochaInvName">
                                ${item.nome}
                            </div>

                            <div
                                class="rochaInvDetails">
                                ${detalhes}
                            </div>

                        </div>

                        <div
                            class="rochaInvActions">

                            ${actions}

                            <button
                                class="rochaInvAction"
                                data-action="drop"
                                data-id="${id}">
                                🗑️ SOLTAR
                            </button>

                        </div>

                    </div>

                `;
            });
        }

        if (!encontrou) {

            html = `
                <div
                    class="rochaInvEmpty">

                    🎒<br><br>

                    Mochila vazia.

                    <br><br>

                    Encontre recursos,
                    armas e suprimentos
                    pelo mapa.

                </div>
            `;
        }

        content.innerHTML =
            html;

        if (weight) {

            const pesoAtual = pesoTotal();

            const capacidade =
                typeof ROCHA_CAPACIDADE_MAXIMA !== "undefined"
                    ? ROCHA_CAPACIDADE_MAXIMA
                    : 30;

            const percentual =
                Math.min(
                    100,
                    (pesoAtual / capacidade) * 100
                );

            weight.textContent =
                "Peso: " +
                pesoAtual.toFixed(2) +
                " / " +
                capacidade.toFixed(2) +
                " kg";

            const fill =
                document.getElementById(
                    "rochaInvWeightFill"
                );

            if (fill) {

                fill.style.width =
                    percentual + "%";

                if (percentual >= 90) {

                    fill.style.background =
                        "#ef4444";

                } else if (percentual >= 70) {

                    fill.style.background =
                        "#f59e0b";

                } else {

                    fill.style.background =
                        "#4ade80";
                }
            }
        }


        // ----------------------------------------------------
        // AÇÕES
        // ----------------------------------------------------

        content.addEventListener("click", function(e) {

            const botao =
                e.target.closest("[data-action]");

            if (!botao) {
                return;
            }

            e.preventDefault();
            e.stopPropagation();

            const action =
                botao.dataset.action;

            const id =
                botao.dataset.id;

            console.log(
                "🎒 AÇÃO MOCHILA:",
                action,
                id
            );

            if (action === "drop") {

                const resultado =
                    typeof window.soltarItemRochaV2 === "function"
                        ? window.soltarItemRochaV2(id, 1)
                        : false;

                console.log(
                    "🗑️ SOLTAR RESULTADO:",
                    resultado
                );

                render();

                return;
            }

            if (action === "equip") {

                if (
                    typeof window.equiparArmaRochaV2 ===
                    "function"
                ) {
                    window.equiparArmaRochaV2(id);
                }

                render();

                return;
            }

            if (action === "reload") {

                if (
                    typeof window.recarregarArmaRochaV2 ===
                    "function"
                ) {
                    window.recarregarArmaRochaV2();
                }

                render();

                return;
            }

            if (action === "consume") {

                if (
                    typeof window.consumirItemRochaV2 ===
                    "function"
                ) {

                    window.consumirItemRochaV2(id);

                } else if (
                    typeof window.consumirItemRocha ===
                    "function"
                ) {

                    window.consumirItemRocha(id);
                }

                render();

                return;
            }

        });
    }


    // --------------------------------------------------------
    // ABRIR
    // --------------------------------------------------------

    function abrirMochilaV2() {

        painel.style.display =
            "flex";

        render();

        console.log(
            "🎒 Mochila V2 aberta"
        );
    }


    // --------------------------------------------------------
    // FECHAR
    // --------------------------------------------------------

    function fecharMochilaV2() {

        painel.style.display =
            "none";
    }


    // --------------------------------------------------------
    // BOTÃO FECHAR
    // --------------------------------------------------------

    const close =
        document.getElementById(
            "rochaInvClose"
        );

    if (close) {

        close.addEventListener(
            "click",
            function(e) {

                e.preventDefault();

                fecharMochilaV2();

            }
        );
    }


    // --------------------------------------------------------
    // BOTÃO FÍSICO DA MOCHILA
    // --------------------------------------------------------

    const backpack =
        document.getElementById(
            "backpackButton"
        );

    if (backpack) {

        backpack.addEventListener(
            "click",
            function(e) {

                e.preventDefault();
                e.stopPropagation();

                abrirMochilaV2();

            },
            true
        );
    }


    // --------------------------------------------------------
    // BOTÃO INVENTÁRIO DO MENU
    // --------------------------------------------------------

    const menuInventory =
        document.getElementById(
            "menuInventoryButton"
        );

    if (menuInventory) {

        menuInventory.addEventListener(
            "click",
            function(e) {

                e.preventDefault();
                e.stopPropagation();

                const menu =
                    document.getElementById(
                        "gameMenu"
                    );

                if (menu) {
                    menu.style.display =
                        "none";
                }

                abrirMochilaV2();

            },
            true
        );
    }


    // --------------------------------------------------------
    // EXPOR
    // --------------------------------------------------------

    window.abrirMochilaV2 =
        abrirMochilaV2;

    window.fecharMochilaV2 =
        fecharMochilaV2;

    window.renderMochilaV2 =
        render;


    console.log(
        "✅ MOCHILA V2 FUNCIONAL ATIVADA"
    );

})();





// ============================================================
// ROCHA SURVIVAL — HUD ARMA V3
// ============================================================

(function() {

    function atualizarHUDArmaV3() {

        let elemento =
            document.getElementById(
                "rochaWeaponHUD"
            );

        if (!elemento) {

            elemento =
                document.createElement("div");

            elemento.id =
                "rochaWeaponHUD";

            elemento.style.position =
                "fixed";

            elemento.style.left =
                "50%";

            elemento.style.bottom =
                "118px";

            elemento.style.transform =
                "translateX(-50%)";

            elemento.style.zIndex =
                "85";

            elemento.style.padding =
                "8px 14px";

            elemento.style.borderRadius =
                "14px";

            elemento.style.background =
                "rgba(0,0,0,.72)";

            elemento.style.color =
                "white";

            elemento.style.fontFamily =
                "Arial,sans-serif";

            elemento.style.fontSize =
                "12px";

            elemento.style.fontWeight =
                "900";

            elemento.style.textAlign =
                "center";

            elemento.style.pointerEvents =
                "none";

            document.body.appendChild(
                elemento
            );
        }

        let arma = null;

        if (
            typeof armaEquipadaRochaV2 ===
            "function"
        ) {
            arma =
                armaEquipadaRochaV2();
        }

        if (!arma) {

            elemento.textContent =
                "👊 DESARMADO";

            return;
        }

        let texto =
            (arma.icone || "🔫") +
            " " +
            arma.nome;

        if (arma.municao) {

            texto +=
                " • " +
                (typeof rochaArmaCarregada !==
                    "undefined"
                    ? rochaArmaCarregada
                    : 0) +
                "/" +
                (arma.capacidade || "?");
        }

        elemento.textContent =
            texto;
    }

    window.atualizarHUDArmaV3 =
        atualizarHUDArmaV3;

    atualizarHUDArmaV3();

    setInterval(
        atualizarHUDArmaV3,
        500
    );

})();

