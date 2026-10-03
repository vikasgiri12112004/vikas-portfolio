# Continuous Deployment Workflow

Target workflow:

Arena → GitHub `vikas-portfolio` → existing Vercel project `vikasgiri-portfolio` → https://vikasgiri-portfolio.vercel.app

## Current status

The final portfolio code is ready in this project folder.

Build verified with:

```bash
npm run build
```

Result: build passes.

## Important

Do not create a new Vercel project.
Do not connect the wrong GitHub repository.
Use only:

- GitHub repo: `vikas-portfolio`
- Existing Vercel project: `vikasgiri-portfolio`
- Existing production URL: `https://vikasgiri-portfolio.vercel.app`

## Files intentionally excluded from Git

The `.gitignore` excludes:

- `node_modules/`
- `.next/`
- `.vercel/`
- env files
- logs/cache/build output

## Manual GitHub setup

Arena does not currently expose a GitHub connector in this conversation, so push must be done manually or through Arena's GitHub integration if enabled later.

### Option A — GitHub web upload

1. Create a GitHub repository named:

```txt
vikas-portfolio
```

2. Upload the contents of this project folder, not the parent folder.

3. Make sure these files are included:

```txt
app/
components/
lib/
public/
package.json
package-lock.json
next.config.ts
postcss.config.mjs
tsconfig.json
.gitignore
README.md
```

4. Make sure these folders are NOT uploaded:

```txt
node_modules/
.next/
.vercel/
```

### Option B — Git CLI

From inside the project folder:

```bash
git init
git branch -M main
git add .
git commit -m "Finalize Vikas portfolio"
git remote add origin https://github.com/YOUR_USERNAME/vikas-portfolio.git
git push -u origin main
```

## Connect existing Vercel project

In Vercel:

1. Open the existing project:

```txt
vikasgiri-portfolio
```

2. Go to:

```txt
Settings → Git
```

3. Connect Git Repository:

```txt
vikas-portfolio
```

4. Production branch:

```txt
main
```

5. Framework preset:

```txt
Next.js
```

6. Build command:

```bash
npm run build
```

7. Install command:

```bash
npm install
```

8. Output directory:

Leave default / automatic for Next.js.

9. Save settings.

10. Trigger a deployment from the connected repo.

## Verify

After Vercel deploys, verify:

- Project remains: `vikasgiri-portfolio`
- Production URL remains: `https://vikasgiri-portfolio.vercel.app`
- Git repo connected is: `vikas-portfolio`
- Branch is: `main`
- No duplicate Vercel project was created

## Future workflow

For future updates:

1. Edit portfolio code in Arena.
2. Push changes to GitHub repo `vikas-portfolio`.
3. Vercel automatically deploys the same project.
4. Production URL updates at `https://vikasgiri-portfolio.vercel.app`.
