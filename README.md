# M&M Storingsdienst

App voor storingsmonteurs van M&M Glasvezeltechniek: dienst starten, storingen afmelden met omschrijving en max. 3 foto's, en de wekelijkse productiestaat exporteren naar Excel, PDF of Word om op te slaan of te mailen naar productie@mmglasvezeltechniek.nl.

## Android-app (.apk)
Elke push naar `main` bouwt automatisch een nieuwe APK (GitHub Actions, workflow "Android APK").
Downloadlink van de nieuwste versie:
https://github.com/iccgrond-eng/mm-storingsdienst/releases/download/android-latest/MM-Storingsdienst.apk

Installeren: open de link op de telefoon, download het bestand en tik erop. Sta "Onbekende apps installeren" toe voor de browser of de Bestanden-app. Een nieuwe versie installeer je op dezelfde manier over de oude heen; gegevens blijven bewaard.

De APK wordt ondertekend met een sleutel die als GitHub-secret is opgeslagen (`ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`, alias `mmstoring`). Deze sleutel moet altijd dezelfde blijven, anders kunnen updates niet over de oude app heen worden geïnstalleerd. Bewaar een reservekopie op een veilige plek.

## Web-app (iPhone en Android)
De map wordt ook via GitHub Pages geserveerd: https://iccgrond-eng.github.io/mm-storingsdienst/
Openen in Safari (iPhone) of Chrome (Android) en "Zet op beginscherm" kiezen.

_Laatste build gestart op 15-12-2026._
