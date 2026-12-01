
## 08 Exercice form calcul des multiples d'un lastNamebre entier


1. Créez un form permettant de calculer les multiples d'un nombre entier, vous afficherez tous ses multiples inférieurs ou égaux à 100.

Créez un champ de sélection permettant de choisir un nombre parmi une liste de valeurs. Pensez à faire une boucle.

```js
<select value={base} onChange={(e) => setBase(e.target.value) }>
  <option value="2">2</option>
  <option value="3">3</option>
  <option value="7">7</option>
  <option value="0">Aucune</option>
</select>
```

Vous afficherez le résultat sous le form dans une liste ul/li.

Pensez à gérer les erreurs dans ce form.

