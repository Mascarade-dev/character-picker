import type { PageServerLoad } from './$types.js';
export const load: PageServerLoad = async () => {

  const scores = await fetch('https://db.artorias.fr/list').then(
    d => d.json() as Promise<Score[]>
  )

  const personnages = [...new Set(scores.map(d => d.character))].sort();

  return {
    scores,
    personnages
  }
}
