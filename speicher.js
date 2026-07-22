const SPEICHER_WOCHENPLAN =
    "essensAppWochenplan";

const SPEICHER_GERICHTE =
    "essensAppGerichteKomplett";

function sicherLesen(
    schluessel,
    fallback
) {
    try {
        const daten =
            localStorage.getItem(
                schluessel
            );

        if (daten === null) {
            return fallback;
        }

        return JSON.parse(
            daten
        );
    } catch (fehler) {
        console.warn(
            "Gespeicherte Daten konnten nicht gelesen werden:",
            fehler
        );

        return fallback;
    }
}

function kopiereZutaten(
    zutaten
) {
    if (
        !Array.isArray(
            zutaten
        )
    ) {
        return [];
    }

    return zutaten.map(
        function (zutat) {
            return {
                menge:
                    zutat.menge,

                einheit:
                    zutat.einheit,

                name:
                    zutat.name
            };
        }
    );
}

function kopiereGericht(
    gericht
) {
    return {
        ...gericht,

        zutaten:
            kopiereZutaten(
                gericht.zutaten
            )
    };
}

function vereinheitlicheName(
    name
) {
    return String(
        name || ""
    )
        .trim()
        .toLocaleLowerCase(
            "de-DE"
        );
}

function findeNaechsteFreieId(
    gerichte
) {
    return gerichte.reduce(
        function (
            groessteId,
            gericht
        ) {
            return Math.max(
                groessteId,
                Number(
                    gericht.id
                ) || 0
            );
        },
        0
    ) + 1;
}

function ergaenzeStandardGerichte(
    gespeicherteGerichte
) {
    const ergebnis =
        gespeicherteGerichte.map(
            kopiereGericht
        );

    let naechsteFreieId =
        findeNaechsteFreieId(
            ergebnis
        );

    standardGerichte.forEach(
        function (
            standardGericht
        ) {
            const vorhandenesGericht =
                ergebnis.find(
                    function (
                        gericht
                    ) {
                        return (
                            vereinheitlicheName(
                                gericht.name
                            ) ===
                            vereinheitlicheName(
                                standardGericht.name
                            )
                        );
                    }
                );

            if (
                vorhandenesGericht
            ) {
                const hatKeineZutaten =
                    !Array.isArray(
                        vorhandenesGericht.zutaten
                    ) ||
                    vorhandenesGericht.zutaten.length ===
                        0;

                if (
                    hatKeineZutaten
                ) {
                    vorhandenesGericht.zutaten =
                        kopiereZutaten(
                            standardGericht.zutaten
                        );
                }

                if (
                    !Number.isInteger(
                        Number(
                            vorhandenesGericht.portionen
                        )
                    ) ||
                    Number(
                        vorhandenesGericht.portionen
                    ) < 1
                ) {
                    vorhandenesGericht.portionen =
                        4;
                }

                if (
                    vorhandenesGericht.aktiv ===
                    undefined
                ) {
                    vorhandenesGericht.aktiv =
                        true;
                }

                if (
                    vorhandenesGericht.anzahlGekocht ===
                    undefined
                ) {
                    vorhandenesGericht.anzahlGekocht =
                        0;
                }

                if (
                    vorhandenesGericht.zuletztGekocht ===
                    undefined
                ) {
                    vorhandenesGericht.zuletztGekocht =
                        null;
                }

                return;
            }

            const neuesGericht =
                kopiereGericht(
                    standardGericht
                );

            neuesGericht.id =
                naechsteFreieId;

            naechsteFreieId +=
                1;

            ergebnis.push(
                neuesGericht
            );
        }
    );

    return ergebnis;
}

function ladeWochenplan() {
    return sicherLesen(
        SPEICHER_WOCHENPLAN,
        {}
    );
}

function speichereWochenplan(
    daten
) {
    localStorage.setItem(
        SPEICHER_WOCHENPLAN,
        JSON.stringify(
            daten
        )
    );
}

function ladeGerichte() {
    const gespeichert =
        sicherLesen(
            SPEICHER_GERICHTE,
            null
        );

    if (
        Array.isArray(
            gespeichert
        )
    ) {
        const ergaenzteGerichte =
            ergaenzeStandardGerichte(
                gespeichert
            );

        speichereGerichte(
            ergaenzteGerichte
        );

        return ergaenzteGerichte;
    }

    const neueGerichte =
        standardGerichte.map(
            kopiereGericht
        );

    speichereGerichte(
        neueGerichte
    );

    return neueGerichte;
}

function speichereGerichte(
    daten
) {
    localStorage.setItem(
        SPEICHER_GERICHTE,
        JSON.stringify(
            daten
        )
    );
}