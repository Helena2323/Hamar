(function (global) {
    "use strict";

    const lubatudTootekoodid = new Set(["jaatis", "latte", "roos"]);
    const valitavadValjad = "toote_kood, nimi, kirjeldus, hind";

    function valideeri(andmed) {
        if (!Array.isArray(andmed)) {
            throw new Error("Supabase tagastas oodatud loendi asemel vigase vastuse.");
        }

        const koodid = new Set();
        const valideeritud = [];

        for (const toode of andmed) {
            if (!toode || typeof toode !== "object") {
                throw new Error("Toote andmed on vigased.");
            }

            if (typeof toode.toote_kood !== "string" ||
                toode.toote_kood.trim() === "") {
                throw new Error("Toote toote_kood peab olema mittetühi tekst.");
            }

            if (!lubatudTootekoodid.has(toode.toote_kood)) {
                throw new Error(`Tundmatu tootekood: ${toode.toote_kood}`);
            }

            if (koodid.has(toode.toote_kood)) {
                throw new Error(`Päring tagastas korduva tootekoodi: ${toode.toote_kood}`);
            }

            if (typeof toode.nimi !== "string" || toode.nimi.trim() === "") {
                throw new Error(`Toote ${toode.toote_kood} nimi peab olema mittetühi tekst.`);
            }

            if (toode.kirjeldus !== null &&
                typeof toode.kirjeldus !== "string") {
                throw new Error(`Toote ${toode.toote_kood} kirjeldus peab olema tekst või NULL.`);
            }

            if (!Number.isSafeInteger(toode.hind) || toode.hind < 0) {
                throw new Error(`Toote ${toode.toote_kood} hind peab olema täisarv sentides.`);
            }

            koodid.add(toode.toote_kood);
            valideeritud.push({
                toote_kood: toode.toote_kood,
                nimi: toode.nimi,
                kirjeldus: toode.kirjeldus,
                hind: toode.hind
            });
        }

        return valideeritud;
    }

    async function laadi(klient) {
        if (!klient || typeof klient.from !== "function") {
            throw new Error("Supabase'i klient puudub või on vigane.");
        }

        const { data, error } = await klient
            .from("tooted")
            .select(valitavadValjad)
            .eq("avaldatud", true)
            .order("id", { ascending: true });

        if (error) {
            throw error;
        }

        return valideeri(data);
    }

    global.HamarSupabaseTooted = Object.freeze({ laadi, valideeri });
})(window);
