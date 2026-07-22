const tage = [
    ["Montag", "Mo"],
    ["Dienstag", "Di"],
    ["Mittwoch", "Mi"],
    ["Donnerstag", "Do"],
    ["Freitag", "Fr"],
    ["Samstag", "Sa"],
    ["Sonntag", "So"]
];

const einheiten = [
    "",
    "g",
    "kg",
    "ml",
    "l",
    "Stk",
    "TL",
    "EL",
    "Prise",
    "Packung",
    "Dose",
    "Bund"
];

const STANDARD_PERSONEN = 4;
const MIN_PERSONEN = 1;
const MAX_PERSONEN = 30;

erstellePersonenDialog();

function erstellePersonenDialog() {
    const style =
        document.createElement(
            "style"
        );

    style.textContent = `
        .gericht-details {
            min-width: 0;
            display: grid;
            gap: 2px;
        }

        .gericht-personen {
            color: var(--grau);
            font-size: 0.7rem;
            line-height: 1.15;
        }

        .tag:has(.gericht-personen) {
            min-height: 64px;
        }

        .personen-dialog {
            position: fixed;
            z-index: 55;
            left: 50%;
            top: 50%;
            width: min(calc(100% - 28px), 440px);
            padding: 22px;
            visibility: hidden;
            opacity: 0;
            transform: translate(-50%, -46%) scale(0.97);
            background: #ffffff;
            border-radius: 24px;
            box-shadow: 0 24px 70px rgba(8, 15, 28, 0.28);
            transition:
                opacity 0.2s,
                transform 0.2s,
                visibility 0.2s;
        }

        .personen-dialog.aktiv {
            visibility: visible;
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }

        .personen-dialog-kopf {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 14px;
        }

        .personen-dialog-kopf h2 {
            margin: 0;
            font-size: 1.35rem;
        }

        .personen-hinweis {
            margin: 22px 0 16px;
            color: var(--grau);
            text-align: center;
        }

        .personen-waehler {
            display: grid;
            grid-template-columns: 58px 1fr 58px;
            align-items: center;
            gap: 14px;
            padding: 14px;
            background: var(--blau-hell);
            border-radius: 20px;
        }

        .personen-schritt {
            width: 58px;
            height: 58px;
            display: grid;
            place-items: center;
            color: var(--blau);
            background: #ffffff;
            border: 1px solid #cfe0ff;
            border-radius: 50%;
            font-size: 2rem;
            line-height: 1;
            box-shadow:
                0 5px 14px
                rgba(30, 49, 84, 0.08);
        }

        .personen-schritt:disabled {
            cursor: default;
            opacity: 0.35;
        }

        .personen-anzeige {
            display: grid;
            justify-items: center;
            gap: 2px;
        }

        .personen-anzeige strong {
            color: var(--blau-dunkel);
            font-size: 2.4rem;
            line-height: 1;
        }

        .personen-anzeige span {
            color: var(--grau);
            font-size: 0.8rem;
            font-weight: 700;
        }

        .personen-dialog-aktionen {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-top: 20px;
        }

        @media (max-width: 390px) {
            .personen-dialog {
                padding: 18px;
            }

            .personen-waehler {
                grid-template-columns:
                    52px 1fr 52px;
                gap: 10px;
            }

            .personen-schritt {
                width: 52px;
                height: 52px;
            }
        }
    `;

    document.head.appendChild(
        style
    );

    const dialog =
        document.createElement(
            "section"
        );

    dialog.className =
        "personen-dialog";

    dialog.id =
        "personenDialog";

    dialog.setAttribute(
        "aria-hidden",
        "true"
    );

    dialog.innerHTML = `
        <div class="personen-dialog-kopf">
            <div>
                <p class="bottom-sheet-kleine-ueberschrift">
                    Personenzahl festlegen
                </p>

                <h2 id="personenGerichtName">
                    Gericht
                </h2>
            </div>

            <button
                class="bottom-sheet-schliessen"
                id="personenDialogSchliessen"
                type="button"
                aria-label="Personenauswahl schließen"
            >
                ✕
            </button>
        </div>

        <p class="personen-hinweis">
            Für wie viele Personen möchtest du kochen?
        </p>

        <div class="personen-waehler">
            <button
                class="personen-schritt"
                id="personenVerringern"
                type="button"
                aria-label="Eine Person weniger"
            >
                −
            </button>

            <div class="personen-anzeige">
                <strong id="personenAnzahl">
                    4
                </strong>

                <span id="personenBezeichnung">
                    Personen
                </span>
            </div>

            <button
                class="personen-schritt"
                id="personenErhoehen"
                type="button"
                aria-label="Eine Person mehr"
            >
                +
            </button>
        </div>

        <div class="personen-dialog-aktionen">
            <button
                class="sekundaer-button"
                id="personenAbbrechen"
                type="button"
            >
                Abbrechen
            </button>

            <button
                class="primaer-button"
                id="personenUebernehmen"
                type="button"
            >
                Übernehmen
            </button>
        </div>
    `;

    document.body.appendChild(
        dialog
    );
}

let gerichte =
    ladeGerichte();

let wochenplanSpeicher =
    normalisiereWochenplan(
        ladeWochenplan()
    );

let ausgewaehltesDatum =
    null;

let ausgewaehltesGerichtId =
    null;

let ausgewaehltePersonen =
    STANDARD_PERSONEN;

let bearbeiteteGerichtId =
    null;

const heute =
    new Date();

heute.setHours(
    0,
    0,
    0,
    0
);

const aktuellerMontag =
    ermittleMontag(
        heute
    );

let angezeigterMontag =
    new Date(
        aktuellerMontag
    );

function element(id) {
    return document.getElementById(
        id
    );
}

const overlay =
    element(
        "bottomSheetHintergrund"
    );

function normalisiereWochenplan(
    daten
) {
    const normalisiert =
        {};

    if (
        !daten ||
        typeof daten !== "object" ||
        Array.isArray(daten)
    ) {
        return normalisiert;
    }

    Object.entries(
        daten
    ).forEach(
        function (
            [
                datum,
                eintrag
            ]
        ) {
            if (
                eintrag &&
                typeof eintrag ===
                    "object" &&
                !Array.isArray(
                    eintrag
                )
            ) {
                const gerichtId =
                    eintrag.gerichtId ??
                    eintrag.id;

                const personen =
                    Number(
                        eintrag.personen
                    );

                if (
                    gerichtId !==
                        undefined &&
                    gerichtId !==
                        null
                ) {
                    normalisiert[
                        datum
                    ] = {
                        gerichtId:
                            gerichtId,

                        personen:
                            Number.isInteger(
                                personen
                            ) &&
                            personen >=
                                MIN_PERSONEN
                                ? Math.min(
                                    personen,
                                    MAX_PERSONEN
                                )
                                : STANDARD_PERSONEN
                    };
                }

                return;
            }

            if (
                eintrag !==
                    undefined &&
                eintrag !==
                    null &&
                eintrag !==
                    ""
            ) {
                normalisiert[
                    datum
                ] = {
                    gerichtId:
                        eintrag,

                    personen:
                        STANDARD_PERSONEN
                };
            }
        }
    );

    return normalisiert;
}

function ermittleMontag(
    datum
) {
    const ergebnis =
        new Date(
            datum
        );

    const tag =
        ergebnis.getDay();

    const abstand =
        tag === 0
            ? -6
            : 1 - tag;

    ergebnis.setDate(
        ergebnis.getDate() +
        abstand
    );

    ergebnis.setHours(
        0,
        0,
        0,
        0
    );

    return ergebnis;
}

function datumSchluessel(
    datum
) {
    const jahr =
        datum.getFullYear();

    const monat =
        String(
            datum.getMonth() + 1
        ).padStart(
            2,
            "0"
        );

    const tag =
        String(
            datum.getDate()
        ).padStart(
            2,
            "0"
        );

    return [
        jahr,
        monat,
        tag
    ].join("-");
}

function gleichesDatum(
    datumEins,
    datumZwei
) {
    return (
        datumEins.getFullYear() ===
            datumZwei.getFullYear() &&
        datumEins.getMonth() ===
            datumZwei.getMonth() &&
        datumEins.getDate() ===
            datumZwei.getDate()
    );
}

function kalenderwoche(
    datum
) {
    const temp =
        new Date(
            Date.UTC(
                datum.getFullYear(),
                datum.getMonth(),
                datum.getDate()
            )
        );

    const tag =
        temp.getUTCDay() || 7;

    temp.setUTCDate(
        temp.getUTCDate() +
        4 -
        tag
    );

    const jahresanfang =
        new Date(
            Date.UTC(
                temp.getUTCFullYear(),
                0,
                1
            )
        );

    return Math.ceil(
        (
            (
                temp -
                jahresanfang
            ) /
            86400000 +
            1
        ) /
        7
    );
}

function findeGericht(
    id
) {
    return gerichte.find(
        function (gericht) {
            return (
                String(
                    gericht.id
                ) ===
                String(
                    id
                )
            );
        }
    );
}

function aktiveGerichte() {
    return gerichte.filter(
        function (gericht) {
            return (
                gericht.aktiv !==
                false
            );
        }
    );
}

function symbolFuer(
    name
) {
    const text =
        name.toLowerCase();

    if (
        text.includes(
            "pizza"
        )
    ) {
        return "🍕";
    }

    if (
        text.includes(
            "nudel"
        ) ||
        text.includes(
            "spaghetti"
        ) ||
        text.includes(
            "pasta"
        )
    ) {
        return "🍝";
    }

    if (
        text.includes(
            "burger"
        )
    ) {
        return "🍔";
    }

    if (
        text.includes(
            "salat"
        )
    ) {
        return "🥗";
    }

    if (
        text.includes(
            "fisch"
        )
    ) {
        return "🐟";
    }

    if (
        text.includes(
            "hähn"
        ) ||
        text.includes(
            "huhn"
        )
    ) {
        return "🍗";
    }

    if (
        text.includes(
            "reis"
        )
    ) {
        return "🍚";
    }

    if (
        text.includes(
            "kartoff"
        )
    ) {
        return "🥔";
    }

    if (
        text.includes(
            "suppe"
        ) ||
        text.includes(
            "gulasch"
        ) ||
        text.includes(
            "chili"
        )
    ) {
        return "🍲";
    }

    return "🍽️";
}

function personenText(
    anzahl
) {
    return anzahl === 1
        ? "1 Person"
        : anzahl +
            " Personen";
}

function zeigeWoche() {
    const wochenplan =
        element(
            "wochenplan"
        );

    wochenplan.innerHTML =
        "";

    const sonntag =
        new Date(
            angezeigterMontag
        );

    sonntag.setDate(
        sonntag.getDate() +
        6
    );

    element(
        "kalenderwoche"
    ).textContent =
        "KW " +
        kalenderwoche(
            angezeigterMontag
        );

    element(
        "wochenLabel"
    ).textContent =
        gleichesDatum(
            angezeigterMontag,
            aktuellerMontag
        )
            ? "Diese Woche"
            : "Ausgewählte Woche";

    element(
        "wochenzeitraum"
    ).textContent =
        angezeigterMontag
            .toLocaleDateString(
                "de-DE"
            ) +
        " – " +
        sonntag
            .toLocaleDateString(
                "de-DE"
            );

    let geplant =
        0;

    tage.forEach(
        function (
            tagDaten,
            index
        ) {
            const tagLang =
                tagDaten[0];

            const tagKurz =
                tagDaten[1];

            const datum =
                new Date(
                    angezeigterMontag
                );

            datum.setDate(
                datum.getDate() +
                index
            );

            const schluessel =
                datumSchluessel(
                    datum
                );

            const planEintrag =
                wochenplanSpeicher[
                    schluessel
                ];

            const gericht =
                planEintrag
                    ? findeGericht(
                        planEintrag
                            .gerichtId
                    )
                    : null;

            if (gericht) {
                geplant += 1;
            }

            const zeile =
                document.createElement(
                    "button"
                );

            zeile.type =
                "button";

            zeile.className =
                "tag";

            if (
                gleichesDatum(
                    datum,
                    heute
                )
            ) {
                zeile.classList.add(
                    "heute"
                );
            }

            const tagAnzeige =
                document.createElement(
                    "strong"
                );

            tagAnzeige.className =
                "tag-kurz";

            tagAnzeige.textContent =
                tagKurz;

            const gerichtBereich =
                document.createElement(
                    "span"
                );

            gerichtBereich.className =
                "tag-gericht";

            const symbol =
                document.createElement(
                    "span"
                );

            symbol.className =
                "gericht-symbol";

            const details =
                document.createElement(
                    "span"
                );

            details.className =
                "gericht-details";

            const gerichtName =
                document.createElement(
                    "span"
                );

            gerichtName.className =
                "gericht-name";

            if (gericht) {
                symbol.textContent =
                    symbolFuer(
                        gericht.name
                    );

                gerichtName.textContent =
                    gericht.name;

                const personen =
                    document.createElement(
                        "span"
                    );

                personen.className =
                    "gericht-personen";

                personen.textContent =
                    "👥 " +
                    personenText(
                        planEintrag
                            .personen
                    );

                details.appendChild(
                    gerichtName
                );

                details.appendChild(
                    personen
                );
            } else {
                symbol.textContent =
                    "+";

                symbol.classList.add(
                    "leer"
                );

                gerichtName.textContent =
                    "Gericht auswählen";

                gerichtName.classList.add(
                    "leer-text"
                );

                details.appendChild(
                    gerichtName
                );
            }

            const pfeil =
                document.createElement(
                    "span"
                );

            pfeil.className =
                "tag-pfeil";

            pfeil.textContent =
                "›";

            gerichtBereich.appendChild(
                symbol
            );

            gerichtBereich.appendChild(
                details
            );

            zeile.appendChild(
                tagAnzeige
            );

            zeile.appendChild(
                gerichtBereich
            );

            zeile.appendChild(
                pfeil
            );

            zeile.addEventListener(
                "click",
                function () {
                    oeffneAuswahl(
                        tagLang,
                        datum
                    );
                }
            );

            wochenplan.appendChild(
                zeile
            );
        }
    );

    const offen =
        7 -
        geplant;

    element(
        "speiseplanStatusTitel"
    ).textContent =
        geplant +
        " von 7 Tagen geplant";

    if (
        offen === 0
    ) {
        element(
            "speiseplanStatusBeschreibung"
        ).textContent =
            "Die Woche ist vollständig geplant";

        element(
            "speiseplanStatusSymbol"
        ).textContent =
            "✓";
    } else {
        element(
            "speiseplanStatusBeschreibung"
        ).textContent =
            "Noch " +
            offen +
            " " +
            (
                offen === 1
                    ? "Tag"
                    : "Tage"
            ) +
            " ohne Gericht";

        element(
            "speiseplanStatusSymbol"
        ).textContent =
            "!";
    }
}

function oeffneAuswahl(
    tagName,
    datum
) {
    ausgewaehltesDatum =
        datumSchluessel(
            datum
        );

    element(
        "ausgewaehlterTag"
    ).textContent =
        tagName;

    element(
        "gerichtSuche"
    ).value =
        "";

    rendereAuswahlliste();

    element(
        "gerichtBottomSheet"
    ).classList.add(
        "aktiv"
    );

    element(
        "gerichtBottomSheet"
    ).setAttribute(
        "aria-hidden",
        "false"
    );

    overlay.classList.add(
        "aktiv"
    );
}

function schliesseAuswahl() {
    element(
        "gerichtBottomSheet"
    ).classList.remove(
        "aktiv"
    );

    element(
        "gerichtBottomSheet"
    ).setAttribute(
        "aria-hidden",
        "true"
    );

    if (
        !istDialogOffen()
    ) {
        overlay.classList.remove(
            "aktiv"
        );
    }
}

function rendereAuswahlliste() {
    const suche =
        element(
            "gerichtSuche"
        )
            .value
            .trim()
            .toLowerCase();

    const liste =
        element(
            "gerichtListe"
        );

    liste.innerHTML =
        "";

    const sortierteGerichte =
        aktiveGerichte()
            .filter(
                function (gericht) {
                    return gericht.name
                        .toLowerCase()
                        .includes(
                            suche
                        );
                }
            )
            .sort(
                function (
                    gerichtEins,
                    gerichtZwei
                ) {
                    return gerichtEins.name
                        .localeCompare(
                            gerichtZwei.name,
                            "de"
                        );
                }
            );

    sortierteGerichte.forEach(
        function (gericht) {
            const button =
                document.createElement(
                    "button"
                );

            button.type =
                "button";

            const name =
                document.createElement(
                    "strong"
                );

            name.textContent =
                gericht.name;

            const beschreibung =
                document.createElement(
                    "small"
                );

            beschreibung.textContent =
                gericht.zutaten.length +
                " Zutaten · Basis für 4 Personen";

            button.appendChild(
                name
            );

            button.appendChild(
                beschreibung
            );

            button.addEventListener(
                "click",
                function () {
                    schliesseAuswahl();

                    oeffnePersonenDialog(
                        gericht
                    );
                }
            );

            liste.appendChild(
                button
            );
        }
    );
}

function oeffnePersonenDialog(
    gericht
) {
    ausgewaehltesGerichtId =
        gericht.id;

    const vorhandenerEintrag =
        wochenplanSpeicher[
            ausgewaehltesDatum
        ];

    const gleichesGericht =
        vorhandenerEintrag &&
        String(
            vorhandenerEintrag
                .gerichtId
        ) ===
        String(
            gericht.id
        );

    ausgewaehltePersonen =
        gleichesGericht
            ? vorhandenerEintrag
                .personen
            : STANDARD_PERSONEN;

    element(
        "personenGerichtName"
    ).textContent =
        gericht.name;

    aktualisierePersonenAnzeige();

    element(
        "personenDialog"
    ).classList.add(
        "aktiv"
    );

    element(
        "personenDialog"
    ).setAttribute(
        "aria-hidden",
        "false"
    );

    overlay.classList.add(
        "aktiv"
    );
}

function schliessePersonenDialog() {
    element(
        "personenDialog"
    ).classList.remove(
        "aktiv"
    );

    element(
        "personenDialog"
    ).setAttribute(
        "aria-hidden",
        "true"
    );

    ausgewaehltesGerichtId =
        null;

    if (
        !istDialogOffen()
    ) {
        overlay.classList.remove(
            "aktiv"
        );
    }
}

function aktualisierePersonenAnzeige() {
    element(
        "personenAnzahl"
    ).textContent =
        ausgewaehltePersonen;

    element(
        "personenBezeichnung"
    ).textContent =
        ausgewaehltePersonen === 1
            ? "Person"
            : "Personen";

    element(
        "personenVerringern"
    ).disabled =
        ausgewaehltePersonen <=
        MIN_PERSONEN;

    element(
        "personenErhoehen"
    ).disabled =
        ausgewaehltePersonen >=
        MAX_PERSONEN;
}

function uebernehmePlanung() {
    const gericht =
        findeGericht(
            ausgewaehltesGerichtId
        );

    if (
        !gericht ||
        !ausgewaehltesDatum
    ) {
        return;
    }

    wochenplanSpeicher[
        ausgewaehltesDatum
    ] = {
        gerichtId:
            gericht.id,

        personen:
            ausgewaehltePersonen
    };

    gericht.zuletztGekocht =
        datumSchluessel(
            heute
        );

    gericht.anzahlGekocht =
        Number(
            gericht.anzahlGekocht ||
            0
        ) +
        1;

    speichereWochenplan(
        wochenplanSpeicher
    );

    speichereGerichte(
        gerichte
    );

    schliessePersonenDialog();

    ausgewaehltesDatum =
        null;

    zeigeWoche();
}

function istDialogOffen() {
    return (
        element(
            "gerichtBottomSheet"
        ).classList.contains(
            "aktiv"
        ) ||
        element(
            "personenDialog"
        ).classList.contains(
            "aktiv"
        ) ||
        element(
            "gerichtEditor"
        ).classList.contains(
            "aktiv"
        )
    );
}

function neueId() {
    return gerichte.reduce(
        function (
            bisherigeId,
            gericht
        ) {
            return Math.max(
                bisherigeId,
                Number(
                    gericht.id
                ) ||
                0
            );
        },
        0
    ) + 1;
}

function oeffneEditor(
    gericht = null
) {
    bearbeiteteGerichtId =
        gericht
            ? gericht.id
            : null;

    element(
        "editorTitel"
    ).textContent =
        gericht
            ? "Gericht bearbeiten"
            : "Neues Gericht";

    element(
        "gerichtName"
    ).value =
        gericht
            ? gericht.name
            : "";

    element(
        "gerichtPortionen"
    ).value =
        gericht
            ? gericht.portionen
            : STANDARD_PERSONEN;

    element(
        "zutatenListe"
    ).innerHTML =
        "";

    element(
        "formularFehler"
    ).hidden =
        true;

    element(
        "gerichtDeaktivieren"
    ).hidden =
        !gericht;

    if (gericht) {
        element(
            "gerichtDeaktivieren"
        ).textContent =
            gericht.aktiv ===
                false
                ? "Gericht aktivieren"
                : "Gericht deaktivieren";
    }

    let zutaten = [
        {
            menge: "",
            einheit: "",
            name: ""
        }
    ];

    if (
        gericht &&
        Array.isArray(
            gericht.zutaten
        ) &&
        gericht.zutaten.length >
            0
    ) {
        zutaten =
            gericht.zutaten;
    }

    zutaten.forEach(
        fuegeZutatenzeileHinzu
    );

    element(
        "gerichtEditor"
    ).classList.add(
        "aktiv"
    );

    element(
        "gerichtEditor"
    ).setAttribute(
        "aria-hidden",
        "false"
    );

    overlay.classList.add(
        "aktiv"
    );

    window.setTimeout(
        function () {
            element(
                "gerichtName"
            ).focus();
        },
        150
    );
}

function schliesseEditor() {
    element(
        "gerichtEditor"
    ).classList.remove(
        "aktiv"
    );

    element(
        "gerichtEditor"
    ).setAttribute(
        "aria-hidden",
        "true"
    );

    bearbeiteteGerichtId =
        null;

    if (
        !istDialogOffen()
    ) {
        overlay.classList.remove(
            "aktiv"
        );
    }
}

function fuegeZutatenzeileHinzu(
    zutat = {
        menge: "",
        einheit: "",
        name: ""
    }
) {
    const zeile =
        document.createElement(
            "div"
        );

    zeile.className =
        "zutaten-zeile";

    const mengenEingabe =
        document.createElement(
            "input"
        );

    mengenEingabe.className =
        "zutat-menge";

    mengenEingabe.type =
        "number";

    mengenEingabe.min =
        "0";

    mengenEingabe.step =
        "0.01";

    mengenEingabe.placeholder =
        "Menge";

    mengenEingabe.value =
        zutat.menge ??
        "";

    const einheitAuswahl =
        document.createElement(
            "select"
        );

    einheitAuswahl.className =
        "zutat-einheit";

    einheiten.forEach(
        function (einheit) {
            const option =
                document.createElement(
                    "option"
                );

            option.value =
                einheit;

            option.textContent =
                einheit ||
                "ohne";

            option.selected =
                einheit ===
                zutat.einheit;

            einheitAuswahl.appendChild(
                option
            );
        }
    );

    const nameEingabe =
        document.createElement(
            "input"
        );

    nameEingabe.className =
        "zutat-name";

    nameEingabe.type =
        "text";

    nameEingabe.maxLength =
        80;

    nameEingabe.placeholder =
        "Zutat";

    nameEingabe.value =
        zutat.name ||
        "";

    const entfernenButton =
        document.createElement(
            "button"
        );

    entfernenButton.className =
        "zutat-entfernen";

    entfernenButton.type =
        "button";

    entfernenButton.setAttribute(
        "aria-label",
        "Zutat entfernen"
    );

    entfernenButton.textContent =
        "✕";

    entfernenButton.addEventListener(
        "click",
        function () {
            zeile.remove();

            if (
                element(
                    "zutatenListe"
                ).children.length ===
                0
            ) {
                fuegeZutatenzeileHinzu();
            }
        }
    );

    zeile.appendChild(
        mengenEingabe
    );

    zeile.appendChild(
        einheitAuswahl
    );

    zeile.appendChild(
        nameEingabe
    );

    zeile.appendChild(
        entfernenButton
    );

    element(
        "zutatenListe"
    ).appendChild(
        zeile
    );
}

function speichereGerichtAusFormular(
    event
) {
    event.preventDefault();

    const name =
        element(
            "gerichtName"
        )
            .value
            .trim();

    const portionen =
        Number(
            element(
                "gerichtPortionen"
            ).value
        );

    const zutatenZeilen =
        document.querySelectorAll(
            ".zutaten-zeile"
        );

    const zutaten =
        Array.from(
            zutatenZeilen
        )
            .map(
                function (zeile) {
                    const mengenText =
                        zeile.querySelector(
                            ".zutat-menge"
                        ).value;

                    return {
                        menge:
                            mengenText ===
                                ""
                                ? ""
                                : Number(
                                    mengenText
                                ),

                        einheit:
                            zeile.querySelector(
                                ".zutat-einheit"
                            ).value,

                        name:
                            zeile.querySelector(
                                ".zutat-name"
                            )
                                .value
                                .trim()
                    };
                }
            )
            .filter(
                function (zutat) {
                    return (
                        zutat.name !==
                        ""
                    );
                }
            );

    if (
        name === ""
    ) {
        zeigeFormularFehler(
            "Bitte gib einen Namen für das Gericht ein."
        );

        return;
    }

    if (
        !Number.isInteger(
            portionen
        ) ||
        portionen <
            1
    ) {
        zeigeFormularFehler(
            "Bitte gib eine gültige Personenzahl ein."
        );

        return;
    }

    if (
        zutaten.length ===
        0
    ) {
        zeigeFormularFehler(
            "Bitte trage mindestens eine Zutat ein."
        );

        return;
    }

    const ungueltigeMenge =
        zutaten.some(
            function (zutat) {
                return (
                    zutat.menge !==
                        "" &&
                    zutat.menge <
                        0
                );
            }
        );

    if (
        ungueltigeMenge
    ) {
        zeigeFormularFehler(
            "Mengen dürfen nicht negativ sein."
        );

        return;
    }

    const vorhandenesGericht =
        findeGericht(
            bearbeiteteGerichtId
        );

    if (
        vorhandenesGericht
    ) {
        vorhandenesGericht.name =
            name;

        vorhandenesGericht.portionen =
            portionen;

        vorhandenesGericht.zutaten =
            zutaten;
    } else {
        gerichte.push(
            {
                id:
                    neueId(),

                name:
                    name,

                portionen:
                    portionen,

                zutaten:
                    zutaten,

                zuletztGekocht:
                    null,

                anzahlGekocht:
                    0,

                aktiv:
                    true
            }
        );
    }

    speichereGerichte(
        gerichte
    );

    schliesseEditor();

    rendereGerichteVerwaltung();

    rendereAuswahlliste();

    zeigeWoche();
}

function zeigeFormularFehler(
    text
) {
    element(
        "formularFehler"
    ).textContent =
        text;

    element(
        "formularFehler"
    ).hidden =
        false;
}

function rendereGerichteVerwaltung() {
    const suche =
        element(
            "gerichteSuche"
        )
            .value
            .trim()
            .toLowerCase();

    const inaktiveAnzeigen =
        element(
            "inaktiveGerichteAnzeigen"
        ).checked;

    const liste =
        element(
            "gerichteVerwaltungListe"
        );

    liste.innerHTML =
        "";

    const treffer =
        gerichte
            .filter(
                function (gericht) {
                    const statusPasst =
                        gericht.aktiv !==
                            false ||
                        inaktiveAnzeigen;

                    const namePasst =
                        gericht.name
                            .toLowerCase()
                            .includes(
                                suche
                            );

                    return (
                        statusPasst &&
                        namePasst
                    );
                }
            )
            .sort(
                function (
                    gerichtEins,
                    gerichtZwei
                ) {
                    return gerichtEins.name
                        .localeCompare(
                            gerichtZwei.name,
                            "de"
                        );
                }
            );

    if (
        treffer.length ===
        0
    ) {
        const leererBereich =
            document.createElement(
                "div"
            );

        leererBereich.className =
            "leerer-bereich";

        leererBereich.innerHTML =
            "<span class=\"leerer-bereich-symbol\">🍽️</span>" +
            "<h3>Kein Gericht gefunden</h3>" +
            "<p>Lege ein neues Gericht an oder ändere die Suche.</p>";

        liste.appendChild(
            leererBereich
        );

        return;
    }

    treffer.forEach(
        function (gericht) {
            const karte =
                document.createElement(
                    "button"
                );

            karte.type =
                "button";

            karte.className =
                "gericht-karte";

            if (
                gericht.aktiv ===
                false
            ) {
                karte.classList.add(
                    "inaktiv"
                );
            }

            const symbol =
                document.createElement(
                    "span"
                );

            symbol.className =
                "gericht-karte-symbol";

            symbol.textContent =
                symbolFuer(
                    gericht.name
                );

            const textBereich =
                document.createElement(
                    "span"
                );

            textBereich.className =
                "gericht-karte-text";

            const name =
                document.createElement(
                    "strong"
                );

            name.textContent =
                gericht.name;

            const beschreibung =
                document.createElement(
                    "small"
                );

            beschreibung.textContent =
                gericht.zutaten.length +
                " Zutaten · Rezept für " +
                gericht.portionen +
                " Personen" +
                (
                    gericht.aktiv ===
                    false
                        ? " · Deaktiviert"
                        : ""
                );

            const pfeil =
                document.createElement(
                    "span"
                );

            pfeil.className =
                "tag-pfeil";

            pfeil.textContent =
                "›";

            textBereich.appendChild(
                name
            );

            textBereich.appendChild(
                beschreibung
            );

            karte.appendChild(
                symbol
            );

            karte.appendChild(
                textBereich
            );

            karte.appendChild(
                pfeil
            );

            karte.addEventListener(
                "click",
                function () {
                    oeffneEditor(
                        gericht
                    );
                }
            );

            liste.appendChild(
                karte
            );
        }
    );
}

element(
    "vorherigeWoche"
).addEventListener(
    "click",
    function () {
        angezeigterMontag.setDate(
            angezeigterMontag.getDate() -
            7
        );

        zeigeWoche();
    }
);

element(
    "naechsteWoche"
).addEventListener(
    "click",
    function () {
        angezeigterMontag.setDate(
            angezeigterMontag.getDate() +
            7
        );

        zeigeWoche();
    }
);

element(
    "bottomSheetSchliessen"
).addEventListener(
    "click",
    function () {
        schliesseAuswahl();

        ausgewaehltesDatum =
            null;
    }
);

element(
    "keinGerichtButton"
).addEventListener(
    "click",
    function () {
        delete wochenplanSpeicher[
            ausgewaehltesDatum
        ];

        speichereWochenplan(
            wochenplanSpeicher
        );

        schliesseAuswahl();

        ausgewaehltesDatum =
            null;

        zeigeWoche();
    }
);

element(
    "gerichtSuche"
).addEventListener(
    "input",
    rendereAuswahlliste
);

element(
    "personenVerringern"
).addEventListener(
    "click",
    function () {
        ausgewaehltePersonen =
            Math.max(
                MIN_PERSONEN,
                ausgewaehltePersonen -
                1
            );

        aktualisierePersonenAnzeige();
    }
);

element(
    "personenErhoehen"
).addEventListener(
    "click",
    function () {
        ausgewaehltePersonen =
            Math.min(
                MAX_PERSONEN,
                ausgewaehltePersonen +
                1
            );

        aktualisierePersonenAnzeige();
    }
);

element(
    "personenUebernehmen"
).addEventListener(
    "click",
    uebernehmePlanung
);

element(
    "personenAbbrechen"
).addEventListener(
    "click",
    function () {
        schliessePersonenDialog();

        ausgewaehltesDatum =
            null;
    }
);

element(
    "personenDialogSchliessen"
).addEventListener(
    "click",
    function () {
        schliessePersonenDialog();

        ausgewaehltesDatum =
            null;
    }
);

element(
    "neuesGerichtButton"
).addEventListener(
    "click",
    function () {
        oeffneEditor();
    }
);

element(
    "editorSchliessen"
).addEventListener(
    "click",
    schliesseEditor
);

element(
    "zutatHinzufuegen"
).addEventListener(
    "click",
    function () {
        fuegeZutatenzeileHinzu();
    }
);

element(
    "gerichtFormular"
).addEventListener(
    "submit",
    speichereGerichtAusFormular
);

element(
    "gerichteSuche"
).addEventListener(
    "input",
    rendereGerichteVerwaltung
);

element(
    "inaktiveGerichteAnzeigen"
).addEventListener(
    "change",
    rendereGerichteVerwaltung
);

element(
    "gerichtDeaktivieren"
).addEventListener(
    "click",
    function () {
        const gericht =
            findeGericht(
                bearbeiteteGerichtId
            );

        if (
            !gericht
        ) {
            return;
        }

        gericht.aktiv =
            gericht.aktiv ===
            false;

        speichereGerichte(
            gerichte
        );

        schliesseEditor();

        rendereGerichteVerwaltung();

        zeigeWoche();
    }
);

element(
    "einkaufslisteErstellenButton"
).addEventListener(
    "click",
    function () {
        element(
            "einkaufslisteNavigation"
        ).click();
    }
);

overlay.addEventListener(
    "click",
    function () {
        if (
            element(
                "personenDialog"
            ).classList.contains(
                "aktiv"
            )
        ) {
            schliessePersonenDialog();

            ausgewaehltesDatum =
                null;

            return;
        }

        if (
            element(
                "gerichtEditor"
            ).classList.contains(
                "aktiv"
            )
        ) {
            schliesseEditor();

            return;
        }

        if (
            element(
                "gerichtBottomSheet"
            ).classList.contains(
                "aktiv"
            )
        ) {
            schliesseAuswahl();

            ausgewaehltesDatum =
                null;
        }
    }
);

document.addEventListener(
    "keydown",
    function (event) {
        if (
            event.key !==
            "Escape"
        ) {
            return;
        }

        if (
            element(
                "personenDialog"
            ).classList.contains(
                "aktiv"
            )
        ) {
            schliessePersonenDialog();

            ausgewaehltesDatum =
                null;

            return;
        }

        if (
            element(
                "gerichtEditor"
            ).classList.contains(
                "aktiv"
            )
        ) {
            schliesseEditor();

            return;
        }

        if (
            element(
                "gerichtBottomSheet"
            ).classList.contains(
                "aktiv"
            )
        ) {
            schliesseAuswahl();

            ausgewaehltesDatum =
                null;
        }
    }
);

speichereWochenplan(
    wochenplanSpeicher
);

zeigeWoche();

rendereGerichteVerwaltung();
erstelleRezeptFunktion();

function erstelleRezeptFunktion() {
    const style =
        document.createElement(
            "style"
        );

    style.textContent = `
        .rezept-button {
            flex: 0 0 auto;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-height: 30px;
            margin-left: 8px;
            padding: 5px 10px;
            color: var(--blau);
            background: var(--blau-hell);
            border: 1px solid #cfe0ff;
            border-radius: 10px;
            font-size: 0.7rem;
            font-weight: 800;
            line-height: 1;
            cursor: pointer;
            user-select: none;
        }

        .rezept-button:hover {
            background: #dce9ff;
        }

        .rezept-button:focus-visible {
            outline: 3px solid rgba(50, 105, 220, 0.3);
            outline-offset: 2px;
        }

        .rezept-dialog {
            position: fixed;
            z-index: 65;
            left: 50%;
            top: 50%;
            width: min(calc(100% - 24px), 620px);
            max-height: min(86vh, 760px);
            visibility: hidden;
            opacity: 0;
            overflow: hidden;
            transform: translate(-50%, -46%) scale(0.97);
            background: #ffffff;
            border-radius: 24px;
            box-shadow: 0 24px 70px rgba(8, 15, 28, 0.3);
            transition:
                opacity 0.2s,
                transform 0.2s,
                visibility 0.2s;
        }

        .rezept-dialog.aktiv {
            visibility: visible;
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }

        .rezept-dialog-kopf {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 16px;
            padding: 22px 22px 16px;
            border-bottom: 1px solid #e7ebf2;
        }

        .rezept-dialog-kopf h2 {
            margin: 2px 0 0;
            color: var(--blau-dunkel);
            font-size: 1.4rem;
            line-height: 1.2;
        }

        .rezept-dialog-inhalt {
            max-height: calc(min(86vh, 760px) - 92px);
            padding: 20px 22px 26px;
            overflow-y: auto;
        }

        .rezept-personen {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            margin-bottom: 20px;
            padding: 7px 11px;
            color: var(--blau-dunkel);
            background: var(--blau-hell);
            border-radius: 12px;
            font-size: 0.8rem;
            font-weight: 800;
        }

        .rezept-abschnitt {
            margin-top: 4px;
        }

        .rezept-abschnitt + .rezept-abschnitt {
            margin-top: 26px;
        }

        .rezept-abschnitt h3 {
            margin: 0 0 12px;
            color: var(--blau-dunkel);
            font-size: 1.05rem;
        }

        .rezept-zutaten {
            display: grid;
            gap: 8px;
            margin: 0;
            padding: 0;
            list-style: none;
        }

        .rezept-zutaten li {
            display: grid;
            grid-template-columns: minmax(90px, auto) 1fr;
            gap: 12px;
            align-items: baseline;
            padding: 9px 11px;
            background: #f7f9fc;
            border-radius: 10px;
        }

        .rezept-zutaten-menge {
            color: var(--blau);
            font-weight: 800;
            white-space: nowrap;
        }

        .rezept-schritte {
            display: grid;
            gap: 13px;
            margin: 0;
            padding: 0;
            list-style: none;
            counter-reset: rezept-schritt;
        }

        .rezept-schritte li {
            position: relative;
            min-height: 34px;
            padding: 7px 0 7px 46px;
            line-height: 1.5;
            counter-increment: rezept-schritt;
        }

        .rezept-schritte li::before {
            content: counter(rezept-schritt);
            position: absolute;
            left: 0;
            top: 3px;
            width: 34px;
            height: 34px;
            display: grid;
            place-items: center;
            color: #ffffff;
            background: var(--blau);
            border-radius: 50%;
            font-size: 0.8rem;
            font-weight: 800;
        }

        .rezept-kein-text {
            margin: 0;
            padding: 16px;
            color: var(--grau);
            background: #f7f9fc;
            border-radius: 12px;
            line-height: 1.5;
        }

        @media (max-width: 480px) {
            .rezept-button {
                padding: 5px 7px;
                font-size: 0.64rem;
            }

            .rezept-dialog-kopf {
                padding: 18px 18px 14px;
            }

            .rezept-dialog-inhalt {
                padding: 17px 18px 22px;
            }

            .rezept-zutaten li {
                grid-template-columns: 1fr;
                gap: 2px;
            }
        }
    `;

    document.head.appendChild(
        style
    );

    const dialog =
        document.createElement(
            "section"
        );

    dialog.id =
        "rezeptDialog";

    dialog.className =
        "rezept-dialog";

    dialog.setAttribute(
        "aria-hidden",
        "true"
    );

    dialog.innerHTML = `
        <div class="rezept-dialog-kopf">
            <div>
                <p class="bottom-sheet-kleine-ueberschrift">
                    Rezept
                </p>

                <h2 id="rezeptGerichtName">
                    Gericht
                </h2>
            </div>

            <button
                class="bottom-sheet-schliessen"
                id="rezeptDialogSchliessen"
                type="button"
                aria-label="Rezept schließen"
            >
                ✕
            </button>
        </div>

        <div class="rezept-dialog-inhalt">
            <div
                class="rezept-personen"
                id="rezeptPersonen"
            >
                👥 4 Personen
            </div>

            <section class="rezept-abschnitt">
                <h3>Zutaten</h3>

                <ul
                    class="rezept-zutaten"
                    id="rezeptZutaten"
                ></ul>
            </section>

            <section class="rezept-abschnitt">
                <h3>Zubereitung</h3>

                <ol
                    class="rezept-schritte"
                    id="rezeptSchritte"
                ></ol>
            </section>
        </div>
    `;

    document.body.appendChild(
        dialog
    );

    element(
        "rezeptDialogSchliessen"
    ).addEventListener(
        "click",
        schliesseRezept
    );

    overlay.addEventListener(
        "click",
        function () {
            if (
                element(
                    "rezeptDialog"
                ).classList.contains(
                    "aktiv"
                )
            ) {
                schliesseRezept();
            }
        }
    );

    document.addEventListener(
        "keydown",
        function (event) {
            if (
                event.key === "Escape" &&
                element(
                    "rezeptDialog"
                ).classList.contains(
                    "aktiv"
                )
            ) {
                schliesseRezept();
            }
        }
    );

    const wochenplanBeobachter =
        new MutationObserver(
            fuegeRezeptButtonsHinzu
        );

    wochenplanBeobachter.observe(
        element(
            "wochenplan"
        ),
        {
            childList: true
        }
    );

    fuegeRezeptButtonsHinzu();
}

function fuegeRezeptButtonsHinzu() {
    const zeilen =
        Array.from(
            element(
                "wochenplan"
            ).querySelectorAll(
                ".tag"
            )
        );

    zeilen.forEach(
        function (
            zeile,
            index
        ) {
            if (
                zeile.querySelector(
                    ".rezept-button"
                )
            ) {
                return;
            }

            const datum =
                new Date(
                    angezeigterMontag
                );

            datum.setDate(
                datum.getDate() +
                index
            );

            const schluessel =
                datumSchluessel(
                    datum
                );

            const planEintrag =
                wochenplanSpeicher[
                    schluessel
                ];

            if (
                !planEintrag
            ) {
                return;
            }

            const gericht =
                findeGericht(
                    planEintrag
                        .gerichtId
                );

            if (
                !gericht
            ) {
                return;
            }

            const rezeptButton =
                document.createElement(
                    "span"
                );

            rezeptButton.className =
                "rezept-button";

            rezeptButton.textContent =
                "Rezept";

            rezeptButton.setAttribute(
                "role",
                "button"
            );

            rezeptButton.setAttribute(
                "tabindex",
                "0"
            );

            rezeptButton.setAttribute(
                "aria-label",
                "Rezept für " +
                    gericht.name +
                    " öffnen"
            );

            rezeptButton.addEventListener(
                "click",
                function (event) {
                    event.preventDefault();

                    event.stopPropagation();

                    oeffneRezept(
                        gericht,
                        planEintrag
                            .personen
                    );
                }
            );

            rezeptButton.addEventListener(
                "keydown",
                function (event) {
                    if (
                        event.key !==
                            "Enter" &&
                        event.key !==
                            " "
                    ) {
                        return;
                    }

                    event.preventDefault();

                    event.stopPropagation();

                    oeffneRezept(
                        gericht,
                        planEintrag
                            .personen
                    );
                }
            );

            const pfeil =
                zeile.querySelector(
                    ".tag-pfeil"
                );

            zeile.insertBefore(
                rezeptButton,
                pfeil
            );
        }
    );
}

function oeffneRezept(
    gericht,
    personen
) {
    const anzahlPersonen =
        Number(personen) > 0
            ? Number(personen)
            : STANDARD_PERSONEN;

    element(
        "rezeptGerichtName"
    ).textContent =
        gericht.name;

    element(
        "rezeptPersonen"
    ).textContent =
        "👥 Rezept für " +
        personenText(
            anzahlPersonen
        );

    zeigeRezeptZutaten(
        gericht,
        anzahlPersonen
    );

    zeigeRezeptSchritte(
        gericht
    );

    element(
        "rezeptDialog"
    ).classList.add(
        "aktiv"
    );

    element(
        "rezeptDialog"
    ).setAttribute(
        "aria-hidden",
        "false"
    );

    overlay.classList.add(
        "aktiv"
    );
}

function schliesseRezept() {
    element(
        "rezeptDialog"
    ).classList.remove(
        "aktiv"
    );

    element(
        "rezeptDialog"
    ).setAttribute(
        "aria-hidden",
        "true"
    );

    overlay.classList.remove(
        "aktiv"
    );
}

function zeigeRezeptZutaten(
    gericht,
    personen
) {
    const liste =
        element(
            "rezeptZutaten"
        );

    liste.innerHTML =
        "";

    const basisPortionen =
        Number(
            gericht.portionen
        ) > 0
            ? Number(
                gericht.portionen
            )
            : STANDARD_PERSONEN;

    const faktor =
        personen /
        basisPortionen;

    const zutaten =
        Array.isArray(
            gericht.zutaten
        )
            ? gericht.zutaten
            : [];

    zutaten.forEach(
        function (zutat) {
            const eintrag =
                document.createElement(
                    "li"
                );

            const menge =
                document.createElement(
                    "span"
                );

            menge.className =
                "rezept-zutaten-menge";

            const berechneteMenge =
                Number(
                    zutat.menge
                ) *
                faktor;

            menge.textContent =
                formatiereRezeptMenge(
                    berechneteMenge
                ) +
                (
                    zutat.einheit
                        ? " " +
                            zutat.einheit
                        : ""
                );

            const name =
                document.createElement(
                    "span"
                );

            name.textContent =
                zutat.name;

            eintrag.appendChild(
                menge
            );

            eintrag.appendChild(
                name
            );

            liste.appendChild(
                eintrag
            );
        }
    );
}

function zeigeRezeptSchritte(
    gericht
) {
    const liste =
        element(
            "rezeptSchritte"
        );

    liste.innerHTML =
        "";

    const schritte =
        standardRezeptFuer(
            gericht.name
        );

    if (
        !Array.isArray(
            schritte
        ) ||
        schritte.length === 0
    ) {
        const hinweis =
            document.createElement(
                "p"
            );

        hinweis.className =
            "rezept-kein-text";

        hinweis.textContent =
            "Für dieses selbst angelegte Gericht ist noch kein Rezept hinterlegt.";

        liste.appendChild(
            hinweis
        );

        return;
    }

    schritte.forEach(
        function (schritt) {
            const eintrag =
                document.createElement(
                    "li"
                );

            eintrag.textContent =
                schritt;

            liste.appendChild(
                eintrag
            );
        }
    );
}

function formatiereRezeptMenge(
    menge
) {
    if (
        !Number.isFinite(
            menge
        )
    ) {
        return "";
    }

    let gerundet;

    if (
        menge >= 100
    ) {
        gerundet =
            Math.round(
                menge
            );
    } else if (
        menge >= 10
    ) {
        gerundet =
            Math.round(
                menge * 10
            ) / 10;
    } else {
        gerundet =
            Math.round(
                menge * 100
            ) / 100;
    }

    return gerundet
        .toLocaleString(
            "de-DE",
            {
                maximumFractionDigits:
                    2
            }
        );
}