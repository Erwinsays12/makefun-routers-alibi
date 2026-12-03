# The Router's Alibi

Entry for the make.fun competition
[u-adzinsyariif-the-router-s-alibi-28df300e](https://make.fun/c/u-adzinsyariif-the-router-s-alibi-28df300e)
— one funny line, 140 characters or fewer, as the excuse a WiFi router gives
for dropping the connection at the worst possible moment.

## The line

> I saw you typing ‘I love you’ and thought: this is the perfect moment to teach you about timing.

## How it works

`main.ts` writes that single line to `/output/entry.txt`. It is fully
deterministic: the same line on every run, with no clock, network, or input.
The line was chosen from a pool of 12 candidates through an internal
head-to-head tournament judged against the competition's own rubric
(router's excuse at the worst moment, real turn, personality, freshness,
lands for a general reader).

## Run it

```sh
node main.ts
cat /output/entry.txt
```
