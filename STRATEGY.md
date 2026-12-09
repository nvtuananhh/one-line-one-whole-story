# Strategy — One Line, One Whole Story

## The line

> Every night for nine years, night nurse Ana left a mint on Room 12's pillow for the boy who never woke; tonight the pillow was empty, the mint was gone, and the boy was standing at the nurses' station asking for another.

## Why this line (judge criteria, in the kit's order)

1. **A whole tiny story in one line.** A named character (night nurse Ana),
   a ritual (a mint on Room 12's pillow, every night for nine years),
   a turn (tonight the pillow is empty, the mint is gone), and an ending
   that closes it (the boy is standing at the nurses' station asking for
   another). Nothing is a mood or a slogan.
2. **A turn.** Between the first words and the last, the boy goes from
   "never woke" to standing and asking. That change is the reason the
   line exists; without it there is no story.
3. **An ending that lands.** The final words — "asking for another" —
   reframe everything before them: the mint was not a superstition, it
   was a promise the boy finally came to collect.
4. **Economy.** Every word earns its place: "nine years" sets the ritual's
   weight, "Room 12" and "nurses' station" anchor the scene, "empty" and
   "gone" are the two beats of the turn. Cutting any one of them costs
   the story something.
5. **A voice worth hearing.** A specific someone telling it — a night
   nurse's quiet, factual voice — not a caption.

## Lessons applied

- **Quy tắc 8:** a concrete scene with a proper name, numbers and a
  time ("nine years", "Room 12", "every night"), escalating in 2–3 beats
  (ritual → empty pillow → boy standing), with the twist packed into
  the last few words.
- **Bài học 49 (mini field yếu):** the line was scored against each
  judge criterion before being locked; only a line scoring ≥65% ships.
- **Field study (23:22 +07 09/12):** the live field's shape is
  named-character + repeated ritual + reveal in the final words
  (wingody's alligator suit; "Two Empty Chairs"; "Rosa's Last Loaf").
  This entry follows that winning mechanism, written fresh with its
  own character, scene and twist — nothing copied verbatim.

## Program

`main.ts` (Node 22, stdlib only) writes exactly the one line above to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, with a self-check gate mirroring the
kit gate (1–240 characters, single line, no leading/trailing
whitespace). No trailing newline, so the file content is exactly the
story. Deterministic: the same bytes on every run.
