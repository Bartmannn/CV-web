# CV-web

Lekka strona Bartosza Bohdziewicza, otwierana głównie z kodu QR na wizytówkach.

Strona główna to propozycja masażu dłoni dla znajomych (cena do ustalenia). Pod tym samym adresem wcześniej działało CV. Wizytówki z tym kodem QR są nadal w obiegu, więc **ścieżka strony głównej (`index.html` w katalogu głównym) nie może się zmienić**.

## Struktura

- `index.html`, `style.css`, `script.js` — strona główna z masażem (tylko po polsku; skrypt obsługuje wyłącznie kopiowanie telefonu i e-maila);
- `cv/` — dawne, dwujęzyczne CV (PL/EN), zachowane bez zmian treści. Nie ma do niego linku ze strony głównej. Działa pod adresem `…/CV-web/cv/`;
- tag Git `cv-2026` — wersja repozytorium sprzed zamiany strony głównej.

Strona nie korzysta z frameworków, zależności, zewnętrznych fontów, analityki, cookies ani formularza kontaktowego.

## Adresy

- strona główna: https://bartmannn.github.io/CV-web/
- CV: https://bartmannn.github.io/CV-web/cv/

## Uruchomienie lokalne

```powershell
python -m http.server 8000
```

Następnie otwórz `http://localhost:8000/` w przeglądarce.

## Publikacja

GitHub Pages publikuje gałąź `main` z katalogu głównego. Każde wypchnięcie na `main` trafia na stronę po około minucie.

## Prywatność i indeksowanie

Obie strony mają meta tagi `noindex`, aby nie pojawiały się w wynikach wyszukiwania. Nie jest to mechanizm kontroli dostępu: GitHub Pages pozostaje publiczne dla osób znających adres. Nie dodawaj `robots.txt` z `Disallow: /`, ponieważ wyszukiwarka musi pobrać stronę, aby odczytać `noindex`.

`CV-web-info.txt` i `PLAN_WDROZENIA.md` są lokalnymi materiałami roboczymi i nie mogą trafić do publicznego repozytorium.
