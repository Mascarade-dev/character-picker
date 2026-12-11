<script lang="ts">
	import type { Score } from '#lib';
	import Svelecte from 'svelecte';

	let value = $state<string[]>();
	let guildSelected = $state(1);
	const { data } = $props();

	type ScoreByCharacterByGuild = [string, [number, Score[]][]][];
	const scoresToDisplay = $derived.by<ScoreByCharacterByGuild>(() => {
		if (!value || value.length === 0) return [];

		const result: ScoreByCharacterByGuild = [];

		for (const character of value) {
			const scoresGrouped: [number, Score[]][] = [];
			for (const guild of [1, 2, 3]) {
				const scores = data.scores.filter((s) => s.character === character && s.guild === guild);
				if (scores.length === 0) continue;
				const scoresSorted = scores.toSorted((a, b) => b.score - a.score);
				scoresGrouped.push([guild, scoresSorted.slice(0, 3)]);
			}
			result.push([character, scoresGrouped]);
		}

		return result;
	});
</script>

<div class="flex min-h-screen mt-10 justify-center">
	<div class="w-1/2 flex flex-col gap-5">
		<div class="shrink-0">
			<Svelecte options={data.personnages} bind:value multiple />
		</div>
		{#each scoresToDisplay as score}
			<div class="bg-base-100 rounded-lg shadow-md p-4 w-full">
				<h1>{score[0]}</h1>
				{#each score[1] as scoreGuild}
					<div class="p-4">
						Guilde {scoreGuild[0]}
						{#each scoreGuild[1] as score}
							<div class="p-4">
								{score.player} : {score.score}
							</div>
						{/each}
					</div>
				{/each}
			</div>
		{/each}
	</div>
</div>
