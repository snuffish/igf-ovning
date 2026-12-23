# Öva IGF med subspindel

Ett övningsprogram på svenska för att programmera en CNC-svarv med subspindel. Du bygger ett program från grunden i sju steg och ser en ritad svarv köra det. Körningen stannar vid fel, till exempel om avsticket går före subspindelns grepp.

Du kan också styra samma program från en ritad maskinpanel som liknar OSP-P300L. Menytexterna är till stor del gissade och knapparnas förklaringar är inte kontrollerade mot tillverkarens manual.

**Öppna appen:** https://snuffish.github.io/igf-ovning/

Bara för övning. NC-programmet är förenklat och får inte köras i en maskin. Skärdata är exempelvärden. Projektet är fristående och inte gjort av Okuma.

## Installera

- Chrome, Edge eller Brave: tryck på **Installera som app** på startsidan, eller på installationsikonen i adressfältet.
- Safari på Mac: **Arkiv** och sedan **Lägg till i Dock**.
- iPhone och iPad: **Dela** och sedan **Lägg till på hemskärmen**.

Efter första besöket fungerar appen även utan nät. Dina program sparas bara i webbläsaren på din egen enhet.

## Ändra och publicera

Hela programmet ligger i `index.html` och behöver inget byggsteg. Grenen `gh-pages` är den som visas på nätet.

Starta en lokal server och öppna http://localhost:8123:

```bash
python3 -m http.server 8123
```

Skicka upp en ny version:

```bash
git push origin main main:gh-pages
```
