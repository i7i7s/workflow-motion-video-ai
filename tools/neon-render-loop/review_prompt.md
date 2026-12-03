You are reviewing a rendered animation against keys.json.
For every beat, report:
- timestamp as MM:SS
- beat id
- frames early or late vs the keys (e.g. "lands 4f late" or "on time")
- easing: does the visual curve match the key's ease?
- verdict: ok / fix

Explicitly check for:
- spring overshoot or wobble
- jitter or parallel-render flicker
- clipped or overlapping text
- sudden pops with no easing
- missing squash on contact frames
- black frames or fade-from-black on frame 0

End with exactly one final line:
SHIP
if every beat is ok, otherwise:
FIX <comma-separated beat ids>
