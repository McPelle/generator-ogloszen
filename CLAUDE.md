# Generator ogłoszeń — zasady projektu

## PRIORYTET NADRZĘDNY (zawsze, przy każdej zmianie)
Robimy wszystko, żeby użytkownik, sprzedając swoje rzeczy **zgodnie z regulaminem Vinted**, nigdy więcej nie dostał bana.
Każdą funkcję oceniamy pod tym kątem: czy zmniejsza ryzyko, że prawdziwa prywatna sprzedaż zostanie uznana za komercyjną.

Granica: aplikacja pomaga, żeby uczciwe ogłoszenia wyglądały na to, czym są. Nie ukrywa towaru, nie rozbija hurtu na wiele ogłoszeń, nie pomaga w drugim koncie ani w obchodzeniu blokad. To też chroni konto.

## Stan konta użytkownika (grudzień 2026)
Konto na Vinted ma już 2 ostrzeżenia z czasową blokadą (po ok. 7 dni) za rzekomą sprzedaż komercyjną. Trzecie może oznaczać ban na stałe. Każda funkcja ma zakładać tryb „Konto na krawędzi” (4.6): najostrzejsze limity, tylko używane rzeczy, resztki z remontu poza Vinted.

## Sposób pracy
- Oszczędnie i szybko: tylu agentów, ilu trzeba, łatki wydawane od razu.
- Wszystko po polsku.
- Opisy w stylu użytkownika: potocznie, na luzie, jak pisane z telefonu.
- Aplikacja: jeden plik index.html + manifest.json + sw.js (PWA, GitHub Pages, gałąź main). Przy każdej łatce podbij wersję w DWÓCH miejscach: APP_VERSION w index.html i "version" w version.json, a w "notes" wpisz po polsku, co nowego. Wtedy telefon pokaże ekran z paskiem pobierania i listę zmian.
