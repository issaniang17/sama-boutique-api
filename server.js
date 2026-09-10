const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  const methode = req.method;
  const url = req.url;
  if (url === "/" && methode === "GET") {
    res.statusCode === 200;
    res.end(
      JSON.stringify({
        boutique: "Sunu Boutique",
        description: "Votre boutique en ligne de produits locaux",
        adresse: "Senegal, Dakar",
        telephone: "+221 77 000 00 00",
      }),
    );
  } else if (url === "/produits" && methode === "GET") {
    res.statusCode = 200;
    res.end(
      JSON.stringify([
        {
          id: 1,
          nom: "Thiof frais",
          prix: 3500,
          categorie: "Alimentation",
          enStock: true,
        },
        {
          id: 2,
          nom: "Tissu Wax (6 yards)",
          prix: 15000,
          categorie: "Mode",
          enStock: true,
        },
        {
          id: 3,
          nom: "Panier tressé artisanal",
          prix: 5000,
          categorie: "Décoration",
          enStock: true,
        },
        {
          id: 4,
          nom: "Café Touba moulu (500g)",
          prix: 2500,
          categorie: "Alimentation",
          enStock: false,
        },
        {
          id: 5,
          nom: "Bracelet en perles",
          prix: 3000,
          categorie: "Accessoires",
          enStock: false,
        },
      ]),
    );
  } else if (url === "/produits" && methode === "POST") {
    res.statusCode = 201;
    res.end(JSON.stringify({ message: "Produit ajouté au catalogue" }));
  } else if (url === "/produits" && methode === "PUT") {
    res.statusCode = 200;
    res.end(JSON.stringify({ message: "Produit mis à jour" }));
  } else if (url === "/produits" && methode === "DELETE") {
    res.statusCode = 200;
    res.end(JSON.stringify({ message: "Produit retiré du catalogue" }));
  } else if (url === "/produits/promos" && methode === "GET") {
    res.statusCode = 200;
    res.end(
      JSON.stringify([
        { id: 1, nom: "Tissu Wax", prix: 15000, prixPromo: 12000 },
        { id: 2, nom: "Café Touba", prix: 2500, prixPromo: 2000 },
      ]),
    );
  } else if (url === "/categories" && methode === "GET") {
    res.statusCode = 200;
    res.end(
      JSON.stringify([
        {
          id: 1,
          nom: "Alimentation",
          description: "Produits alimentaires locaux",
        },
        { id: 2, nom: "Mode", description: "Vêtements et tissus" },
        {
          id: 3,
          nom: "Décoration",
          description: "Objets artisanaux pour la maison",
        },
        {
          id: 4,
          nom: "Accessoires",
          description: "Bijoux et accessoires de mode",
        },
      ]),
    );
  } else if (url === "/a-propos" && methode === "GET") {
    res.statusCode = 200;
    res.end(
      JSON.stringify({
        mission: "Promouvoir les produits locaux sénégalais",
        fondateur: "Issa NIANG",
        anneeCreation: 2026,
        nombreProduits: 5,
      }),
    );
  } else if (url === "/stats" && methode === "GET") {
    res.statusCode = 200;
    res.end(
      JSON.stringify({
        totalProduits: 5,
        produitsEnStock: 4,
        produitsEnRupture: 1,
        nombreCategories: 4,
        dateServeur: new Date().toISOString(),
      }),
    );
  } else {
    res.statusCode = 404;
    res.end(
      JSON.stringify({
        message: "Cette page n'existe pas dans notre boutique",
      }),
    );
  }
});

server.listen(3000, () => {
  console.log("Sunu Boutique API démarrée sur http://localhost:3000/\n");
});
