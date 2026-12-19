<script setup lang="ts">
/**
 * Illustration animée de la page d'accueil : le symbole d'OpenBastion (bouclier coché,
 * celui de l'Admin UI) entre un opérateur et une cible. Le trafic ne va de l'un à
 * l'autre qu'en traversant le bastion, comme dans le produit. L'animation se joue une
 * fois (dessin du bouclier puis de la coche), puis reste en boucle discrète : flux sur
 * les liaisons et ondes d'audit autour de la tuile. `prefers-reduced-motion` la fige
 * dans son état final (voir custom.css).
 */
const shield = 'M12 3 4.5 6v5.4c0 4.4 3.1 8.2 7.5 9.6 4.4-1.4 7.5-5.2 7.5-9.6V6L12 3Z'
const check = 'm9.4 12.2 1.9 1.9 3.5-3.8'
</script>

<template>
  <figure class="ob-hero-mark" aria-label="Un opérateur atteint une cible uniquement en passant par le bastion OpenBastion, qui vérifie et enregistre la session.">
    <svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="ob-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--ob-hero-glow)" stop-opacity="0.55" />
          <stop offset="100%" stop-color="var(--ob-hero-glow)" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="ob-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="var(--ob-tile-from)" />
          <stop offset="100%" stop-color="var(--ob-tile-to)" />
        </linearGradient>
      </defs>

      <circle class="halo" cx="200" cy="200" r="190" fill="url(#ob-halo)" />
      <circle class="wave" cx="200" cy="200" r="96" />
      <circle class="wave w2" cx="200" cy="200" r="96" />
      <circle class="wave w3" cx="200" cy="200" r="96" />

      <!-- Liaisons : opérateur → bastion → cible. -->
      <path class="link" d="M58 200H124" />
      <path class="link" d="M276 200H342" />
      <path class="flow" d="M58 200H124" />
      <path class="flow f2" d="M276 200H342" />

      <g class="node">
        <circle cx="40" cy="200" r="18" />
        <circle class="node-core" cx="40" cy="200" r="6" />
        <text x="40" y="244" text-anchor="middle">opérateur</text>
      </g>
      <g class="node n2">
        <rect x="342" y="182" width="36" height="36" rx="9" />
        <rect class="node-core" x="354" y="194" width="12" height="12" rx="3" />
        <text x="360" y="244" text-anchor="middle">cible</text>
      </g>

      <g class="tile">
        <rect x="124" y="124" width="152" height="152" rx="25" fill="url(#ob-tile)" />
        <g transform="translate(162 162) scale(3.1667)" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path class="shield" :d="shield" pathLength="1" />
          <path class="check" :d="check" pathLength="1" />
        </g>
      </g>
    </svg>
  </figure>
</template>
