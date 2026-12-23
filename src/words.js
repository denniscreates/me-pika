// Word lists. This is the file to edit when you want to teach the tool a word.
//
// SAFE:    correct spellings. The version without ë/ç is not a normal Albanian
//          word, so the tool replaces it automatically (eshte -> është).
// LIKELY:  the typed form can be a real word, but the suggestion is usually
//          what people mean (dite -> ditë). Never changed without the user.
// UNCLEAR: both readings are common (me / më). Never changed in bulk.
//
// All words were written by hand for this project. Do not paste in words from
// GPL dictionaries (e.g. hunspell-sq): that licence does not fit MIT.
(function (root) {
  const SAFE = `
    është janë kanë një për unë atë këta këto këtu kështu kësaj këtij këtyre
    çka çfarë çfarëdo çdo çdokush çdonjëri çdoherë gjithçka diçka diçkaje
    asgjë gjë gjëra gjërat gjërave gjëja dikë tjetër tjerë tjerët tjerëve
    njëra njerëz njerëzit njerëzve vetëm gjithë gjithmonë tërë nëse përse
    ndonjë ndonjëherë asnjë asnjëherë njëherë njësoj njëkohësisht cilën cilët
    secilën cilësi cilësia kurrë megjithatë atëherë ndërkohë ndërsa ndërmjet
    nëpër përmes përveç përveçse përpara përsëri përtej përballë përkrah
    sipër poshtë jashtë afër lartë ulët bashkë nesër mbrëmë përditë gjatë
    veç veçse veçantë veçanti veçanërisht vërtet vërtetë

    bëj bëjnë bëjmë bëhet bëhen bëhem bëhej bëri bëra bënë bërë bënte bëja
    thotë thonë shkojnë punojnë mendojnë vijnë jetojnë fillojnë tregojnë
    ndihmojnë erdhën qenë dhënë dhëna dhënat thënë lënë zënë rënë ngrënë
    pirë blerë nxjerrë sjellë
    kërkoj kërkon kërkojnë kërkoni kërkoi kërkuar kërkim kërkimi kërkesa
    dëgjoj dëgjon dëgjova dëgjuar dërgoj dërgo dërgon dërgova dërgoi dërguar
    mësoj mëson mësova mësuar mësim mësimi mësime mësimet mësues mësuesi
    mësuese mësuesja nxënës nxënësi nxënësit nxënëse
    përdor përdorin përdorni përdoret përdorur përdorim përdorimi
    përkthej përkthim përkthimi përmban përbën përbërë përcakton
    përfundim përfundimi përfundoi përfunduar përfitim
    përgatit përgatitur përgjigje përgjigjet përgjegjës përgjegjëse përgjegjësi
    përgjithshme përgjithshëm përgjithësi përafërsisht përbashkët
    përditshme përditshëm përjashtim përjetë përkatës përkatëse përket
    përmirësim përmirësimi përmirësuar përqind përqindje përshkrim
    përshtatshme përshtatshëm përshëndetje përshëndes përvoja përpiqem
    përparim pëlqej pëlqen pëlqejnë pëlqeu pëlqim
    dëshiroj dëshiron dëshira dëshirën dëm dëmi dëmtuar dëshmi
    lëviz lëvizje lëvizja lëshoj lajmëroj lajmërim mbështet mbështes mbështetje
    ndërroj ndërrim ndërtim ndërtuar ndërtesa ndërkombëtar ndërkombëtare
    nënshkruaj nënshkrim qëndroj qëndron qëndrim qëllim qëllimi qëllimin
    këndoj këndon zëvendësoj zëvendës shpërndaj shpërndarje
    çoj çon çojnë çova

    mirë mirëdita mirëmëngjes mirëmbrëma mirësi mirëpo mirësevini
    mirëseerdhët mirënjohje mirëkuptim falënderoj falënderim gëzuar gëzim
    gëzohem kënaqësi kënaqur mërzitur mërzitem mërzi shkëlqyer shkëlqyeshëm
    vogël mëdha mëdhenj lehtë vështirë vështirësi fortë shpejtë qetë qetësi
    rëndësi rëndësia rëndësishme rëndësishëm mundësi mundësia mundësinë
    mundësitë mundshëm nevojshëm ndryshëm sotëm jashtëm brendshëm
    mëparshme mëparshëm mëtejshme mëtejshëm pastër ëmbël ëmbëlsira ëndërr
    ëndrra sëmurë sëmundje sëmundja çmendur çuditshme çudi

    dytë tretë katër pesë gjashtë shtatë tetë nëntë dhjetë njëmbëdhjetë
    dymbëdhjetë trembëdhjetë katërmbëdhjetë pesëmbëdhjetë gjashtëmbëdhjetë
    shtatëmbëdhjetë tetëmbëdhjetë nëntëmbëdhjetë njëzet tridhjetë pesëdhjetë
    gjashtëdhjetë shtatëdhjetë tetëdhjetë nëntëdhjetë njëqind mijë nëntor

    shtëpi shtëpia shtëpinë shtëpisë shtëpitë fëmijë fëmija fëmijët fëmijëve
    fëmijëri vëlla vëllai vëllanë vëllezër vëllezërit motër nëna djalë emër
    numër metër kilometër libër letër zemër ujë zë zëri mëngjes mëngjesi
    mbrëmje mbrëmja shëndet shëndeti shëndetësi shëndetësor shënim shënime
    shënoj shërbim shërbimi shërbime shërbimet këshilla këshilli këmba kënga
    këngën këngët mënyra mënyrat vëmendje vëmendjen vërejtje qendër qendrën
    qendrës çështje çështja çështjen çështjet çmim çmimi çmime çmimet çelës
    çelësi çaj çanta çift
    ditën ditës ditët ditëve javën javës javët natën natës kohën kohës kohët
    orën orës orët punën punës punët shkollën shkollës gjuhën gjuhës gjuhët
    fjalën fjalës fjalët fjalëve jetën jetës botën botës pjesën pjesës pjesët
    herën anën anës dorën derën ndihmën nevojën
    shqipëri shqipëria shqipërinë shqipërisë kosovën kosovës prishtinën
    prishtinës tiranën tiranës
  `.trim().split(/\s+/);

  const LIKELY = {
    ne: ['në'], qe: ['që'],
    kete: ['këtë', 'ketë'], // "këtë libër" vs. "le të ketë"
    beje: ['bëje', 'bëjë'],
    shume: ['shumë'],
    // Feminine nouns: "një ditë", but also "i një dite".
    dite: ['ditë'], jave: ['javë'], nate: ['natë'], kohe: ['kohë'],
    ore: ['orë'], pune: ['punë'], shkolle: ['shkollë'], gjuhe: ['gjuhë'],
    fjale: ['fjalë'], jete: ['jetë'], bote: ['botë'], pjese: ['pjesë'],
    here: ['herë'], ane: ['anë'], dore: ['dorë'], dere: ['derë'],
    ndihme: ['ndihmë'], nevoje: ['nevojë'], menyre: ['mënyrë', 'mënyre'],
    kenge: ['këngë', 'kënge'], shtune: ['shtunë'], kosove: ['kosovë'],
    prishtine: ['prishtinë'], tirane: ['tiranë'],
  };

  const UNCLEAR = {
    te: ['të'], // "te shtëpia" is correct, so never in bulk
    me: ['më'], se: ['së'], le: ['lë'], vete: ['vetë'], njeri: ['njëri'],
    nen: ['nën'], pare: ['parë'], marre: ['marrë'], ben: ['bën'],
    beni: ['bëni'], shqiptare: ['shqiptarë'], qytetare: ['qytetarë'],
  };

  const words = { SAFE, LIKELY, UNCLEAR };
  if (typeof module !== 'undefined' && module.exports) module.exports = words;
  else root.MePikaWords = words;
})(typeof globalThis !== 'undefined' ? globalThis : this);
