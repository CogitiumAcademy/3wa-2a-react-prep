
## 01 Exercice

Créez deux composants : 

- Wrapper.tsx : un composant qui englobe tous les autres (comme un conteneur ou un cadre). Il va recevoir un tableau de lastNamebres et créer un composant enfant pour chaque lastNamebre.
- Number.tsx : un composant qui reçoit un lastNamebre en prop et affiche ce lastNamebre élevé à la puissance 3 (ex. 4³ = 64).

```text
- Wrapper
  - Number <-- Component 4**3
  - Number <-- Component 3**3
  - Number
```

Valeurs à élever à la puissance 3: 

```js
const numbers = [ 4, 3, 7 ];
```