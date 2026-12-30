const produit = [
  {nom: "Robe-blue-soiree", prix: 10000, image: "images/Robe-blue-soiree.jpeg", categorie: "vetements"},
  {nom: "robe_turque", prix: 12000, image: "images/robe_turque.jpeg", categorie: "vetements"},
  {nom: "robe-chemise", prix: 15000 , image: "images/robe-chemise.jpeg", categorie: "vetements"},
  {nom: "robe-lilas", prix:12500 , image: "images/robe-lilas.jpg", categorie: "vetements"},
  {nom: "robe-marron", prix: 12500 , image: "images/robe-marron.jpg", categorie: "vetements"},
  {nom: "robe-rose", prix:  12500, image: "images/robe-rose.jpg", categorie: "vetements"},
  {nom: "ensmble.pantalon-robe", prix: 9000 , image: "images/ensmble.pantalon-robe.jpg", categorie: "vetements"},
  {nom: "Robe-gilet", prix:10000 , image: "images/Robe-gilet.jpg", categorie: "vetements"},
  {nom: "ensemble-sous-robe+bolero", prix: 10000 , image: "images/sous-robe+bolero.jpg", categorie: "vetements"},
  {nom: "ensemble-hidjabs", prix: 9000 , image: "images/ensemble-hidjabs.jpg", categorie: "vetements"},
  {nom: "top-body-coton", prix: 2500 , image: "images/top-body-coton.jpeg", categorie: "vetements"},
  { nom: "mini-jacket" , prix:7500 , image:"images/mini-jacket.jpeg" , categorie:"vetements"},
  { nom: "jacket-sizeL" , prix:8000 , image:"images/jacket-sizeL.jpeg" , categorie: "vetements"},
  { nom: "2pièce robe-giletL" , prix:9000 , image:"images/2piece robe-gilet.jpg" , categorie: "vetements"},
{ nom: "ensmble-jupe" , prix:9500 , image:"images/ensmble-jupe.jpg" , categorie: "vetements"},
 { nom: "robe-jupe" , prix:8500 , image:"images/robe-jupe.jpg" , categorie: "vetements"},
 { nom: "manche-coton" , prix:500 , image:"images/manche-coton.jpeg" , categorie: "vetements"},
{ nom: "ensmble-pantalon" , prix:8500 , image:"images/ensmble-pantalon.jpg" , categorie: "vetements"},

{ nom: "haut-corset-jupe" , prix:9500 , image:"images/haut-corset-jupe.jpg" , categorie: "vetements"},

{ nom: "Hidjab-jupe-évasé" , prix:9000 , image:"images/Hidjab-jupe-evease.jpg" , categorie: "vetements"},

{ nom: "ensemble palazo" , prix:9000 , image:"images/ensemble palazo.jpeg" , categorie: "vetements"},

{ nom: "robe-bolero-jupe" , prix:9000 , image:"images/robe-bolero-jupe.jpg" , categorie: "vetements"},

{ nom: "hidjab-perlé" , prix:9000 , image:"images/hidjab-perle.jpg" , categorie: "vetements"},

{ nom: "hidjab-rose" , prix:9000 , image:"images/hidjab-rose.jpg" , categorie: "vetements"},
{ nom: "jupe-ensemble" , prix:9000 , image:"images/jupe-ensemble.jpg" , categorie: "vetements"},

 { nom: "robe-Hidjab", prix: 9000 , image: "images/robe-Hidjab.jpg", categorie: "vetements"},
{ nom: "hidjab-plisse" , prix:9000 , image:"images/hidjab-plisse.jpg" , categorie: "vetements"},
  { nom: "Jersey_premium_frisé" , prix:1500 , image:"images/Jersey_premium_frise.jpeg" , categorie: "Foulards&voils"},
  { nom: "Jersey-2mlong" , prix:2000 , image:"images/Jersey-2mlong.jpeg" , categorie: "Foulards&voils"},
  { nom: "sous-voils-coton" , prix:500 , image:"images/sous-voils-coton.jpeg" , categorie: "Foulards&voils"},
  { nom: "sous-voils-soie" , prix:500 , image:"images/sous-voils-soie.jpeg" , categorie: "Foulards&voils"},
  { nom: "mini-voils-coton" , prix:2500 , image:"images/mini-voils-coton.jpeg" , categorie: "Foulards&voils"},

  { nom: "Mousseline_de_Dubaï" , prix:1500 , image:"images/Mousseline_de _Dubaï_.jpeg" , categorie: "Foulards&voils"},


  { nom: "foulard-Asma" , prix:2500 , image:"images/foulard-Asma.jpeg" , categorie: "Foulards&voils"},
{ nom: "brassade-en-cauris", prix:2000, image: "images/brassade-en-cauris.jpeg", categorie: "accessoires"},
  {nom: "kit-complet-maquillage", prix:15000, image: "images/kit-complet-maquillage.jpeg", categorie: "accessoires"},
   {nom: "epingle-voil rouleau de 10", prix:1500 , image: "images/epingle-voil.jpeg", categorie: "accessoires"},
{nom: "sac-en-perle", prix: 6000, image: "images/sac-en-perle.jpeg", categorie: "accessoires"},
 {nom: "collier-en-perle", prix: 1500, image: "images/collier-en-perle.jpeg", categorie: "accessoires"},
 {nom: "sac-rond-en.perle", prix: 5000, image: "images/sac-rond-en.perle.jpeg", categorie: "accessoires"},
{nom: "complet-bijou-en-cauris", prix: 2500, image: "images/complet-bijou-en-cauris.jpeg", categorie: "accessoires"},
{nom: "porte-mouchoir-en-perle", prix:6000 , image: "images/porte-mouchoir-en-perle.jpeg", categorie: "accessoires"},
{nom: "attrape-chignon", prix:750 , image: "images/attrape-chignon.jpeg", categorie: "accessoires"},
{nom: "bague", prix:500 , image: "images/bague.jpeg", categorie: "accessoires"},
{nom: "ensmble-attrap-voil", prix:1000 , image: "images/ensmble-attrap-voil.jpeg", categorie: "accessoires"},


];

const numeroWatsApp = "22679928566";
let Panier = [];
try {
  const panierEnregistre = JSON.parse(localStorage.getItem("panier") || "[]");
  Panier = Array.isArray(panierEnregistre) ? panierEnregistre : [];
} catch {
  localStorage.removeItem("panier");
}

const compteur = document.getElementById("compteur");
const liste = document.getElementById("liste-produits");

for (let i = 0; i < produit.length; i++) {
  const p = produit[i];

  liste.innerHTML += `
    <article class="produit" data-cat="${p.categorie}">
      <img src="${p.image}" alt="${p.nom}" width="800" height="1000">
      <div class="infos-produit">
        <h2>${p.nom}</h2>
        <p class="prix">${p.prix.toLocaleString("fr-FR")} FCFA</p>
        <button onclick="ajouterAuPanier(${i})">Ajouter au panier</button>
      </div>
    </article>
  `;
}

compteur.textContent = produit.length + " articles";

function ajouterAuPanier(i) {
  if (!Number.isInteger(i) || !produit[i]) return;

  Panier.push(produit[i]);
  localStorage.setItem("panier", JSON.stringify(Panier));
  afficherPanier();
}


function retirerDuPanier(i) {
  if (!Number.isInteger(i) || i < 0 || i >= Panier.length) return;

  Panier.splice(i, 1);
  localStorage.setItem("panier", JSON.stringify(Panier));
  afficherPanier();
}

function afficherPanier() {
  const zone = document.getElementById("panier-liste");
  let total = 0;
  let message = "Bonjour, je souhaite commander :\n";

  zone.innerHTML = "";

  if (Panier.length === 0) {
    zone.innerHTML = '<li class="panier-vide">Votre panier est vide pour le moment.</li>';
  }

  for (let i = 0; i < Panier.length; i++) {
    const p = Panier[i];
    const nomAffiche = p.nom.replace(/[-_+]/g, " ").replace(/\s+/g, " ").trim();
    const nomFormate = nomAffiche.charAt(0).toLocaleUpperCase("fr-FR") + nomAffiche.slice(1);
    total += p.prix;
    message += `- ${nomFormate} : ${p.prix.toLocaleString("fr-FR")} FCFA\n`;

    zone.innerHTML += `
      <li>
        <span class="panier-article">
          <strong>${nomFormate}</strong>
          <span class="panier-prix">${p.prix.toLocaleString("fr-FR")} FCFA</span>
        </span>
        <button class="panier-retirer" onclick="retirerDuPanier(${i})" aria-label="Retirer ${nomFormate} du panier">Retirer</button>
      </li>
    `;
  }

  message += `Total : ${total.toLocaleString("fr-FR")} FCFA\n`;

  document.getElementById("panier-total").textContent = total.toLocaleString("fr-FR") + " FCFA";
  document.getElementById("panier-nombre").textContent = Panier.length;
  document.getElementById("panier-commande").href =
    "https://wa.me/" + numeroWatsApp + "?text=" + encodeURIComponent(message);
}

function basculerPanier() {
  const ouvert = document.getElementById("panier").classList.toggle("ouvert");
  if (ouvert) {
    effetMerci();
  }
}

function effetMerci() {
  const total = 14;
  const mots = ["Merci 💕", "💖", "AL HAYA ✨", "💕"];

  for (let i = 1; i <= total; i++) {
    const mot = document.createElement("div");
    mot.className = "mot-volant";
    mot.textContent = mots[i % mots.length];
    mot.style.setProperty("--i", i);
    mot.style.left = Math.random() * 85 + "vw";
    mot.addEventListener("animationend", function () {
      mot.remove();
    });
    document.body.appendChild(mot);
  }
}

function filter(categorie) {
  const cartes = document.querySelectorAll(".produit");
  let nombreVisible = 0;

  cartes.forEach((carte) => {
    const visible = categorie === "tous" || carte.dataset.cat === categorie;
    carte.style.display = visible ? "flex" : "none";

    if (visible) {
      nombreVisible++;
    }
  });

  document.getElementById("compteur").textContent = nombreVisible + " article" + (nombreVisible > 1 ? "s" : "");

  document.querySelectorAll(".bouton-categorie").forEach((bouton) => {
    bouton.classList.toggle("actif", bouton.dataset.categorie === categorie);
  });
}

afficherPanier();
