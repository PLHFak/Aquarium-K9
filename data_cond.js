// Vitrine « aquarium » — page « La condensation en six schémas animés » (LV-AQ-COND-01).
// Contenu rédigé en français ; les autres langues retombent sur le français (lv.js : v[lang] ?? v.fr).
const L = fr => ({fr});

window.DATA = {
  version: "1",
  date: "15-12-2026",
  titre: L("La condensation en six schémas animés"),
  sous_titre: L("Vitrine « aquarium » des cristaux · Les Veilleurs · Eva L'Hoest · Beaufort 27 — note pédagogique LV-AQ-COND-01"),
  cartouche: {
    num: "LV-AQ-COND-01", statut: "ÉTUDE", genere: "15-12-2026",
    objet: L("Air humide, point de rosée, surfaces froides : six situations de la vie courante et la vitrine"),
    url: "https://aquarium-k9.vercel.app/condensation", repo: "github.com/PLHFak/aquarium-k9"
  },
  nav: [
    {href:"/#condensation", label:L("← Dossier de l'aquarium")},
    {id:"s1", label:L("1 · Saturation")},
    {id:"s2", label:L("2 · Pierre ou carton")},
    {id:"s3", label:L("3 · Climatisation")},
    {id:"s4", label:L("4 · Cuisine")},
    {id:"s5", label:L("5 · Châssis bois")},
    {id:"s6", label:L("6 · Café ou aquarium")},
    {id:"documents", label:L("Documents")},
    {id:"journal", label:L("Journal")}
  ],
  intro: {
    titre: L("Une seule règle, six situations"),
    texte: L("L'air porte de l'eau invisible, et ce qu'il peut porter dépend de sa température : à peu près le double tous les 10 °C. Quand une surface est plus froide que le point de rosée de l'air qui la touche, l'air déborde dessus. Tout le reste de cette page n'est que cette règle, vue dans six situations — dont la vitrine."),
    note: L("Les animations tournent en boucle ; chaque schéma est suivi d'une note de quelques lignes. Le cours complet, avec la table des teneurs en eau, est dans la section « Condensation » du dossier.")
  },
  s1: {
    titre: L("1. Refroidir un air enfermé : la capacité descend, l'eau reste"),
    cap: L("La boîte passe du chaud au froid. La barre rouge (ce que l'air pourrait porter) descend ; la barre bleue (ce qu'il porte vraiment) ne bouge pas. Dès que le rouge passe sous le bleu, l'excédent devient des gouttes sur les parois."),
    p: [L("L'eau contenue ne change pas quand on refroidit ; c'est la place disponible qui rétrécit. La température où les deux barres se croisent est le point de rosée. Dans une vitrine fermée, l'eau ne sort jamais : elle fait l'aller-retour entre le gaz et les surfaces froides, chaque jour.")]
  },
  s2: {
    titre: L("2. Pourquoi la pierre se couvre et pas le carton"),
    cap: L("Même cave, même air chaud et humide qui entre. La pierre, lourde et dense, reste des heures sous le point de rosée : elle se couvre. Le carton, léger et isolant, remonte en quelques minutes au-dessus du point de rosée : il reste sec, et le peu d'eau reçue disparaît dans ses fibres."),
    p: [L("Le cristal et le verre sont du côté de la pierre : lourds, lents à se réchauffer, lisses. Dans la vitrine, 166 kg de cristal restent froids le matin pendant que l'air intérieur se réchauffe en quelques minutes. Si cet air contient de l'eau, c'est sur les gravures qu'elle se dépose.")]
  },
  s3: {
    titre: L("3. Les tubes de climatisation doivent être isolés — et l'évaporateur doit évacuer de l'eau"),
    cap: L("Un tube de fluide frigorigène à 7 °C dans un local à 26 °C et 60 % : le point de rosée de l'air est à 17,5 °C, le tube est bien en dessous, il sue. Sous un isolant à cellules fermées, la surface vue par l'air est à 24 °C : sèche."),
    p: [L("L'isolant ne sert pas d'abord à économiser du froid : il sert à éloigner la surface froide de l'air humide. Il doit être fermé à la vapeur (mousse à cellules fermées, joints collés) : un isolant ouvert laisse la vapeur migrer jusqu'au tube, et l'eau se forme dessous, invisible, jusqu'à ce que l'isolant soit gorgé et que le plafond tache. Dans l'appareil lui-même, l'évaporateur est volontairement plus froid que le point de rosée : il condense l'humidité du local, c'est ainsi qu'il assèche l'air, et c'est pourquoi il lui faut un bac et un tuyau d'évacuation.")]
  },
  s4: {
    titre: L("4. La buée des cuisines se forme à l'intérieur, pas à l'extérieur"),
    cap: L("Hiver : 20 °C et 75 % dedans (point de rosée 15,5 °C), 0 °C et 90 % dehors (point de rosée −1,4 °C). La vitre est à 6 °C côté chaud et 2 °C côté froid. Le côté chaud est sous son point de rosée de 9 degrés : buée. Le côté froid est au-dessus du sien : sec."),
    p: [L("On croit la buée venue du froid ; elle vient de l'air le plus humide, qui est à l'intérieur. La même vitre à 6 °C serait sèche dans une pièce à 20 °C et 35 %. Double vitrage, ventilation et hotte agissent tous sur un seul des deux termes : rapprocher la surface de la température de l'air, ou abaisser le point de rosée de l'air.")]
  },
  s5: {
    titre: L("5. Pourquoi un châssis en bois pourrit si l'on peint dehors et pas dedans"),
    cap: L("La vapeur de la maison traverse lentement le bois vers le froid. Si la couche étanche est dehors, elle l'arrête juste là où le bois est le plus froid : l'eau se forme sous la peinture, le bois reste mouillé, il pourrit de l'intérieur. Si la couche étanche est dedans, côté chaud, la vapeur n'entre pas ; ce qui entre quand même ressort par une finition extérieure respirante."),
    p: [L("C'est à contre-sens de l'intuition, mais c'est la même règle : on arrête la vapeur du côté chaud, avant qu'elle n'atteigne une zone sous son point de rosée. Pour la vitrine, c'est pareil : l'enceinte sèche est le côté qu'il faut rendre étanche à la vapeur (feuille d'aluminium de la poche, joints EPDM comprimés), et le dessiccant retire ce qui finit par passer.")]
  },
  s6: {
    titre: L("6. Les tables du café sont trempées, la vitre de l'aquarium est sèche"),
    cap: L("Nuit claire : chaque surface rayonne vers un ciel très froid et perd de la chaleur. La table de café, tôle fine horizontale qui voit tout le ciel, descend 4 °C sous l'air et passe sous le point de rosée : trempée. La vitre de l'aquarium est verticale (elle ne voit qu'un demi-ciel) et surtout collée à 166 kg de cristal et 7 tonnes de pierre qui ont emmagasiné la chaleur du jour : elle ne descend que de 1 à 2 °C et reste au-dessus du point de rosée."),
    p: [L("Le modèle horaire de la note LV-AQ-ASS-07 donne pour la vitre collée une marge de +1,5 à +2,5 °C au-dessus du point de rosée par nuit claire d'octobre, alors qu'une chaise de terrasse passe dessous vers 22 h et reste mouillée jusqu'au soleil. Rien n'est garanti à 100 % — une nuit exceptionnelle après une journée froide peut l'atteindre — mais la rosée extérieure n'est pas le problème de cette vitrine. Le problème est l'intérieur, et il se règle une fois pour toutes : gaz sec, poche d'équilibrage, dessiccant.")]
  },
  documents: [
    {groupe: L("Pages liées"), items:[
      {id:"LV-AQ-ASS-07", rev:"1", date:"25-11-26", statut:"ÉTUDE", titre:L("Rosée extérieure et équilibrage de pression — modèle horaire et dessin retenu"), files:[{fmt:"WEB", u:"rosee-equilibrage", ext:true}]},
      {id:"LV-AQ-WEB-01", rev:"1.5", date:"15-12-26", statut:"CONSULTATION", titre:L("Dossier de l'aquarium — section « Dessiccant » : fonctionnement, bilan d'eau sur dix ans, dimensionnement"), files:[{fmt:"WEB", u:"/#dessiccant", ext:true}]},
      {id:"LV-AQ-WEB-01", rev:"1.5", date:"15-12-26", statut:"CONSULTATION", titre:L("Dossier de l'aquarium — section « Comprendre la condensation » (cours et table)"), files:[{fmt:"WEB", u:"/#condensation", ext:true}]}
    ]}
  ],
  journal: [
    {d:"15-12-2026", t:L("v1 — six schémas animés : saturation, pierre ou carton, tubes de climatisation, buée de cuisine, châssis bois, café ou aquarium ; une note brève sous chacun.")}
  ]
};
