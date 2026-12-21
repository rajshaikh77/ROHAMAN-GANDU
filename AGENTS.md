# Video production in this workspace

For any short-form animated film, revision or review, start here even if the conversation is new. Follow the user's current brief, format, approved wording, requested exceptions and approval boundaries. Stop at any requested checkpoint. Keep originals intact and use a separate version when revising.

1. Read the [Style Bible](.ref_cache/style_bible.md), especially §6, and the [production standard](production/STANDARDS.md). The Bible owns the look and pacing. The standard owns timing, implementation, sound, testing and export.
2. Use [shot-director](.agents/skills/shot-director/SKILL.md), [threejs-animation](.agents/skills/threejs-animation/SKILL.md) and [webapp-testing](.agents/skills/webapp-testing/SKILL.md) for their respective stages. Study [One Coin — Flow](references/Production-Standards/README.md) for rhythm and camera travel. Use the five studies under `.ref_cache` for art direction. Where older examples differ, use the current Bible and standard.
3. Preserve natural narration and use its final clock for everything. Plan a navigable world. Move between clues, carry state across beats and check the first five seconds separately. Require normal-speed motion and sync review alongside frame inspection. Report gaps in coverage.
4. For a new Three.js project, use `python production/new_video.py NEW_FOLDER` from this root. Follow the template's BUILD.md. Each film must contain its own runtime, sources, timing data, assets, lockfile and tools. Never link to another film, its installed packages, a previous conversation or an external workspace. Keep production dependencies inside the new folder.

Keep this file, `CLAUDE.md`, `.agents/`, `.ref_cache/`, `production/` and `references/` together. Individual film directories are disposable. Only add a new benchmark after explicit creative acceptance. See the reference index for the archive procedure.
