/* ==========================================================================
   CARROUSEL « Un autre concert ? »
   Pages : les-abeilles-electriques.html, nila.html
   ========================================================================== */
document.querySelectorAll(".carrousel").forEach((carrousel) => {
  const liste = carrousel.querySelector(".carrousel__liste");
  const navigation = carrousel.querySelector(".autre-concert__navigation");
  const precedent = carrousel.querySelector(".carrousel__precedent");
  const suivant = carrousel.querySelector(".carrousel__suivant");

  navigation.hidden = false;

  // Distance d'un pas = largeur d'une carte + l'espace entre deux cartes
  function largeurUnPas() {
    const carte = liste.querySelector(".carrousel__element");
    const espace = parseFloat(getComputedStyle(liste).columnGap) || 0;
    return carte.offsetWidth + espace;
  }

  precedent.addEventListener("click", () => liste.scrollBy({ left: -largeurUnPas() }));
  suivant.addEventListener("click", () => liste.scrollBy({ left: largeurUnPas() }));

  // Désactive « précédent » au début et « suivant » à la fin de la liste
  function mettreAJourBoutons() {
    const fin = liste.scrollWidth - liste.clientWidth;
    precedent.disabled = liste.scrollLeft <= 1;
    suivant.disabled = liste.scrollLeft >= fin - 1;
  }

  liste.addEventListener("scroll", mettreAJourBoutons, { passive: true });
  window.addEventListener("resize", mettreAJourBoutons);
  mettreAJourBoutons();
});
