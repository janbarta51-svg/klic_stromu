const DATA = {
  listnate: {
    title: "Listnaté stromy",
    genera: [
      {
        name: "Bez",
        latin: "Sambucus",
        species: [
          {
            cz: "Bez Černý",
            lat: "Sambucus nigra",
            image: "bez-cerny.jpg",
            znak: "Bílá měkká dřeň ve větvičkách. Lichozpeřené listy. Plody černofialové peckovice.",
            zamena: "Od bezu červeného se liší bílou dření a černými plody."
          },
          {
            cz: "Bez Červený",
            lat: "Sambucus racemosa",
            image: "bez-cerveny.jpg",
            znak: "Hnědá dřeň ve větvičkách. Květenství hustá vejčitá lata. Plody červené.",
            zamena: "Od bezu černého se liší hnědou dření a červenými plody."
          }
        ]
      },
      {
        name: "Bříza",
        latin: "Betula",
        species: [
          {
            cz: "Bříza Bělokorá",
            lat: "Betula pendula",
            image: "briza-belokora.jpg",
            znak: "Bílá odlupující se kůra. Větve často převislé. Listy trojúhelníkovité, dvojitě pilovité.",
            zamena: "Od břízy pýřité se liší lysými letorosty a převislými větvemi."
          },
          {
            cz: "Bříza Pýřitá",
            lat: "Betula pubescens",
            image: "briza-pyrita.jpg",
            znak: "Větve nejsou převislé. Letorosty chlupaté. Listy na rubu a řapíku chlupaté.",
            zamena: "Od břízy bělokoré se liší chlupatými letorosty."
          },
          {
            cz: "Bříza Trpasličí",
            lat: "Betula nana",
            image: "briza-trpaslici.jpg",
            znak: "Nízký keřík. Drobné okrouhlé listy. Roste hlavně v horách a na rašeliništích.",
            zamena: "Výrazně menší než ostatní břízy."
          }
        ]
      },
      {
        name: "Dub",
        latin: "Quercus",
        species: [
          {
            cz: "Dub Cer",
            lat: "Quercus cerris",
            image: "dub-cer.jpg",
            znak: "Borka v prasklinách rezavá. Číšky mají šídlovité výrůstky. Žaludy dozrávají druhým rokem.",
            zamena: "Dobře poznatelný podle střapaté číšky."
          },
          {
            cz: "Dub Červený",
            lat: "Quercus rubra",
            image: "dub-cerveny.jpg",
            znak: "Velké listy s ostrými laloky. Laloky mají špičatá zakončení. Žaludy jsou soudečkovité.",
            zamena: "Nepůvodní druh, často v parcích i zplanělý."
          },
          {
            cz: "Dub Letní",
            lat: "Quercus robur",
            image: "dub-letni.jpg",
            znak: "Velmi krátký řapík. Báze listu je ouškatá. Žaludy jsou na dlouhých stopkách.",
            zamena: "Od dubu zimního se liší dlouze stopkatými žaludy."
          },
          {
            cz: "Dub Pýřitý",
            lat: "Quercus pubescens",
            image: "dub-pyrity.jpg",
            znak: "Menší teplomilný dub. Letorosty bývají plstnaté. Rub listů je chlupatý.",
            zamena: "Častý hlavně v teplých oblastech."
          },
          {
            cz: "Dub Zimní",
            lat: "Quercus petraea",
            image: "dub-zimni.jpg",
            znak: "List má delší řapík. Báze listu většinou bez oušek. Žaludy jsou téměř přisedlé.",
            zamena: "Od dubu letního se liší krátce stopkatými až přisedlými žaludy."
          }
        ]
      },
      {
        name: "Habr",
        latin: "Carpinus",
        species: [
          {
            cz: "Habr Obecný",
            lat: "Carpinus betulus",
            image: "habr-obecny.jpg",
            znak: "Hladká šedá kůra s tmavší kresbou. Listy dvojitě pilovité. Plod je v trojcípém listenu.",
            zamena: "Listy mohou připomínat buk, ale jsou výrazně pilovité."
          }
        ]
      },
      {
        name: "Jasan",
        latin: "Fraxinus",
        species: [
          {
            cz: "Jasan Pensylvánský",
            lat: "Fraxinus pennsylvanica",
            image: "jasan-pensylvansky.jpg",
            znak: "Pupeny jsou skořicové. Listy jsou lichozpeřené a krátce řapíkaté. Plody mají oddělenou semennou část a křídlo.",
            zamena: "Od jasanu ztepilého se liší hlavně skořicovými pupeny."
          },
          {
            cz: "Jasan Úzkolistý",
            lat: "Fraxinus angustifolia",
            image: "jasan-uzkolisty.jpg",
            znak: "Borka je jemně kostičkovaná. Lístky jsou výrazně pilovité. Z jednoho pupenu vyrůstá jedno květenství.",
            zamena: "Podobný jasanu ztepilému, ale má jemnější pilování lístků."
          },
          {
            cz: "Jasan Ztepilý",
            lat: "Fraxinus excelsior",
            image: "jasan-ztepily.jpg",
            znak: "Pupeny jsou nápadně černé. Listy jsou lichozpeřené. Plodem je nažka s křídlem.",
            zamena: "Od ostatních jasanů se dobře pozná podle černých pupenů."
          }
        ]
      },
      {
        name: "Javor",
        latin: "Acer",
        species: [
          {
            cz: "Javor Babyka",
            lat: "Acer campestre",
            image: "javor-babyka.jpg",
            znak: "Menší tupé laloky. Často korkové lišty na větvičkách. Křídla dvounažek svírají téměř přímku.",
            zamena: "Nejmenší z běžných domácích javorů."
          },
          {
            cz: "Javor Jasanolistý",
            lat: "Acer negundo",
            image: "javor-jasanolisty.jpg",
            znak: "Listy jsou lichozpeřené. Letorosty často zelené. Rychle zplaňuje v narušených místech.",
            zamena: "Od ostatních javorů se liší složenými listy."
          },
          {
            cz: "Javor Klen",
            lat: "Acer pseudoplatanus",
            image: "javor-klen.jpg",
            znak: "Pupeny zelené. Laloky listů spíše tupé. Borka se u starších stromů odlupuje v plátech.",
            zamena: "Od javoru mléče se liší tupějšími laloky a zelenými pupeny."
          },
          {
            cz: "Javor Mléč",
            lat: "Acer platanoides",
            image: "javor-mlec.jpg",
            znak: "Pupeny červenohnědé. Laloky listů mají ostré špičky. Kvete před rašením listů.",
            zamena: "Po utržení řapíku často roní mléčnou šťávu."
          },
          {
            cz: "Javor Stříbrný",
            lat: "Acer saccharinum",
            image: "javor-stribrny.jpg",
            znak: "Listy hluboce laločnaté. Rub listů je bělavý. Borka se odlupuje v dlouhých pruzích.",
            zamena: "Častý hlavně ve výsadbách."
          },
          {
            cz: "Javor Tatarský",
            lat: "Acer tataricum",
            image: "javor-tatarsky.jpg",
            znak: "Malý strom nebo keř. Listy vejčité, jen slabě laločnaté. Dvounažky svírají ostrý úhel.",
            zamena: "Listy vypadají méně javorově než u ostatních druhů."
          }
        ]
      },
      {
        name: "Jilm",
        latin: "Ulmus",
        species: [
          {
            cz: "Jilm Habrolistý",
            lat: "Ulmus minor",
            image: "jilm-habrolisty.jpg",
            znak: "List má asymetrickou bázi. Řapík je krátký. Na větvích mohou být korkové lišty.",
            zamena: "Od jilmu horského má menší listy a často výmladky."
          },
          {
            cz: "Jilm Horský",
            lat: "Ulmus glabra",
            image: "jilm-horsky.jpg",
            znak: "Velké drsné listy. Báze listu často překrývá řapík. Semeno je uprostřed křídlaté nažky.",
            zamena: "Má největší a nejdrsnější listy z běžných jilmů."
          },
          {
            cz: "Jilm Vaz",
            lat: "Ulmus laevis",
            image: "jilm-vaz.jpg",
            znak: "Nápadné deskovité kořenové náběhy. Pupeny jsou dvoubarevné. Plody jsou na dlouhých stopkách.",
            zamena: "Dobře poznatelný podle kořenových náběhů."
          }
        ]
      },
      {
        name: "Lípa",
        latin: "Tilia",
        species: [
          {
            cz: "Lípa Srdčitá",
            lat: "Tilia cordata",
            image: "lipa-srdcita.jpg",
            znak: "Menší srdčité listy. Rezavé chloupky v paždí žilek. Plody jsou měkčí a slabě žebernaté.",
            zamena: "Od lípy velkolisté se liší rezavými chloupky."
          },
          {
            cz: "Lípa Stříbrná",
            lat: "Tilia tomentosa",
            image: "lipa-stribrna.jpg",
            znak: "Rub listu je šedobíle plstnatý. Letorosty bývají šedoplstnaté. Častá městská výsadba.",
            zamena: "Velmi nápadný světlý rub listů."
          },
          {
            cz: "Lípa Velkolistá",
            lat: "Tilia platyphyllos",
            image: "lipa-velkolista.jpg",
            znak: "Větší srdčité listy. Bílé chloupky v paždí žilek. Plody jsou tvrdší a výrazněji žebernaté.",
            zamena: "Od lípy srdčité se liší bílými chloupky."
          }
        ]
      },
      {
        name: "Líska",
        latin: "Corylus",
        species: [
          {
            cz: "Líska Obecná",
            lat: "Corylus avellana",
            image: "liska-obecna.jpg",
            znak: "Keřovitý růst. Listy okrouhlé a dvojitě pilovité. Oříšek je v listenu.",
            zamena: "Běžný keř v křovinách a okrajích lesů."
          },
          {
            cz: "Líska Turecká",
            lat: "Corylus colurna",
            image: "liska-turecka.jpg",
            znak: "Stromovitý růst. Kůra šupinovitá žlutošedá. Oříšky jsou v nápadném třásnitém obalu.",
            zamena: "Spíše výsadby, ale ve městech častá."
          }
        ]
      },
      {
        name: "Olše",
        latin: "Alnus",
        species: [
          {
            cz: "Olše Lepkavá",
            lat: "Alnus glutinosa",
            image: "olse-lepkava.jpg",
            znak: "Pupeny jsou stopkaté. List má uťatý nebo vykrojený vrchol. Šištičky jsou na stopkách.",
            zamena: "Častá u vody a v mokřadech."
          },
          {
            cz: "Olše Šedá",
            lat: "Alnus incana",
            image: "olse-seda.jpg",
            znak: "Borka zůstává hladká a šedá. List má výraznější špičku. Šištičky jsou spíše přisedlé.",
            zamena: "Od olše lepkavé se liší špičatějším listem."
          },
          {
            cz: "Olše Zelená",
            lat: "Alnus alnobetula",
            image: "olse-zelena.jpg",
            znak: "Keřovitý růst. Listy jsou široce vejčité. Roste hlavně ve vyšších polohách.",
            zamena: "Výrazně keřovitá olše."
          }
        ]
      },
      {
        name: "Pajasan",
        latin: "Ailanthus",
        species: [
          {
            cz: "Pajasan Žláznatý",
            lat: "Ailanthus altissima",
            image: "pajasan-zlaznaty.jpg",
            znak: "Velmi dlouhé zpeřené listy. Na bázi lístků jsou ouška se žlázkami. Invazní druh.",
            zamena: "Po rozemnutí často nepříjemně páchne."
          }
        ]
      },
      {
        name: "Topol",
        latin: "Populus",
        species: [
          {
            cz: "Topol Bílý",
            lat: "Populus alba",
            image: "topol-bily.jpg",
            znak: "Rub listů je bíle plstnatý. Borka dlouho bělošedá. Tvoří kořenové výmladky.",
            zamena: "Od osiky se liší výrazně bělavým rubem listů."
          },
          {
            cz: "Topol Černý",
            lat: "Populus nigra",
            image: "topol-cerny.jpg",
            znak: "Listy trojúhelníkovité až kosočtverečné. Kmen často s boulemi. Pupeny hnědé.",
            zamena: "Kultivar italica má úzkou sloupcovitou korunu."
          },
          {
            cz: "Topol Kanadský",
            lat: "Populus × canadensis",
            image: "topol-kanadsky.jpg",
            znak: "Letorosty hranaté. Listy široce trojúhelníkovité. Častý pěstovaný hybrid.",
            zamena: "Může se plést s topolem černým."
          },
          {
            cz: "Topol Osika",
            lat: "Populus tremula",
            image: "topol-osika.jpg",
            znak: "Listy okrouhlé. Řapík je dlouhý a zploštělý. Listy se ve větru typicky třesou.",
            zamena: "Velmi snadno poznatelná podle chvějících se listů."
          },
          {
            cz: "Topol Šedý",
            lat: "Populus × canescens",
            image: "topol-sedy.jpg",
            znak: "Rub listů je bělavý. Chlupy na listech déle vytrvávají. Přechodný vzhled mezi osikou a topolem bílým.",
            zamena: "Kříženec topolu bílého a osiky."
          }
        ]
      },
      {
        name: "Trnovník",
        latin: "Robinia",
        species: [
          {
            cz: "Trnovník Akát",
            lat: "Robinia pseudoacacia",
            image: "trnovnik-akat.jpg",
            znak: "Listy lichozpeřené. U listových bází jsou trny. Bílé květy jsou v hroznech.",
            zamena: "Často zplaňuje na suchých a narušených místech."
          }
        ]
      },
      {
        name: "Vrba",
        latin: "Salix",
        species: [
          {
            cz: "Vrba Bílá",
            lat: "Salix alba",
            image: "vrba-bila.jpg",
            znak: "Stromová vrba. Listy jsou úzké. Rub listů je hustě hedvábitě chlupatý.",
            zamena: "Od vrby křehké se liší chlupatým rubem listů."
          },
          {
            cz: "Vrba Jíva",
            lat: "Salix caprea",
            image: "vrba-jiva.jpg",
            znak: "Listy široce eliptické. Letorosty bývají chlupaté. Velké kočičky se objevují před olistěním.",
            zamena: "Od keřových vrb se liší širokým listem."
          },
          {
            cz: "Vrba Košíkářská",
            lat: "Salix viminalis",
            image: "vrba-kosikarska.jpg",
            znak: "Keřovitá vrba. Listy velmi dlouhé a úzké. Okraje listů jsou podtočené.",
            zamena: "Typická dlouhými prutovitými větvemi."
          },
          {
            cz: "Vrba Křehká",
            lat: "Salix euxina",
            image: "vrba-krehka.jpg",
            znak: "Větvičky se v uzlinách snadno lámou. Listy jsou úzké a lysé. Zuby na listu jsou řidší.",
            zamena: "Často se plete s vrbou bílou."
          },
          {
            cz: "Vrba Lýkovcová",
            lat: "Salix daphnoides",
            image: "vrba-lykovcova.jpg",
            znak: "Dvouleté větve jsou modravě ojíněné. Kočičky jsou velké a nápadné. Kvete velmi brzy.",
            zamena: "Nápadná ojíněnými větvemi."
          },
          {
            cz: "Vrba Nachová",
            lat: "Salix purpurea",
            image: "vrba-nachova.jpg",
            znak: "Listy jsou úzké a nejširší v horní třetině. Některé pupeny/listy bývají vstřícné. Lýko je žluté a hořké.",
            zamena: "Dobře poznatelná podle úzkých listů a vstřícných znaků."
          },
          {
            cz: "Vrba Pětimužná",
            lat: "Salix pentandra",
            image: "vrba-petimuzna.jpg",
            znak: "Listy jsou lesklé a tuhé. Kvete později až po olistění. Plodenství často vytrvává přes zimu.",
            zamena: "Od jiných vrb se liší pozdním kvetením."
          },
          {
            cz: "Vrba Popelavá",
            lat: "Salix cinerea",
            image: "vrba-popelava.jpg",
            znak: "Keř má zaoblený bochníkovitý tvar. Rub listů je šedě chlupatý. Pod kůrou jsou lišty.",
            zamena: "Od vrby ušaté se liší větším vzrůstem a popelavým rubem."
          },
          {
            cz: "Vrba Slezská",
            lat: "Salix silesiaca",
            image: "vrba-slezska.jpg",
            znak: "Horská keřová vrba. Mladé listy často červenavě raší. Listy jsou podlouhle obvejčité.",
            zamena: "Typická spíše pro horské oblasti."
          },
          {
            cz: "Vrba Trojmužná",
            lat: "Salix triandra",
            image: "vrba-trojmuzna.jpg",
            znak: "Borka se odlupuje skořicově v šupinách. Listy jsou úzké a lysé. Boční žilky odstávají ve velkém úhlu.",
            zamena: "Velmi typická odlupující se skořicová borka."
          },
          {
            cz: "Vrba Ušatá",
            lat: "Salix aurita",
            image: "vrba-usata.jpg",
            znak: "Nízký keř. Líc listu je zvrásněný. Palisty jsou nápadné a dlouho vytrvávají.",
            zamena: "Menší keřová vrba se zvrásněnými listy."
          }
        ]
      }
    ]
  },

  jehlicnate: {
    title: "Jehličnaté stromy",
    genera: [
      {
        name: "Borovice",
        latin: "Pinus",
        species: [
          {
            cz: "Borovice Černá",
            lat: "Pinus nigra",
            image: "borovice-cerna.jpg",
            znak: "Dlouhé tmavozelené jehlice po dvou. Borka je tmavá. Často vysazovaná.",
            zamena: "Od borovice lesní se liší tmavší borkou a delšími jehlicemi."
          },
          {
            cz: "Borovice Lesní",
            lat: "Pinus sylvestris",
            image: "borovice-lesni.jpg",
            znak: "Jehlice jsou po dvou. Horní část kmene je oranžová. Nejběžnější domácí borovice.",
            zamena: "Velmi typická oranžovou borkou v horní části kmene."
          },
          {
            cz: "Borovice Vejmutovka",
            lat: "Pinus strobus",
            image: "borovice-vejmutovka.jpg",
            znak: "Jehlice jsou měkké, dlouhé a po pěti. Koruna je jemnější. Často pěstovaná.",
            zamena: "Snadno poznatelná podle svazečků po pěti."
          }
        ]
      },
      {
        name: "Douglaska",
        latin: "Pseudotsuga",
        species: [
          {
            cz: "Douglaska Tisolistá",
            lat: "Pseudotsuga menziesii",
            image: "douglaska-tisolista.jpg",
            znak: "Jehlice jsou měkké a voní po citrusech. Ze šišek vyčnívají trojcípé podpůrné šupiny. Strom bývá mohutný.",
            zamena: "Velmi typické šišky s vyčnívajícími šupinami."
          }
        ]
      },
      {
        name: "Jalovec",
        latin: "Juniperus",
        species: [
          {
            cz: "Jalovec Chvojka",
            lat: "Juniperus sabina",
            image: "jalovec-chvojka.jpg",
            znak: "Poléhavý keř. Listy jsou šupinovité. Po rozemnutí nepříjemně páchne.",
            zamena: "Často pěstovaný a jedovatý."
          },
          {
            cz: "Jalovec Obecný",
            lat: "Juniperus communis",
            image: "jalovec-obecny.jpg",
            znak: "Pichlavé jehlice jsou po třech v přeslenech. Plody jsou modročerné jalovčinky. Domácí druh.",
            zamena: "Od šupinovitých jalovců se liší pichlavými jehlicemi."
          },
          {
            cz: "Jalovec Virginský",
            lat: "Juniperus virginiana",
            image: "jalovec-virginsky.jpg",
            znak: "Stromovitý jalovec. Listy jsou převážně šupinovité. Dřevina je aromatická.",
            zamena: "Pěstovaný a místy zplaňuje."
          }
        ]
      },
      {
        name: "Jedle",
        latin: "Abies",
        species: [
          {
            cz: "Jedle Bělokorá",
            lat: "Abies alba",
            image: "jedle-belokora.jpg",
            znak: "Jehlice jsou ploché. Zespodu mají dva bílé proužky. Šišky stojí vzpřímeně a rozpadají se na stromě.",
            zamena: "Domácí druh."
          },
          {
            cz: "Jedle Kavkazská",
            lat: "Abies nordmanniana",
            image: "jedle-kavkazska.jpg",
            znak: "Jehlice jsou lesklé a tmavozelené. Větvení je husté. Častá jako vánoční stromek.",
            zamena: "Pěstovaná."
          },
          {
            cz: "Jedle Obrovská",
            lat: "Abies grandis",
            image: "jedle-obrovska.jpg",
            znak: "Jehlice po rozemnutí výrazně voní po citrusech. Větve jsou pravidelné. Rychle rostoucí druh.",
            zamena: "Introdukovaná, místy lesnicky pěstovaná."
          },
          {
            cz: "Jedle Ojíněná",
            lat: "Abies concolor",
            image: "jedle-ojinena.jpg",
            znak: "Jehlice jsou dlouhé, šedozelené až namodralé. Často srpovitě prohnuté nahoru. Častá okrasná výsadba.",
            zamena: "Nápadná namodralým zbarvením."
          }
        ]
      },
      {
        name: "Smrk",
        latin: "Picea",
        species: [
          {
            cz: "Smrk Omorika",
            lat: "Picea omorika",
            image: "smrk-omorika.jpg",
            znak: "Koruna je úzká. Jehlice mají zespodu bělavé proužky. Častý parkový strom.",
            zamena: "Nápadně úzký habitus."
          },
          {
            cz: "Smrk Pichlavý",
            lat: "Picea pungens",
            image: "smrk-pichlavy.jpg",
            znak: "Jehlice jsou velmi tuhé a pichlavé. Často modrostříbrné. Častý v parcích a zahradách.",
            zamena: "Typický modrý smrk."
          },
          {
            cz: "Smrk Sivý",
            lat: "Picea glauca",
            image: "smrk-sivy.jpg",
            znak: "Jehlice jsou krátké a šedozelené. Habitus často hustě kuželovitý. Spíše okrasný druh.",
            zamena: "Častý v kultivarech."
          },
          {
            cz: "Smrk Ztepilý",
            lat: "Picea abies",
            image: "smrk-ztepily.jpg",
            znak: "Šišky jsou převislé. Jehlice jsou čtyřhranné a pichlavé. Jehlice vyrůstají jednotlivě na větvičce.",
            zamena: "Základní domácí druh."
          }
        ]
      },
      {
        name: "Zerav / Túje",
        latin: "Thuja",
        species: [
          {
            cz: "Zerav Obrovský",
            lat: "Thuja plicata",
            image: "zerav-obrovsky.jpg",
            znak: "Větévky jsou lesklejší. Na rubu bývá bělavá kresba. Dorůstá ve větší strom.",
            zamena: "Častý v parcích a výsadbách."
          },
          {
            cz: "Zerav Západní",
            lat: "Thuja occidentalis",
            image: "zerav-zapadni.jpg",
            znak: "Větévky jsou ploché a aromatické. Šištice jsou drobné a podlouhlé. Častý v živých plotech.",
            zamena: "Nejběžnější túje v zahradách."
          }
        ]
      }
    ]
  }
};

const screens = {
  home: document.querySelector("#home"),
  genera: document.querySelector("#genera"),
  species: document.querySelector("#species")
};

const genusGrid = document.querySelector("#genusGrid");
const speciesList = document.querySelector("#speciesList");
const groupTitle = document.querySelector("#groupTitle");
const genusTitle = document.querySelector("#genusTitle");

let currentGroupKey = null;
let currentGroup = null;
let currentGenus = null;

history.replaceState({ screen: "home" }, "", "#home");

function show(id) {
  Object.values(screens).forEach(screen => screen.classList.remove("active"));
  screens[id].classList.add("active");
  window.scrollTo(0, 0);
}

function openGroup(key, push = true) {
  currentGroupKey = key;
  currentGroup = DATA[key];

  groupTitle.textContent = currentGroup.title;

  genusGrid.innerHTML = currentGroup.genera.map((g, i) => `
    <button class="tile" data-genus="${i}">
      ${g.name}
      <span class="latin">${g.latin}</span>
    </button>
  `).join("");

  show("genera");

  if (push) {
    history.pushState(
      { screen: "genera", group: key },
      "",
      `#${key}`
    );
  }
}

function openGenus(index, push = true) {
  currentGenus = currentGroup.genera[index];

  genusTitle.textContent = currentGenus.name;
  renderSpecies();

  show("species");

  if (push) {
    history.pushState(
      { screen: "species", group: currentGroupKey, genus: Number(index) },
      "",
      `#${currentGroupKey}-${currentGenus.name.toLowerCase()}`
    );
  }
}

function renderSpecies() {
  speciesList.innerHTML = currentGenus.species.map(s => `
    <article class="species-card">
      <h2>${s.cz}</h2>

      <p class="note"><em>${s.lat}</em></p>

      <p><strong>Znak:</strong> ${s.znak}</p>
      <p class="note"><strong>Záměna:</strong> ${s.zamena}</p>

      <div class="photo-container">
        <img src="img/${s.image}" alt="${s.cz}" onerror="this.style.display='none'">
      </div>
    </article>
  `).join("");
}

document.addEventListener("click", e => {
  const group = e.target.closest("[data-group]");
  if (group) openGroup(group.dataset.group);

  const genus = e.target.closest("[data-genus]");
  if (genus) openGenus(genus.dataset.genus);
});

window.addEventListener("popstate", e => {
  const state = e.state;

  if (!state || state.screen === "home") {
    show("home");
    return;
  }

  if (state.screen === "genera") {
    openGroup(state.group, false);
    return;
  }

  if (state.screen === "species") {
    openGroup(state.group, false);
    openGenus(state.genus, false);
  }
});