# TP8 — Gestion d'une bibliothèque (API REST Laravel + Frontend)

Projet de TP de synthèse réalisé à la FST Marrakech (Licence Développement Web Full Stack et DevOps, 2026/2027).

Le projet est séparé en deux dossiers :
- `backend/` : API REST développée avec Laravel et MariaDB.
- `frontend/` : Interface Web développée avec HTML, Bootstrap 5 et JavaScript (`fetch()`).

## Prérequis

- PHP 8.2+ et Composer
- XAMPP (Apache et MySQL / MariaDB)
- Un navigateur Web (avec l'extension Live Server dans VS Code pour le frontend)
- Postman (optionnel, pour tester l'API)

## 1. Lancer le backend (Laravel)

1. Démarrer **Apache** et **MySQL** dans XAMPP.
2. Créer une base de données nommée `tp8_bibliotheque` dans phpMyAdmin (`http://localhost/phpmyadmin`).
3. Ouvrir un terminal dans le dossier `backend` :
   ```bash
   cd backend
   composer install
   ```
4. Copier le fichier `.env.example` en `.env` :
   - Sur Windows (PowerShell/CMD) :
     ```bash
     copy .env.example .env
     ```
   - Sur Linux/macOS/Git Bash :
     ```bash
     cp .env.example .env
     ```
5. Générer la clé de l'application :
   ```bash
   php artisan key:generate
   ```
6. Configurer la connexion MariaDB dans `backend/.env` :
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=tp8_bibliotheque
   DB_USERNAME=root
   DB_PASSWORD=
   ```
7. Lancer les migrations pour créer la table `livres` :
   ```bash
   php artisan migrate
   ```
8. Vérifier que `backend/config/cors.php` autorise l'origine de votre frontend (par défaut `http://127.0.0.1:5500`), puis nettoyer la config :
   ```bash
   php artisan config:clear
   ```
9. Démarrer le serveur Laravel :
   ```bash
   php artisan serve
   ```
   L'API est disponible sur `http://127.0.0.1:8000/api/livres`.

## 2. Lancer le frontend

1. Ouvrir le dossier du projet dans VS Code.
2. Faire un clic droit sur `frontend/index.html` > **Open with Live Server**.
3. L'interface s'ouvre sur `http://127.0.0.1:5500/frontend/index.html`.
   *(Si Live Server utilise un autre port ou `localhost`, mettez à jour `allowed_origins` dans `backend/config/cors.php`, puis relancez `php artisan config:clear` et redémarrez `php artisan serve`.)*

## Routes de l'API

- `GET /api/livres` : consulter tous les livres
- `GET /api/livres/{id}` : consulter un livre par son ID
- `POST /api/livres` : ajouter un livre
- `PUT /api/livres/{id}` : modifier complètement un livre
- `PATCH /api/livres/{id}` : modifier partiellement un livre
- `DELETE /api/livres/{id}` : supprimer un livre