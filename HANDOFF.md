# Hämara projekti hetkeseis

Uuendatud: 27.11.2026

## Tehtud

- Arenduskeskkond ja GitHub on seadistatud.
- Äriplaan, esitlus ja projektiplaan on analüüsitud.
- Loodud index.html, style.css, script.js ja tooted.js.
- Lisatud navigatsioonimenüü ja kolm näidistoodet.
- Veebileht on avaldatud GitHub Pagesis.
- Tooteandmed on HTML-ist eraldatud.
- Tootekaardid luuakse automaatselt JavaScriptiga.
- Ostukorvi lisamine ja kogusumma arvutamine töötavad.
- Ostukorvis saab koguseid muuta ja tooteid eemaldada.
- Ostukorv salvestatakse localStorage abil.
- Ostukorvi funktsionaalsus on testitud.
- Projektiplaan ja töölogi on uuendatud.

## Kinnitatud kujundus

- Stiil: elegantne, hubane ja ajatu.
- Logo: HÄMAR, väikese leegiga kirja all.
- Elevandiluu: #F6F0EA
- Kašmiir: #E5D4CB
- Vanaroosa: #C5A2A1
- Ploomipruun: #62464A
- Espresso: #392E2B
- Kasutada originaalseid tootefotosid.
- Võimaldada hooajalise avalehe sisu muutmist.

## Järgmised sammud

- Kujundada ostukorv ja nupud.
- Rakendada kinnitatud veebilehe kujundus.
- Lisada tootepildid ja kollektsioonid.
- Kohandada veebileht mobiilseadmetele.
- Ühendada Supabase'i andmebaas.
- Luua turvaline halduspaneel.
- Lisada eritellimuste võimalus.
- Lisada tellimuste ja uudiskirja funktsioonid.
- Lisada tarne- ja makselahendused.
- Testida funktsionaalsust ja turvalisust.

## Töö jätkamine

- Järgi AGENTS.md tööreegleid.
- Säilita olemasolevad failid ja logikirjed.
- Kontrolli ja testi iga arendusetappi.
- Kasuta tokeneid säästlikult.
- Eelista tasuta lahendusi.

## Viimane seis – 21.11.2026

- Hämara värvipalett on rakendatud.
- Logo on täiendatud täpi ja kaarja joonega.
- Tootekaardid, nupud ja ostukorv on kujundatud.
- Lisatud mobiilivaate CSS-reeglid.

Järgmisena lisada avalehe küünlafoto ja testida mobiilivaadet.

## Viimane seis – 23.11.2026

- Hämara logo on täiendatud väikese leegiga.
- Loodud logo-leek.svg fail.
- Päise kujundus on korrastatud.
- Logo ja päis on brauseris kontrollitud.

Järgmine samm: lisada avalehele küünlafoto ja täiustada kujundust.

## Viimane seis – 24.11.2026

- Avalehe tutvustusala on kujundatud õrna CSS-valguslaigu, selgema teksti ja „Avasta küünlad” lingiga.
- Kasutatud on kinnitatud värvipaletti; pilte ega väliseid teeke ei lisatud.
- Logo, navigatsioon, ostukorv ja olemasolevad funktsioonid säilitati.
- Lauaarvuti- ja mobiilivaates kontrolliti, et horisontaalset ülevoolu pole ning link viib toodete juurde.
- Ostukorvis kontrolliti toote lisamist, koguse suurendamist ja vähendamist, koguhinna muutumist, toote eemaldamist ning sisu säilimist pärast lehe värskendamist; kõik toimis.

Järgmine samm: lisada päris küünlafotod ja täiustada toodete esitlust.

## Supabase'i proovileht – 24.11.2026

- Loodud `supabase-proov.html`, mida poe navigatsioon ei ava.
- Leht teeb ainult lugemispäringu tabelisse `public.tooted`, küsides välju `id` ja `nimi` ning piirates tulemuse tingimusega `avaldatud = true`.
- Project URL-i ja publishable-võtme jaoks on failis selgelt märgitud kohad; secret/service_role-võtit ei kasutata.
- Lehel pole andmete lisamise, muutmise ega kustutamise päringuid.
- Brauseris kontrolliti puuduva seadistuse teadet. Päris Supabase'i ühendust ei saanud kontrollida, sest URL ja publishable-võti pole projekti lisatud.
- Tulevase halduspaneeli nõue: võimaldada toodete, hindade ja fotode haldamist ning hooajalise veebilehe sisu ja kujundusvariandi muutmist. Kujundusvalikud peavad olema ette määratud, mitte vabalt sisestatav HTML või CSS.

Järgmine samm: lisada proovilehele Project URL ja publishable-võti ning kontrollida päringut RLS-reeglitega enne poe ühendamist.

## Töö jätkamine – 24.11.2026

- Live Server on paigaldatud; `supabase-proov.html` pole sellega veel avatud.
- Proovilehe Project URL on seadistatud, kuid publishable-võtme väli on kohatäitja. Varem sinna sisestatud secret-vormingus väärtus eemaldati; selle väärtust ei dokumenteerita ega kasutata.
- Brauseris kontrolliti proovilehe puuduva seadistuse teadet. Päris Supabase'i päringut pole veel tehtud.
- Proovileht ja dokumentide muudatused on kohalikus tööpuus; commit'i ega push'i ei tehtud.
- Node.js pole saadaval, mistõttu `node --check` süntaksikontrolli ei saanud käivitada. Proovilehe skript laaditi brauseris puuduva seadistuse haruga.

Järgmine samm: ava `supabase-proov.html` Live Serveriga, lisa Supabase'i publishable-võti ning kontrolli ühendust. Tühja tabeli korral peab leht teatama, et ühendus töötab, kuid avaldatud tooteid veel pole.

## Töö jätkamine – 25.11.2026

- Supabase'i proovilehe ühendus õnnestus ja päring tabelisse `public.tooted` töötas.
- Tabel oli tühi ning olemas oli viis RLS-reeglit.
- Toodete lisamise reeglis kontrolliti kindlat `auth.uid()` väärtust.
- Veebilehe koodi ega andmebaasi selles etapis ei muudetud.

Järgmine samm: selle kontrolli põhjal uut arendusetappi ei määratud.

## Administraatori sisselogimine – 25.11.2026

- Loodud eraldi `admin-login.html`; poe ostukorvi, tooteloogikat ega andmebaasi ei muudetud.
- Supabase Auth kasutab e-posti/parooli ja publishable-võtit. Administraatoriõiguse kontroll nõuab serverist loetud `app_metadata.role=admin` väärtust; seda pole kasutajaandmetesse ega koodi vaikimisi määratud.
- Admini vaade ei sisalda veel toodete lisamise, muutmise ega kustutamise funktsioone. Tulevased andmebaasitoimingud peavad olema RLS-iga kaitstud.
- Varasema kontrolli järgi piirab olemasolev toodete lisamise RLS-reegel `auth.uid()` väärtust; selle kooskõla administraatori `app_metadata` rolliga pole kontrollitud.
- Brauseris kontrolliti lehe ja Supabase'i teegi laadimist ning et administraatori ala on esialgu peidetud. Päris sisselogimist ja õiguse kontrolli pole kontoga testitud.
- Git-ajaloos varem olnud salajase kujuga Supabase'i võtme kehtivus ja roteerimine on teadmata; ära kasuta vana võtit ning kontrolli/tühista see Supabase'i halduses.

Järgmine samm: pärast ajaloolise võtme tühistamise kontrolli testida sisselogimist brauseris ühe administraatori- ja ühe mitte-administraatori kontoga.

## Supabase'i Secret API võtme seis – 25.11.2026

- Kasutaja kinnituse järgi kustutati Supabase'i default Secret API key; juhtpaneel kuvati teated „Successfully deleted secret key” ja „No secret API keys found”. Publishable-võti jäi alles.
- Giti ajaloolist võtit kustutatud võtmega ei võrreldud. Seetõttu ei ole kinnitatud, et ajalooline võti oli kustutatud võti, ega märgita ajaloolise võtme riski lahendatuks.
- Veebilehe koodi ega projektifaile selles etapis ei muudetud.

Pooleli: ajaloolise võtme ja kustutatud võtme vastavus ning ajaloolise võtme tühistamise staatus on kinnitamata.

## Brändinime ühtlustamine – 25.11.2026

- Veebilehe logo kuvatakse ametliku nimega „Hämar“; halduspaneeli ja Supabase'i proovilehe pealkirjad kasutavad sama kuju.
- Tavalises lausetekstis säilitati grammatiliselt korrektne „Hämara“; Log.md ajaloolisi sissekandeid ei muudetud.
- Brauseris kontrolliti avalehte, Supabase'i proovilehte ja halduspaneeli. Proovilehe lugemispäring toimis ning tooteid ei tagastanud; administraatori sisselogimist ei testitud.

## Logo kirjakuju taastamine – 25.11.2026

- Kinnitatud logomärk on „HÄMAR“; CSS kuvab sõna suurtähtedega ning säilitab kirjastiili, tähevahe, leegi ja kaare.
- Brauseris kontrolliti logo visuaalset kuju ja SVG-dekoratsiooni.
- Halduspaneeli pealkiri „Hämar – halduspaneel“ säilis.

## Halduspaneeli logo – 25.11.2026

- `admin-login.html` päises kuvatakse kinnitatud HÄMARi logotüüp olemasoleva `logo-leek.svg` sümboli ja kaarega; all on eraldi „Halduspaneel“ pealkiri.
- Mobiilivaate logo suurus on kohandatud; brauseris kontrolliti logo ja pealkirja.
- Sisselogimisfunktsioone, värve ega turvakontrolle ei muudetud. Sisselogimist ei testitud.

## Sisselogimisväljade kontroll – 25.11.2026

- E-posti ja parooli väljad kontrolliti puhtas brauserivaates arvutis ja mobiilis ilma ajutise CSS-ita; mõlemad olid nähtavad, 44 px kõrged ning klaviatuurifookusega kasutatavad.
- Mobiilivaates ei esinenud horisontaalset ülevoolu. Sisestusväljade väärtusi ei loetud, kuvata ega salvestatud.
- Väljad olid korras ja koodimuudatust ei tehtud.

## Admini sisselogimislehe teksti lihtsustamine – 25.11.2026

- Eemaldati kolm kasutajale nähtavat tehnilist selgitust. Logo, „Halduspaneel“, sisselogimisväljad ning Supabase Authi ja administraatoriõiguste JavaScript säilitati.
- Arvuti- ja mobiilivaadet kontrolliti 1280 × 900 ning 375 × 812 mõõtudes; eemaldatud tekstid puudusid ja horisontaalset ülevoolu polnud.
- Päris sisselogimist ei testitud.

## Admini algse teatekasti eemaldamine – 25.11.2026

- Tühi algne `#status` ala on peidetud; dünaamiliste veateadete ja edukinnituste kuvamine säilib.
- Arvuti- ja mobiilivaates kontrolliti, et algset teatekasti pole ning veateate ja õiguse kinnituse teksti korral ilmub teateala nähtavale.
- Supabase Authi ega administraatoriõiguste kontrolli JavaScripti ei muudetud. Päris sisselogimist ei testitud.

## Püsivad turvanõuded – 26.11.2026

- Iga uut funktsiooni tuleb turvalisuse seisukohalt kontrollida enne valmiks lugemist.
- Saladusi ei salvestata ega avaldata; aruannetes eristatakse kontrollitud faktid, võimalikud riskid ja kontrollimata väited.
- Enne andmeid muutvate Supabase'i funktsioonide lisamist kontrollitakse administraatoriõigusi ja RLS-reegleid.
- Supabase'i turvaseadeid ega Giti ajalugu ei muudeta ilma projekti omaniku nõusolekuta.
- Log.md ja HANDOFF.md peavad kajastama tööetapi muudatusi, kontrolle ja tulemusi.

Kontroll: AGENTS.md juhiseid täiendati olemasolevaid punkte dubleerimata. Muudatusi kontrolliti diff'i ja whitespace'i kontrolliga; koodi, Supabase'i seadeid ega Giti ajalugu ei muudetud.

## Planeeritud tulevased funktsioonid – 27.11.2026

- Staatus: kõik alltoodud funktsioonid on planeeritud; neid ei ole veel rakendatud.
- Tootegaleriid.
- Mobiilimenüü.
- Tellimuse õnnestumise leht.
- Automaatsed tellimuse kinnituse ja saatmise e-kirjad.
- Halduspaneelist hallatavad hooajalised pakkumised.
- Halduspaneelist toodete, hindade ja fotode haldamine ning hooajalise avalehe sisu muutmine on juba varasemalt planeeritud; seda nõuet siin ei dubleerita.

## Supabase'i proovilehe pealkiri – 27.11.2026

- Nähtav pealkiri muudeti kujule „HÄMAR – Supabase'i ühenduse proov“; brauseri vahelehe pealkiri, kujundus ja Supabase'i ühenduse funktsioonid jäid muutmata.
- Brauseris kontrolliti, et nähtav pealkiri kuvatakse soovitud kujul. Leht teatas, et ühendus toimib ja avaldatud tooteid veel pole; see oli proovilehe olemasoleva lugemispäringu tulemus.

## Supabase'i `public.tooted` kontroll – 27.11.2026

- Kasutaja edastatud kontrollitulemuse järgi on tabeli RLS sisse lülitatud (`relrowsecurity = true`) ja tuvastati viis toodete RLS-reeglit. Reeglite täielikke tingimusi siin ei dokumenteeritud.
- Administraatori testtoote lisamise, muutmise ja kustutamise test õnnestus. Testtehingud lõpetati `ROLLBACK`-iga, seega testandmeid ei salvestatud.
- Anonüümsel kasutajal puuduvad tabeli tasemel `UPDATE`- ja `DELETE`-õigused.
- Tavalise sisseloginud kasutaja muutmise ja kustutamise testid andsid vastavalt 0 muudetud ja 0 kustutatud rida. Seda tulemust ei esitata eraldi tõendina kõigi RLS-reeglite turvalisuse kohta.
- Avaldatud toodete päring tagastas 0 toodet ning eraldi loendus kinnitas, et tabelis oli 0 toodet. Seetõttu ei tõesta avaldatud toodete nähtavuse kontroll poliitika toimimist olemasolevate ridade korral.
- Administraatori testtoote CRUD-test ei tõenda `admin-login.html` päris kasutajaga sisselogimist; see on endiselt kontrollimata.

## Supabase'i API-võtme turvakontroll – 27.11.2026

- Giti ajaloost leiti `sb_secret_` tüüpi Supabase'i võti; see ei olnud `service_role` JWT. Võtme väärtust ei dokumenteerita.
- Kättesaadava kohaliku Giti ajaloo järgi asus leid commit'is `97495bb25ef903e6c4531db405387bc64b8c9873`, mis ei ole `main`-i ega `origin/main`-i ajaloos; leidu nähti ainult kohalikus checkpoint-viites. Kontroll ei leidnud tõendit, et see commit jõudis GitHubi, kuid ei välista teisi kustutatud harusid või koopiaid.
- Praegustes failides kasutatakse ainult brauserisse sobivaid publishable-võtmeid; aktiivset `sb_secret_` ega `service_role` võtit ei tuvastatud.
- 25.11.2026 dokumenteeriti vaikimisi Secret API key kustutamine ja tühjade võtmete loend, kuid ajaloolist võtit kustutatuga ei võrreldud. Just selle võtme tühistamine on seetõttu kinnitamata.
- Turvaülevaate koondaruanne on failis [SECURITY-REVIEW.md](./SECURITY-REVIEW.md); see eristab kinnitatud asjaolud, võimalikud riskid ja kontrollimata väited.

## Järgmised sammud

1. Ühendada poe tooted Supabase'ist loetud avaldatud toodetega, kasutades `toote_kood` väärtusi `jaatis`, `latte` ja `roos` ostukorvi stabiilsete ID-dena.
2. Säilitada hinnad täisarvuliste sentidena (`2490`, `2990`, `1990`) ning kasutada olemasolevat eurodes vormindamist ja ostukorvi loogikat.
3. Testida toodete laadimist, anonüümset RLS-lugemist, hinnavormingut, ostukorvi taastamist ja veaolukordi; RLS-i kõiki reegleid ei loeta veel testituks.
4. Jätkata administraatori halduspaneeli arendamist, jõustades andmebaasiõigused RLS-i või usaldatud serveripoolse kontrolliga.

## Viimane seis – 10.12.2026

- Supabase Dashboardi **Secret API keys** jaotises kuvati „No secret API keys found“. See kinnitab, et kontrollimise ajal ei olnud loendis aktiivseid uusi secret-tüüpi API-võtmeid. Ajaloolise võtme täpne tühistamise aeg ja seos varem leitud võtmega jäävad kinnitamata.
- Kasutaja edastatud ainult lugemiseks SQL-päringute järgi oli `public.tooted` tabelis 9 veergu: `id` (`bigint`, NOT NULL, vaikeväärtus puudub), `created_at` (`timestamp with time zone`, NOT NULL, `now()`), `nimi` (`text`, NOT NULL), `kirjeldus` (`text`, NULL), `hind` (`numeric`, NOT NULL), `pildi_url` (`text`, NULL), `avaldatud` (`boolean`, NOT NULL, `false`), `laoseis` (`integer`, NOT NULL, `0`) ja `updated_at` (`timestamp with time zone`, NULL, `now()`).
- Piirangute kontroll leidis ühe piirangu: `tooted_pkey` – `PRIMARY KEY (id)`.
- Kontrolli käigus ei muudetud API-võtmeid, andmebaasi seadeid ega andmeid; veebilehe koodi, kujundust ja ostukorvi ei muudetud.
- Järgmine samm: valmistada ette kolme näidistoote lisamine, kontrollida hindade ühikut sentides ning säilitada olemasolevad ostukorvi ID-d.

## `toote_kood` veeru lisamine – 10.12.2026

- Kasutaja edastatud tulemuse järgi kontrolliti enne muudatust, et `public.tooted` tabel oli tühi ja `toote_kood` veerg puudus.
- Lisati `toote_kood` veerg tüübiga `text`, lubades `NULL` väärtusi, ning unikaalsuspiirang `tooted_toote_kood_key`.
- Kasutaja edastatud kontrolli järgi kontrolliti pärast muudatust veeru tüüpi ja UNIQUE-piirangut.
- Tooteid andmebaasi ei lisatud; veebilehe koodi ega turvaseadeid selles etapis ei muudetud.
- Järgmine samm: valmistada ette kolme näidistoote lisamine, kontrollida hindade ühikut sentides ning säilitada olemasolevad ostukorvi ID-d.

## Kolme näidistoote lisamine ja anonüümse nähtavuse kontroll – 10.12.2026

- Kasutaja edastatud INSERT-tulemuse järgi lisati tabelisse kolm toodet: `id` 1 / `jaatis` / 2490 senti, `id` 2 / `latte` / 2990 senti ja `id` 3 / `roos` / 1990 senti. Kõigil on `avaldatud = false` ja `laoseis = 0`; päring tagastas kolm lisatud rida.
- Anonüümse külastaja õigustes tehtud `SELECT COUNT(*)` tulemus oli 0 nähtavat rida.
- Kuna kõik kolm toodet on avaldamata, ei kinnita see tulemus avaldatud toote nähtavust ega tõenda üksi, kas RLS lubab anonüümset lugemist avaldatud toodetest. RLS-i tingimuste täielik kontroll ja avaldatud toote test on pooleli.
- Järgmine samm: kontrollida RLS-reegleid ning anonüümse külastaja avaldatud toote lugemist enne veebilehe ühendamist; avaldamiseks või turvareeglite muutmiseks küsida eraldi kinnitus.

## Avaldatud testtoote anonüümse lugemise kontroll – 10.12.2026

- Kasutaja edastatud tulemuse järgi andis ajutise avaldatud testtoote anonüümne lugemine `PASS` ja 1 nähtava rea.
- Test tehti `BEGIN` ja `ROLLBACK` abil; ajutist testtoodet püsivalt ei salvestatud.
- Järeldus piirdub kontrollitud avaldatud/avaldamata lugemisjuhtudega: kolm avaldamata näidistoodet jäid anonüümsele külastajale nähtamatuks ning avaldatud testtoode oli nähtav. RLS-i kõigi reeglite testimist ei märgita lõpetatuks.
- Tulemused on kasutaja edastatud; veebilehe koodi, Supabase'i andmeid ega turvareegleid selles tööetapis ei muudetud.
- Järgmine samm: ühendada `tooted.js` andmed Supabase'i lugemispäringuga, kasutades stabiilse identifikaatorina `toote_kood` väärtusi, hoides hinnad sentides ning säilitades ostukorvi ID-d ja laadimise vea korral olemasolevad ostukorvi andmed.

## Tööpäeva lõppseis – 10.12.2026

- Valmis: lisati kolm näidistoodet (`jaatis`, `latte`, `roos`; hinnad 2490, 2990 ja 1990 senti; kõigil `avaldatud = false`, `laoseis = 0`) ning dokumenteeriti anonüümse lugemise kontrollid. Andmebaasi lisamise ja RLS-testi tulemused on kasutaja edastatud.
- Kontrollitud: kolme avaldamata toote anonüümne `COUNT` oli 0; ajutise avaldatud testtoote lugemine andis `PASS` (1 rida) ning `ROLLBACK` jättis testtoote püsivalt lisamata. Need tulemused ei kata kõiki RLS-reegleid.
- Dokumenteerimise commit `b0fded3` on tööharusse `feat/issue-5-supabase-tooted` push'itud. Enne commit'i läbis `git diff --check`; lõppkontrollis oli tööpuu puhas ja kohalik haru GitHubi haruga sünkroonis.
- Veebirakenduse teste ei käivitatud, sest veebilehe koodi ei muudetud.
- Pooleli: veebileht ei loe veel tooteid Supabase'ist. Avaldatud toodete päring ei näita praeguseid kolme toodet enne nende avaldamist; andmete või turvaseadete muutmine vajab eraldi kinnitust.
- Homme jätkata poe ühendamise ettevalmistusest: vaadata üle `tooted.js` ja ostukorvi laadimise järjekord, kasutada `toote_kood` väärtusi püsivate ostukorvi ID-dena, hoida hinnad sentides ning kavandada laadimis- ja veatestid. Kujundus ja olemasolevad ostukorvid peavad säilima.
- Täna ei muudetud veebilehe koodi, Supabase'i andmeid ega turvareegleid; issue #5 jääb avatuks ja pooleli.

## Supabase'i tootepäringu eraldiseisev proov – 16.12.2026

- Täiendati ainult `supabase-proov.html` faili; `index.html`, `script.js`, `style.css` ja `tooted.js` jäid muutmata.
- Proovileht loeb tabelist `public.tooted` välju `toote_kood`, `nimi` ja `hind`, filtreerib `avaldatud = true` ning valideerib tootekoodi teksti ja hinna täisarvuliste sentidena. Hinnad kuvatakse eurodes ja sentides; laadimine, tühi tulemus, edu ning vead on lehel eristatavad.
- Kasutatakse ainult olemasolevat publishable-võtit. Päring on ainult SELECT; `localStorage`-it ei kasutata ning andmeid ega RLS-reegleid ei muudetud.
- `git diff --check` läbis. Staatiline otsing ei leidnud proovilehelt andmete kirjutamise päringuid, `localStorage`-it ega `innerHTML`-i. Node.js pole saadaval, mistõttu süntaksikontroll jäi tegemata; päris brauseripäringut pole käivitatud.
- Kasutaja kinnitatud kolme toote `avaldatud = false` oleku tõttu on päris päringu oodatav tulemus tühi loend. Avaldamata tooteid ei muudeta ega testimiseks avaldata.
- Järgmine samm: käivitada proovileht Live Serveriga ja vaadata laadimis-, tühja tulemuse ning veaolekut. Tooteandmete positiivset renderdamist kontrollida eraldatud testvastusega; põhipoe Supabase'iga ühendamine on endiselt tegemata ja vajab eraldi kinnitust.

## Supabase'i proovilehe brauseritest – 16.12.2026

- Kasutaja käivitas `supabase-proov.html` faili Live Serveriga ning lehel kuvati: „Ühendus toimib, kuid avaldatud tooteid veel pole.“
- Anonüümse avaldatud toodete lugemise päring ja tühja tulemuse käsitlemine õnnestusid. Tühi tulemus on ootuspärane, sest kõik kolm näidistoodet on avaldamata.
- Selle testiga ei kontrollitud toodete hindade kuvamist, veaolekut ega ostukorvi toimimist. Põhipoe faile, Supabase'i andmeid ega RLS-reegleid ei muudetud.
- Järgmine samm: positiivse tooteloendi ja hinnavormingu kontroll eraldatud testvastusega; põhipoe muutmine ootab eraldi kinnitust.

## Fixture-režiimi brauseritest – 16.12.2026

- Kehtiv mälus olev fixture kuvati kolme tootega: `jaatis` / „Jäätisekokteili küünal” / 2490 senti / 24,90 €, `latte` / „Piparkoogi-latte küünal” / 2990 senti / 29,90 € ja `roos` / „Roos klaasis” / 1990 senti / 19,90 €.
- `invalid-price` fixture'i tekstina antud hind lükati tagasi ning osalist loendit ei kuvatud.
- `duplicate-code` fixture'i korduv `jaatis` kood lükati tagasi ning osalist loendit ei kuvatud.
- Fixture-režiimi brauserikontroll ei näidanud väliseid ressursipäringuid; fixture kasutab mälus olevaid andmeid ega laadinud Supabase'i teeki. Tavaline päringu URL säilitas Supabase'i ühenduse ning tagastas oodatud tühja tulemuse teate.
- `localStorage`-it, andmebaasi, RLS-reegleid ega põhipoe faile ei muudetud. Node.js pole saadaval; JavaScript käivitati ja testiti brauseris.
- Järgmine samm: käivita Live Serveris `?fixture=valid`, `?fixture=invalid-price` ja `?fixture=duplicate-code`. Tavapärase Supabase'i lugemise kontrollimiseks ava URL ilma `fixture` parameetrita.

## Ostukorvi isoleeritud testlahendus – 16.12.2026

- Lisati `ostukorv-test.html`. See laadib olemasoleva `script.js` eraldi iframe'i ning paigaldab ja kontrollib enne skripti käivitamist mälus oleva `localStorage`-simulaatori. Harness ei kasuta Supabase'i ega ühtegi uut sõltuvust.
- Brauseritestide tulemus: 3 läbitud, 5 ebaõnnestunud. Läbisid salvestatud ostukorvi taastamine, mälus oleva ostukorvi puutumatus kataloogi laadimise vea simulatsioonis ning lisamisnupu toimingu salvestamine ja taastamine uuel laadimisel.
- Ebaõnnestumised: alglaadimine kirjutas salvestuse korra üle; tühi kataloog muutis korvi `{}`-ks; osaline kataloog jättis alles ainult `jaatis` rea; vigane JSON asendati `{}`-ga. Puuduva `tooted` kataloogi korral jäi ostukorv muutmata, kuid `script.js` tekitas käsitlemata `ReferenceError`-i.
- Need tulemused kirjeldavad olemasoleva staatilise ostukorvikoodi käitumist, mitte Supabase'i päris laadimist; poe Supabase'i ühendust pole veel lisatud.
- Test kasutas ainult iframe'i mälusimulatsiooni. Kasutaja päris brauseri ostukorvi, Supabase'i andmeid ega RLS-reegleid ei muudetud. Põhipoe failid jäid muutmata.
- `git diff --check` läbis ning testfaili eraldi whitespace-kontroll oli korras. JavaScript käivitati brauseris; Node.js pole saadaval.
- Järgmine samm: küsida enne põhipoe ostukorvikoodi muutmist eraldi kinnitus ning seejärel parandada alglaadimise automaatne salvestus ja kataloogi vea käsitlemine.

## Viimane seis – ostukorvi kaitse – 16.12.2026

- `script.js` loeb ostukorvi kataloogist sõltumatult. Võti `hamar-ostukorv`, tootekoodid ja `{tootekood: kogus}` vorming säilivad.
- Alglaadimine ja ostukorvi kuvamine on kirjutusvabad. Ainult kehtiv ostukorvitoiming proovib salvestada; vigase JSON-i algväärtust ei kirjutata üle. Tühja, osalise või puuduva kataloogi korral on ostukorvitoimingud ajutiselt keelatud, read ja kogused säilitatakse ning tundmatuid hindu ei arvutata.
- `ostukorv-test.html` kontrollib kõiki kaheksat kaitsetesti. Brauseris läbisid 8/8, sh ostukorvi lisamine, taastamine, koguse muutmine, toote eemaldamine ja eurodes kogusumma. Test kasutab ainult iframe'i mälusimulatsiooni ega puuduta päris brauseri `localStorage`-it.
- JavaScripti käivitumine kontrolliti brauseris. Node.js pole saadaval. `git diff --check` läbis.
- Tööharu: `feat/issue-5-supabase-tooted`. Tööpuus on muudatused failides `script.js`, `ostukorv-test.html`, `Log.md` ja `HANDOFF.md`; commit'i ega push'i pole tehtud. Issue #5 on endiselt avatud.
- Järgmine samm: oodata kasutaja ülevaatust ja kinnitust enne GitHubi salvestamist. Põhipoe Supabase'i ühendust, andmeid ega turvareegleid selles tööetapis ei muudetud.

## Viimane seis – Supabase'i poe eelvaade – 16.12.2026

- `supabase-proov.html` sisaldab nüüd eraldiseisvat poe eelvaadet, mis kasutab olemasolevat `style.css`-i ja `script.js`-i. Ostukorv on iframe'is mälusimulatsiooniga isoleeritud; päris `localStorage`-it ei kasutata.
- Avaldatud toodete päring küsib ainult `toote_kood`, `nimi`, `kirjeldus` ja `hind` välju. See filtreerib `avaldatud = true`, kasutab publishable-võtit ning ei muuda Supabase'i andmeid ega RLS-reegleid.
- Fixture-testid: kolm näidistoodet kuvati vastavate koodide ja sentidest eurodeks vormindatud hindadega. Vigase hinna ja korduva koodi korral osalist nimekirja ei kuvatud. Laadimisvea fixture simuleerib veateadet.
- Päris päring õnnestus ja tagastas tühja loendi; see vastab teadaolevale seisule, kus kõik kolm toodet on avaldamata. Avaldatud päris tooteridade kuvamine jäi kontrollimata. Ostukorvi eelvaade ei muutnud oma algset mälusisu alglaadimisel.
- `ostukorv-test.html` läbis 8/8 testi; poe eelvaates kontrolliti toote lisamist, koguse muutmist ja eemaldamist mälusimulatsioonis. 390 px ja 1280 px vaadetes ei esinenud horisontaalset ülevoolu.
- `git diff --check` läbis. Muudatused on ainult `supabase-proov.html`, `Log.md` ja `HANDOFF.md`; avalik `index.html` ning ostukorvi ja staatilise kataloogi failid jäid muutmata. Commit'i ega push'i pole tehtud; issue #5 on avatud.
- Järgmine samm: oodata kasutaja kinnitust. Avaliku poe Supabase'i ühendust ei lülitata sisse enne eraldi otsust, eriti kuna päring tagastab hetkel tühja tulemuse.

## Viimane seis – eraldiseisev Supabase'i tootelaadur – 16.12.2026

- Lisatud `supabase-tooted.js` ekspordib funktsioonid `HamarSupabaseTooted.laadi(klient)` ja `HamarSupabaseTooted.valideeri(andmed)`. Laadur teeb ainult `SELECT`-päringu väljadele `toote_kood, nimi, kirjeldus, hind`, filtreerib `avaldatud = true` ning valideerib terve vastuse enne selle tagastamist.
- Laadur võtab Supabase'i kliendi argumendina, kasutades `supabase-proov.html` olemasolevat kliendiloomet ja publishable-võtit. Laadur ise ei sisalda võtmeid, ei käivita päringut automaatselt, ei kirjuta andmebaasi ega kasuta `localStorage`-it.
- Tühja vastust käsitletakse kehtiva tulemusena. Kood peab olema mittetühi, unikaalne ja üks olemasolevatest (`jaatis`, `latte`, `roos`); hind peab olema mittenegatiivne täisarv sentides. Vigase vastuse korral ei väljastata osalist kataloogi.
- `supabase-proov.html` kasutab nüüd uut laadurit. Brauseris läbisid `loader`, `empty`, `valid`, `invalid-price`, `duplicate-code` ja `load-error` fixture-testid. Päris Supabase'i SELECT tagastas 0 avaldatud toodet. Eelvaade kasutas mälusalvestust ning alglaadimisel tehti 0 ostukorvi kirjutust.
- `ostukorv-test.html` läbis 8/8 testi. Laaduri käivitumine kontrolliti brauseris; `node` pole saadaval. `git diff --check` läbis.
- Muudetud on ainult `supabase-tooted.js`, `supabase-proov.html`, `Log.md` ja `HANDOFF.md`. `index.html`, `script.js`, `style.css` ja `tooted.js` jäid muutmata. Supabase'i andmeid ega RLS-reegleid ei muudetud; commit'i ega push'i pole tehtud.
- Piirang: päris avaldatud tooteridu pole, mistõttu päris ridade kuvamine jäi kontrollimata. RLS-poliitikate kõiki tingimusi pole auditeeritud. Avaliku poe ühendamist ega laaduri automaatset käivitamist pole tehtud.
- Järgmine samm: oodata kasutaja ülevaatust ja GitHubi salvestamiseks eraldi kinnitust. Avaliku poe ühendus vajab eraldi luba.

## Viimane seis – staatilise poe regressioon ja ühenduse eelvaade – 16.12.2026

- Avalik `index.html` laadib endiselt staatilise `tooted.js` ja olemasoleva `script.js`-i. Supabase'i laadimismoodulit pole avalikus poes käivitatud.
- `supabase-proov.html` lisati `static-baseline` test, mis laadib isoleeritud iframe'is olemasoleva `tooted.js` ja `script.js` ning kasutab `style.css`-i. Enne poe koodi käivitamist paigaldatakse ja kontrollitakse ostukorvi mälusimulatsioon.
- Staatilise kataloogi brauseritest kuvati kõik kolm toodet õigete hindadega: 24,90 €, 29,90 € ja 19,90 €. Testkorv taastati õigete koguste ja 139,40 € summaga; alglaadimisel ei tehtud salvestuskirjutusi.
- Supabase'i laaduri fixture kontrollib kolme valideeritud toote kuvamist tootekaartidel ja kasutaja lisamistoimingut. Ostukorvi ainus testikirjutus läks mälusimulatsiooni. Tühja vastuse, vigase hinna, korduva koodi ja laadimisvea testid läbisid ilma testkorvi üle kirjutamata.
- Olemasolev `ostukorv-test.html` läbis 8/8 testi. Päris Supabase'i SELECT andis 0 avaldatud toodet; andmebaasi ega RLS-i ei muudetud.
- `index.html`, `script.js`, `style.css`, `tooted.js` ja `supabase-tooted.js` jäid muutmata võrreldes commit'iga `dc9d30e`. `git diff --check` läbis. Muudatused on `supabase-proov.html`, `Log.md` ja `HANDOFF.md`; commit'i ega push'i pole tehtud.
- Eelvaade kasutab päris poe kataloogi, skripti ja kujundust, kuid selle iframe'i markup on lihtsustatud ega ole täielik `index.html` koopia. Avaliku lehe täielik visuaalne regressioonikontroll jääb tulevasse etappi.
- URL-i `fixture` parameeter ei ole turvapiir. Kui proovileht on avalikult majutatud, kontrollivad loetavaid Supabase'i ridu publishable-võti ja RLS. RLS-reeglite kõiki tingimusi pole auditeeritud; päris avaldatud ridasid pole kuvamiseks saadaval.
- Järgmine samm: oodata kasutaja kinnitust GitHubi salvestamiseks. Avaliku poe Supabase'i käivitamine vajab uut eraldi kinnitust ja eelnevat RLS-i kontrolli.

## Viimane seis – asünkroonse kataloogi ettevalmistus – 16.12.2026

- `script.js` pakub nüüd `window.hamarPood.uuendaTootekataloogi(kataloog)` API-t. See valideerib kogu kataloogi enne selle kasutamist, uuendab poe vaadet mälus ning ei kirjuta kataloogi laadimisel ega kuvamisel ostukorvi.
- Tühi või osaline kataloog ei kustuta ostukorvi. Puuduvad tootekoodid ja kogused kuvatakse edasi ilma oletusliku hinnata; ostukorvitoimingud on kuni täieliku kataloogini välja lülitatud. Vigane kataloog lükatakse tervikuna tagasi enne poe oleku muutmist.
- `supabase-proov.html` kontrollib nüüd API-t pärast poe skripti laadimist; staatilise regressiooni korral kasutatakse endiselt tegelikku `tooted.js` faili. Testostukorv on jätkuvalt enne `script.js` käivitamist mälus isoleeritud.
- Brauseris läbisid `static-baseline`, `loader`, `valid`, `empty`, `partial`, `invalid-price`, `duplicate-code` ja `load-error`. `ostukorv-test.html`: 8/8 testi. Staatilise poe hinnad ja korvi taastamine jäid ootuspäraseks; andmebaasi ja päris `localStorage`-it ei muudetud.
- `index.html`, `tooted.js`, `style.css` ja `supabase-tooted.js` jäid muutmata. Supabase'i laadimine pole avalikus poes aktiveeritud. `git diff --check` läbis. Commit'i ega push'i pole tehtud; issue #5 jääb avatuks.
- Järgmine samm: oodata kasutaja ülevaatust ja GitHubi salvestamiseks eraldi kinnitust. Enne võimalikku avaliku poe aktiveerimist kontrollida RLS-i lugemistingimusi ja lahendada tühja tulemuse ning võrgutõrke käsitlemine nii, et avaldamata staatilist kataloogi ei näidata Supabase'i varuvariandina.

## Viimane seis – avaliku poe Supabase'i ühendus – 16.12.2026

- `index.html` laadib nüüd avaldatud toodete Supabase'i päringu, kasutades olemasolevat `supabase-tooted.js` laadurit ja `window.hamarPood.uuendaTootekataloogi` API-t. Staatiline `tooted.js` pole avaliku lehe varuvariant.
- Päris Supabase'i SELECT tagastas `jaatis` (2490 senti), `latte` (2990 senti) ja `roos` (1990 senti); leht kuvab hinnad vastavalt 24,90 €, 29,90 € ja 19,90 €.

### Supabase'i väljade ja JavaScripti kataloogi vastavus

| `public.tooted` väli | JavaScripti kataloog | Kasutus |
|---|---|---|
| `toote_kood` | `kataloog[toote_kood]` võtmena | Stabiilne tootekood ja ostukorvi ID. |
| `nimi` | `toode.nimi` | Tootekaardi nimi. |
| `kirjeldus` | `toode.kirjeldus` | Tootekaardi kirjeldus; `NULL` kuvatakse tühja tekstina. |
| `hind` | `toode.hind` | Täisarv sentides; `script.js` kuvab selle eurodes. |
| `id` (`bigint`) | JavaScripti kataloogi ega ostukorvi ei kanta | Kasutatakse päringu tulemuste järjestamiseks, mitte ostukorvi ID-na. |

Supabase'i `bigint id` ei asenda ostukorvis kasutatavat `toote_kood` väärtust.

- Testitud on ostukorvi algväärtuse säilimine kataloogi laadimisel ning lisamine, koguse muutmine ja eemaldamine isoleeritud mälusimulatsioonis. Tühi tulemus ja simuleeritud päringutõrge ei kuvanud staatilisi tooteid, säilitasid testostukorvi ja andsid kasutajale olekuteate.
- 390 px mobiilvaates ei esinenud horisontaalset ülevoolu. Eduka päringu korral ei tuvastatud JavaScripti vigu. RLS-i ja anonüümse kasutaja õiguste tulemused on kasutaja poolt kinnitatud; neid ei korratud. Andmebaasi ega RLS-i ei muudetud.
- Muudetud on `index.html`, `Log.md` ja `HANDOFF.md`. `script.js`, `tooted.js`, `style.css` ning `supabase-tooted.js` jäid muutmata. `git diff --check` läbis. Commit'i ega push'i pole tehtud; issue #5 on avatud.
- Risk: kui CDN või Supabase pole kättesaadav, ei kuvata tooteid ja kasutaja näeb veateadet; ostukorvi koodid ja kogused jäävad alles, kuid puuduvate toodete hindu ei arvutata.
- Järgmine samm: oodata kasutaja ülevaatust ja GitHubi salvestamiseks eraldi kinnitust.