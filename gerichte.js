const standardGerichteRohdaten = [
    [1, "Spaghetti Bolognese", "500|g|Spaghetti;500|g|Rinderhackfleisch;2|Stk|Zwiebel;2|Stk|Karotte;2|Stk|Knoblauchzehe;800|g|Passierte Tomaten;2|EL|Tomatenmark;2|EL|Olivenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [2, "Schnitzel mit Kartoffeln", "600|g|Schweineschnitzel;100|g|Mehl;2|Stk|Ei;150|g|Semmelbrösel;800|g|Kartoffel;4|EL|Pflanzenöl;1|Stk|Zitrone;1|TL|Salz;1|Prise|Pfeffer"],
    [3, "Pizza Salami", "500|g|Pizzateig;300|g|Passierte Tomaten;250|g|Mozzarella;150|g|Salami;1|TL|Oregano;1|EL|Olivenöl;1|TL|Salz"],
    [4, "Rindsgulasch", "800|g|Rindsgulasch;600|g|Zwiebel;2|Stk|Knoblauchzehe;2|EL|Paprikapulver edelsüß;2|EL|Tomatenmark;500|ml|Rinderbrühe;2|EL|Pflanzenöl;1|TL|Kümmel;1|TL|Salz;1|Prise|Pfeffer"],
    [5, "Lasagne", "500|g|Rinderhackfleisch;12|Stk|Lasagneblatt;800|g|Passierte Tomaten;2|Stk|Zwiebel;2|Stk|Knoblauchzehe;500|ml|Milch;50|g|Butter;50|g|Mehl;200|g|Reibekäse;1|TL|Salz;1|Prise|Pfeffer"],
    [6, "Käsespätzle", "500|g|Spätzle;300|g|Bergkäse;3|Stk|Zwiebel;2|EL|Butter;1|Bund|Schnittlauch;1|TL|Salz;1|Prise|Pfeffer"],
    [7, "Hähnchen mit Reis", "700|g|Hähnchenbrust;300|g|Reis;2|Stk|Paprika;1|Stk|Zwiebel;500|ml|Gemüsebrühe;2|EL|Pflanzenöl;1|TL|Paprikapulver edelsüß;1|TL|Salz;1|Prise|Pfeffer"],
    [8, "Kartoffelsuppe", "800|g|Kartoffel;2|Stk|Karotte;1|Stk|Zwiebel;1|Stk|Lauch;1|l|Gemüsebrühe;200|ml|Schlagobers;2|EL|Butter;1|TL|Salz;1|Prise|Pfeffer"],
    [9, "Fischstäbchen mit Kartoffelpüree", "16|Stk|Fischstäbchen;1|kg|Kartoffel;250|ml|Milch;50|g|Butter;1|TL|Salz;1|Prise|Muskatnuss"],
    [10, "Chili con Carne", "500|g|Rinderhackfleisch;2|Stk|Zwiebel;2|Stk|Knoblauchzehe;2|Dose|Kidneybohnen;1|Dose|Mais;800|g|Passierte Tomaten;2|EL|Tomatenmark;1|TL|Paprikapulver edelsüß;1|TL|Chilipulver;1|TL|Salz"],
    [11, "Pfannkuchen", "300|g|Mehl;500|ml|Milch;4|Stk|Ei;2|EL|Zucker;2|EL|Pflanzenöl;1|Prise|Salz"],
    [12, "Bratwurst mit Sauerkraut", "8|Stk|Bratwurst;800|g|Sauerkraut;1|Stk|Zwiebel;200|ml|Gemüsebrühe;2|EL|Pflanzenöl;1|TL|Kümmel;1|TL|Salz;1|Prise|Pfeffer"],
    [13, "Pizza Cardinale", "500|g|Pizzateig;300|g|Passierte Tomaten;250|g|Mozzarella;150|g|Schinken;150|g|Champignons;1|TL|Oregano;1|EL|Olivenöl;1|TL|Salz"],
    [14, "Spaghetti Carbonara", "500|g|Spaghetti;200|g|Speck;4|Stk|Ei;100|g|Parmesan;1|EL|Olivenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [15, "Spaghetti Napoli", "500|g|Spaghetti;800|g|Passierte Tomaten;1|Stk|Zwiebel;2|Stk|Knoblauchzehe;2|EL|Olivenöl;1|TL|Oregano;1|TL|Salz;1|Prise|Pfeffer"],
    [16, "Schinkenfleckerl", "500|g|Fleckerl;300|g|Schinken;1|Stk|Zwiebel;250|ml|Schlagobers;150|g|Reibekäse;2|Stk|Ei;1|EL|Butter;1|TL|Salz;1|Prise|Pfeffer"],
    [17, "Krautfleckerl", "500|g|Fleckerl;800|g|Weißkraut;2|Stk|Zwiebel;2|EL|Zucker;3|EL|Pflanzenöl;1|TL|Kümmel;1|TL|Salz;1|Prise|Pfeffer"],
    [18, "Nudelauflauf mit Schinken", "500|g|Nudeln;300|g|Schinken;300|ml|Schlagobers;3|Stk|Ei;200|g|Reibekäse;1|Stk|Zwiebel;1|TL|Salz;1|Prise|Pfeffer"],
    [19, "Tortellini in Schinken-Sahne-Sauce", "800|g|Tortellini;250|g|Schinken;300|ml|Schlagobers;100|g|Parmesan;1|Stk|Zwiebel;1|EL|Butter;1|TL|Salz;1|Prise|Pfeffer"],
    [20, "Makkaroni mit Käse", "500|g|Makkaroni;500|ml|Milch;50|g|Butter;50|g|Mehl;250|g|Reibekäse;1|TL|Salz;1|Prise|Pfeffer;1|Prise|Muskatnuss"],
    [21, "Penne Arrabbiata", "500|g|Penne;800|g|Passierte Tomaten;3|Stk|Knoblauchzehe;2|EL|Olivenöl;1|TL|Chilipulver;1|Bund|Petersilie;1|TL|Salz"],
    [22, "Pasta mit Thunfisch", "500|g|Nudeln;2|Dose|Thunfisch;500|g|Passierte Tomaten;1|Stk|Zwiebel;2|Stk|Knoblauchzehe;2|EL|Olivenöl;1|TL|Oregano;1|TL|Salz;1|Prise|Pfeffer"],
    [23, "Faschierte Laibchen mit Kartoffelpüree", "600|g|Gemischtes Hackfleisch;1|Stk|Zwiebel;1|Stk|Ei;80|g|Semmelbrösel;1|kg|Kartoffel;250|ml|Milch;50|g|Butter;3|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [24, "Cordon Bleu mit Kartoffeln", "600|g|Schweineschnitzel;150|g|Schinken;150|g|Käse;100|g|Mehl;2|Stk|Ei;150|g|Semmelbrösel;800|g|Kartoffel;4|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [25, "Schweinsbraten mit Knödel", "1|kg|Schweinebraten;2|Stk|Zwiebel;3|Stk|Knoblauchzehe;500|ml|Rinderbrühe;1|TL|Kümmel;1|TL|Salz;1|Prise|Pfeffer;8|Stk|Semmelknödel"],
    [26, "Paprikahendl mit Spätzle", "800|g|Hähnchenschenkel;2|Stk|Zwiebel;2|EL|Paprikapulver edelsüß;2|EL|Tomatenmark;500|ml|Hühnerbrühe;200|ml|Sauerrahm;500|g|Spätzle;2|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [27, "Hühnergeschnetzeltes mit Reis", "700|g|Hähnchenbrust;300|g|Reis;250|g|Champignons;1|Stk|Zwiebel;300|ml|Schlagobers;200|ml|Hühnerbrühe;2|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [28, "Putengeschnetzeltes mit Nudeln", "700|g|Putenbrust;500|g|Nudeln;2|Stk|Paprika;1|Stk|Zwiebel;300|ml|Schlagobers;200|ml|Gemüsebrühe;2|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [29, "Reisfleisch", "600|g|Schweinefleisch;350|g|Reis;2|Stk|Zwiebel;2|Stk|Paprika;2|EL|Tomatenmark;800|ml|Gemüsebrühe;2|EL|Paprikapulver edelsüß;2|EL|Pflanzenöl;1|TL|Salz"],
    [30, "Würstelgulasch", "8|Stk|Frankfurter;600|g|Kartoffel;2|Stk|Zwiebel;2|EL|Paprikapulver edelsüß;2|EL|Tomatenmark;700|ml|Gemüsebrühe;2|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [31, "Kartoffelgulasch", "1|kg|Kartoffel;2|Stk|Zwiebel;2|Stk|Knoblauchzehe;2|EL|Paprikapulver edelsüß;2|EL|Tomatenmark;800|ml|Gemüsebrühe;2|EL|Pflanzenöl;1|TL|Kümmel;1|TL|Salz"],
    [32, "Zwiebelrostbraten", "800|g|Rinderrostbraten;500|g|Zwiebel;500|ml|Rinderbrühe;2|EL|Mehl;3|EL|Pflanzenöl;1|TL|Senf;1|TL|Salz;1|Prise|Pfeffer;800|g|Kartoffel"],
    [33, "Fleischlaibchen in Tomatensauce", "600|g|Gemischtes Hackfleisch;1|Stk|Zwiebel;1|Stk|Ei;80|g|Semmelbrösel;800|g|Passierte Tomaten;2|EL|Tomatenmark;2|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [34, "Hackbraten mit Kartoffeln", "800|g|Gemischtes Hackfleisch;2|Stk|Zwiebel;2|Stk|Ei;120|g|Semmelbrösel;1|kg|Kartoffel;2|EL|Pflanzenöl;1|TL|Paprikapulver edelsüß;1|TL|Salz;1|Prise|Pfeffer"],
    [35, "Gefüllte Paprika", "4|Stk|Paprika;500|g|Gemischtes Hackfleisch;200|g|Reis;1|Stk|Zwiebel;800|g|Passierte Tomaten;2|EL|Tomatenmark;2|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [36, "Kohlrouladen", "8|Stk|Weißkrautblatt;600|g|Gemischtes Hackfleisch;150|g|Reis;2|Stk|Zwiebel;500|ml|Rinderbrühe;2|EL|Tomatenmark;2|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [37, "Bauernschmaus", "600|g|Schweinebraten;400|g|Geselchtes;8|Stk|Bratwurst;800|g|Sauerkraut;8|Stk|Semmelknödel;2|Stk|Zwiebel;1|TL|Kümmel"],
    [38, "Geselchtes mit Sauerkraut", "800|g|Geselchtes;800|g|Sauerkraut;1|Stk|Zwiebel;200|ml|Gemüsebrühe;1|TL|Kümmel;1|TL|Salz;1|Prise|Pfeffer;800|g|Kartoffel"],
    [39, "Brathähnchen mit Ofengemüse", "1|Stk|Brathähnchen;800|g|Kartoffel;3|Stk|Karotte;2|Stk|Paprika;2|Stk|Zwiebel;3|EL|Olivenöl;1|TL|Paprikapulver edelsüß;1|TL|Salz;1|Prise|Pfeffer"],
    [40, "Hähnchenschenkel mit Kartoffeln", "8|Stk|Hähnchenschenkel;1|kg|Kartoffel;2|Stk|Zwiebel;3|EL|Olivenöl;1|TL|Paprikapulver edelsüß;1|TL|Rosmarin;1|TL|Salz;1|Prise|Pfeffer"],
    [41, "Hühnercurry mit Reis", "700|g|Hähnchenbrust;300|g|Reis;1|Stk|Zwiebel;2|Stk|Karotte;1|Stk|Paprika;400|ml|Kokosmilch;2|EL|Currypulver;2|EL|Pflanzenöl;1|TL|Salz"],
    [42, "Rindfleisch mit Wurzelgemüse", "800|g|Rindfleisch;4|Stk|Karotte;1|Stk|Sellerieknolle;1|Stk|Lauch;2|Stk|Zwiebel;1.5|l|Rinderbrühe;1|TL|Salz;1|Prise|Pfeffer"],
    [43, "Rindssuppe mit Nudeln", "700|g|Suppenfleisch;3|Stk|Karotte;1|Stk|Sellerieknolle;1|Stk|Lauch;1|Stk|Zwiebel;2|l|Wasser;200|g|Suppennudeln;1|Bund|Petersilie;1|TL|Salz"],
    [44, "Hühnersuppe", "1|Stk|Suppenhuhn;3|Stk|Karotte;1|Stk|Sellerieknolle;1|Stk|Lauch;1|Stk|Zwiebel;2|l|Wasser;150|g|Suppennudeln;1|Bund|Petersilie;1|TL|Salz"],
    [45, "Gemüsesuppe", "4|Stk|Karotte;3|Stk|Kartoffel;1|Stk|Lauch;1|Stk|Zucchini;1|Stk|Zwiebel;1.5|l|Gemüsebrühe;1|Bund|Petersilie;1|TL|Salz;1|Prise|Pfeffer"],
    [46, "Erbsensuppe", "500|g|Erbse;400|g|Kartoffel;2|Stk|Karotte;1|Stk|Zwiebel;1|l|Gemüsebrühe;200|ml|Schlagobers;2|EL|Butter;1|TL|Salz;1|Prise|Pfeffer"],
    [47, "Linseneintopf", "400|g|Linse;400|g|Kartoffel;3|Stk|Karotte;1|Stk|Lauch;1|Stk|Zwiebel;1.2|l|Gemüsebrühe;2|EL|Tomatenmark;2|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [48, "Bohneneintopf", "3|Dose|Weiße Bohnen;500|g|Kartoffel;2|Stk|Karotte;1|Stk|Zwiebel;800|g|Passierte Tomaten;500|ml|Gemüsebrühe;2|EL|Pflanzenöl;1|TL|Paprikapulver edelsüß;1|TL|Salz"],
    [49, "Kürbiscremesuppe", "1|kg|Hokkaidokürbis;2|Stk|Kartoffel;1|Stk|Zwiebel;1|l|Gemüsebrühe;200|ml|Schlagobers;2|EL|Butter;1|TL|Salz;1|Prise|Pfeffer;1|Prise|Muskatnuss"],
    [50, "Tomatensuppe", "1|kg|Tomate;1|Stk|Zwiebel;2|Stk|Knoblauchzehe;700|ml|Gemüsebrühe;200|ml|Schlagobers;2|EL|Olivenöl;1|TL|Zucker;1|TL|Salz;1|Prise|Pfeffer"],
    [51, "Brokkolicremesuppe", "800|g|Brokkoli;300|g|Kartoffel;1|Stk|Zwiebel;1|l|Gemüsebrühe;200|ml|Schlagobers;2|EL|Butter;1|TL|Salz;1|Prise|Pfeffer;1|Prise|Muskatnuss"],
    [52, "Gulaschsuppe", "600|g|Rindsgulasch;500|g|Kartoffel;2|Stk|Zwiebel;2|Stk|Paprika;2|EL|Paprikapulver edelsüß;2|EL|Tomatenmark;1.2|l|Rinderbrühe;2|EL|Pflanzenöl;1|TL|Salz"],
    [53, "Grießnockerlsuppe", "1.5|l|Rinderbrühe;100|g|Weichweizengrieß;50|g|Butter;1|Stk|Ei;1|Bund|Schnittlauch;1|TL|Salz;1|Prise|Muskatnuss"],
    [54, "Frittatensuppe", "1.5|l|Rinderbrühe;150|g|Mehl;300|ml|Milch;2|Stk|Ei;1|EL|Pflanzenöl;1|Bund|Schnittlauch;1|Prise|Salz"],
    [55, "Leberknödelsuppe", "1.5|l|Rinderbrühe;400|g|Rinderleber;200|g|Semmelwürfel;1|Stk|Zwiebel;2|Stk|Ei;100|ml|Milch;1|Bund|Petersilie;1|TL|Salz;1|Prise|Pfeffer"],
    [56, "Kartoffelauflauf", "1|kg|Kartoffel;300|ml|Schlagobers;250|g|Reibekäse;1|Stk|Zwiebel;2|Stk|Ei;1|EL|Butter;1|TL|Salz;1|Prise|Pfeffer;1|Prise|Muskatnuss"],
    [57, "Kartoffelgratin", "1|kg|Kartoffel;400|ml|Schlagobers;200|g|Reibekäse;2|Stk|Knoblauchzehe;1|EL|Butter;1|TL|Salz;1|Prise|Pfeffer;1|Prise|Muskatnuss"],
    [58, "Bratkartoffeln mit Spiegelei", "1|kg|Kartoffel;8|Stk|Ei;2|Stk|Zwiebel;3|EL|Pflanzenöl;1|Bund|Schnittlauch;1|TL|Salz;1|Prise|Pfeffer"],
    [59, "Kartoffelpuffer", "1|kg|Kartoffel;1|Stk|Zwiebel;2|Stk|Ei;80|g|Mehl;4|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [60, "Bauernomelett", "800|g|Kartoffel;8|Stk|Ei;200|g|Speck;2|Stk|Zwiebel;1|Stk|Paprika;2|EL|Pflanzenöl;1|Bund|Schnittlauch;1|TL|Salz;1|Prise|Pfeffer"],
    [61, "Rösti mit Kräuterquark", "1|kg|Kartoffel;500|g|Topfen;200|g|Sauerrahm;1|Bund|Schnittlauch;1|Bund|Petersilie;3|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [62, "Ofenkartoffeln mit Kräuterquark", "1.2|kg|Kartoffel;500|g|Topfen;200|g|Sauerrahm;1|Bund|Schnittlauch;1|Bund|Petersilie;2|EL|Olivenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [63, "Schupfnudeln mit Sauerkraut", "800|g|Schupfnudeln;700|g|Sauerkraut;150|g|Speck;1|Stk|Zwiebel;2|EL|Butter;1|TL|Kümmel;1|TL|Salz;1|Prise|Pfeffer"],
    [64, "Semmelknödel mit Pilzrahmsauce", "8|Stk|Semmelknödel;500|g|Champignons;1|Stk|Zwiebel;300|ml|Schlagobers;200|ml|Gemüsebrühe;2|EL|Butter;1|Bund|Petersilie;1|TL|Salz;1|Prise|Pfeffer"],
    [65, "Spinatknödel mit Parmesan", "500|g|Semmelwürfel;400|g|Blattspinat;250|ml|Milch;3|Stk|Ei;1|Stk|Zwiebel;100|g|Parmesan;50|g|Butter;1|TL|Salz;1|Prise|Muskatnuss"],
    [66, "Kaspressknödel mit Salat", "500|g|Semmelwürfel;300|g|Bergkäse;250|ml|Milch;3|Stk|Ei;1|Stk|Zwiebel;1|Stk|Blattsalat;3|EL|Pflanzenöl;2|EL|Essig;1|TL|Salz"],
    [67, "Gemüsestrudel", "1|Packung|Strudelteig;2|Stk|Karotte;1|Stk|Zucchini;1|Stk|Paprika;1|Stk|Lauch;200|g|Frischkäse;1|Stk|Ei;2|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [68, "Spinatstrudel", "1|Packung|Strudelteig;600|g|Blattspinat;250|g|Feta;1|Stk|Zwiebel;2|Stk|Knoblauchzehe;1|Stk|Ei;2|EL|Olivenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [69, "Zucchinipuffer", "800|g|Zucchini;2|Stk|Ei;100|g|Mehl;100|g|Reibekäse;1|Stk|Zwiebel;3|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [70, "Gemüsepfanne mit Reis", "300|g|Reis;2|Stk|Zucchini;2|Stk|Paprika;3|Stk|Karotte;1|Stk|Zwiebel;200|g|Erbse;3|EL|Sojasauce;2|EL|Pflanzenöl;1|TL|Salz"],
    [71, "Gemüsecurry mit Reis", "300|g|Reis;1|Stk|Zucchini;2|Stk|Paprika;3|Stk|Karotte;1|Stk|Zwiebel;400|ml|Kokosmilch;2|EL|Currypulver;2|EL|Pflanzenöl;1|TL|Salz"],
    [72, "Cremespinat mit Kartoffeln und Ei", "800|g|Cremespinat;1|kg|Kartoffel;8|Stk|Ei;50|g|Butter;1|TL|Salz;1|Prise|Pfeffer;1|Prise|Muskatnuss"],
    [73, "Rahmchampignons mit Semmelknödel", "700|g|Champignons;8|Stk|Semmelknödel;2|Stk|Zwiebel;300|ml|Schlagobers;200|ml|Gemüsebrühe;2|EL|Butter;1|Bund|Petersilie;1|TL|Salz;1|Prise|Pfeffer"],
    [74, "Eiernockerl mit Salat", "500|g|Nockerl;6|Stk|Ei;50|g|Butter;1|Bund|Schnittlauch;1|Stk|Blattsalat;3|EL|Pflanzenöl;2|EL|Essig;1|TL|Salz;1|Prise|Pfeffer"],
    [75, "Käseomelett", "8|Stk|Ei;200|g|Reibekäse;100|ml|Milch;2|EL|Butter;1|Bund|Schnittlauch;1|TL|Salz;1|Prise|Pfeffer"],
    [76, "Rührei mit Schinken", "8|Stk|Ei;200|g|Schinken;100|ml|Milch;2|EL|Butter;1|Bund|Schnittlauch;1|TL|Salz;1|Prise|Pfeffer"],
    [77, "Toast Hawaii", "8|Stk|Toastbrot;8|Stk|Schinken;8|Stk|Ananasscheibe;8|Stk|Käsescheibe;2|EL|Butter"],
    [78, "Schinken-Käse-Toast", "8|Stk|Toastbrot;8|Stk|Schinken;8|Stk|Käsescheibe;2|EL|Butter"],
    [79, "Frankfurter mit Kartoffelsalat", "8|Stk|Frankfurter;1|kg|Kartoffel;1|Stk|Zwiebel;4|EL|Essig;4|EL|Pflanzenöl;200|ml|Gemüsebrühe;1|TL|Senf;1|TL|Salz;1|Prise|Pfeffer"],
    [80, "Berner Würstel mit Pommes", "8|Stk|Frankfurter;200|g|Speck;200|g|Käse;1|kg|Pommes frites;2|EL|Pflanzenöl"],
    [81, "Currywurst mit Pommes", "8|Stk|Bratwurst;1|kg|Pommes frites;400|g|Passierte Tomaten;2|EL|Tomatenmark;2|EL|Currypulver;1|EL|Zucker;2|EL|Pflanzenöl;1|TL|Salz"],
    [82, "Leberkäse mit Kartoffelsalat", "800|g|Leberkäse;1|kg|Kartoffel;1|Stk|Zwiebel;4|EL|Essig;4|EL|Pflanzenöl;200|ml|Gemüsebrühe;1|TL|Senf;1|TL|Salz;1|Prise|Pfeffer"],
    [83, "Pizza Margherita", "500|g|Pizzateig;300|g|Passierte Tomaten;300|g|Mozzarella;1|Bund|Basilikum;1|EL|Olivenöl;1|TL|Oregano;1|TL|Salz"],
    [84, "Flammkuchen", "500|g|Flammkuchenteig;300|g|Sauerrahm;200|g|Speck;2|Stk|Zwiebel;1|Bund|Schnittlauch;1|TL|Salz;1|Prise|Pfeffer"],
    [85, "Thunfischpizza", "500|g|Pizzateig;300|g|Passierte Tomaten;250|g|Mozzarella;2|Dose|Thunfisch;1|Stk|Zwiebel;1|TL|Oregano;1|EL|Olivenöl;1|TL|Salz"],
    [86, "Fischfilet mit Petersilienkartoffeln", "800|g|Fischfilet;1|kg|Kartoffel;1|Bund|Petersilie;50|g|Butter;1|Stk|Zitrone;1|TL|Salz;1|Prise|Pfeffer"],
    [87, "Gebackener Fisch mit Kartoffelsalat", "800|g|Fischfilet;100|g|Mehl;2|Stk|Ei;150|g|Semmelbrösel;1|kg|Kartoffel;1|Stk|Zwiebel;4|EL|Essig;4|EL|Pflanzenöl;1|TL|Salz;1|Prise|Pfeffer"],
    [88, "Lachs mit Ofengemüse", "800|g|Lachsfilet;600|g|Kartoffel;2|Stk|Zucchini;2|Stk|Paprika;2|Stk|Karotte;3|EL|Olivenöl;1|Stk|Zitrone;1|TL|Salz;1|Prise|Pfeffer"],
    [89, "Thunfisch-Nudelauflauf", "500|g|Nudeln;2|Dose|Thunfisch;300|ml|Schlagobers;200|g|Reibekäse;1|Stk|Zwiebel;200|g|Erbse;1|TL|Salz;1|Prise|Pfeffer"],
    [90, "Kaiserschmarrn", "300|g|Mehl;500|ml|Milch;6|Stk|Ei;80|g|Zucker;50|g|Butter;50|g|Rosine;1|Prise|Salz"],
    [91, "Milchreis", "300|g|Rundkornreis;1|l|Milch;80|g|Zucker;1|Packung|Vanillezucker;1|TL|Zimt;1|Prise|Salz"],
    [92, "Grießbrei", "150|g|Weichweizengrieß;1|l|Milch;80|g|Zucker;1|Packung|Vanillezucker;30|g|Butter;1|Prise|Salz"],
    [93, "Marillenknödel", "500|g|Topfen;250|g|Mehl;2|Stk|Ei;80|g|Butter;12|Stk|Marille;150|g|Semmelbrösel;80|g|Zucker;1|Prise|Salz"],
    [94, "Topfenknödel", "500|g|Topfen;150|g|Weichweizengrieß;2|Stk|Ei;80|g|Butter;150|g|Semmelbrösel;80|g|Zucker;1|Packung|Vanillezucker;1|Prise|Salz"],
    [95, "Apfelstrudel", "1|Packung|Strudelteig;1|kg|Apfel;100|g|Zucker;100|g|Semmelbrösel;80|g|Rosine;50|g|Butter;1|TL|Zimt"],
    [96, "Germknödel", "500|g|Mehl;250|ml|Milch;25|g|Germ;80|g|Zucker;2|Stk|Ei;80|g|Butter;200|g|Powidl;100|g|Mohn;1|Prise|Salz"],
    [97, "Palatschinken mit Marmelade", "300|g|Mehl;500|ml|Milch;4|Stk|Ei;2|EL|Zucker;2|EL|Pflanzenöl;200|g|Marmelade;1|Prise|Salz"],
    [98, "Buchteln mit Vanillesauce", "500|g|Mehl;250|ml|Milch;25|g|Germ;80|g|Zucker;2|Stk|Ei;100|g|Butter;200|g|Marmelade;500|ml|Vanillesauce;1|Prise|Salz"],
    [99, "Arme Ritter", "12|Stk|Toastbrot;500|ml|Milch;4|Stk|Ei;60|g|Zucker;50|g|Butter;1|TL|Zimt"],
    [100, "Apfelküchlein", "4|Stk|Apfel;250|g|Mehl;300|ml|Milch;3|Stk|Ei;60|g|Zucker;3|EL|Pflanzenöl;1|TL|Zimt;1|Prise|Salz"]
];

const standardGerichte = standardGerichteRohdaten.map(
    function ([id, name, zutatenText]) {
        return {
            id,
            name,
            portionen: 4,
            zutaten: zutatenText.split(";").map(
                function (eintrag) {
                    const [mengeText, einheit, zutatenName] =
                        eintrag.split("|");

                    return {
                        menge: Number(mengeText),
                        einheit,
                        name: zutatenName
                    };
                }
            ),
            zuletztGekocht: null,
            anzahlGekocht: 0,
            aktiv: true
        };
    }
);
function standardRezeptFuer(
    gerichtName
) {
    const name =
        String(
            gerichtName || ""
        ).toLowerCase();

    if (
        name.includes("spaghetti bolognese")
    ) {
        return [
            "Zwiebel, Karotten und Knoblauch klein schneiden.",
            "Olivenöl erhitzen und das Gemüse darin einige Minuten anschwitzen.",
            "Hackfleisch dazugeben und krümelig anbraten.",
            "Tomatenmark kurz mitrösten und die passierten Tomaten einrühren.",
            "Die Sauce mit Salz und Pfeffer würzen und etwa 25 Minuten leicht köcheln lassen.",
            "Spaghetti in Salzwasser kochen, abgießen und mit der Sauce servieren."
        ];
    }

    if (
        name.includes("carbonara")
    ) {
        return [
            "Spaghetti in reichlich Salzwasser bissfest kochen.",
            "Speck klein schneiden und in einer großen Pfanne knusprig braten.",
            "Eier mit geriebenem Parmesan und Pfeffer verrühren.",
            "Die heißen Spaghetti zum Speck geben und die Pfanne vom Herd nehmen.",
            "Die Eiermischung rasch unterheben. Bei Bedarf etwas Nudelwasser einrühren.",
            "Sofort servieren und nach Geschmack mit weiterem Parmesan bestreuen."
        ];
    }

    if (
        name.includes("spaghetti napoli") ||
        name.includes("penne arrabbiata")
    ) {
        return [
            "Nudeln in Salzwasser bissfest kochen.",
            "Zwiebel und Knoblauch fein schneiden.",
            "Olivenöl erhitzen und Zwiebel sowie Knoblauch darin anschwitzen.",
            "Passierte Tomaten dazugeben und mit den Gewürzen abschmecken.",
            "Die Sauce etwa 15 bis 20 Minuten leicht köcheln lassen.",
            "Nudeln abgießen, mit der Sauce vermischen und servieren."
        ];
    }

    if (
        name.includes("pasta mit thunfisch")
    ) {
        return [
            "Nudeln in Salzwasser bissfest kochen.",
            "Zwiebel und Knoblauch fein schneiden und in Olivenöl anschwitzen.",
            "Passierte Tomaten und Oregano einrühren.",
            "Thunfisch abtropfen lassen und vorsichtig unter die Sauce mischen.",
            "Die Sauce einige Minuten köcheln lassen und abschmecken.",
            "Nudeln abgießen und mit der Thunfischsauce servieren."
        ];
    }

    if (
        name.includes("lasagne")
    ) {
        return [
            "Zwiebel und Knoblauch klein schneiden und mit dem Hackfleisch anbraten.",
            "Passierte Tomaten dazugeben, würzen und etwa 20 Minuten köcheln lassen.",
            "Für die helle Sauce Butter schmelzen, Mehl einrühren und nach und nach Milch zugießen.",
            "Eine Auflaufform abwechselnd mit Fleischsauce, Lasagneblättern und heller Sauce füllen.",
            "Die oberste Schicht mit Käse bestreuen.",
            "Die Lasagne bei 180 °C etwa 35 bis 40 Minuten backen."
        ];
    }

    if (
        name.includes("schinkenfleckerl")
    ) {
        return [
            "Fleckerl in Salzwasser bissfest kochen und abgießen.",
            "Zwiebel und Schinken klein schneiden.",
            "Zwiebel in Butter anschwitzen und den Schinken kurz mitbraten.",
            "Fleckerl, Schlagobers und Eier miteinander vermischen und würzen.",
            "Alles in eine Auflaufform geben und mit Käse bestreuen.",
            "Bei 180 °C etwa 25 Minuten goldbraun backen."
        ];
    }

    if (
        name.includes("krautfleckerl")
    ) {
        return [
            "Weißkraut und Zwiebeln fein schneiden.",
            "Zucker in einer großen Pfanne leicht karamellisieren lassen.",
            "Öl, Zwiebeln und Kraut dazugeben.",
            "Mit Kümmel, Salz und Pfeffer würzen und weich dünsten.",
            "Fleckerl in Salzwasser kochen und abgießen.",
            "Fleckerl mit dem Kraut vermischen und nochmals abschmecken."
        ];
    }

    if (
        name.includes("käsespätzle")
    ) {
        return [
            "Zwiebeln in feine Ringe schneiden.",
            "Butter erhitzen und die Zwiebeln langsam goldbraun braten.",
            "Spätzle erwärmen oder nach Packungsangabe kochen.",
            "Spätzle und geriebenen Käse abwechselnd in eine Pfanne oder Form geben.",
            "Erhitzen, bis der Käse vollständig geschmolzen ist.",
            "Mit Röstzwiebeln und Schnittlauch servieren."
        ];
    }

    if (
        name.includes("tortellini") &&
        name.includes("schinken")
    ) {
        return [
            "Tortellini nach Packungsangabe in Salzwasser kochen.",
            "Zwiebel und Schinken klein schneiden.",
            "Butter erhitzen und die Zwiebel darin anschwitzen.",
            "Schinken und Schlagobers dazugeben.",
            "Parmesan einrühren und die Sauce mit Salz und Pfeffer abschmecken.",
            "Tortellini abgießen und mit der Sauce vermischen."
        ];
    }

    if (
        name.includes("makkaroni mit käse")
    ) {
        return [
            "Makkaroni in Salzwasser bissfest kochen.",
            "Butter in einem Topf schmelzen und das Mehl einrühren.",
            "Milch langsam zugießen und dabei ständig rühren.",
            "Die Sauce kurz köcheln lassen und den Käse darin schmelzen.",
            "Mit Salz, Pfeffer und Muskatnuss abschmecken.",
            "Makkaroni unter die Käsesauce mischen und heiß servieren."
        ];
    }

    if (
        name.includes("nudelauflauf") ||
        name.includes("thunfisch-nudelauflauf")
    ) {
        return [
            "Nudeln in Salzwasser knapp bissfest kochen.",
            "Die übrigen Zutaten klein schneiden beziehungsweise vorbereiten.",
            "Nudeln mit Schlagobers, Eiern und den vorbereiteten Zutaten vermischen.",
            "Alles in eine gefettete Auflaufform geben.",
            "Mit geriebenem Käse bestreuen.",
            "Bei 180 °C etwa 25 bis 30 Minuten backen."
        ];
    }

    if (
        name.includes("pizza")
    ) {
        return [
            "Backofen auf 220 °C Ober- und Unterhitze vorheizen.",
            "Pizzateig auf einem mit Backpapier belegten Blech ausrollen.",
            "Passierte Tomaten mit Salz und Oregano würzen und auf dem Teig verteilen.",
            "Pizza mit den angegebenen Zutaten belegen.",
            "Mozzarella beziehungsweise Käse darüber verteilen.",
            "Die Pizza etwa 12 bis 18 Minuten knusprig backen."
        ];
    }

    if (
        name.includes("flammkuchen")
    ) {
        return [
            "Backofen auf 220 °C vorheizen.",
            "Teig dünn auf einem Backblech ausrollen.",
            "Sauerrahm mit Salz und Pfeffer verrühren und auf dem Teig verteilen.",
            "Zwiebeln in feine Ringe und Speck in kleine Stücke schneiden.",
            "Zwiebeln und Speck auf dem Flammkuchen verteilen.",
            "Etwa 12 bis 15 Minuten knusprig backen und mit Schnittlauch bestreuen."
        ];
    }

    if (
        name.includes("rindsgulasch")
    ) {
        return [
            "Zwiebeln klein schneiden und in Öl langsam kräftig anrösten.",
            "Rindfleisch dazugeben und rundherum anbraten.",
            "Tomatenmark, Paprikapulver, Knoblauch und Kümmel kurz einrühren.",
            "Mit Rinderbrühe aufgießen.",
            "Zugedeckt bei geringer Hitze etwa 1,5 bis 2 Stunden weich schmoren.",
            "Mit Salz und Pfeffer abschmecken und mit einer passenden Beilage servieren."
        ];
    }

    if (
        name.includes("gulaschsuppe")
    ) {
        return [
            "Zwiebeln klein schneiden und in Öl kräftig anrösten.",
            "Rindfleisch dazugeben und rundherum anbraten.",
            "Tomatenmark und Paprikapulver kurz mitrösten.",
            "Mit Brühe aufgießen und etwa 60 Minuten köcheln lassen.",
            "Kartoffeln und Paprika würfeln, dazugeben und weich kochen.",
            "Die Suppe mit Salz abschmecken und heiß servieren."
        ];
    }

    if (
        name.includes("würstelgulasch") ||
        name.includes("kartoffelgulasch")
    ) {
        return [
            "Zwiebeln und Knoblauch klein schneiden und in Öl anschwitzen.",
            "Paprikapulver und Tomatenmark kurz einrühren.",
            "Kartoffeln würfeln, dazugeben und mit Brühe aufgießen.",
            "Mit Kümmel, Salz und Pfeffer würzen und die Kartoffeln weich kochen.",
            "Bei Würstelgulasch die geschnittenen Würstel während der letzten Minuten dazugeben.",
            "Nochmals abschmecken und heiß servieren."
        ];
    }

    if (
        name.includes("chili con carne")
    ) {
        return [
            "Zwiebeln und Knoblauch klein schneiden.",
            "Hackfleisch in Öl kräftig und krümelig anbraten.",
            "Zwiebeln, Knoblauch und Tomatenmark dazugeben.",
            "Passierte Tomaten einrühren und mit Paprika sowie Chili würzen.",
            "Bohnen und Mais abspülen und dazugeben.",
            "Das Chili etwa 25 Minuten köcheln lassen und mit Salz abschmecken."
        ];
    }

    if (
        name.includes("schnitzel") ||
        name.includes("cordon bleu")
    ) {
        return [
            "Fleisch vorsichtig flach klopfen und mit Salz sowie Pfeffer würzen.",
            "Beim Cordon Bleu das Fleisch mit Schinken und Käse füllen und zusammenklappen.",
            "Mehl, verquirlte Eier und Semmelbrösel auf drei Teller geben.",
            "Das Fleisch zuerst in Mehl, dann in Ei und zuletzt in Semmelbröseln wenden.",
            "Öl in einer Pfanne erhitzen und das Fleisch von beiden Seiten goldbraun backen.",
            "Kartoffeln als Beilage kochen und alles mit Zitrone servieren."
        ];
    }

    if (
        name.includes("faschierte laibchen") ||
        name.includes("fleischlaibchen")
    ) {
        return [
            "Zwiebel fein schneiden und kurz anschwitzen.",
            "Hackfleisch mit Zwiebel, Ei, Semmelbröseln, Salz und Pfeffer vermischen.",
            "Mit feuchten Händen gleich große Laibchen formen.",
            "Öl in einer Pfanne erhitzen und die Laibchen langsam beidseitig durchbraten.",
            "Die vorgesehene Beilage beziehungsweise Sauce zubereiten.",
            "Laibchen mit Beilage und Sauce servieren."
        ];
    }

    if (
        name.includes("hackbraten")
    ) {
        return [
            "Zwiebeln klein schneiden.",
            "Hackfleisch mit Zwiebeln, Eiern, Semmelbröseln und Gewürzen vermischen.",
            "Aus der Masse einen länglichen Braten formen.",
            "Kartoffeln schälen, schneiden und rund um den Hackbraten verteilen.",
            "Alles mit etwas Öl beträufeln.",
            "Bei 180 °C etwa 50 bis 60 Minuten braten."
        ];
    }

    if (
        name.includes("gefüllte paprika")
    ) {
        return [
            "Reis knapp bissfest vorkochen.",
            "Von den Paprika die Deckel abschneiden und die Kerne entfernen.",
            "Hackfleisch mit Reis, gehackter Zwiebel, Salz und Pfeffer vermischen.",
            "Paprika mit der Masse füllen und in einen Topf oder eine Form stellen.",
            "Passierte Tomaten und Tomatenmark verrühren und rund um die Paprika verteilen.",
            "Zugedeckt etwa 40 bis 50 Minuten schmoren."
        ];
    }

    if (
        name.includes("kohlrouladen")
    ) {
        return [
            "Krautblätter kurz in heißem Wasser weich werden lassen.",
            "Hackfleisch mit Reis, Zwiebeln, Salz und Pfeffer vermischen.",
            "Die Füllung auf den Krautblättern verteilen.",
            "Blätter seitlich einschlagen und fest aufrollen.",
            "Rouladen in Öl anbraten, Tomatenmark einrühren und mit Brühe aufgießen.",
            "Zugedeckt etwa 45 Minuten schmoren."
        ];
    }

    if (
        name.includes("schweinsbraten")
    ) {
        return [
            "Backofen auf 180 °C vorheizen.",
            "Fleisch mit Salz, Pfeffer, Kümmel und Knoblauch einreiben.",
            "Zwiebeln grob schneiden und mit dem Fleisch in einen Bräter geben.",
            "Etwas Brühe zugießen und den Braten in den Ofen stellen.",
            "Etwa 90 Minuten braten und regelmäßig mit Bratensaft übergießen.",
            "Braten aufschneiden und mit Knödeln sowie Bratensaft servieren."
        ];
    }

    if (
        name.includes("paprikahendl")
    ) {
        return [
            "Zwiebeln klein schneiden und in Öl goldgelb anschwitzen.",
            "Hähnchenteile dazugeben und rundherum anbraten.",
            "Paprikapulver und Tomatenmark kurz einrühren.",
            "Mit Brühe aufgießen und zugedeckt etwa 35 Minuten schmoren.",
            "Sauerrahm mit etwas heißer Sauce verrühren und anschließend einrühren.",
            "Mit Spätzle servieren."
        ];
    }

    if (
        name.includes("geschnetzeltes")
    ) {
        return [
            "Fleisch in dünne Streifen schneiden.",
            "Zwiebel und das angegebene Gemüse klein schneiden.",
            "Fleisch portionsweise in heißem Öl kräftig anbraten und herausnehmen.",
            "Zwiebel und Gemüse im Bratrückstand anbraten.",
            "Mit Brühe und Schlagobers aufgießen und kurz köcheln lassen.",
            "Fleisch wieder dazugeben, abschmecken und mit Reis oder Nudeln servieren."
        ];
    }

    if (
        name.includes("reisfleisch")
    ) {
        return [
            "Fleisch, Zwiebeln und Paprika klein schneiden.",
            "Zwiebeln in Öl anschwitzen und das Fleisch kräftig anbraten.",
            "Tomatenmark und Paprikapulver kurz einrühren.",
            "Reis dazugeben und mit Brühe aufgießen.",
            "Paprika hinzufügen und alles zugedeckt bei geringer Hitze garen.",
            "Zwischendurch umrühren und vor dem Servieren abschmecken."
        ];
    }

    if (
        name.includes("zwiebelrostbraten")
    ) {
        return [
            "Zwiebeln in feine Ringe schneiden und in Öl langsam knusprig braten.",
            "Rindfleisch mit Salz und Pfeffer würzen und dünn mit Senf bestreichen.",
            "Fleisch in einer heißen Pfanne von beiden Seiten kräftig anbraten.",
            "Fleisch herausnehmen und warm halten.",
            "Mehl in den Bratrückstand rühren und mit Brühe aufgießen.",
            "Fleisch kurz in der Sauce ziehen lassen und mit Röstzwiebeln servieren."
        ];
    }

    if (
        name.includes("brathähnchen") ||
        name.includes("hähnchenschenkel")
    ) {
        return [
            "Backofen auf 190 °C vorheizen.",
            "Kartoffeln und Gemüse in Stücke schneiden.",
            "Fleisch mit Öl, Salz, Pfeffer und Paprikapulver würzen.",
            "Fleisch, Kartoffeln und Gemüse auf einem Blech verteilen.",
            "Je nach Fleischgröße etwa 45 bis 75 Minuten braten.",
            "Während des Bratens ein- bis zweimal wenden beziehungsweise mit Bratensaft übergießen."
        ];
    }

    if (
        name.includes("hähnchen mit reis")
    ) {
        return [
            "Hähnchenbrust, Zwiebel und Paprika klein schneiden.",
            "Fleisch in Öl kräftig anbraten.",
            "Zwiebel und Paprika dazugeben und kurz mitbraten.",
            "Reis einrühren und mit Brühe aufgießen.",
            "Würzen und zugedeckt bei geringer Hitze garen, bis der Reis weich ist.",
            "Vor dem Servieren nochmals abschmecken."
        ];
    }

    if (
        name.includes("hühnercurry") ||
        name.includes("gemüsecurry")
    ) {
        return [
            "Reis nach Packungsangabe kochen.",
            "Zwiebel, Karotten, Paprika und weiteres Gemüse klein schneiden.",
            "Bei Hühnercurry das Fleisch in Öl kräftig anbraten.",
            "Gemüse dazugeben und einige Minuten mitbraten.",
            "Currypulver einrühren und mit Kokosmilch aufgießen.",
            "Etwa 15 Minuten köcheln lassen, abschmecken und mit Reis servieren."
        ];
    }

    if (
        name.includes("rindfleisch mit wurzelgemüse")
    ) {
        return [
            "Rindfleisch in einen großen Topf geben und mit Brühe bedecken.",
            "Langsam erhitzen und entstehenden Schaum abschöpfen.",
            "Zwiebeln und Wurzelgemüse grob schneiden.",
            "Gemüse zum Fleisch geben und alles langsam weich kochen.",
            "Das Fleisch herausnehmen und in Scheiben schneiden.",
            "Mit Gemüse, etwas Brühe und einer passenden Beilage servieren."
        ];
    }

    if (
        name.includes("rindssuppe") ||
        name.includes("hühnersuppe")
    ) {
        return [
            "Fleisch beziehungsweise Suppenhuhn in einen großen Topf geben und mit kaltem Wasser bedecken.",
            "Langsam erhitzen und entstehenden Schaum abschöpfen.",
            "Suppengemüse putzen, grob schneiden und dazugeben.",
            "Die Suppe bei geringer Hitze etwa 1,5 bis 2 Stunden ziehen lassen.",
            "Suppe abseihen und mit Salz abschmecken.",
            "Nudeln separat kochen und mit Gemüse, Fleisch und Suppe servieren."
        ];
    }

    if (
        name.includes("gemüsesuppe")
    ) {
        return [
            "Gemüse waschen, schälen und in mundgerechte Stücke schneiden.",
            "Zwiebel in etwas Öl oder Butter anschwitzen.",
            "Das feste Gemüse dazugeben und kurz mitbraten.",
            "Mit Gemüsebrühe aufgießen und etwa 15 Minuten köcheln lassen.",
            "Weicheres Gemüse dazugeben und fertig garen.",
            "Mit Salz, Pfeffer und Petersilie abschmecken."
        ];
    }

    if (
        name.includes("cremesuppe") ||
        name.includes("kartoffelsuppe") ||
        name.includes("tomatensuppe") ||
        name.includes("erbsensuppe")
    ) {
        return [
            "Zwiebel und das vorgesehene Gemüse klein schneiden.",
            "Butter oder Öl in einem Topf erhitzen und die Zwiebel darin anschwitzen.",
            "Gemüse dazugeben und einige Minuten mitrösten.",
            "Mit Brühe aufgießen und weich kochen.",
            "Die Suppe fein pürieren.",
            "Schlagobers einrühren und mit Salz, Pfeffer und den angegebenen Gewürzen abschmecken."
        ];
    }

    if (
        name.includes("linseneintopf") ||
        name.includes("bohneneintopf")
    ) {
        return [
            "Zwiebel und Gemüse klein schneiden.",
            "Zwiebel in Öl anschwitzen und Tomatenmark kurz mitrösten.",
            "Kartoffeln, Gemüse und Hülsenfrüchte dazugeben.",
            "Mit Brühe beziehungsweise passierten Tomaten aufgießen.",
            "Alles bei geringer Hitze köcheln lassen, bis das Gemüse weich ist.",
            "Mit Salz, Pfeffer und Paprikapulver abschmecken."
        ];
    }

    if (
        name.includes("grießnockerlsuppe")
    ) {
        return [
            "Butter weich rühren und mit Ei, Salz und Muskatnuss vermischen.",
            "Grieß einrühren und die Masse etwa 10 Minuten ruhen lassen.",
            "Brühe in einem Topf zum Kochen bringen.",
            "Mit zwei kleinen Löffeln Nockerl aus der Masse formen.",
            "Nockerl in der leicht siedenden Brühe etwa 15 Minuten ziehen lassen.",
            "Mit Schnittlauch bestreut servieren."
        ];
    }

    if (
        name.includes("frittatensuppe")
    ) {
        return [
            "Mehl, Milch, Eier und Salz zu einem glatten Palatschinkenteig verrühren.",
            "Etwas Öl in einer Pfanne erhitzen.",
            "Aus dem Teig dünne Palatschinken backen.",
            "Palatschinken einrollen und in feine Streifen schneiden.",
            "Brühe erhitzen und abschmecken.",
            "Frittaten in Teller geben, mit heißer Brühe übergießen und mit Schnittlauch servieren."
        ];
    }

    if (
        name.includes("leberknödelsuppe")
    ) {
        return [
            "Zwiebel fein schneiden und in etwas Butter anschwitzen.",
            "Leber fein zerkleinern.",
            "Leber mit Semmelwürfeln, Milch, Eiern, Zwiebel und Petersilie vermischen.",
            "Die Masse würzen und kurz ruhen lassen.",
            "Knödel formen und in leicht siedendem Salzwasser gar ziehen lassen.",
            "Leberknödel in heißer Rinderbrühe servieren."
        ];
    }

    if (
        name.includes("kartoffelauflauf") ||
        name.includes("kartoffelgratin")
    ) {
        return [
            "Backofen auf 180 °C vorheizen.",
            "Kartoffeln schälen und in dünne Scheiben schneiden.",
            "Kartoffelscheiben dachziegelartig in eine gefettete Form legen.",
            "Schlagobers mit Salz, Pfeffer und Muskatnuss würzen und darübergießen.",
            "Mit Käse bestreuen.",
            "Etwa 45 bis 55 Minuten backen, bis die Kartoffeln weich sind."
        ];
    }

    if (
        name.includes("bratkartoffeln")
    ) {
        return [
            "Kartoffeln kochen, etwas auskühlen lassen und in Scheiben schneiden.",
            "Zwiebeln klein schneiden.",
            "Öl in einer großen Pfanne erhitzen und die Kartoffeln goldbraun braten.",
            "Zwiebeln dazugeben und mitbraten.",
            "Spiegeleier in einer zweiten Pfanne braten.",
            "Kartoffeln würzen und mit den Spiegeleiern servieren."
        ];
    }

    if (
        name.includes("kartoffelpuffer") ||
        name.includes("zucchinipuffer")
    ) {
        return [
            "Kartoffeln beziehungsweise Zucchini grob reiben.",
            "Die geriebene Masse gut ausdrücken.",
            "Mit Zwiebel, Eiern, Mehl, Salz und Pfeffer vermischen.",
            "Öl in einer Pfanne erhitzen.",
            "Kleine Portionen hineingeben, flach drücken und beidseitig goldbraun braten.",
            "Auf Küchenpapier abtropfen lassen und heiß servieren."
        ];
    }

    if (
        name.includes("bauernomelett")
    ) {
        return [
            "Kartoffeln vorkochen und in Scheiben schneiden.",
            "Speck, Zwiebeln und Paprika klein schneiden.",
            "Alles in einer großen Pfanne kräftig anbraten.",
            "Eier verquirlen und mit Salz sowie Pfeffer würzen.",
            "Eier über die Kartoffelmischung gießen.",
            "Bei geringer Hitze stocken lassen und mit Schnittlauch servieren."
        ];
    }

    if (
        name.includes("rösti") ||
        name.includes("ofenkartoffeln")
    ) {
        return [
            "Kartoffeln vorbereiten und je nach Gericht grob reiben oder halbieren.",
            "Kartoffeln mit Öl und Salz würzen.",
            "Rösti portionsweise in der Pfanne braten oder Ofenkartoffeln bei 200 °C backen.",
            "Topfen und Sauerrahm glatt rühren.",
            "Kräuter klein schneiden und unter den Kräuterquark mischen.",
            "Kartoffeln mit dem Kräuterquark servieren."
        ];
    }

    if (
        name.includes("schupfnudeln")
    ) {
        return [
            "Zwiebel und Speck klein schneiden.",
            "Speck in einer großen Pfanne anbraten.",
            "Zwiebel und Schupfnudeln dazugeben und goldbraun braten.",
            "Sauerkraut ausdrücken und unterheben.",
            "Mit Kümmel, Salz und Pfeffer würzen.",
            "Alles noch einige Minuten gemeinsam braten."
        ];
    }

    if (
        name.includes("semmelknödel mit pilz") ||
        name.includes("rahmchampignons")
    ) {
        return [
            "Semmelknödel nach Packungsangabe oder nach eigenem Rezept zubereiten.",
            "Champignons und Zwiebeln in Scheiben beziehungsweise Würfel schneiden.",
            "Zwiebeln in Butter anschwitzen und die Champignons kräftig anbraten.",
            "Mit Brühe und Schlagobers aufgießen.",
            "Die Sauce einige Minuten cremig einkochen lassen.",
            "Mit Salz, Pfeffer und Petersilie abschmecken und mit den Knödeln servieren."
        ];
    }

    if (
        name.includes("spinatknödel") ||
        name.includes("kaspressknödel")
    ) {
        return [
            "Semmelwürfel mit warmer Milch übergießen und kurz ziehen lassen.",
            "Zwiebel klein schneiden und in Butter anschwitzen.",
            "Spinat beziehungsweise Käse, Eier und Zwiebeln unter die Semmelmasse mischen.",
            "Mit Salz und den angegebenen Gewürzen abschmecken.",
            "Knödel formen und je nach Gericht in Salzwasser ziehen lassen oder flach drücken und braten.",
            "Mit Butter, Parmesan beziehungsweise Salat servieren."
        ];
    }

    if (
        name.includes("strudel")
    ) {
        return [
            "Backofen auf 190 °C vorheizen.",
            "Gemüse beziehungsweise Äpfel vorbereiten und klein schneiden.",
            "Die Füllung mit den angegebenen Zutaten und Gewürzen vermischen.",
            "Strudelteig auslegen und die Füllung darauf verteilen.",
            "Teig seitlich einschlagen, vorsichtig aufrollen und mit Butter oder Ei bestreichen.",
            "Etwa 30 bis 40 Minuten goldbraun backen."
        ];
    }

    if (
        name.includes("gemüsepfanne")
    ) {
        return [
            "Reis nach Packungsangabe kochen.",
            "Gemüse waschen und in mundgerechte Stücke schneiden.",
            "Öl in einer großen Pfanne erhitzen.",
            "Festes Gemüse zuerst, weiches Gemüse etwas später dazugeben.",
            "Alles kräftig anbraten und mit Sojasauce sowie Salz abschmecken.",
            "Mit dem Reis vermischen oder gemeinsam servieren."
        ];
    }

    if (
        name.includes("cremespinat")
    ) {
        return [
            "Kartoffeln schälen und in Salzwasser weich kochen.",
            "Cremespinat langsam in einem Topf erwärmen.",
            "Spinat mit Salz, Pfeffer und Muskatnuss abschmecken.",
            "Butter in einer Pfanne erhitzen.",
            "Eier als Spiegeleier braten.",
            "Cremespinat mit Kartoffeln und Spiegeleiern servieren."
        ];
    }

    if (
        name.includes("eiernockerl")
    ) {
        return [
            "Nockerl nach Packungsangabe kochen und abgießen.",
            "Butter in einer großen Pfanne schmelzen.",
            "Nockerl darin kurz anbraten.",
            "Eier verquirlen, würzen und über die Nockerl gießen.",
            "Unter Rühren stocken lassen.",
            "Mit Schnittlauch bestreuen und mit Salat servieren."
        ];
    }

    if (
        name.includes("omelett") ||
        name.includes("rührei")
    ) {
        return [
            "Eier mit Milch, Salz und Pfeffer verquirlen.",
            "Die weiteren Zutaten klein schneiden.",
            "Butter in einer Pfanne erhitzen.",
            "Schinken beziehungsweise weitere Zutaten kurz anbraten.",
            "Eier zugießen und bei geringer Hitze stocken lassen.",
            "Mit Schnittlauch bestreuen und sofort servieren."
        ];
    }

    if (
        name.includes("toast")
    ) {
        return [
            "Backofen auf 200 °C vorheizen.",
            "Toastbrotscheiben dünn mit Butter bestreichen.",
            "Toast mit Schinken und den weiteren angegebenen Zutaten belegen.",
            "Käse obenauf legen.",
            "Auf ein Backblech geben.",
            "Etwa 8 bis 12 Minuten überbacken, bis der Käse geschmolzen ist."
        ];
    }

    if (
        name.includes("frankfurter") ||
        name.includes("leberkäse") ||
        name.includes("bratwurst") ||
        name.includes("berner würstel") ||
        name.includes("currywurst")
    ) {
        return [
            "Die vorgesehene Kartoffelbeilage beziehungsweise Pommes zubereiten.",
            "Würstel, Bratwurst oder Leberkäse nach Gericht vorbereiten.",
            "In einer Pfanne oder im Backofen rundherum erhitzen und bräunen.",
            "Bei Kartoffelsalat Kartoffeln kochen, schneiden und mit Zwiebel, Brühe, Essig und Öl marinieren.",
            "Bei Currywurst die Tomatensauce mit Curry und Zucker abschmecken.",
            "Alles gemeinsam heiß servieren."
        ];
    }

    if (
        name.includes("fischstäbchen")
    ) {
        return [
            "Kartoffeln schälen, schneiden und in Salzwasser weich kochen.",
            "Fischstäbchen nach Packungsangabe im Backofen oder in der Pfanne knusprig zubereiten.",
            "Kartoffeln abgießen und kurz ausdampfen lassen.",
            "Milch und Butter dazugeben.",
            "Kartoffeln fein zerstampfen und mit Salz sowie Muskatnuss abschmecken.",
            "Fischstäbchen mit Kartoffelpüree servieren."
        ];
    }

    if (
        name.includes("fischfilet") ||
        name.includes("gebackener fisch")
    ) {
        return [
            "Fischfilets trocken tupfen und mit Salz, Pfeffer und Zitrone würzen.",
            "Bei gebackenem Fisch die Filets in Mehl, Ei und Semmelbröseln wenden.",
            "Fisch in einer Pfanne mit Öl oder Butter beidseitig schonend garen.",
            "Die vorgesehene Kartoffelbeilage zubereiten.",
            "Bei Kartoffelsalat die gekochten Kartoffeln noch warm marinieren.",
            "Fisch mit Kartoffeln und Zitrone servieren."
        ];
    }

    if (
        name.includes("lachs")
    ) {
        return [
            "Backofen auf 190 °C vorheizen.",
            "Kartoffeln und Gemüse in Stücke schneiden.",
            "Mit Olivenöl, Salz und Pfeffer vermischen und auf einem Blech verteilen.",
            "Gemüse etwa 20 Minuten vorbacken.",
            "Lachs würzen, auf das Gemüse legen und weitere 15 bis 20 Minuten backen.",
            "Mit Zitronensaft beträufeln und servieren."
        ];
    }

    if (
        name.includes("pfannkuchen") ||
        name.includes("palatschinken")
    ) {
        return [
            "Mehl, Milch, Eier, Zucker und Salz zu einem glatten Teig verrühren.",
            "Den Teig etwa 10 Minuten ruhen lassen.",
            "Eine beschichtete Pfanne mit wenig Öl erhitzen.",
            "Jeweils eine dünne Teigschicht in der Pfanne verteilen.",
            "Von beiden Seiten goldgelb backen.",
            "Nach Wunsch füllen, einrollen und servieren."
        ];
    }

    if (
        name.includes("kaiserschmarrn")
    ) {
        return [
            "Eier trennen.",
            "Mehl, Milch, Zucker, Salz und Eigelb glatt verrühren.",
            "Eiweiß steif schlagen und vorsichtig unterheben.",
            "Butter in einer großen Pfanne erhitzen und den Teig hineingießen.",
            "Bei geringer Hitze anbacken, wenden und mit zwei Gabeln in Stücke reißen.",
            "Rosinen dazugeben, fertig backen und mit Staubzucker servieren."
        ];
    }

    if (
        name.includes("milchreis")
    ) {
        return [
            "Milch mit einer Prise Salz langsam erhitzen.",
            "Reis einrühren und kurz aufkochen lassen.",
            "Bei geringer Hitze unter regelmäßigem Rühren weich kochen.",
            "Zucker und Vanillezucker einrühren.",
            "Vom Herd nehmen und einige Minuten ziehen lassen.",
            "Mit Zimt und Zucker servieren."
        ];
    }

    if (
        name.includes("grießbrei")
    ) {
        return [
            "Milch mit Zucker, Vanillezucker und Salz aufkochen.",
            "Grieß unter ständigem Rühren langsam einrieseln lassen.",
            "Bei geringer Hitze einige Minuten quellen lassen.",
            "Dabei regelmäßig umrühren.",
            "Butter einrühren.",
            "Warm servieren."
        ];
    }

    if (
        name.includes("marillenknödel") ||
        name.includes("topfenknödel")
    ) {
        return [
            "Topfen, Mehl beziehungsweise Grieß, Eier, Butter und Salz zu einem Teig vermischen.",
            "Den Teig etwa 20 Minuten ruhen lassen.",
            "Bei Marillenknödeln die Marillen mit Teig umhüllen, sonst gleich große Knödel formen.",
            "Knödel in leicht siedendem Salzwasser gar ziehen lassen.",
            "Butter erhitzen und Semmelbrösel darin goldbraun rösten.",
            "Knödel in den Bröseln wälzen und mit Zucker servieren."
        ];
    }

    if (
        name.includes("germknödel")
    ) {
        return [
            "Germ in lauwarmer Milch mit etwas Zucker auflösen.",
            "Mit Mehl, restlichem Zucker, Eiern, Butter und Salz zu einem glatten Teig kneten.",
            "Teig zugedeckt gehen lassen, bis sich sein Volumen deutlich vergrößert hat.",
            "Teig portionieren, mit Powidl füllen und zu Knödeln formen.",
            "Knödel nochmals kurz gehen lassen und anschließend dämpfen.",
            "Mit zerlassener Butter sowie Mohn und Zucker servieren."
        ];
    }

    if (
        name.includes("buchteln")
    ) {
        return [
            "Germ in lauwarmer Milch mit etwas Zucker auflösen.",
            "Mit Mehl, Zucker, Eiern, Butter und Salz zu einem glatten Teig kneten.",
            "Teig zugedeckt gehen lassen.",
            "Teig portionieren, mit Marmelade füllen und zu Kugeln formen.",
            "Buchteln dicht nebeneinander in eine gebutterte Form setzen und nochmals gehen lassen.",
            "Bei 180 °C goldbraun backen und mit Vanillesauce servieren."
        ];
    }

    if (
        name.includes("arme ritter")
    ) {
        return [
            "Milch, Eier und Zucker miteinander verquirlen.",
            "Toastbrotscheiben kurz in der Eiermilch wenden.",
            "Butter in einer Pfanne erhitzen.",
            "Die Brotscheiben bei mittlerer Hitze von beiden Seiten goldbraun braten.",
            "Zucker und Zimt miteinander vermischen.",
            "Arme Ritter mit Zimtzucker bestreuen und warm servieren."
        ];
    }

    if (
        name.includes("apfelküchlein")
    ) {
        return [
            "Äpfel schälen, das Kerngehäuse entfernen und in Ringe schneiden.",
            "Mehl, Milch, Eier, Zucker und Salz zu einem glatten Teig verrühren.",
            "Apfelringe durch den Teig ziehen.",
            "Öl in einer Pfanne erhitzen.",
            "Apfelringe von beiden Seiten goldbraun backen.",
            "Mit Zimt und Zucker bestreuen und warm servieren."
        ];
    }

    return [
        "Alle Zutaten vorbereiten, waschen und nach Bedarf klein schneiden.",
        "Die Hauptzutaten entsprechend dem Gericht in einem Topf, einer Pfanne oder im Backofen zubereiten.",
        "Zutaten in der angegebenen Reihenfolge miteinander vermischen.",
        "Das Gericht bei mittlerer Hitze vollständig garen.",
        "Mit Salz, Pfeffer und den angegebenen Gewürzen abschmecken.",
        "Heiß servieren."
    ];
}