/**
 * Ancre d'un titre, calculée comme GitHub (règle de github-slugger).
 *
 * Les pages de `docs/` sont écrites dans le dépôt amont et lues d'abord sur
 * GitHub : leurs liens `#ancre` suivent la règle de GitHub. VitePress en a une
 * autre (accents retirés, tirets fusionnés, `_` devant un chiffre initial), qui
 * casserait ces liens sur le site. `config.mts` passe donc cette fonction à
 * `markdown.anchor.slugify`, et `scripts/check-docs-links.mjs` l'utilise pour
 * calculer les ancres qu'il vérifie : le site et le contrôle suivent la même règle.
 *
 * Règle : minuscules ; retrait de tout caractère qui n'est ni lettre, ni marque,
 * ni chiffre, ni ponctuation de liaison (`_`), ni espace, ni trait d'union ;
 * chaque espace devient un trait d'union (deux espaces donnent deux tirets).
 * Les doublons d'une même page reçoivent `-1`, `-2`… (fait par markdown-it-anchor
 * côté site, par le contrôle de liens côté vérification).
 *
 * @param {string} text texte du titre, sans syntaxe Markdown
 * @returns {string}
 */
export function githubSlug(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '')
    .replace(/ /g, '-')
}
