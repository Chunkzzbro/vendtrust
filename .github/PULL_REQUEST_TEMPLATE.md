cat > .github/PULL_REQUEST_TEMPLATE.md << 'EOF'
## What this PR does
<!-- One sentence describing the change -->

## Screens completed
<!-- List the screen numbers and names from PROGRESS.md -->
- [ ] Screen X — Name

## How to test
1. Run `pnpm dev`
2. Navigate to [URL]
3. Do [action]
4. Expected: [result]

## Design checklist
- [ ] Matches Claude Design handoff (visually verified)
- [ ] All colours use CSS custom properties (no hardcoded hex)
- [ ] JetBrains Mono used for all regulatory identifiers
- [ ] Keyboard navigation works
- [ ] No hardcoded colours or spacing values

## Code checklist
- [ ] `pnpm typecheck` passes
- [ ] `pnpm lint` passes
- [ ] No `any` types added
- [ ] No secrets or credentials in code
- [ ] PROGRESS.md updated

## Preview URL
<!-- Paste the Vercel preview URL here after CI runs -->
EOF