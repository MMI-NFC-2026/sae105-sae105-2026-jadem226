/* ==========================================================================
   VISIONNEUSE PHOTO (ticket #3)
   Pages : les-abeilles-electriques.html, nila.html
   ========================================================================== */
const liensPhotos = [...document.querySelectorAll(".photo-agrandir")];

if (liensPhotos.length > 0) {
  // Les photos de la page, dans l'ordre : adresse, texte alternatif, légende
  const photos = liensPhotos.map((lien) => {
    const figure = lien.closest("figure");
    const legende = figure ? figure.querySelector("figcaption") : null;
    return {
      src: lien.getAttribute("href"),
      alt: lien.querySelector("img").alt,
      legende: legende ? legende.textContent.trim() : "",
    };
  });

  // La fenêtre <dialog> : elle bloque le focus à l'intérieur et se ferme avec Échap
  const visionneuse = document.createElement("dialog");
  visionneuse.className = "visionneuse";
  visionneuse.setAttribute("aria-label", "Photo agrandie");
  visionneuse.innerHTML = `
    <button type="button" class="visionneuse__fermer" aria-label="Fermer la photo">
      <img src="assets/icons/fermer.svg" alt="">
    </button>
    <figure class="visionneuse__figure">
      <img class="visionneuse__image" alt="">
      <figcaption class="visionneuse__legende"></figcaption>
    </figure>
    <div class="visionneuse__navigation">
      <button type="button" class="bouton-rond visionneuse__precedent" aria-label="Photo précédente">
        <img src="assets/icons/bouton précédent.svg" alt="">
      </button>
      <p class="visionneuse__compteur" aria-live="polite"></p>
      <button type="button" class="bouton-rond visionneuse__suivant" aria-label="Photo suivante">
        <img src="assets/icons/bouton suivant.svg" alt="">
      </button>
    </div>`;
  document.body.append(visionneuse);

  const image = visionneuse.querySelector(".visionneuse__image");
  const legende = visionneuse.querySelector(".visionneuse__legende");
  const compteur = visionneuse.querySelector(".visionneuse__compteur");
  let photoActuelle = 0;
  let lienDeDepart = null;

  // Affiche la photo n° i (on boucle : après la dernière, on revient à la première)
  function afficher(i) {
    photoActuelle = (i + photos.length) % photos.length;
    const photo = photos[photoActuelle];
    image.src = photo.src;
    image.alt = photo.alt;
    legende.textContent = photo.legende;
    legende.hidden = photo.legende === "";
    compteur.textContent = `Photo ${photoActuelle + 1} sur ${photos.length}`;
  }

  // Ouvrir : on touche une photo de la fiche
  liensPhotos.forEach((lien, i) => {
    lien.addEventListener("click", (evenement) => {
      evenement.preventDefault();
      lienDeDepart = lien;
      afficher(i);
      visionneuse.showModal();
    });
  });

  // Boutons précédent / suivant / fermer
  visionneuse.querySelector(".visionneuse__precedent")
    .addEventListener("click", () => afficher(photoActuelle - 1));
  visionneuse.querySelector(".visionneuse__suivant")
    .addEventListener("click", () => afficher(photoActuelle + 1));
  visionneuse.querySelector(".visionneuse__fermer")
    .addEventListener("click", () => visionneuse.close());

  // Au clavier : flèches gauche / droite (Échap ferme déjà tout seul)
  visionneuse.addEventListener("keydown", (evenement) => {
    if (evenement.key === "ArrowLeft") afficher(photoActuelle - 1);
    if (evenement.key === "ArrowRight") afficher(photoActuelle + 1);
  });

  // Un clic sur le fond (hors photo et boutons) ferme aussi
  visionneuse.addEventListener("click", (evenement) => {
    if (evenement.target === visionneuse) visionneuse.close();
  });

  // À la fermeture, on revient sur la photo de départ : la page n'a pas bougé
  visionneuse.addEventListener("close", () => {
    if (lienDeDepart) lienDeDepart.focus();
  });
}
