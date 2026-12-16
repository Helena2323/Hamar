const OSTUKORVI_VOTI = "hamar-ostukorv";
const OODATUD_TOOTEKOODID = ["jaatis", "latte", "roos"];
const tootevalik = document.querySelector(".tootevalik");
let kataloog = typeof tooted === "undefined" ? null : tooted;
let kataloogKehtiv =
    kataloog !== null &&
    typeof kataloog === "object" &&
    !Array.isArray(kataloog);

function kasToodeKehtiv(toode) {
    return Boolean(
        toode &&
        typeof toode === "object" &&
        typeof toode.nimi === "string" &&
        toode.nimi.trim() !== "" &&
        Number.isSafeInteger(toode.hind) &&
        toode.hind >= 0
    );
}

function valideeriTootekataloog(uusKataloog) {
    if (!uusKataloog ||
        typeof uusKataloog !== "object" ||
        Array.isArray(uusKataloog)) {
        throw new Error("Tootekataloog peab olema objekt.");
    }

    const valideeritud = Object.create(null);

    for (const [id, toode] of Object.entries(uusKataloog)) {
        if (!OODATUD_TOOTEKOODID.includes(id)) {
            throw new Error(`Tundmatu tootekood: ${id}`);
        }

        if (!kasToodeKehtiv(toode)) {
            throw new Error(`Toote ${id} nimi või sendihind on vigane.`);
        }

        if (toode.kirjeldus !== undefined &&
            toode.kirjeldus !== null &&
            typeof toode.kirjeldus !== "string") {
            throw new Error(`Toote ${id} kirjeldus peab olema tekst või NULL.`);
        }

        valideeritud[id] = {
            nimi: toode.nimi,
            kirjeldus: typeof toode.kirjeldus === "string"
                ? toode.kirjeldus
                : "",
            hind: toode.hind
        };
    }

    return valideeritud;
}

let kataloogTaielik = kataloogKehtiv &&
    OODATUD_TOOTEKOODID.every((id) =>
        Object.hasOwn(kataloog, id) && kasToodeKehtiv(kataloog[id])
    );
const ostukorviLaadimiseTulemus = loeOstukorv();
const ostukorv = ostukorviLaadimiseTulemus.korv;
let ostukorviMuudetav =
    ostukorviLaadimiseTulemus.salvestusKehtiv && kataloogTaielik;
let ostukorviTeade = null;

function uuendaTootekataloogi(uusKataloog) {
    const valideeritud = valideeriTootekataloog(uusKataloog);
    kataloog = valideeritud;
    kataloogKehtiv = true;
    kataloogTaielik = OODATUD_TOOTEKOODID.every((id) =>
        Object.hasOwn(kataloog, id) && kasToodeKehtiv(kataloog[id])
    );
    ostukorviMuudetav =
        ostukorviLaadimiseTulemus.salvestusKehtiv && kataloogTaielik;

    kuvaTootevalik();
    kuvaOstukorv();
}

function loeOstukorv() {
    let salvestatud;

    try {
        salvestatud = localStorage.getItem(OSTUKORVI_VOTI);
    } catch {
        return {
            korv: Object.create(null),
            salvestusKehtiv: false,
            viga: "Ostukorvi salvestust ei saanud lugeda; andmeid ei muudetud."
        };
    }

    if (salvestatud === null) {
        return {
            korv: Object.create(null),
            salvestusKehtiv: true,
            viga: null
        };
    }

    let andmed;

    try {
        andmed = JSON.parse(salvestatud);
    } catch {
        return {
            korv: Object.create(null),
            salvestusKehtiv: false,
            viga: "Ostukorvi salvestus on vigane; algset väärtust ei muudetud."
        };
    }

    if (!andmed || typeof andmed !== "object" || Array.isArray(andmed)) {
        return {
            korv: Object.create(null),
            salvestusKehtiv: false,
            viga: "Ostukorvi salvestuse kuju on vigane; algset väärtust ei muudetud."
        };
    }

    const korv = Object.create(null);

    for (const [id, kogus] of Object.entries(andmed)) {
        if (id.trim() === "" || !Number.isSafeInteger(kogus) || kogus <= 0) {
            return {
                korv: Object.create(null),
                salvestusKehtiv: false,
                viga: "Ostukorvi kirje on vigane; algset väärtust ei muudetud."
            };
        }

        korv[id] = kogus;
    }

    return {
        korv,
        salvestusKehtiv: true,
        viga: null
    };
}

function vormindaHind(hind) {
    return (hind / 100).toFixed(2).replace(".", ",") + " €";
}

function kuvaTootevalik() {
    if (!tootevalik) {
        return;
    }

    tootevalik.replaceChildren();

    if (kataloogKehtiv) {
        for (const [id, toode] of Object.entries(kataloog)) {
            if (!kasToodeKehtiv(toode)) {
                continue;
            }

            const kaart = document.createElement("article");
            kaart.className = "toode";

            const nimi = document.createElement("h3");
            nimi.textContent = toode.nimi;

            const kirjeldus = document.createElement("p");
            kirjeldus.textContent =
                typeof toode.kirjeldus === "string" ? toode.kirjeldus : "";

            const hind = document.createElement("p");
            hind.textContent = vormindaHind(toode.hind);

            const nupp = document.createElement("button");
            nupp.type = "button";
            nupp.className = "lisa-ostukorvi";
            nupp.dataset.id = id;
            nupp.textContent = "Lisa ostukorvi";
            nupp.disabled = !ostukorviMuudetav;
            nupp.addEventListener("click", () => {
                muudaKogust(id, 1);
            });

            kaart.append(nimi, kirjeldus, hind, nupp);
            tootevalik.appendChild(kaart);
        }
    }

    if (!kataloogTaielik || !ostukorviMuudetav) {
        const teade = document.createElement("p");
        teade.setAttribute("role", "status");

        if (!ostukorviLaadimiseTulemus.salvestusKehtiv) {
            teade.textContent = ostukorviLaadimiseTulemus.viga;
        } else if (!kataloogTaielik) {
            teade.textContent =
                "Tootekataloog pole täielik; ostukorvi muudatused on ajutiselt välja lülitatud.";
        } else {
            teade.textContent =
                "Ostukorvi salvestus pole saadaval; ostukorvi muudatused on välja lülitatud.";
        }

        tootevalik.appendChild(teade);
    }
}

function salvestaOstukorv() {
    if (!ostukorviMuudetav) {
        return false;
    }

    try {
        localStorage.setItem(
            OSTUKORVI_VOTI,
            JSON.stringify(ostukorv)
        );
        ostukorviTeade = null;
        return true;
    } catch {
        ostukorviTeade =
            "Ostukorvi salvestamine ebaõnnestus; muudatus jäeti salvestamata.";
        return false;
    }
}

function muudaKogust(id, muutus) {
    if (!ostukorviMuudetav ||
        !Number.isSafeInteger(muutus) ||
        muutus === 0) {
        return;
    }

    const toodeOlemas = Object.hasOwn(kataloog, id);

    if (!toodeOlemas && muutus > 0) {
        return;
    }

    const eelmineKogus = Object.hasOwn(ostukorv, id) ? ostukorv[id] : 0;
    const uusKogus = eelmineKogus + muutus;

    if (!Number.isSafeInteger(uusKogus)) {
        return;
    }

    if (uusKogus <= 0) {
        delete ostukorv[id];
    } else {
        ostukorv[id] = uusKogus;
    }

    if (!salvestaOstukorv()) {
        if (eelmineKogus === 0) {
            delete ostukorv[id];
        } else {
            ostukorv[id] = eelmineKogus;
        }
        kuvaOstukorv();
        return;
    }

    kuvaOstukorv();
}

function kuvaOstukorv() {
    const sisu = document.querySelector("#ostukorv p");

    if (!sisu) {
        return;
    }

    sisu.replaceChildren();

    if (!ostukorviLaadimiseTulemus.salvestusKehtiv) {
        sisu.textContent = ostukorviLaadimiseTulemus.viga;
        return;
    }

    const kirjed = Object.entries(ostukorv);

    if (kirjed.length === 0) {
        sisu.textContent = "Sinu ostukorv on tühi.";
        if (ostukorviTeade) {
            sisu.textContent += ` ${ostukorviTeade}`;
        }
        return;
    }

    let summa = 0;
    let kõigiHindTeada = true;

    for (const [id, kogus] of kirjed) {
        const toode = kataloogKehtiv &&
            Object.hasOwn(kataloog, id) &&
            kasToodeKehtiv(kataloog[id])
            ? kataloog[id]
            : null;

        const rida = document.createElement("span");

        if (toode) {
            const reaSumma = toode.hind * kogus;
            summa += reaSumma;
            rida.textContent =
                `${toode.nimi} × ${kogus} — ${vormindaHind(reaSumma)} `;
        } else {
            kõigiHindTeada = false;
            rida.textContent =
                `${id} × ${kogus} — toodet pole kataloogis; hinda ei arvutata `;
        }

        const nupud = [];

        if (ostukorviMuudetav) {
            if (toode) {
                const miinus = document.createElement("button");
                miinus.type = "button";
                miinus.textContent = "−";
                miinus.addEventListener("click", () => {
                    muudaKogust(id, -1);
                });
                nupud.push(miinus);

                const pluss = document.createElement("button");
                pluss.type = "button";
                pluss.textContent = "+";
                pluss.addEventListener("click", () => {
                    muudaKogust(id, 1);
                });
                nupud.push(pluss);
            }

            const eemalda = document.createElement("button");
            eemalda.type = "button";
            eemalda.textContent = "Eemalda";
            eemalda.addEventListener("click", () => {
                muudaKogust(id, -kogus);
            });
            nupud.push(eemalda);
        }

        sisu.append(rida, ...nupud, document.createElement("br"));
    }

    const kokku = document.createElement("strong");
    kokku.textContent = kõigiHindTeada
        ? "Kokku: " + vormindaHind(summa)
        : "Kokku: arvutamiseks puudub vähemalt ühe toote hind.";
    sisu.appendChild(kokku);

    if (ostukorviTeade || !kataloogTaielik) {
        const teade = document.createElement("span");
        teade.textContent = ostukorviTeade ||
            "Tootekataloog pole täielik; ostukorvi muudatused on ajutiselt välja lülitatud.";
        sisu.append(document.createElement("br"), teade);
    }
}

window.hamarPood = Object.freeze({
    uuendaTootekataloogi
});

kuvaTootevalik();
kuvaOstukorv();
