---
videomd: 1
part: timeline
shots: 14
tokens: 908
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-1.9 | camera smooth move | made~ 3D render 33% · runner-up live action 26% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#02 1.9-2.5 | camera smooth move | transition dissolve 0.2s | made~ 3D render 44% · runner-up live action 18% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#03 2.5-4.6 | camera smooth move | made~ live action 33% · runner-up AI-generated video 31% | material~ the user's real material (whether it is … | remake reshoot · S1 | flag low confidence,to confirm
#04 4.6-5.0 | camera smooth move | overlay graphic | made~ live action 40% · runner-up AI-generated video 37% | material~ the user's real material (whether it is … | remake reshoot · S2 | flag low confidence,to confirm
#05 5.0-10.5 | camera smooth move | made~ live action 42% · runner-up AI-generated video 39% | material~ the user's real material (whether it is … | remake reshoot · S2 | flag low confidence,to confirm
#06 10.5-13.9 | camera smooth move | made~ live action 34% · runner-up AI-generated video 32% | material~ the user's real material (whether it is … | remake reshoot · S3 | flag low confidence,to confirm
#07 13.9-16.5 | camera smooth move | transition dissolve 0.2s | made~ live action 36% · runner-up AI-generated video 34% | material~ the user's real material (whether it is … | remake reshoot · S2 | flag low confidence,to confirm
#08 16.5-18.9 | camera smooth move | transition zoom 2.9s | made~ live action 40% · runner-up AI-generated video 37% | material~ the user's real material (whether it is … | remake reshoot · S2 | flag low confidence,to confirm
#09 18.9-24.1 | camera smooth move | transition dissolve | made~ live action 30% · runner-up AI-generated video 28% | material~ the user's real material (whether it is … | remake reshoot · S2 | flag low confidence,to confirm
#10 24.1-27.0 | camera smooth move | transition dissolve 0.2s | made~ 3D render 29% · runner-up live action 28% | material~ rendered by the creator | remake AI generation / 3D render · G2 | flag low confidence
#11 27.0-37.2 | camera smooth move | made~ live action 28% · runner-up 3D render 28% | material~ the user's real material (whether it is … | remake reshoot · S3 | flag low confidence,to confirm
#12 37.2-40.8 | camera smooth move | transition dissolve 0.2s | made~ live action 31% · runner-up AI-generated video 29% | material~ the user's real material (whether it is … | remake reshoot · S3 | flag low confidence,to confirm
#13 40.8-43.6 | camera smooth move | transition dissolve 0.1s | made~ 3D render 39% · runner-up live action 21% | material~ rendered by the creator | remake AI generation / 3D render · G3 | flag low confidence
#14 43.6-45.0 | camera smooth move | transition dissolve 0.2s | overlay graphic | made~ 3D render 34% · runner-up live action 25% | material~ rendered by the creator | remake AI generation / 3D render · G3 | flag low confidence
```
