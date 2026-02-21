# Noel Astro Portfolio

Modern, stylish portfolio built with **Astro + Tailwind CSS** and subtle animations.

## ✨ Features
- Fast static site (great Lighthouse scores)
- Tailwind-based dark UI with gradient orbs & glass cards
- Scroll reveal animations (no framework runtime)
- Easy deploy to **Tomcat** via `.war`

## 🧰 Prerequisites
- Node.js 18+ (includes npm)
- On Linux when packaging WAR: `zip`

## 🚀 Quick start (local)
```bash
npm install
npm run dev
# open http://localhost:4321
```

## 🏗️ Build static site
```bash
npm run build
# output in dist/
```

## 📦 Create WAR for Tomcat
Option A (cross-platform):
```bash
npm run build:war
# creates NoelPortfolio.war at project root
```

Option B (manual):
```bash
npm run build
mkdir -p dist-war/WEB-INF
cp -r dist/* dist-war/
cat > dist-war/WEB-INF/web.xml << 'EOF'
<web-app>
  <display-name>Noel Portfolio</display-name>
</web-app>
EOF
cd dist-war && zip -r ../NoelPortfolio.war *
```

## 🖥️ Deploy to Tomcat 9 (Ubuntu)
```bash
# copy WAR to server
scp -i /path/to/key.pem NoelPortfolio.war ubuntu@<EC2_PUBLIC_IP>:~/

# on the server
sudo mv ~/NoelPortfolio.war /opt/tomcat9/webapps/
# watch logs
sudo tail -f /opt/tomcat9/logs/catalina.out
# open http://<EC2_PUBLIC_IP>:8080/NoelPortfolio/
```

**Deploy as root app**
```bash
sudo rm -rf /opt/tomcat9/webapps/ROOT*
sudo mv ~/NoelPortfolio.war /opt/tomcat9/webapps/ROOT.war
# open http://<EC2_PUBLIC_IP>:8080/
```

## 🔄 GitHub Actions (optional)
Create `.github/workflows/build.yml`:
```yaml
name: Build WAR
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '18' }
      - run: npm ci
      - run: npm run build
      - name: Package WAR
        run: |
          mkdir -p dist-war/WEB-INF
          cp -r dist/* dist-war/
          printf '<web-app>\n  <display-name>Noel Portfolio</display-name>\n</web-app>\n' > dist-war/WEB-INF/web.xml
          cd dist-war && zip -r ../NoelPortfolio.war *
      - uses: actions/upload-artifact@v4
        with:
          name: NoelPortfolio.war
          path: NoelPortfolio.war
```

To auto-deploy to EC2/Tomcat, add steps using `appleboy/scp-action@v0.1.7` and `appleboy/ssh-action@v1.0.3` with repo secrets (`EC2_HOST`, `EC2_USER`, `EC2_KEY`).

## 🔧 Customize
- **Links & email**: edit in `src/pages/index.astro`
- **Colors & effects**: tweak `src/styles/global.css` and Tailwind theme in `tailwind.config.mjs`
- **Projects**: duplicate `<ProjectCard />` blocks

---
Built by M365 Copilot with ❤️ for Noel Mathews.
