//Node : est le runtime qui nous permet d'ecrire nos taches cote serveur en 
// JavaScript telles que la logique metier, la gestion de base de donnees, etc.

//Express : est un framework web pour Node.js qui facilite la creation d'applications 
// web et d'API en fournissant des fonctionnalités preconstruites pour gerer les 
// routes, les requetes HTTP, les middleware, etc.

//les projets node sont initialiser avec la commande npm init qui cree un fichier 
// package.json qui contient les metadonnees du projet et les dependances utilisees.

// le middleware est une fonction qui recois la requete et la reponse
// et qui peut transmet a un autre middleware ou a la reponse finale.
//en plus simple Un middleware est un bloc de code qui traite les requêtes 
// et réponses de votre application

//la fonction normalizePort renvoie un port valide, qu'il soit fourni sous 
// la forme d'un numéro ou d'une chaîne

//la fonction errorHandler  recherche les différentes erreurs et les gère de manière appropriée. 
// Elle est ensuite enregistrée dans le serveur 

//CORS signifie « Cross Origin Resource Sharing ». Il s'agit d'un système de sécurité qui, 
// par défaut, bloque les appels HTTP entre des serveurs différents, ce qui empêche donc les 
// requêtes malveillantes d'accéder à des ressources sensibles.
// Dans notre cas, nous avons deux origines : locale:3000 pour le backend (API) et locale:4200

//La méthode app.use() vous permet d'attribuer un middleware à une route spécifique 
// de votre application.

// Une base de données, en gros, est une collection de données structurées. La structure 
// des données, ainsi que l'organisation de la collection dépendent du type de base de données.
// Il y a deux types de base qui nous intéresseront ici : SQL et NoSQL.

//Une base de données SQL est une base de données relationnelle qui utilise le langage SQL pour stocker, organiser et gérer les données.
//Les informations y sont rangées dans des tables structurées avec des colonnes (attributs) et des lignes (enregistrements).
//Chaque table possède généralement une clé primaire (comme id) permettant d’identifier chaque élément de manière unique.
//Les tables peuvent être liées entre elles grâce à des clés étrangères, ce qui permet de créer des relations (par exemple : 
// un utilisateur peut avoir plusieurs commandes).
//Exemples de bases de données SQL : MySQL, PostgreSQL, SQLite, Microsoft SQL Server.

//MongoDB est une base de données NoSQL qui stocke les informations sous forme de documents JSON regroupés en collections.
//Elle n'impose pas de schéma strict, ce qui la rend très flexible et facile à faire évoluer.
//Contrairement aux bases SQL, il n’y a pas de relations structurées entre les données, mais des 
// outils existent pour compenser cela.
//MongoDB est particulièrement apprécié pour son scalabilité, sa rapidité de développement,
//  et son excellente intégration avec JavaScript.

// avantage de mongoose :
// 1. Modélisation des données : Mongoose permet de définir des schémas pour vos documents MongoDB, 
// ce qui facilite la structuration et la validation des données.
// 2. Gestion des relations : Mongoose permet de modéliser les relations entre les documents, 
// ce qui facilite la gestion des relations entre les documents.

// La méthode  Schema  de Mongoose vous permet de créer un schéma de données pour votre
//  base de données MongoDB.
//La méthode  model  transforme ce modèle en un modèle utilisable.