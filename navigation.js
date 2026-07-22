/* --------------------------------------------------
   navigation.js

   Diese Datei steuert die vier Hauptbereiche:

   1. Speiseplan
   2. Gerichte
   3. Einkaufsliste
   4. Einstellungen
-------------------------------------------------- */


/* --------------------------------------------------
   Bereiche aus dem HTML holen
-------------------------------------------------- */

const wochenplanBereich =
    document.getElementById("wochenplanBereich");

const gerichteBereich =
    document.getElementById("gerichteBereich");

const einkaufslisteBereich =
    document.getElementById("einkaufslisteBereich");

const einstellungenBereich =
    document.getElementById("einstellungenBereich");


/* --------------------------------------------------
   Navigationsbuttons aus dem HTML holen
-------------------------------------------------- */

const wochenplanNavigation =
    document.getElementById("wochenplanNavigation");

const gerichteNavigation =
    document.getElementById("gerichteNavigation");

const einkaufslisteNavigation =
    document.getElementById("einkaufslisteNavigation");

const einstellungenNavigation =
    document.getElementById("einstellungenNavigation");


/* --------------------------------------------------
   Alle Bereiche und Buttons zusammenfassen

   Dadurch müssen wir später nicht jeden Bereich
   einzeln schließen.
-------------------------------------------------- */

const alleBereiche = [
    wochenplanBereich,
    gerichteBereich,
    einkaufslisteBereich,
    einstellungenBereich
];

const alleNavigationsButtons = [
    wochenplanNavigation,
    gerichteNavigation,
    einkaufslisteNavigation,
    einstellungenNavigation
];


/* --------------------------------------------------
   Einen bestimmten Bereich anzeigen
-------------------------------------------------- */

function zeigeBereich(bereich, navigationButton) {

    /* Alle Bereiche zuerst ausblenden */
    alleBereiche.forEach(function (einzelnerBereich) {

        if (einzelnerBereich) {
            einzelnerBereich.hidden = true;
        }

    });


    /* Bei allen Buttons die aktive Markierung entfernen */
    alleNavigationsButtons.forEach(function (button) {

        if (button) {
            button.classList.remove("aktiv");
            button.setAttribute("aria-current", "false");
        }

    });


    /* Gewünschten Bereich anzeigen */
    if (bereich) {
        bereich.hidden = false;
    }


    /* Gewünschten Button markieren */
    if (navigationButton) {
        navigationButton.classList.add("aktiv");
        navigationButton.setAttribute(
            "aria-current",
            "page"
        );
    }


    /*
        Beim Wechsel wird nach oben gescrollt.

        Das ist besonders auf dem Handy angenehm,
        wenn man vorher weit nach unten gescrollt hat.
    */
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* --------------------------------------------------
   Klick auf Speiseplan
-------------------------------------------------- */

if (wochenplanNavigation) {

    wochenplanNavigation.addEventListener(
        "click",
        function () {

            zeigeBereich(
                wochenplanBereich,
                wochenplanNavigation
            );

        }
    );

}


/* --------------------------------------------------
   Klick auf Gerichte
-------------------------------------------------- */

if (gerichteNavigation) {

    gerichteNavigation.addEventListener(
        "click",
        function () {

            zeigeBereich(
                gerichteBereich,
                gerichteNavigation
            );

        }
    );

}


/* --------------------------------------------------
   Klick auf Einkaufsliste
-------------------------------------------------- */

if (einkaufslisteNavigation) {

    einkaufslisteNavigation.addEventListener(
        "click",
        function () {

            zeigeBereich(
                einkaufslisteBereich,
                einkaufslisteNavigation
            );

        }
    );

}


/* --------------------------------------------------
   Klick auf Einstellungen
-------------------------------------------------- */

if (einstellungenNavigation) {

    einstellungenNavigation.addEventListener(
        "click",
        function () {

            zeigeBereich(
                einstellungenBereich,
                einstellungenNavigation
            );

        }
    );

}


/* --------------------------------------------------
   Startbereich der App

   Beim Öffnen landet man immer beim Speiseplan.
-------------------------------------------------- */

zeigeBereich(
    wochenplanBereich,
    wochenplanNavigation
);