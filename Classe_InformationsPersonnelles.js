/**
 * ============================================================
 * FICHIER : Classe_InformationsPersonnelles.js
 * RÔLE : DÉFINITION DES CLASSES POO (Compatible file:// sans localhost)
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
    // ============================================================

    class AdresseActuelle {
        constructor(adresse = "", complement = "", codePostal = "", ville = "", pays = "") {
            this.adresse = adresse;
            this.complement = complement;
            this.codePostal = codePostal;
            this.ville = ville;
            this.pays = pays;
        }
    }

    // ============================================================
    // 4. MOBILITÉ PROFESSIONNELLE
    // ============================================================

    class MobiliteProfessionnelle {
        constructor(
            lieuxDisponibles = [],
            villes = [],
            departements = [],
            regions = [],
            distanceMaxKm = 0,
            modesDisponibles = []
        ) {
            this.lieuxDisponibles = Array.isArray(lieuxDisponibles) ? lieuxDisponibles : [];
            this.villes = Array.isArray(villes) ? villes : [];
            this.departements = Array.isArray(departements) ? departements : [];
            this.regions = Array.isArray(regions) ? regions : [];
            this.distanceMaxKm = typeof distanceMaxKm === "number" ? distanceMaxKm : 0;
            this.modesDisponibles = Array.isArray(modesDisponibles) ? modesDisponibles : [];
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
    // EXPOSITION GLOBALE (SANS IMPORT/EXPORT ES MODULE)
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

    if (typeof module !== "undefined" && module.exports) {
        module.exports = classes;
    }
})(typeof globalThis !== "undefined" ? globalThis : window);
