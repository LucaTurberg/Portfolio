/**
 * ============================================================
 * FICHIER : Classe_InformationsPersonnelles.js
 * RÔLE : DÉFINITION DES CLASSES POO
 * Compatible file:// sans localhost
 * ============================================================
 */

(function (globalScope) {
    "use strict";

    // ============================================================
    // 1. IDENTITÉ PERSONNELLE
    // ============================================================

    class Identite {
        constructor(prenom = "", nom = "", dateNaissance = "", nationalites = []) {
            this.prenom = prenom;
            this.nom = nom;
            this.dateNaissance = dateNaissance;
            this.nationalites = Array.isArray(nationalites) ? nationalites : [];
        }
    }

    // ============================================================
    // 2. COORDONNÉES PERSONNELLES
    // ============================================================

    class Coordonnees {
        constructor(email = "", telephone = "") {
            this.email = email;
            this.telephone = telephone;
        }
    }

    // ============================================================
    // 3. ADRESSE ACTUELLE
    // Code postal, ville et pays uniquement
    // ============================================================

    class AdresseActuelle {
        constructor(codePostal = "", ville = "", pays = "") {
            this.codePostal = codePostal;
            this.ville = ville;
            this.pays = pays;
        }
    }

    // ============================================================
    // 4. MOBILITÉ PROFESSIONNELLE
    // Zones géographiques définies par rayons et territoires
    // ============================================================

    class MobiliteProfessionnelle {
        constructor(
            lieuxDisponibles = [],
            departements = [],
            regions = [],
            modesDisponibles = [],
            zonesRayon = [],
            pays = []
        ) {
            this.lieuxDisponibles = Array.isArray(lieuxDisponibles)
                ? lieuxDisponibles : [];

            this.departements = Array.isArray(departements)
                ? departements : [];

            this.regions = Array.isArray(regions)
                ? regions : [];

            this.modesDisponibles = Array.isArray(modesDisponibles)
                ? modesDisponibles : [];

            // Zones géographiques indépendantes
            // Aucune destination obligatoire :
            // le déplacement est possible dans toutes les directions.

            this.zonesRayon = Array.isArray(zonesRayon)
                ? zonesRayon.map(zone => ({
                    nom: zone.nom || "",
                    centre: zone.centre || "",
                    distanceMaxKm:
                        typeof zone.distanceMaxKm === "number"
                            ? zone.distanceMaxKm : 0,
                    type: zone.type || "rayon",

                    paysAutorises: Array.isArray(zone.paysAutorises)
                        ? zone.paysAutorises : [],

                    departementsAutorises:
                        Array.isArray(zone.departementsAutorises)
                            ? zone.departementsAutorises : [],

                    regionsAutorisees:
                        Array.isArray(zone.regionsAutorisees)
                            ? zone.regionsAutorisees : [],

                    description: zone.description || ""
                }))
                : [];

            // Pays couverts par la mobilité
            this.pays = Array.isArray(pays) ? pays : [];
        }
    }

    // ============================================================
    // 5. DIPLÔMES
    // ============================================================

    class Diplomes {
        constructor(liste = []) {
            this.liste = Array.isArray(liste) ? liste : [];
        }
    }

    // ============================================================
    // 6. PASSIONS
    // ============================================================

    class Passions {
        constructor(liste = []) {
            this.liste = Array.isArray(liste) ? liste : [];
        }
    }

    // ============================================================
    // EXPOSITION GLOBALE
    // ============================================================

    const classes = {
        Identite,
        Coordonnees,
        AdresseActuelle,
        MobiliteProfessionnelle,
        Diplomes,
        Passions
    };

    globalScope.PortfolioClasses = classes;
    globalScope.Identite = Identite;
    globalScope.Coordonnees = Coordonnees;
    globalScope.AdresseActuelle = AdresseActuelle;
    globalScope.MobiliteProfessionnelle = MobiliteProfessionnelle;
    globalScope.Diplomes = Diplomes;
    globalScope.Passions = Passions;

    // Compatibilité CommonJS
    if (typeof module !== "undefined" && module.exports) {
        module.exports = classes;
    }

})(typeof globalThis !== "undefined" ? globalThis : window);
