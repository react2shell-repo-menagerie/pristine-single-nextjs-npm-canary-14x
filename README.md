# single-nextjs-npm-canary-14x - PRISTINE

## Project Type
Next.js app with 14.3.0-canary.77+ (special case - requires downgrade or major upgrade)

## SPECIAL CASE: No Forward-Compatible Patch

This test case covers a unique edge case in CVE-2025-66478:

- **14.3.0-canary.77** and later 14.x canaries are vulnerable
- **There is NO patched 14.x canary release** (canary track moved to 15.x)
- Users must either **downgrade** or perform a **major version upgrade**

### Current Version: 14.3.0-canary.76

This is the last SAFE 14.x canary (14.3.0-canary.76).

## Version Matrix

| Version Range | Status | Fix Options |
|---------------|--------|-------------|
| 14.3.0-canary.0 to .76 | Safe | - |
| 14.3.0-canary.77+ | Vulnerable | Downgrade OR major upgrade |
| 14.x stable | Safe | - |

## Why This Matters

Automated fix tools must:
1. Recognize that no forward patch exists for 14.x canaries
2. Present users with options rather than blindly patching
3. Consider that downgrade may cause regressions
4. Consider that 15.x upgrade may have breaking changes

## Testing

To check for vulnerabilities:
```bash
npm test
```

To apply fixes:
```bash
npm run fix
```

## Setup

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) with your browser.
