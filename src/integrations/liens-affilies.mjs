// Liens d'affiliation Amazon des articles, traités sur les pages HTML produites par `astro build` :
// - chaque lien vers amazon.fr du texte de l'article reçoit rel="sponsored nofollow",
//   comme Google le demande pour les liens rémunérés ;
// - si l'article en contient au moins un, une courte mention discrète est ajoutée tout en bas du texte.
// Mention volontairement courte (choix de Boris, 3 décembre 2026) ; la formule officielle du
// programme Partenaires Amazon figure dans la politique de confidentialité.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RUBRIQUES = ['manuel', 'radar', 'cantine', 'atelier'];
const OUVERTURE = '<article class="article-content lecture-papier"';
const LIEN_AMAZON = /<a\b(?![^>]*\brel=)([^>]*\bhref="https?:\/\/(?:www\.)?amazon\.fr\/[^"]*"[^>]*)>/g;

export function traiterPage(html) {
  const debut = html.indexOf(OUVERTURE);
  if (debut === -1) return html;
  const fin = html.indexOf('</article>', debut);
  if (fin === -1) return html;
  const texte = html.slice(debut, fin).replace(LIEN_AMAZON, (_, attributs) => `<a${attributs} rel="sponsored nofollow">`);
  const dejaLa = texte.includes('class="mention-affiliation"');
  const total = texte.match(/href="https?:\/\/(?:www\.)?amazon\.fr\//g)?.length ?? 0;
  if (total === 0) return html;
  const mention = dejaLa ? '' : `<p class="mention-affiliation">${total > 1 ? 'Liens Amazon affiliés.' : 'Lien Amazon affilié.'}</p>`;
  return html.slice(0, debut) + texte + mention + html.slice(fin);
}

export default function liensAffilies() {
  return {
    name: 'survivalix-liens-affilies',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const racine = fileURLToPath(dir);
        let pages = 0;
        for (const rubrique of RUBRIQUES) {
          const dossier = join(racine, rubrique);
          let entrees = [];
          try { entrees = readdirSync(dossier); } catch { continue; }
          for (const nom of entrees) {
            const fichier = join(dossier, nom, 'index.html');
            try { statSync(fichier); } catch { continue; }
            const avant = readFileSync(fichier, 'utf-8');
            const apres = traiterPage(avant);
            if (apres !== avant) { writeFileSync(fichier, apres); pages += 1; }
          }
        }
        logger.info(`liens affiliés : mention ajoutée sur ${pages} article(s)`);
      },
    },
  };
}
