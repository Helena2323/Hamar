# Hämara projekti tööreeglid

- Järgi projekti omaniku juhiseid ja õpetaja nõudeid.
- Enne töö alustamist tutvu projekti olemasolevate failidega.
- Tööta väikeste ja kontrollitud etappide kaupa.
- Kasuta lihtsat, arusaadavat ja hooldatavat koodi.
- Kontrolli tehniliste lahenduste õigsust enne rakendamist.
- Kontrolli iga uue funktsiooni turvalisust enne selle valmiks lugemist.
- Testi muudatusi ja dokumenteeri tegelikud tulemused.
- Ära muuda töötavaid lahendusi põhjuseta.
- Küsi oluliste muudatuste eel projekti omaniku nõusolekut.
- Kasuta tokeneid säästlikult ja väldi tarbetut kordamist.
- Täienda iga tööetapi järel Log.md faili eesti keeles ja kronoloogiliselt; kirjelda kuupäeva, eesmärki, muudatusi, kontrolle, otsuseid, tulemusi ja pooleliolevat tööd.
- Säilita kõik varasemad logikirjed.
- Ära salvesta saladusi ega avalda paroole, salajasi API-võtmeid, tokeneid või muid tundlikke andmeid.
- Enne andmeid muutvate Supabase'i funktsioonide lisamist kontrolli administraatoriõigusi ja RLS-reegleid.
- Erista dokumentatsioonis kontrollitud faktid, võimalikud riskid ja kontrollimata väited; ära esita oletusi faktidena.
- Ära muuda Supabase'i turvaseadeid ega Giti ajalugu ilma projekti omaniku nõusolekuta.
- Salvesta kontrollitud muudatused GitHubi projekti omaniku nõusolekul.
- Uuenda tööetapi lõpus HANDOFF.md faili, dokumenteerides tehtud muudatused, kontrollid ja järgmised sammud.
- Selgita tehtut lühidalt ja arusaadavalt eesti keeles.

## GitHubi arendusprotsess

- Enne töö alustamist vaata üle GitHubi avatud ja suletud issue'd ning kontrolli, et sama ülesande issue't juba pole.
- Enne iga uue arendusülesande alustamist loo GitHubi issue. Lisa issue'le konkreetsed ja kontrollitavad vastuvõtukriteeriumid.
- Mittebugidega seotud issue pealkiri järgi Connextra formaati: „As a [who], I want [what], so that [why]” (kes soovib, mida soovib ja miks).
- Bug-issue kirjelda vea kordamise sammud, oodatud tulemus, tegelik tulemus ja töökeskkond ning lisa issue'le `bug` märgis.
- Loo iga issue jaoks eraldi tööharu. Enne haru loomist kontrolli, et tööpuu on puhas ja `main` on GitHubiga sünkroonis; saada tööharu GitHubi ning seadista upstream-ühendus.
- Viita kohalike commit'ide sõnumites issue numbrile. Push'i tööharu GitHubi pärast muudatuste kontrollimist ja projekti omaniku nõusolekul.
- Enne liitmist käivita muudatustele sobivad testid ning kontrolli iga issue vastuvõtukriteeriumi täitmist. Dokumenteeri tegelikud kontrollitulemused.
- Liida muudatused `main`-harusse ainult squash-merge'iga ja ainult pärast kasutaja selgesõnalist kinnitust.
- Pärast edukat ühendamist sulge seotud issue. Lülitu `main`-harule ning kustuta tööharu nii kohalikust Gitist kui ka GitHubist.
- Töö lõpetamisel kontrolli, et kohalik `main` ja GitHubi `main` viitavad samale commit'ile ning tööpuu on puhas.
