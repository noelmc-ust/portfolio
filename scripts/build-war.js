
import { execSync } from 'node:child_process';
import { mkdirSync, writeFileSync, cpSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const run = (cmd) => execSync(cmd, { stdio: 'inherit' });

console.log('> Installing deps (if needed)');
run('npm install');

console.log('> Building Astro');
run('npm run build --silent');

const dist = 'dist';
const stage = 'dist-war';
const webinf = join(stage, 'WEB-INF');

console.log('> Staging WAR');
mkdirSync(stage, { recursive: true });
mkdirSync(webinf, { recursive: true });
run(process.platform === 'win32' ? `xcopy ${dist} ${stage} /E /I /Y` : `cp -r ${dist}/. ${stage}/`);

console.log('> Writing minimal web.xml');
writeFileSync(join(webinf, 'web.xml'), `<web-app>\n  <display-name>Noel Portfolio</display-name>\n</web-app>\n`);

console.log('> Creating WAR');
const zipCmd = process.platform === 'win32' ? `powershell Compress-Archive -Path ${stage}/* -DestinationPath NoelPortfolio.war -Force` : `cd ${stage} && zip -r ../NoelPortfolio.war *`;
run(zipCmd);

console.log('\nAll done. WAR at NoelPortfolio.war');
