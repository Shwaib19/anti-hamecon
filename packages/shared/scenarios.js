export const scenarios = [
  {
    id: 1,
    canal: "E-mail",
    categorie: "Portail Lion / vol d'identifiants",
    from: "no-reply@lionsclubs-verify.org",
    fromName: "Lions International",
    sujet: "Action requise : votre accès au Lion Portal expire dans 24 h",
    corps:
      "Cher membre,\n\nNotre système a détecté une connexion inhabituelle à votre compte Lion Account. " +
      "Pour des raisons de sécurité, votre accès à « Manage My Activities » sera suspendu sous 24 heures.\n\n" +
      "Confirmez immédiatement votre identité pour éviter la désactivation de votre compte.",
    lienTexte: "https://lionsclubs.org/login",
    lienReel: "http://lion-portal-verify.org/sso/confirm",
    verdict: "piege",
    question: "Que faites-vous ?",
    options: [
      { text: "Je clique sur le lien pour revalider mon compte avant qu'il soit suspendu.", correct: false,
        why: "C'est exactement le piège : le lien mène à un faux portail qui vole vos identifiants." },
      { text: "J'ouvre le portail moi-même (lionsclubs.org ou l'appli MyLion), sans passer par le lien.", correct: true,
        why: "La bonne réaction : on accède au portail par un chemin qu'on connaît, jamais par le lien d'un e-mail." },
      { text: "Je réponds à l'e-mail pour demander si c'est officiel.", correct: false,
        why: "Répondre confirme que votre adresse est active et engage le dialogue avec l'escroc." },
      { text: "Je transfère l'e-mail à tout le club pour prévenir du danger.", correct: false,
        why: "On ne rediffuse pas un lien piégé ; on signale, sans le propager." }
    ],
    flags: [
      "Domaine « lionsclubs-verify.org » : ce n'est pas le vrai domaine lionsclubs.org.",
      "Le lien affiché dit lionsclubs.org mais pointe vers lion-portal-verify.org.",
      "Urgence artificielle : « 24 heures », « suspension », « désactivation ».",
      "Formule impersonnelle (« Cher membre »)."
    ],
    lecon: "Je ne me connecte jamais depuis un lien reçu : j'ouvre le portail moi-même.",
    explication:
      "Hameçonnage classique de vol d'identifiants. Le vrai portail est sur lionsclubs.org. " +
      "On tape l'adresse soi-même et on active la double authentification."
  },
  {
    id: 2,
    canal: "E-mail",
    categorie: "Cotisations / fraude au virement (BEC)",
    from: "billing@lionsclubs-international.org",
    fromName: "LCI, Service financier",
    sujet: "URGENT : cotisations impayées, risque de suspension du club",
    corps:
      "Bonjour,\n\nLes cotisations internationales de votre club présentent un impayé. " +
      "Pour éviter la suspension du club, veuillez régulariser aujourd'hui.\n\n" +
      "Nos coordonnées bancaires ont changé. Merci d'effectuer le virement sur le nouveau compte indiqué " +
      "dans le document ci-joint et de confirmer par retour de mail.",
    lienTexte: "Facture_cotisations_club.pdf",
    lienReel: "http://lionsclubs-international.org/invoice/pay",
    verdict: "piege",
    question: "Vous êtes le trésorier du club. La bonne réaction ?",
    options: [
      { text: "Je paie vite sur le nouveau compte pour éviter la suspension.", correct: false,
        why: "C'est le but du message : vous faire virer de l'argent vers le compte de l'escroc." },
      { text: "Je vérifie le changement de compte en rappelant LCI via un contact officiel connu, avant tout paiement.", correct: true,
        why: "La bonne réaction : un changement de coordonnées bancaires se confirme toujours par un canal connu." },
      { text: "Je réponds pour demander une confirmation écrite, puis je paie.", correct: false,
        why: "Une réponse écrite ne prouve rien : l'escroc confirmera tout ce qu'on lui demande." },
      { text: "J'ouvre la pièce jointe pour vérifier le montant exact.", correct: false,
        why: "La pièce jointe / le lien font partie du piège : on ne les ouvre pas." }
    ],
    flags: [
      "Domaine « lionsclubs-international.org » : imite le vrai lionsclubs.org.",
      "Changement de coordonnées bancaires annoncé par e-mail : signal fort de fraude.",
      "Pression : « aujourd'hui », « suspension du club ».",
      "Demande de paiement immédiat."
    ],
    lecon: "Tout changement de compte bancaire se vérifie par un canal officiel connu.",
    explication:
      "Fraude au virement (BEC). Les cotisations passent par les relevés officiels (MyLCI / Lion Portal). " +
      "Le trésorier rappelle LCI par un contact déjà connu avant tout paiement."
  },
  {
    id: 3,
    canal: "WhatsApp",
    categorie: "Usurpation d'identité d'un responsable du club",
    from: "+226 7X XX XX 10 (numéro inconnu)",
    fromName: "« Président du club »",
    sujet: null,
    corps:
      "Bonjour, c'est le Président. J'ai changé de numéro, enregistre-le.\n\n" +
      "Je suis en réunion et je ne peux pas appeler. Peux-tu m'acheter 3 cartes de recharge Orange de 5 000 F " +
      "et m'envoyer les codes par ici ? C'est urgent pour le club, je te rembourse ce soir. C'est confidentiel.",
    lienTexte: null,
    lienReel: null,
    verdict: "piege",
    question: "Que faites-vous ?",
    options: [
      { text: "J'achète les cartes et j'envoie les codes : c'est le président.", correct: false,
        why: "Les codes de recharge, c'est de l'argent. Vous l'envoyez à un escroc, pas au président." },
      { text: "J'appelle le président sur son numéro habituel pour vérifier avant toute action.", correct: true,
        why: "La bonne réaction : on vérifie par le canal connu avant d'agir sur une demande d'argent." },
      { text: "Je demande d'abord une preuve par écrit sur WhatsApp.", correct: false,
        why: "Un escroc fournira n'importe quelle « preuve » : seul le rappel sur le numéro connu tranche." },
      { text: "J'enregistre le nouveau numéro et j'envoie l'argent par Mobile Money.", correct: false,
        why: "Vous envoyez de l'argent sans avoir vérifié l'identité de la personne." }
    ],
    flags: [
      "« J'ai changé de numéro » + « je ne peux pas appeler » : empêche la vérification.",
      "Demande de crédit / de codes = argent non traçable.",
      "Urgence et confidentialité.",
      "Un vrai responsable ne procède pas ainsi."
    ],
    lecon: "Toute demande d'argent par message se confirme en rappelant le numéro habituel.",
    explication:
      "Usurpation d'un président ou gouverneur. On n'agit jamais à chaud ; on appelle la personne sur son numéro connu. " +
      "Règle de club : double confirmation pour toute demande d'argent."
  },
  {
    id: 4,
    canal: "SMS",
    categorie: "Mobile Money / vol de code (cas avéré au Burkina)",
    from: "OrangeMoney",
    fromName: "OrangeMoney",
    sujet: null,
    corps:
      "Cher client, votre compte Orange Money sera SUSPENDU aujourd'hui pour mise à jour de sécurité. " +
      "Un agent va vous appeler. Pour réactiver votre compte, communiquez-lui le code de confirmation " +
      "que vous recevrez par SMS. Service client.",
    lienTexte: null,
    lienReel: null,
    verdict: "piege",
    question: "L'« agent » vous appelle et demande le code reçu par SMS. Que faites-vous ?",
    options: [
      { text: "Je donne le code pour réactiver mon compte.", correct: false,
        why: "Ce code valide une opération : le donner permet de vider votre portefeuille." },
      { text: "Je ne donne pas le code, je raccroche et j'appelle le service client officiel de l'opérateur.", correct: true,
        why: "La bonne réaction : un code reçu par SMS ne se communique à personne ; on vérifie par le canal officiel." },
      { text: "Je donne le code, puis je change mon code secret juste après.", correct: false,
        why: "Trop tard : avec le code, l'opération est déjà validée et l'argent parti." },
      { text: "Je rappelle le numéro qui vient de m'appeler pour vérifier.", correct: false,
        why: "C'est le numéro de l'escroc : il « confirmera » être un agent." }
    ],
    flags: [
      "Aucun opérateur ne demande votre code reçu par SMS.",
      "Menace de suspension pour créer la panique.",
      "Scénario à deux temps : SMS puis appel.",
      "Le code est la clé du compte."
    ],
    lecon: "Je ne communique jamais un code reçu par SMS, même à un « agent ».",
    explication:
      "Schéma signalé au Burkina Faso par la BCLCC (plus de 9 milliards de FCFA de préjudices sur cinq ans). " +
      "On signale sur alerte.bclcc.gov.bf."
  },
  {
    id: 5,
    canal: "E-mail",
    categorie: "Don LCIF : message légitime",
    from: "donorservices@lcif.org",
    fromName: "LCIF, Fondation du Lions Clubs International",
    sujet: "Reçu de votre don à la LCIF, merci",
    corps:
      "Cher Lion,\n\nNous confirmons la bonne réception du don de votre club à la Fondation (LCIF). " +
      "Vous trouverez votre reçu dans votre espace sur lionsclubs.org.\n\n" +
      "Aucune action n'est requise de votre part. Merci pour votre engagement.",
    lienTexte: "https://lionsclubs.org",
    lienReel: "https://lionsclubs.org",
    verdict: "legitime",
    question: "Que faites-vous ?",
    options: [
      { text: "Je panique : quelqu'un a dû pirater le compte du club.", correct: false,
        why: "Rien d'anormal : le message correspond à un don réel et ne demande rien." },
      { text: "Rien d'urgent : le message informe sans rien demander ; au besoin je vérifie le reçu en me connectant moi-même au portail.", correct: true,
        why: "La bonne réaction : ne pas sur-réagir à un message légitime ; vérifier calmement par soi-même si on a un doute." },
      { text: "Je réponds en envoyant les coordonnées bancaires du club pour « confirmer ».", correct: false,
        why: "On n'envoie jamais de coordonnées bancaires en réponse à un e-mail." },
      { text: "Je cherche un lien pour « annuler » l'opération.", correct: false,
        why: "Il n'y a rien à annuler, et aucun lien d'action : le message ne fait qu'informer." }
    ],
    flags: [
      "Domaine correct (lcif.org), renvoi vers le vrai site lionsclubs.org.",
      "« Aucune action n'est requise » : ni mot de passe, ni paiement.",
      "Correspond à une action réelle (un don déjà fait).",
      "Ton normal, pas de menace."
    ],
    lecon: "On vérifie sans sur-réagir : un message qui n'exige rien est généralement normal.",
    explication:
      "Message légitime. L'erreur serait de devenir méfiant au point de tout rejeter. " +
      "En cas de doute, on se connecte au portail par soi-même."
  },
  {
    id: 6,
    canal: "SMS",
    categorie: "Mobile Money : notification légitime",
    from: "MoovMoney",
    fromName: "MoovMoney",
    sujet: null,
    corps:
      "Vous avez recu 25 000 FCFA de SOME Awa. Nouveau solde : 47 500 FCFA. " +
      "Frais : 0 FCFA. Ref : 8842190. Merci d'utiliser Moov Money.",
    lienTexte: null,
    lienReel: null,
    verdict: "legitime",
    question: "Que faites-vous ?",
    options: [
      { text: "J'appelle le numéro indiqué dans le SMS pour confirmer la réception.", correct: false,
        why: "Il n'y a aucun numéro à appeler, et c'est inutile : la notification se suffit." },
      { text: "Rien de spécial : c'est une notification d'une opération réelle ; je vérifie le solde dans l'appli si besoin.", correct: true,
        why: "La bonne réaction : une notification qui n'exige rien est normale ; on vérifie dans l'application officielle." },
      { text: "Je communique le numéro de référence à l'expéditeur pour « valider ».", correct: false,
        why: "Un numéro de référence ne se « valide » pas auprès de qui que ce soit." },
      { text: "Je réponds au SMS avec mon code secret pour sécuriser la somme.", correct: false,
        why: "Jamais de code secret par SMS, même pour une opération réelle." }
    ],
    flags: [
      "Le message informe d'une opération réelle, sans rien demander.",
      "Aucun lien, aucun code à communiquer.",
      "Un numéro de référence vérifiable figure dans le message.",
      "Ni peur ni urgence."
    ],
    lecon: "On se méfie des demandes, pas des informations.",
    explication:
      "Notification légitime. Un message qui vous DEMANDE un code, un paiement ou un clic mérite la méfiance ; " +
      "un message qui vous INFORME d'une opération attendue est normal."
  },
  {
    id: 7,
    canal: "E-mail",
    categorie: "Fausse subvention à une association (frais d'avance)",
    from: "grants@horizon-foundation-grant.org",
    fromName: "Fondation Horizon, Programme d'appui",
    sujet: "Félicitations : subvention de 8 500 000 FCFA pour votre association",
    corps:
      "Cher partenaire,\n\nVotre association a été sélectionnée pour une subvention de 8 500 000 FCFA.\n\n" +
      "Pour débloquer les fonds, merci de régler les frais de dossier de 150 000 FCFA par Mobile Money " +
      "au numéro indiqué, puis de nous transmettre le reçu. Offre valable 48 h.",
    lienTexte: null,
    lienReel: null,
    verdict: "piege",
    question: "On demande 150 000 F de « frais de dossier » pour débloquer la subvention. Que faites-vous ?",
    options: [
      { text: "Je paie les 150 000 F : pour recevoir 8 500 000 F, c'est rentable.", correct: false,
        why: "Payer pour recevoir est LA signature de l'arnaque : vous ne reverrez ni les frais ni la « subvention »." },
      { text: "Je refuse : on ne paie jamais pour recevoir une subvention ; je vérifie l'organisme par ses canaux officiels.", correct: true,
        why: "La bonne réaction : aucun vrai bailleur ne réclame de frais d'avance." },
      { text: "Je négocie des frais moins élevés avant de payer.", correct: false,
        why: "Négocier, c'est déjà avoir mordu à l'hameçon : le principe même est frauduleux." },
      { text: "Je paie avec la caisse du club et je me rembourserai sur la subvention.", correct: false,
        why: "Vous engagez l'argent du club dans une arnaque." }
    ],
    flags: [
      "Sélection non sollicitée : vous n'avez rien demandé.",
      "On vous demande de PAYER pour RECEVOIR (frais d'avance).",
      "Montant séduisant + délai court (« 48 h »).",
      "Domaine inconnu, paiement vers un numéro privé."
    ],
    lecon: "On ne paie jamais pour recevoir une subvention ou un gain.",
    explication:
      "Arnaque à l'avance de frais, fréquente envers les clubs et associations. Elle vise le trésorier ou " +
      "le responsable des projets. On vérifie l'organisme par ses canaux officiels et on signale."
  },
  {
    id: 8,
    canal: "WhatsApp",
    categorie: "Fausse application de films (alerte BCLCC, décembre 2026)",
    from: "+226 6X XX XX 47 (membre du groupe « Leo & Lions »)",
    fromName: "Groupe « Leo & Lions, Entraide »",
    sujet: null,
    corps:
      "🎬 Les gars, j'ai trouvé une appli de films et séries GRATUITS, même sans Internet ! " +
      "Elle n'est pas sur Play Store, mais je vous l'envoie ici, ou passez au stand, on se la partage par Xender. " +
      "À l'installation, acceptez toutes les autorisations, sinon les films ne se lancent pas. 😉",
    lienTexte: "📎 CineFaso-Plus.apk (fichier envoyé dans le groupe)",
    lienReel: null,
    verdict: "piege",
    question: "Que faites-vous ?",
    options: [
      { text: "J'installe le fichier et j'accepte toutes les autorisations : c'est un membre du club qui l'envoie.", correct: false,
        why: "C'est exactement le piège révélé par la BCLCC : une fois autorisée, l'appli lit vos SMS et vos codes, voit votre écran et peut vider votre Mobile Money." },
      { text: "Je ne l'installe pas : je n'installe des applis que depuis Google Play, et je préviens le groupe sans repartager le fichier.", correct: true,
        why: "La bonne réaction : une application qui n'est pas sur le magasin officiel et qui circule par Xender ou WhatsApp, on ne l'installe pas." },
      { text: "Je l'installe, mais je refuse seulement l'accès aux SMS.", correct: false,
        why: "Le danger vient du fichier lui-même : une fausse appli peut redemander des droits plus tard, ou cacher son activité." },
      { text: "Je la transfère à un ami par Xender pour qu'il la teste d'abord.", correct: false,
        why: "Vous mettez votre ami en danger et vous propagez l'appli piégée." }
    ],
    flags: [
      "Un fichier « .apk » envoyé par message : il ne vient pas du magasin officiel Google Play.",
      "Une offre trop belle : films et séries gratuits, même sans Internet.",
      "« Acceptez toutes les autorisations » : une appli de films n'a pas besoin de lire vos SMS.",
      "Partage par Xender ou Bluetooth, exactement le mode de diffusion signalé par la BCLCC.",
      "L'expéditeur est un membre connu : son téléphone a peut-être été piégé lui-même."
    ],
    lecon: "Je n'installe des applications que depuis Google Play, jamais un fichier reçu par message, Xender ou Bluetooth.",
    explication:
      "En décembre 2026, la BCLCC a révélé 13 applications malveillantes au Burkina (films gratuits, contenu pour adultes, " +
      "faux « Google Play Services ») : plus de 100 victimes, plus de 44 millions de FCFA volés. Elles circulent par Xender, " +
      "Bluetooth ou des publicités. Au moindre doute : mode avion, puis la BCLCC ou votre opérateur."
  },
  {
    id: 9,
    canal: "E-mail",
    categorie: "Réinitialisation de mot de passe : contexte légitime",
    from: "no-reply@lionsclubs.org",
    fromName: "Lion Account",
    sujet: "Votre demande de réinitialisation de mot de passe",
    corps:
      "Vous venez de demander la réinitialisation de votre mot de passe Lion Account. " +
      "Ce lien est valable 30 minutes.\n\n" +
      "Si vous n'êtes pas à l'origine de cette demande, ignorez ce message : votre mot de passe reste inchangé.",
    lienTexte: "https://lionsclubs.org/reset",
    lienReel: "https://lionsclubs.org/reset",
    verdict: "legitime",
    question: "Vous venez de cliquer vous-même sur « mot de passe oublié ». Que faites-vous ?",
    options: [
      { text: "Je n'y touche pas : recevoir ce mail est forcément suspect.", correct: false,
        why: "Ici le mail est attendu : c'est vous qui venez de lancer la demande." },
      { text: "Je vérifie que le domaine est bien lionsclubs.org, puis j'utilise le lien pour réinitialiser.", correct: true,
        why: "La bonne réaction : le contexte (vous l'avez demandé) + le bon domaine rendent l'action sûre." },
      { text: "Je réponds au mail avec mon ancien mot de passe pour « confirmer ».", correct: false,
        why: "On ne communique jamais son mot de passe, à personne, par aucun canal." },
      { text: "Je clique sans regarder : j'attends ce mail, donc c'est forcément bon.", correct: false,
        why: "Le bon réflexe reste de vérifier le domaine d'abord, même pour un mail attendu." }
    ],
    flags: [
      "Contexte : vous venez de cliquer « mot de passe oublié ».",
      "Domaine correct (lionsclubs.org), lien cohérent.",
      "Le message dit quoi faire si ce n'est pas vous.",
      "Aucune demande de code ou de paiement."
    ],
    lecon: "Le contexte décide : une action que j'ai déclenchée est attendue, mais je vérifie toujours le domaine.",
    explication:
      "Légitime car VOUS avez lancé la demande. Le même e-mail reçu SANS rien avoir demandé serait un signal " +
      "d'alerte : on ne cliquerait pas et on sécuriserait le compte."
  }
];
