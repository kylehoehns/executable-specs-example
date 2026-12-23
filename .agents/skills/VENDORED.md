# Where these skills come from

All but one are unmodified copies from
[mattpocock/skills](https://github.com/mattpocock/skills) (MIT, see
`LICENSE-mattpocock-skills`), taken from commit
`688f28b1fffc493a91d0d92f4a41ec1a8a853194` on 2026-12-23.

`ship-feature/` belongs to this repo.

They are copied in so a fresh clone works without installing anything. To update,
run this from the repo root with a newer commit, read the diff, and change the
commit above:

```bash
sha=688f28b1fffc493a91d0d92f4a41ec1a8a853194
tmp=$(mktemp -d)
git clone -q https://github.com/mattpocock/skills "$tmp"
git -C "$tmp" checkout -q "$sha"
for skill in engineering/grill-with-docs engineering/domain-modeling \
  engineering/code-review engineering/pr productivity/grilling; do
  rm -rf ".agents/skills/${skill#*/}"
  cp -R "$tmp/skills/$skill" .agents/skills/
done
cp "$tmp/LICENSE" .agents/skills/LICENSE-mattpocock-skills
```
