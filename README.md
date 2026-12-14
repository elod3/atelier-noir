https://elod3.github.io/atelier-noir/

# Atelier — varianta „noir”

Site de prezentare pentru un atelier de tâmplărie (mobilă la comandă, bucătării, amenajări
complete). A doua din două direcții de design făcute pe același conținut; prima e
[atelier-catalog](https://github.com/elod3/atelier-catalog).

**Direcția:** galerie în lumină joasă. Fundal aproape negru, fotografia e singura sursă de
lumină, text puțin, scris cu Archivo lărgit la 118–122 % și Spectral. Accent de alamă, folosit
rar. Două lucruri se mișcă, și amândouă au motiv: lumina care mătură fibra fiecărei lucrări pe
măsură ce trece prin ecran, și cursorul care luminează peretele din deschidere ca o lampă
într-o hală întunecată. Ambele se opresc la `prefers-reduced-motion`.

Română și engleză, din bara de sus (se ține minte alegerea). Fără framework, fără build.

## Ce se înlocuiește înainte de lansare

| Ce | Unde |
|---|---|
| Numele atelierului (acum „Ciuciko”) | `<title>`, bara de sus, `h1`, footer |
| Telefon, e-mail, adresă | secțiunea `#contact` |
| Cele 5 lucrări (titlu, loc, an, o linie de material) | `<article class="piece">` |
| Fotografiile | `img/` — vezi mai jos |

**Fotografiile de acum sunt stock.** Se înlocuiesc cu pozele atelierului:

```
hero-900/1800.webp     deschiderea, pe tot ecranul
01…05-700/1400.webp    câte o poză per lucrare
shop-900/1600.webp     atelierul
m1…m6.webp             eșantioane de lemn, 560×374
og.jpg                 1200×630
```

Pentru varianta asta contează ca pozele să fie făcute în lumină laterală, nu cu blitz: tot
designul se sprijină pe umbră. Dacă atelierul are doar poze luminoase, varianta „catalog” e
alegerea mai sigură.

## Credite

- Fonturi găzduite local: Archivo, Spectral (SIL Open Font License), subset latin-ext.
- Eșantioanele de lemn: [ambientCG](https://ambientcg.com), CC0.
- Fotografii: [Pexels](https://www.pexels.com), licență Pexels, temporare.
