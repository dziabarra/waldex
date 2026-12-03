# Cotygodniowy wpis SEO

Rutyna w harmonogramie apki Claude (zadanie `strefaexpo-seo-tydzien`, poniedziałek rano) pisze jeden wpis
tygodniowo. **Nic nie trafia na strefaexpo.pl bez OK Jana.** Szkic leży na gałęzi `seo/<slug>`,
Cloudflare buduje z niej podgląd, Jan dostaje link.

## Kroki rutyny

1. `git fetch` i osobny worktree od `origin/main` (w folderze Waldex mogą leżeć niezacommitowane zmiany innych
   sesji, nie pracuj na nich i niczego tam nie przełączaj). Gdy w [seo-kolejka.md](seo-kolejka.md) jest wiersz `[~]`
   albo na originie istnieje gałąź `seo/*` (poza `seo/test-*`), poprzedni szkic czeka na decyzję: wyślij Janowi
   przypomnienie z linkiem do podglądu i zakończ. Najwyżej jeden szkic naraz.
2. Weź pierwszy wiersz `[ ]` z kolejki. Waldka o nic nie pytamy (decyzja Jana 3.12.2026): gdy temat dotyka tego,
   jak pracuje firma, pisz go ogólnie, bez zdań o Strefie Expo poza potwierdzonymi faktami z zasad niżej.
3. Sprawdź frazy w DataForSEO (`/v3/keywords_data/google_ads/search_volume/live`, location_code 2616, pl,
   wszystkie frazy w jednym zapytaniu) i top 10 Google (`/v3/serp/google/organic/live/advanced`). Zanotuj, co
   rankuje i czego tamtym stronom brakuje.
4. Zbierz fakty wyłącznie ze źródeł pierwotnych: regulaminy i strony obiektów, strony organizatorów targów,
   oficjalne strony programów. Każda data, liczba i zasada ma źródło. Fakty o obiektach są już w
   `src/data/miasta/*.ts`, korzystaj z nich.
5. Napisz wpis PL i EN: `src/content/blog/pl/<slug>.mdx` i `src/content/blog/en/<en-slug>.mdx`, ten sam
   `canonicalSlug`, schemat jak w `src/content.config.ts` (title 8-100 znaków, description 50-180). Na końcu
   sekcja „Źródła” / „Sources” z linkami i datą sprawdzenia. Linkuj wewnętrznie do stron miast, `/uslugi`,
   `/realizacje` i powiązanych wpisów przez zwykłe ścieżki (EN z `/en/...` według `src/i18n/routes.ts`).
6. W kolejce zmień wiersz na `[~]` z datą i nazwą gałęzi.
7. `npm run check` i `npm run build` muszą przejść. Potem gałąź `seo/<slug>`, commit (z linią
   `Co-Authored-By`), `git push -u origin seo/<slug>`. Nie wypychaj na `main`.
8. Podgląd: `https://<gałąź ze / zamienionym na ->-waldex.jtrzupek.workers.dev`, np. gałąź `seo/stoisko-wyspowe` to
   `https://seo-stoisko-wyspowe-waldex.jtrzupek.workers.dev/blog/stoisko-wyspowe` (sprawdzone 2.12.2026, build trwa
   ok. 3 minut). Poczekaj, aż strona wpisu odpowie 200 (do 10 minut), i wyślij Janowi wiadomość (kanał w prompcie zadania).

## Zasady treści

- Po polsku prosto, jak człowiek do człowieka. Bez korpo-słów („kluczowy”, „dedykowany”, „w pełni”,
  „kompleksowy”), bez trójek, bez nadętych wstępów i podsumowań.
- **Żadnych myślników em (—) ani półpauz (–)**, także w EN i w zakresach liczb (pisz `8-15 tys. zł`).
  Przed commitem: `grep -n "—\|–"` na nowych plikach musi zwrócić zero.
- **O Strefie Expo tylko to, co jest potwierdzone:** realizacje z `src/content/realizacje/` (klient, targi,
  metraż, miasto) i ceny z tabeli we wpisie `ile-kosztuje-stoisko-targowe`. Nie pisz o własnej hali, montażu
  24/7, magazynie, transporcie, latach doświadczenia ani o miastach, w których nie ma realizacji, dopóki Waldek
  tego nie potwierdzi (lista spraw do potwierdzenia: TODO.md, sekcja nowej strony).
- Żadnych zmyślonych cytatów, statystyk branżowych bez źródła ani opinii klientów.
- Jeden temat, jedna fraza główna w tytule, H1 i pierwszym akapicie; 800-1500 słów; FAQ tylko z pytań, które
  realnie padają (People Also Ask w SERP).

## Wiadomość do Jana

Wysyłka tylko skryptem: zapisz treść do pliku tymczasowego w UTF-8 i uruchom
`python -I C:\Users\jtrzu\bin\slack-self.py <plik>`. Wiadomość poszła tylko wtedy, gdy skrypt wypisze
`ok <ts>` i skończy kodem 0; skrypt sam sprawdza, że jest w historii kanału. Każdy inny wynik zgłoś w
podsumowaniu sesji jako błąd i nie pisz, że powiadomienie wysłano (2.12.2026 rutyna tak napisała, a w Slacku
nic nie było).

Krótko, bez powitania: tytuł wpisu, fraza i wolumen, link do podglądu wpisu PL i EN, lista twierdzeń do
sprawdzenia (wszystko, co dotyczy firmy, cen i dat). Bez pytań do Waldka. Na końcu: „OK = napisz
w sesji Claude w Waldex: publikuj seo/<slug>”.

## Publikacja po OK Jana (robi sesja, w której Jan to napisze)

1. `git fetch`, `git checkout main`, `git pull`, `git merge --no-ff origin/seo/<slug>`.
2. W kolejce `[~]` na `[x]` z datą publikacji. `npm run build` musi przejść.
3. `git push origin main`, `git push origin --delete seo/<slug>`.
4. Po ok. 2 minutach sprawdź, że strona wpisu na strefaexpo.pl odpowiada 200.

Poprawki Jana przed publikacją nanosi się na tej samej gałęzi i wypycha ją ponownie (podgląd się odświeży).
Odrzucony temat: `[-]` z powodem, gałąź usunąć.
