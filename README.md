# Mani in pasta

Gioco 3D nel browser per bambini: si preparano pizze e pani, si cuociono nel forno a legna e si servono a ospiti con gusti diversi.

**Gioca:** https://schengatto.github.io/mani-in-pasta/

Si gioca in sei passi:

1. **Impasto**: si lavora la palla, poi si usano farina, mani, mattarello, stampi e lama presi dal tavolo
2. **Salse**: ogni salsa ha il suo contenitore
3. **Sopra**: verdure, carne e pesce, formaggi, semi e dolci
4. **Forno**: si guarda la cottura e si decide quando sfornare
5. **Finitura**: gli ingredienti da mettere a crudo
6. **Servi**: sei animali assaggiano e rispondono con i cuoricini

Le creazioni messe in vetrina restano salvate solo nel browser di chi gioca.

## Sviluppo

Non serve compilare: basta servire la cartella, per esempio con `npx serve` o `python3 -m http.server`.

- `js/toppings.js`: ingredienti, salse e farine
- `js/dough.js`: impasto, forme e shader di cottura
- `js/kitchen.js`: scena, luci, forno e inquadrature
- `js/tools.js`: utensili, contenitori e mani
- `js/guests.js`: ospiti e giudizi
- `js/game.js`: passi, comandi e interfaccia

## Librerie

[three.js](https://threejs.org) r160, licenza MIT (vedi `lib/three-LICENSE.txt`). Carattere [Grandstander](https://fonts.google.com/specimen/Grandstander) da Google Fonts.

## Autore

Creato da [Enrico Schintu](https://enricoschintu.com).
