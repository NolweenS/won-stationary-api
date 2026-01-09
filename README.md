# won-stationary-api

Een Node.js/Express API voor een stationary webshop met MongoDB.

## Installatie en Setup
1. Kloon deze repository naar je lokale machine.
2. Voer `npm install` uit om alle benodigde pakketten (zoals express, mongoose, jsonwebtoken en bcryptjs) te installeren.
3. Maak een `.env` bestand aan in de root-map en voeg de variabelen toe zoals beschreven in `.env.example`.
4. Start de server met `npm run dev` (voor nodemon) of `npm start`.

## Functionaliteiten
- **4 CRUD Interfaces**: Ondersteuning voor Producten, Categorieën, Gebruikers en Bestellingen.
- **Zoeken & Filteren**: Producten kunnen worden gezocht op naam en gefilterd op categorie.
- **Sorteren (Extra Feature)**: Gebruikers en producten kunnen gesorteerd worden via de URL (bijv. `?sort=price` of `?sort=-createdAt`).
- **Authenticatie (Extra Feature)**: Inlogsysteem met JWT (JSON Web Tokens) via het `/api/users/login` endpoint.
- **Documentatie**: Een HTML-documentatiepagina op de root-route (`/`) met duidelijke voorbeelden van JSON-requests.

## Bronvermelding
- **W3Schools**: Gebruikt voor de basisprincipes van REST API-opbouw in Node.js https://www.w3schools.com/nodejs/nodejs_rest_api.asp.
- **Express & Mongoose Documentatie**: Geraadpleegd voor routing en database-schema's.
- **Gemini (AI-assistent)**: Gebruikt voor het debuggen van foutmeldingen, het optimaliseren van de controllers en het implementeren van de extra features.

## Bewijsvoering AI-gebruik
![Screenshot 1](screenshots/screenshot1.png)
![Screenshot 2](screenshots/screenshot2.png)

## Status Codes
- `200`: Succesvol uitgevoerd.
- `201`: Succesvol aangemaakt.
- `400`: Foutieve aanvraag (validatie fout).
- `401`: Niet geautoriseerd (bijv. foutief wachtwoord).
- `404`: Bron niet gevonden.
- `500`: Interne fout.