# SHOP.CO

Proiect desktop pentru macheta Figma de 1440 px. Containerul are 1240 px.

## Pornire în WebStorm

Deschide folderul shop-co-modules, apoi rulează în terminal cu Node.js 20.19+ sau 22.12+.

```bash
npm ci
npm run dev
```

Deschide adresa indicată de Vite. Paginile sunt /index.html, /category.html, /product.html și /cart.html. Fișierele HTML folosesc partiale Handlebars, deci paginile se deschid prin Vite.

## Structură

- Fișierele index.html, category.html, product.html și cart.html din rădăcină includ secțiuni prin Handlebars. Antetul include meniul din modules/main-menu/main-menu.html.
- În modules/category/category.html găsești cele 12 produse, fiecare cu propria imagine, denumire, evaluare, preț și buton.
- Cardurile din modules/new/new.html, modules/selling/selling.html și modules/related/related.html sunt scrise separat. Dacă modifici un produs, actualizează toate aparițiile lui, inclusiv datele butonului Add to Cart.
- În modules/cart/cart.html găsești structura unui rând din coș. JavaScript îl copiază pentru fiecare produs ales.
- src/scss/style.scss importă stilurile comune și stilurile modulelor.
- src/js/main.js conectează fișierele JavaScript la pagini.
- modules/product/product.js modifică numărul de bucăți de pe pagina produsului.
- modules/product-card/product-card.js citește datele butonului Add to Cart și adaugă produsul în coș.
- modules/cart/storage.js citește și salvează produsele în localStorage.
- modules/cart/cart.js afișează produsele, gestionează butoanele și calculează totalul.
- public/images conține imaginile și iconițele din Figma.
- Fontul de text este Satoshi. Pentru titluri se încarcă Unbounded dacă Integral CF nu este instalat local.

## Coș

Pe cardurile produselor, butonul Add to Cart apare la trecerea cu mouse-ul sau la focalizarea cu tastatura. În Shop, imaginea One Life Graphic T-shirt deschide pagina produsului. Poți modifica numărul de bucăți înainte de adăugare.

Coșul pornește cu cele trei produse din Figma. Reducerea este de 20%, iar livrarea costă 15 $ pentru un coș cu produse. Modificările se păstrează în localStorage sub cheia shop-co-cart. Ștergerea cheii și reîncărcarea paginii restabilesc exemplul inițial.

Culorile și mărimile sunt prestabilite. Căutarea, contul, recenziile, paginarea, abonarea, codul promoțional și checkout-ul sunt doar vizuale. Pagina /filters.html prezintă vizual filtrele desktop. Se deschide din catalog prin Filters.

## Verificare

```bash
npm run build
npm run preview
```
