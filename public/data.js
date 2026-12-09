/* Fabrikslinjen – data. Varje runda är en kedja som ska läggas i rätt ordning. */
window.FABRIK = {
  RATT: "Rätt!",
  FEL1: "Inte riktigt. Tänk på vad som måste hända först.",
  FEL2: "Titta på kortet som pulserar – det är nästa steg.",
  NIVA_KLAR: "Nivån är klar!",
  ALLA_KLARA: "Alla tre nivåerna är klara!",
  SLUT_RAD: "Du har lagt femton kedjor i rätt ordning.",

  NIVAER: [
    { namn: "Återvinningen", intro: "Nivå ett. Återvinningen. Lägg stegen i rätt ordning." },
    { namn: "Råvaran blir produkt", intro: "Nivå två. Från råvara till färdig produkt." },
    { namn: "Resten som blir något", intro: "Nivå tre. Ta hand om resten också." }
  ],

  UPPGIFTER: [
    /* ---------- nivå 1 ---------- */
    { niva: 0, fraga: "Från tidning till nytt papper", amne: "Papper",
      steg: ["Samla in de gamla tidningarna", "Sortera bort plast, glas och häftklamrar",
             "Lös upp papperet till massa i vatten", "Rulla nytt papper i pappersmaskinen"],
      forklaring: "Gammalt papper blir nytt papper. Varje gång papperet återvinns blir fibrerna kortare, så de kan bara gå runt några gånger." },

    { niva: 0, fraga: "Från glasflaska till nytt glas", amne: "Glas",
      steg: ["Samla in de tomma glasen", "Sortera glaset på färg",
             "Krossa glaset till krossglas", "Smält krossglaset i ugnen"],
      forklaring: "Glas kan smältas om hur många gånger som helst utan att bli sämre. Sorteringen på färg behövs för att färgen på det nya glaset ska bli rätt." },

    { niva: 0, fraga: "Från burk till ny plåt", amne: "Metall",
      steg: ["Samla in burkarna", "Krossa burkarna",
             "Smält metallen i ugnen", "Gjut och vals ny tunn plåt"],
      forklaring: "Metall förstörs inte när den smälts om. Därför kan en burk bli en ny burk, en cykel eller en bildel." },

    { niva: 0, fraga: "Från plastflaska till granulat", amne: "Plast",
      steg: ["Samla in plastflaskorna", "Sortera på plasttyp",
             "Tvätta och hacka plasten till flingor", "Smält flingorna till granulat"],
      forklaring: "Plast måste sorteras efter typ, eftersom olika plaster smälter vid olika temperatur och inte kan blandas. Granulatet blir råvara till nya plastprodukter." },

    { niva: 0, fraga: "Från matrester till bussbränsle", amne: "Matavfall",
      steg: ["Samla in matresterna", "Röta resterna i en sluten tank utan syre",
             "Fånga upp metangasen", "Rena gasen till fordonsgas"],
      forklaring: "I en rötkammare bryter bakterier ner matresterna utan syre och bildar metangas. Efter rening kan gasen tankas i bussar." },

    /* ---------- nivå 2 ---------- */
    { niva: 1, fraga: "Från vete till bröd", amne: "Bröd",
      steg: ["Skörda vetet", "Mal vetet till mjöl", "Blanda mjöl, vatten och jäst till deg",
             "Låt degen jäsa", "Grädda brödet i ugnen"],
      forklaring: "Jästen äter socker i degen och bildar koldioxid. Gasen gör degen luftig, och i ugnen stannar luftbubblorna kvar." },

    { niva: 1, fraga: "Från timmer till papper", amne: "Skog",
      steg: ["Avverka timret", "Hacka timret till flis",
             "Koka flisen till massa", "Blek och rensa massan",
             "Pressa och torka massan till papper"],
      forklaring: "Fibrerna i veden hålls ihop av lignin. Kokningen löser upp ligninet så att fibrerna kan läggas ut som ett jämnt ark." },

    { niva: 1, fraga: "Från sockerbeta till strösocker", amne: "Socker",
      steg: ["Skörda sockerbetorna", "Tvätta betorna",
             "Skär betorna i tunna strimlor", "Pressa ut sockerlagen ur strimlorna",
             "Koka lagen tills sockerkristallerna bildas"],
      forklaring: "Sockerbetan innehåller socker löst i vatten. När vattnet kokas bort blir sockerhalten så hög att sockret bildar kristaller." },

    { niva: 1, fraga: "Från mjölk till ost", amne: "Mejeri",
      steg: ["Mjölka kon", "Pastörisera mjölken",
             "Tillsätt löpe så att mjölken skär sig", "Pressa ostmassan så att vasslet rinner av",
             "Lagra osten svalt"],
      forklaring: "Löpe får mjölkens protein att klumpa ihop sig. Vasslet som blir kvar används bland annat till djurfoder." },

    { niva: 1, fraga: "Från malm till tunn plåt", amne: "Stål",
      steg: ["Bryt järnmalmen i gruvan", "Krossa malmen",
             "Smält malmen i masugnen tillsammans med kol", "Gjut smältan till ämnen",
             "Valsa ämnena till tunn plåt"],
      forklaring: "I masugnen tar kolet bort syret från järnet i malmen. Kvar blir råjärn som kan gjutas och valsas till plåt." },

    /* ---------- nivå 3 ---------- */
    { niva: 2, fraga: "Pappersbruket tar hand om slammet", amne: "Papper",
      steg: ["Lös upp tidningarna till massa", "Sila bort plast, häftklamrar och skräp",
             "Avsvärta massan så att tryckfärgen lossnar", "Skicka avsvärtningsslammet till energiåtervinning",
             "Rulla det rena papperet"],
      forklaring: "Tryckfärgen som tvättas ur massan hamnar i ett slam. Slammet bränns oftast för att ge energi i stället för att läggas på deponi." },

    { niva: 2, fraga: "Sockerbruket tar hand om resten", amne: "Socker",
      steg: ["Tvätta sockerbetorna", "Pressa ut sockerlagen",
             "Koka sockerkristallerna", "Torka betmassan som blir kvar",
             "Sälj betmassan som djurfoder"],
      forklaring: "Betmassan är det som blir kvar av betan när sockret är utpressat. Den är fiberrik och används som foder till kor och får." },

    { niva: 2, fraga: "Biogasanläggningen sluter kretsloppet", amne: "Biogas",
      steg: ["Samla in matavfallet", "Röta avfallet utan syre i rötkammaren",
             "Ta vara på metangasen", "Kör rötresten tillbaka till åkern som biogödsel",
             "Tanka bussen med biogas"],
      forklaring: "Rötresten innehåller växtnäring som växterna behöver. Näringen går tillbaka till åkern i stället för att bli avfall." },

    { niva: 2, fraga: "Glasbruket återvinner sitt eget skrot", amne: "Glas",
      steg: ["Smält glaskrosset i ugnen", "Forma glaset till flaskor",
             "Kyl flaskorna långsamt så att de inte spricker", "Krossa de flaskor som blev fel och smält om dem",
             "Packa och skicka flaskorna"],
      forklaring: "Felflaskor behöver inte bli avfall. De krossas och går tillbaka in i ugnen som råvara igen." },

    { niva: 2, fraga: "Sågverket tar hand om spånet", amne: "Trä",
      steg: ["Såga timret till brädor", "Torka virket i torken",
             "Pressa spånet till pellets", "Elda pellets i värmeverket",
             "Värm husen i byn"],
      forklaring: "Spån och bark blir bränsle i stället för avfall. Energin i träet kommer från solen och bands in i träet när trädet växte." }
  ]
};
