# Stoicka praktyka — PWA 1.0

Aplikacja po polsku, bez logowania, zewnętrznych bibliotek, reklam, analityki i serwera danych. Dziennik, lista, historia i ulubione są zapisywane lokalnie (localStorage). Zwykły hosting statyczny udostępnia tylko pliki aplikacji.

## 1. Test na Macu lub komputerze

Rozpakuj ZIP. Otwórz index.html w aktualnej przeglądarce (Safari, Chrome, Edge). Można przetestować funkcje bez internetu. Zależnie od przeglądarki zapis przy protokole file: może być ograniczony. Na iPhonie podgląd pliku HTML w aplikacji Pliki nie musi uruchamiać JavaScript — nie jest to właściwy test instalacji PWA.

Pełny lokalny test PWA: w Terminalu przejdź do rozpakowanego folderu i wykonaj:
    python3 -m http.server 8000
Następnie otwórz http://localhost:8000 w przeglądarce tego komputera. To działa bez hostingu. Nie używaj adresu HTTP komputera w sieci lokalnej jako zamiennika HTTPS na iPhonie: service worker wymaga bezpiecznego kontekstu.

## 2. Udostępnienie przez GitHub Pages

1. Zaloguj się do GitHub i utwórz nowe publiczne repozytorium, np. stoicka-praktyka.
2. Wgraj wszystkie pliki z ZIP (nie sam ZIP) do głównego katalogu repozytorium, wraz z ikonami i manifestem. Plik .nojekyll jest opcjonalny.
3. W Settings → Pages wybierz Deploy from a branch, branch main, folder / (root), Save.
4. Poczekaj na adres HTTPS podany przez GitHub Pages. Zwykle wygląda jak https://TWOJA-NAZWA.github.io/stoicka-praktyka/ .
5. Otwórz adres i sprawdź, czy aplikacja się ładuje. Pliki źródłowe będą publiczne, prywatne wpisy nie są publikowane.

## 3. Instalacja na iPhonie

1. Otwórz adres HTTPS w Safari.
2. Wybierz Udostępnij → Dodaj do ekranu początkowego. Jeśli widzisz przełącznik otwarcia jako aplikacja internetowa, włącz go.
3. Uruchom ikonę Stoicyzm przy włączonym internecie i sprawdź w Ustawieniach aplikacji, czy tryb offline jest gotowy.
4. Włącz tryb samolotowy; zamknij aplikację i ponownie uruchom ją z ikony. Sprawdź odhaczanie, zapis dziennika i ponowne otwarcie.

## 4. Dane i codzienna praktyka

- Checklista ma 15 domyślnych pytań. Edycja zmienia listę na bieżący i kolejne dni, zachowując wcześniejsze migawki historii.
- Nowy dzień według lokalnej daty urządzenia rozpoczyna nową listę; nie wymaga działania aplikacji w tle. Gdy aplikacja jest otwarta, reaguje w ciągu sekundy po północy.
- Biblioteka: 25 zasad starożytnych, 40 współczesnych, 49 ćwiczeń, 4 cnoty i 8 punktów esencji. Własne ćwiczenia można dodawać, edytować i usuwać z biblioteki.
- Ustawienia → Eksportuj JSON tworzy kopię całej praktyki. Import po potwierdzeniu zastępuje dane. Kopia nie jest szyfrowana.
- Dane lokalne mogą zniknąć po usunięciu danych strony/aplikacji; regularnie zapisuj kopie. Dane w osobnej instalacji, w innej przeglądarce, na innym urządzeniu albo pod innym adresem nie muszą się automatycznie przenieść.
- Przy aktualizacji plików zmień nazwę CACHE w sw.js, aby nowe zasoby zostały ponownie zapisane.

## 5. Weryfikacja

Kod JavaScript sprawdzony składniowo. Testy automatyczne modelu i zdarzeń w Node potwierdziły: odhaczanie, zapis lokalny (symulowany), edycję i migawki historii, inicjalizację nowego dnia, dziennik, zmianę motywu, bibliotekę i ulubione, własne ćwiczenia i dodawanie ich do checklisty, walidację kopii, cnotę dnia oraz symulację instalacji cache i awaryjnego działania service workera bez sieci. Nie wykonano testu w rzeczywistym Safari/iPhonie; lokalny Chromium nie uruchomił się w środowisku testowym. Wykonaj test z punktu 3 przed korzystaniem na co dzień.
