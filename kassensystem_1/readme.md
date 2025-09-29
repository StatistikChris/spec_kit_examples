# Bar Kassensystem

Ein vollumfängliches Kassensystem für Bars und Restaurants mit moderner Web-Technologie.

## Features

### 🏪 Kassensystem (POS)
- **Intuitive Benutzeroberfläche** mit Touch-optimierten Buttons
- **Kategorien-Navigation** für schnelle Produktauswahl
- **Bestellverwaltung** mit Mengenänderung und Artikelentfernung
- **Tisch- und Partienverwaltung** für mehrere Gästegruppen pro Tisch
- **Steuerberechnung** (standardmäßig 19% MwSt)
- **Mehrere Zahlungsmethoden**: Bargeld, Karte, Gemischt

### 🪑 Tischverwaltung
- **Flexible Tischkonfiguration** mit beliebiger Anzahl Sitzplätzen
- **Mehrere Parteien pro Tisch** möglich
- **Status-Übersicht** (Frei/Besetzt) mit visueller Kennzeichnung
- **Direkte Bestellfunktion** vom Tisch aus

### 🍺 Artikelverwaltung
- **Kategorien erstellen und verwalten** mit Farbkodierung
- **Artikel hinzufügen** mit Name, Preis, Kategorie und Beschreibung
- **Bearbeiten und Löschen** von Artikeln und Kategorien
- **Vordefinierte Kategorien**: Bier, Cocktails, Wein, Spirituosen, Alkoholfrei, Snacks

### 📊 Berichte & Statistiken
- **Tagesumsatz** in Echtzeit
- **Anzahl Bestellungen** heute
- **Meistverkaufte Artikel** Ranking
- **Umsatz nach Tischen** Aufschlüsselung

### ⚙️ Einstellungen
- **Steuersatz konfigurierbar**
- **Ton ein/ausschalten**
- **Responsive Design** für verschiedene Bildschirmgrößen

## Technische Details

### Aufbau
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Design**: Modern, responsive mit CSS Grid und Flexbox
- **Icons**: Font Awesome 6.0
- **Offline-Funktionalität**: Service Worker für Caching

### Dateien
- `index.html` - Hauptseite mit kompletter UI
- `styles.css` - Modernes CSS mit Animationen und responsivem Design
- `script.js` - Vollständige Geschäftslogik und UI-Steuerung
- `sw.js` - Service Worker für Offline-Funktionalität

### Vorinstallierte Daten
Das System kommt mit Beispieldaten:
- **4 Tische** (verschiedene Größen, Tisch 4 mit 2 Parteien)
- **7 Kategorien** mit Farbkodierung
- **20 Artikel** aus verschiedenen Kategorien mit realistischen Preisen

## Installation & Start

1. Alle Dateien in einem Verzeichnis platzieren
2. `index.html` in einem Webbrowser öffnen
3. Für lokalen Server (empfohlen):
   ```bash
   # Mit Python
   python -m http.server 8000
   
   # Mit Node.js (http-server)
   npx http-server
   ```

## Verwendung

### Erste Schritte
1. **Artikel auswählen**: Kategorie wählen, dann Artikel anklicken
2. **Tisch zuweisen**: Tisch und Partie aus Dropdown auswählen
3. **Bestellung bearbeiten**: Mengen ändern oder Artikel entfernen
4. **Bezahlung**: Zahlungsmethode wählen und abschließen

### Konfiguration
- **Artikel hinzufügen**: Artikelverwaltung → "Artikel hinzufügen"
- **Tische erstellen**: Tischverwaltung → "Tisch hinzufügen"
- **Kategorien**: Artikelverwaltung → "Kategorie hinzufügen"

### Keyboard Shortcuts
- `Esc` - Aktives Modal schließen
- `Ctrl/Cmd + 1-4` - Navigation zwischen Hauptbereichen

## Browser-Kompatibilität
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Responsive Design
Optimiert für:
- Desktop (1400px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## Zukünftige Erweiterungen
- Datenbankanbindung (lokale oder Cloud)
- Benutzerrollen und -verwaltung
- Erweiterte Berichte mit Zeitraumauswahl
- Bondrucker-Integration
- Inventarverwaltung
- Kundenverwaltung und Treueprogramm