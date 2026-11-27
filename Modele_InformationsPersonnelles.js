/**
 * ============================================================
 * FICHIER : Modele_InformationsPersonnelles.js
 * RÔLE : CRÉATION DES OBJETS POO
 * Compatible file:// sans localhost
 * ============================================================
 */

(function (globalScope) {
    "use strict";

    // ============================================================
    // 1. RÉCUPÉRATION DES CLASSES
    // ============================================================

    const Classes = globalScope.PortfolioClasses || {};

    const Identite =
        globalScope.Identite ||
        Classes.Identite ||
        function (prenom, nom, dateNaissance, nationalites) {
            return {
                prenom: prenom || "",
                nom: nom || "",
                dateNaissance: dateNaissance || "",
                nationalites: nationalites || []
            };
        };

    const Coordonnees =
        globalScope.Coordonnees ||
        Classes.Coordonnees ||
        function (email, telephone) {
            return {
                email: email || "",
                telephone: telephone || ""
            };
        };

    const AdresseActuelle =
        globalScope.AdresseActuelle ||
        Classes.AdresseActuelle ||
        function (adresse, complement, codePostal, ville, pays) {
            return {
                codePostal: codePostal || "",
                ville: ville || "",
                pays: pays || ""
            };
        };

    // ============================================================
    // 2. MOBILITÉ PROFESSIONNELLE
    // ============================================================

    const MobiliteProfessionnelle =
        globalScope.MobiliteProfessionnelle ||
        Classes.MobiliteProfessionnelle ||
        function (
            lieuxDisponibles,
            villes,
            departements,
            regions,
            distanceMaxKm,
            modesDisponibles,
            zonesRayon,
            pays
        ) {
            return {
                lieuxDisponibles: lieuxDisponibles || [],
                villes: villes || [],
                departements: departements || [],
                regions: regions || [],
                distanceMaxKm: distanceMaxKm || 90,
                modesDisponibles: modesDisponibles || [],
                zonesRayon: zonesRayon || [],
                pays: pays || []
            };
        };

    // ============================================================
    // 3. CRÉATION DE L'OBJET MOBILITÉ
    // ============================================================

    const mobilite = new MobiliteProfessionnelle(

        // Types de travail
        [
            "Sur site",
            "Hybride",
            "Télétravail"
        ],

        // Villes couvertes
        [
            "Kingersheim",
            "Mulhouse",
            "Colmar",
            "Strasbourg",
            "Bâle",
            "Liesberg",
            "Genève",
            "Lausanne",
            "Neuchâtel",
            "Fribourg",
            "Delémont",
            "Sion"
        ],

        // Départements et territoires
        [
            "68 - Haut-Rhin",
            "67 - Bas-Rhin",
            "Suisse"
        ],

        // Régions
        [
            "Grand Est",
            "Suisse romande"
        ],

        // Distance générale maximale
        90,

        // Moyens de transport
        [
            "Voiture",
            "Transports en commun",
            "Train"
        ],

        // Zones géographiques avec rayons indépendants
        [
            {
                centre: "Kingersheim",
                destination: "Strasbourg",
                distanceMaxKm: 90,
                type: "rayon"
            },
            {
                centre: "Bâle",
                destination: "Liesberg",
                distanceMaxKm: 22,
                type: "rayon"
            }
        ],

        // Pays accessibles
        [
            "France",
            "Suisse"
        ]
    );

    // ============================================================
    // 4. EXPOSITION DU MODÈLE
    // ============================================================

    const modele = {
        Identite,
        Coordonnees,
        AdresseActuelle,
        MobiliteProfessionnelle,

        mobilite
    };

    globalScope.PortfolioModele = modele;
    globalScope.mobiliteProfessionnelle = mobilite;

    // Compatibilité CommonJS
    if (typeof module !== "undefined" && module.exports) {
        module.exports = modele;
    }

})(typeof globalThis !== "undefined" ? globalThis : window);

    const Diplomes = globalScope.Diplomes || Classes.Diplomes || function (liste) {
        return { liste: liste || [] };
    };
    const Passions = globalScope.Passions || Classes.Passions || function (liste) {
        return { liste: liste || [] };
    };

    // ============================================================
    // 1. IDENTITÉ (Valeurs d'exemple à modifier avec vos infos)
    // ============================================================

    const identite = new Identite(
        "Luca",
        "Turberg",
        "22/09/2004",
        ["Française", "Suisse"]
    );

    // ============================================================
    // 2. COORDONNÉES (Valeurs d'exemple à modifier avec vos infos)
    // ============================================================

    const coordonnees = new Coordonnees(
        "luca.turberg@outlook.fr",
        "+33 6 59 86 74 72"
    );

    // ============================================================
    // 3. ADRESSE ACTUELLE (Valeurs d'exemple à modifier avec vos infos)
    // ============================================================

    const adresse = new AdresseActuelle(
        "68260",
        "Kingersheim",
        "France"
    );

    // ============================================================
    // 5. DIPLÔMES (Valeurs d'exemple à modifier)
    // ============================================================

    const diplomes = new Diplomes(
        [
            "BTS SIO — Option SLAM (Solutions Logicielles et Applications Métiers)",
            "Bac Pro Systèmes Numériques — Option C (Réseaux Informatiques et Systèmes Communicants)"
        ]
    );

    // ============================================================
    // 6. PASSIONS (Valeurs d'exemple à modifier)
    // ============================================================

    const passions = new Passions(
        [
            "Synthèse sonore & composition Web Audio",
            "Développement de jeux vidéo 3D & créativité visuelle",
            "Veille technologique, architecture logicielle & IA"
        ]
    );

    // ============================================================
    // EXPOSITION GLOBALE POUR INDEX.HTML (SANS IMPORT/EXPORT ES MODULE)
    // ============================================================

    const infos = {
        identite,
        coordonnees,
        adresse,
        mobilite,
        diplomes,
        passions
    };

    globalScope.PortfolioInfos = infos;
    globalScope.identite = identite;
    globalScope.coordonnees = coordonnees;
    globalScope.adresse = adresse;
    globalScope.mobilite = mobilite;
    globalScope.diplomes = diplomes;
    globalScope.passions = passions;

    if (typeof module !== "undefined" && module.exports) {
        module.exports = infos;
    }
})(typeof globalThis !== "undefined" ? globalThis : window);
