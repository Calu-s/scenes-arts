// Scènes Arts — interactions du site (sans animations)
(function () {
  "use strict";

  document.documentElement.classList.add("js");
  const pad = (n) => String(n).padStart(2, "0");

  function duree(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const j = Math.floor(s / 86400);
    const hh = Math.floor((s % 86400) / 3600);
    const mm = Math.floor((s % 3600) / 60);
    return `${j ? j + " j " : ""}${pad(hh)} h ${pad(mm)} min ${pad(s % 60)} s`;
  }

  /* ---------- 1. Menu mobile ---------- */
  const bouton = document.querySelector(".menu-bouton");
  const nav = document.getElementById("navigation");
  if (bouton && nav) {
    bouton.addEventListener("click", () => {
      const ouvert = nav.classList.toggle("ouvert");
      bouton.setAttribute("aria-expanded", String(ouvert));
    });
    // Échap ferme le menu ouvert et rend le focus au bouton
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !nav.classList.contains("ouvert")) return;
      nav.classList.remove("ouvert");
      bouton.setAttribute("aria-expanded", "false");
      bouton.focus();
    });
  }

  /* ---------- 2. Formulaire de contact (sans envoi réel) ---------- */
  const formulaire = document.querySelector("form.formulaire");
  if (formulaire) {
    formulaire.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!formulaire.checkValidity()) {
        formulaire.reportValidity();
        return;
      }
      const confirmation = formulaire.querySelector(".message-ok");
      confirmation.textContent = confirmation.dataset.message;
      formulaire.reset();
    });
  }

  /* ---------- 3. Année automatique ---------- */
  const annee = document.getElementById("annee");
  if (annee) annee.textContent = new Date().getFullYear();

  /* ---------- 4. Onglets des disciplines (accueil) ---------- */
  const plateau = document.querySelector("[data-plateau]");
  if (plateau) {
    const MODES = {
      theatre: {
        titre: "Le théâtre",
        texte:
          "Improvisation, travail du texte, présence sur scène : chaque lundi, les projecteurs sont pour vous.",
        lien: "activites.html#theatre",
        libelle: "Découvrir l'atelier théâtre",
      },
      chant: {
        titre: "Le chant",
        texte:
          "Respiration, technique vocale, interprétation : des cours particuliers pour trouver et épanouir votre voix.",
        lien: "activites.html#chant",
        libelle: "Découvrir les cours de chant",
      },
      eloquence: {
        titre: "L'éloquence",
        texte:
          "Structurer sa parole, apprivoiser le trac, convaincre : la prise de parole devient un plaisir.",
        lien: "activites.html#eloquence",
        libelle: "Découvrir l'éloquence",
      },
    };
    const onglets = [...plateau.querySelectorAll('[role="tab"]')];
    const panneau = plateau.querySelector('[role="tabpanel"]');

    function choisir(onglet, donnerFocus) {
      const m = MODES[onglet.dataset.mode];
      onglets.forEach((o) => {
        const actif = o === onglet;
        o.setAttribute("aria-selected", String(actif));
        o.tabIndex = actif ? 0 : -1;
      });
      panneau.setAttribute("aria-labelledby", onglet.id);
      panneau.querySelector("h3").textContent = m.titre;
      panneau.querySelector("p").textContent = m.texte;
      const lien = panneau.querySelector("a");
      lien.href = m.lien;
      lien.textContent = m.libelle;
      if (donnerFocus) onglet.focus();
    }

    onglets.forEach((o, i) => {
      o.addEventListener("click", () => choisir(o));
      o.addEventListener("keydown", (e) => {
        const n = onglets.length;
        const cible = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[
          e.key
        ];
        if (cible !== undefined) {
          e.preventDefault();
          choisir(onglets[cible], true);
        }
      });
    });
  }

  /* ---------- 5. Agenda : compte à rebours vers le prochain atelier ---------- */
  const agenda = document.querySelector("[data-prochain-atelier]");
  if (agenda) {
    const jourEl = agenda.querySelector("[data-jour]");
    const moisEl = agenda.querySelector("[data-mois]");
    const compteEl = agenda.querySelector("[data-compte]");

    // Atelier théâtre : chaque lundi, 18h30 – 20h30
    function prochainAtelier(maintenant) {
      const debut = new Date(maintenant);
      debut.setHours(18, 30, 0, 0);
      debut.setDate(debut.getDate() + ((1 - debut.getDay() + 7) % 7));
      const fin = new Date(debut);
      fin.setHours(20, 30, 0, 0);
      if (maintenant >= fin) debut.setDate(debut.getDate() + 7);
      return debut;
    }

    function majAgenda() {
      const maintenant = new Date();
      const debut = prochainAtelier(maintenant);
      jourEl.textContent = pad(debut.getDate());
      moisEl.textContent = debut.toLocaleDateString("fr-FR", { month: "long" });
      const ms = debut - maintenant;
      if (ms <= 0) {
        compteEl.innerHTML = '<span class="en-direct">En ce moment sur scène !</span>';
        return;
      }
      compteEl.textContent = `Prochain atelier dans ${duree(ms)}`;
    }
    majAgenda();
    setInterval(majAgenda, 1000);
  }

  /* ---------- 6. Entre Deux : bar associatif, soirées, carte à jouer ---------- */
  // Horaires du bar. jours : 0 = dimanche, 1 = lundi … 6 = samedi.
  const BAR = { ouverture: 18, fermeture: 22, jours: [0, 1, 2, 3, 4, 5, 6] };

  const bar = document.querySelector("[data-bar]");
  if (bar) {
    const panneauBar = bar.querySelector("[data-panneau]");
    const statut = bar.querySelector("[data-statut]");

    function prochaineOuverture(maintenant) {
      for (let k = 0; k < 8; k++) {
        const debut = new Date(maintenant);
        debut.setDate(debut.getDate() + k);
        debut.setHours(BAR.ouverture, 0, 0, 0);
        const fin = new Date(debut);
        fin.setHours(BAR.fermeture, 0, 0, 0);
        if (BAR.jours.includes(debut.getDay()) && maintenant < fin) return { debut, fin };
      }
      return null;
    }

    function majBar() {
      const maintenant = new Date();
      const p = prochaineOuverture(maintenant);
      if (!p) return;
      const ouvert = maintenant >= p.debut;
      panneauBar.textContent = ouvert ? "Ouvert" : "Fermé";
      panneauBar.classList.toggle("ouvert", ouvert);
      panneauBar.classList.toggle("ferme", !ouvert);
      if (ouvert) {
        statut.textContent = `On ferme à ${BAR.fermeture}h, dans ${duree(p.fin - maintenant)}`;
        return;
      }
      const demain = new Date(maintenant);
      demain.setDate(demain.getDate() + 1);
      const quand =
        p.debut.toDateString() === maintenant.toDateString()
          ? "aujourd'hui"
          : p.debut.toDateString() === demain.toDateString()
            ? "demain"
            : p.debut.toLocaleDateString("fr-FR", { weekday: "long" });
      statut.textContent = `Ouverture ${quand} à ${BAR.ouverture}h, dans ${duree(p.debut - maintenant)}`;
    }
    majBar();
    setInterval(majBar, 1000);
  }

  // Comptes à rebours des soirées (data-debut / data-fin, heure locale)
  document.querySelectorAll("[data-evenement]").forEach((ev) => {
    const debut = new Date(ev.dataset.debut);
    const fin = new Date(ev.dataset.fin);
    const compte = ev.querySelector("[data-compte]");
    if (!compte || isNaN(debut) || isNaN(fin)) return;
    function majEvenement() {
      const maintenant = new Date();
      if (maintenant >= fin) {
        compte.textContent = "Cette soirée est passée : la prochaine sera bientôt annoncée.";
        return true;
      }
      if (maintenant >= debut) {
        compte.innerHTML = '<span class="en-direct">C\'est en ce moment !</span>';
        return false;
      }
      compte.textContent = `Rendez-vous dans ${duree(debut - maintenant)}`;
      return false;
    }
    if (!majEvenement()) {
      const id = setInterval(() => {
        if (majEvenement()) clearInterval(id);
      }, 1000);
    }
  });

  // Carte à jouer : se retourne au clic (sans animation)
  document.querySelectorAll("[data-carte-jeu]").forEach((carteJeu) => {
    carteJeu.addEventListener("click", () => {
      const retournee = carteJeu.classList.toggle("retournee");
      carteJeu.setAttribute("aria-pressed", String(retournee));
    });
  });
})();
