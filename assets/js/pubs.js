/* Publications, patents and presentations.
   To add an entry, copy one object and edit it. To move a paper from review to published,
   change type: 'review' to type: 'journal' and add its venue and DOI link.
   project: giani | dopio | tilt | breast  (shows the entry on that project page too) */
const ME = 'S. Muhtadi';
const PUBS = [
  /* ---------- peer-reviewed journal articles ---------- */
  { type: 'journal', year: 2026, project: 'dopio', authors: ['S. Muhtadi', 'C. M. Gallippi'],
    title: 'Deep-DoPIo: Deep learning for shear elasticity prediction in double-profile intersection ultrasound',
    venue: 'IEEE Transactions on Ultrasonics', details: 'vol. 73, no. 5, p. 511',
    links: [['DOI', 'https://doi.org/10.1109/TUSON.2026.3675479']] },
  { type: 'journal', year: 2025, project: 'tilt', authors: ['S. Muhtadi', 'K. A. Yokoyama', 'C. M. Gallippi'],
    title: 'Double profile intersection (DoPIo) ultrasound with acoustic radiation force tilting interrogates Young’s modulus in transversely isotropic media: an in silico study',
    venue: 'IEEE Open Journal of Ultrasonics, Ferroelectrics, and Frequency Control', details: 'vol. 5, pp. 161–165', open: true,
    links: [['DOI', 'https://doi.org/10.1109/OJUFFC.2025.3613275'], ['PMC', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12530116/']] },
  { type: 'journal', year: 2025, project: 'breast', authors: ['S. Muhtadi', 'C. M. Gallippi'],
    title: 'Breast tumor diagnosis via multimodal deep learning using ultrasound B-mode and Nakagami images',
    venue: 'Journal of Medical Imaging', details: 'vol. 12, no. S2, S22009',
    links: [['DOI', 'https://doi.org/10.1117/1.JMI.12.S2.S22009']] },
  { type: 'journal', year: 2024, project: 'tilt', authors: ['S. Muhtadi', 'C. M. Gallippi'],
    title: 'VisR ultrasound with non-normal ARF-AoS incidence interrogates both shear and Young’s elastic moduli in transversely isotropic materials',
    venue: 'IEEE Open Journal of Ultrasonics, Ferroelectrics, and Frequency Control', details: 'vol. 4, pp. 204–215', open: true,
    links: [['DOI', 'https://doi.org/10.1109/OJUFFC.2024.3520516']] },
  { type: 'journal', year: 2023, project: 'breast', authors: ['S. Muhtadi', 'R. R. Razzaque', 'A. Chowdhury', 'B. S. Garra', 'S. K. Alam'],
    title: 'Texture quantified from ultrasound Nakagami parametric images is diagnostically relevant for breast tumor characterization',
    venue: 'Journal of Medical Imaging', details: 'vol. 10, no. S2, S22410',
    links: [['DOI', 'https://doi.org/10.1117/1.JMI.10.S2.S22410']] },
  { type: 'journal', year: 2022, authors: ['A. Newaz', 'S. Muhtadi', 'F. S. Haq'],
    title: 'An intelligent decision support system for the accurate diagnosis of cervical cancer',
    venue: 'Knowledge-Based Systems', details: 'vol. 245, 108634',
    links: [['DOI', 'https://doi.org/10.1016/j.knosys.2022.108634']] },
  { type: 'journal', year: 2022, project: 'breast', authors: ['A. Chowdhury', 'R. R. Razzaque', 'S. Muhtadi', 'A. Shafiullah', 'E. U. I. Abir', 'B. S. Garra', 'S. K. Alam'],
    title: 'Ultrasound classification of breast masses using a comprehensive Nakagami imaging and machine learning framework',
    venue: 'Ultrasonics', details: 'vol. 124, 106744',
    links: [['DOI', 'https://doi.org/10.1016/j.ultras.2022.106744']] },
  { type: 'journal', year: 2022, project: 'breast', authors: ['S. Muhtadi'],
    title: 'Breast tumor classification using intratumoral quantitative ultrasound descriptors',
    venue: 'Computational and Mathematical Methods in Medicine', details: 'vol. 2022, 1633858', open: true,
    links: [['DOI', 'https://doi.org/10.1155/2022/1633858']] },

  /* ---------- manuscripts under review: hidden until published ----------
     When one is accepted, move it out of this comment, change type: 'review' to type: 'journal',
     and add venue, details and a DOI link.
  { type: 'review', year: 2026, project: 'giani', authors: ['S. Muhtadi', 'A. Armstrong', 'M. Somerville', 'Y. Kwon', 'J. R. Franz', 'C. M. Gallippi'],
    title: 'Growing Indenter Anisotropy Imaging (GIAnI): rotation-free, point-wise imaging of mechanical anisotropy using a linear array', links: [] },
  { type: 'review', year: 2026, project: 'dopio', authors: ['S. Muhtadi', 'K. A. Yokoyama', 'T. C. Nichols', 'E. P. Merricks', 'R. S. Sellers', 'G. de la Cruz', 'C. M. Gallippi'],
    title: 'Multimodal ultrasound characterization of renal injury phenotypes relevant to antibody-mediated rejection', links: [] },
  { type: 'review', year: 2025, project: 'dopio', authors: ['K. A. Yokoyama', 'M. Hossain', 'S. Muhtadi', 'C. M. Gallippi'],
    title: 'Double-profile intersection (DoPIo) ultrasound: pointwise shear elasticity estimation using paired confocal displacement profiles',
    links: [['arXiv', 'https://arxiv.org/abs/2511.16878']] },
  { type: 'review', year: 2025, project: 'dopio', authors: ['K. A. Yokoyama', 'S. Muhtadi', 'M. C. Caughey', 'T. C. Nichols', 'E. P. Merricks', 'R. S. Sellers', 'G. de la Cruz', 'C. M. Gallippi'],
    title: 'Double-profile intersection ultrasound noninvasively discriminates porcine renal parenchyma with inflammation and/or fibrosis', links: [] },
  */

  /* ---------- patents ---------- */
  { type: 'patent', year: 2026, project: 'tilt', authors: ['C. M. Gallippi', 'S. Muhtadi'],
    title: 'Methods, systems, and computer readable media for applying acoustic radiation force to non-destructively characterize materials based on longitudinal elasticity metrics',
    venue: 'International application WO2026049846A1', details: 'published 5 March 2026; University of North Carolina at Chapel Hill',
    links: [['Google Patents', 'https://patents.google.com/patent/WO2026049846A1/en']] },
  { type: 'patent', year: 2026, project: 'giani', pending: true, authors: ['C. M. Gallippi', 'S. Muhtadi'],
    title: 'Growing Indenter Anisotropy Imaging (GIAnI)', venue: 'Patent application pending', links: [] },

  /* ---------- talks ---------- */
  { type: 'talk', year: 2026, project: 'dopio', authors: ['S. Muhtadi', 'I. Tripathi', 'M. Somerville', 'C. M. Gallippi'],
    title: 'Evaluating domain adaptation strategies for deep learning-based double profile intersection ultrasound (Deep-DoPIo) shear elasticity imaging',
    venue: 'Biomedical Engineering Society (BMES) Annual Meeting', links: [] },
  { type: 'talk', year: 2026, project: 'giani', authors: ['S. Muhtadi', 'A. Armstrong', 'M. Somerville', 'Y. Kwon', 'J. R. Franz', 'C. M. Gallippi'],
    title: 'Growing Indenter Anisotropy Imaging (GIAnI) enables two-dimensional in vivo assessment of skeletal muscle activation',
    venue: 'IEEE International Ultrasonics Symposium (IUS)', details: 'Raleigh, NC, USA', links: [] },
  { type: 'talk', year: 2026, project: 'dopio', authors: ['S. Muhtadi', 'K. A. Yokoyama', 'T. C. Nichols', 'E. P. Merricks', 'R. S. Sellers', 'G. de la Cruz', 'C. M. Gallippi'],
    title: 'Deep-DoPIo outperforms conventional DoPIo for detection of renal inflammation and fibrosis in an in vivo porcine ischemia-reperfusion injury model',
    venue: 'Ultrasonic Imaging and Tissue Characterization Symposium (UITC)', details: 'Maryland, USA', links: [['Abstracts (PDF)', 'https://uitc-symposium.org/pdf/2026_abstracts.pdf']] },
  { type: 'talk', year: 2025, project: 'giani', authors: ['S. Muhtadi', 'C. M. Gallippi'],
    title: 'Growing Indenter Anisotropy Imaging (GIAnI): rotation-free 2D imaging of mechanical anisotropy using a linear array',
    venue: 'IEEE International Ultrasonics Symposium (IUS)', details: 'Utrecht, Netherlands', links: [] },
  { type: 'talk', year: 2025, project: 'dopio', authors: ['S. Muhtadi', 'C. M. Gallippi'],
    title: 'Deep-DoPIo: deep learning for shear elasticity prediction using double-profile intersection ultrasound',
    venue: 'IEEE International Ultrasonics Symposium (IUS)', details: 'Utrecht, Netherlands', links: [] },
  { type: 'talk', year: 2025, authors: ['S. Moon', 'X. Xue', 'V. Ganesh', 'A. Akbari', 'S. Muhtadi', 'S. D. Qazi', 'K. Yokoyama', 'Y. Zhu', 'C. M. Gallippi', 'N. Sharma', 'X. Jiang'],
    title: 'Ultrasound-compatible sEMG electrode enabling simultaneous ARFI acquisition',
    venue: 'IEEE International Ultrasonics Symposium (IUS)', details: 'Utrecht, Netherlands', links: [['DOI', 'https://doi.org/10.1109/IUS62464.2025.11201829']] },
  { type: 'talk', year: 2024, project: 'tilt', authors: ['S. Muhtadi', 'K. A. Yokoyama', 'C. M. Gallippi'],
    title: 'DoPIo push and track beam focal configurations for differentiating shear elastic anisotropy in transversely isotropic tissue',
    venue: 'IEEE UFFC Joint Symposium (UFFC-JS)', details: 'Taipei, Taiwan', links: [] },
  { type: 'talk', year: 2024, project: 'dopio', authors: ['K. A. Yokoyama', 'S. Muhtadi', 'M. C. Caughey', 'T. C. Nichols', 'E. P. Merricks', 'D. Bellinger', 'R. S. Sellers', 'C. M. Gallippi'],
    title: 'Quantitative measurement of elastic heterogeneity and anisotropy in ischemia reperfusion-injured porcine kidneys using double-profile intersection (DoPIo) elastography',
    venue: 'IEEE UFFC Joint Symposium (UFFC-JS)', details: 'Taipei, Taiwan', links: [] },
  { type: 'talk', year: 2023, project: 'breast', authors: ['S. Muhtadi', 'C. M. Gallippi'],
    title: 'Multimodal deep learning approaches to breast tumor characterization using ultrasound B-mode and Nakagami parametric images',
    venue: 'IEEE International Ultrasonics Symposium (IUS)', details: 'Montreal, Canada',
    links: [['DOI', 'https://doi.org/10.1109/IUS51837.2023.10306634']] },
  { type: 'talk', year: 2023, project: 'dopio', authors: ['K. A. Yokoyama', 'S. Muhtadi', 'C. M. Gallippi'],
    title: 'Bessel function-apodized beams improve axial range for pointwise shear elasticity estimation with double-profile intersection (DoPIo) elastography',
    venue: 'IEEE International Ultrasonics Symposium (IUS)', details: 'Montreal, Canada', links: [['DOI', 'https://doi.org/10.1109/IUS51837.2023.10306579']] },
  { type: 'talk', year: 2022, project: 'breast', authors: ['S. Muhtadi', 'S. T. Haque', 'C. M. Gallippi'],
    title: 'Combined B-mode and Nakagami images for improved discrimination of breast masses using deep learning',
    venue: 'IEEE International Ultrasonics Symposium (IUS)', details: 'Venice, Italy',
    links: [['DOI', 'https://doi.org/10.1109/IUS54386.2022.9957624']] },
  { type: 'talk', year: 2021, authors: ['S. Muhtadi', 'H. Hamid'],
    title: 'Analysis of GLRLM texture features derived from computed tomography scans for COVID-19 diagnosis',
    venue: 'IEEE Biomedical Engineering International Conference (BMEiCON)', details: 'Ayutthaya, Thailand', links: [['DOI', 'https://doi.org/10.1109/BMEiCON53485.2021.9745204']] },
  { type: 'talk', year: 2021, project: 'breast', award: 'Best Paper Award', authors: ['S. Muhtadi', 'A. Chowdhury', 'R. R. Razzaque', 'A. Shafiullah'],
    title: 'Analyzing the texture of Nakagami parametric images for classification of breast cancer',
    venue: 'IEEE National Biomedical Engineering Conference (NBEC)', details: 'Kuala Lumpur, Malaysia',
    links: [['DOI', 'https://doi.org/10.1109/NBEC53282.2021.9618762']] },
  { type: 'talk', year: 2021, project: 'breast', authors: ['A. Chowdhury', 'S. Muhtadi', 'R. R. Razzaque', 'A. Shafiullah', 'B. S. Garra', 'S. K. Alam'],
    title: 'Improved classification of benign and malignant breast tumors using Nakagami parameters',
    venue: 'AIUM Annual Integrative Ultrasound Meeting', details: 'San Diego, CA, USA', links: [] },
  { type: 'talk', year: 2019, authors: ['E. U. I. Abir', 'G. Ghoshal', 'S. Muhtadi', 'S. Ahmed', 'R. Abid', 'J. Shan', 'S. N. Akhlaghi', 'B. S. Garra', 'R. Hasan', 'S. K. Alam'],
    title: 'Breast tumor classification using homodyned K distribution',
    venue: 'Ultrasonic Imaging and Tissue Characterization Symposium (UITC)', details: 'Arlington, VA, USA', links: [] },

  /* ---------- posters ---------- */
  { type: 'poster', year: 2026, project: 'giani', authors: ['S. Muhtadi', 'A. Phillips', 'G. Torres', 'M. Nedbalek', 'C. Kuzmiak', 'C. M. Gallippi'],
    title: 'Growing Indenter Anisotropy Imaging (GIAnI) enables in vivo differentiation of malignant and benign breast masses',
    venue: 'IEEE International Ultrasonics Symposium (IUS)', details: 'Raleigh, NC, USA', links: [] },
  { type: 'poster', year: 2024, project: 'tilt', authors: ['S. Muhtadi', 'C. M. Gallippi'],
    title: 'Double profile intersection (DoPIo) ultrasound with acoustic radiation force tilting interrogates Young’s modulus in transversely isotropic media',
    venue: 'IEEE UFFC Joint Symposium (UFFC-JS)', details: 'Taipei, Taiwan', links: [] },
  { type: 'poster', year: 2023, project: 'tilt', authors: ['S. Muhtadi', 'C. M. Gallippi'],
    title: 'Characterization of compressive and shear moduli in transversely isotropic materials using viscoelastic response (VisR) ultrasound',
    venue: 'IEEE International Ultrasonics Symposium (IUS)', details: 'Montreal, Canada',
    links: [['DOI', 'https://doi.org/10.1109/IUS51837.2023.10307969']] },
];

{
  const GROUPS = [['journal', 'Journal articles'], ['talk', 'Oral presentations'], ['poster', 'Posters'], ['patent', 'Patents'], ['review', 'Under review']];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tag = p => p.type === 'review' ? '<span class="tag rev">Under review</span>'
    : p.type === 'patent' ? `<span class="tag pat">${p.pending ? 'Patent pending' : 'Patent published'}</span>`
    : p.type === 'journal' ? `<span class="tag out">Published${p.open ? ', open access' : ''}</span>`
    : p.type === 'poster' ? '<span class="tag">Poster</span>' : '<span class="tag">Talk</span>';
  const item = p => `<li class="pub">
    <span class="yr">${p.year}</span>
    <div>
      <p class="pt">${esc(p.title)}</p>
      ${p.authors.length ? `<p class="pa">${p.authors.map(a => a === ME ? `<b>${esc(a)}</b>` : esc(a)).join(', ')}</p>` : ''}
      ${p.venue ? `<p class="pv"><i>${esc(p.venue)}</i>${p.details ? ', ' + esc(p.details) : ''}</p>` : ''}
      <div class="pl">${tag(p)}${p.award ? `<span class="tag pat">${esc(p.award)}</span>` : ''}${p.links.map(([l, u]) => `<a href="${esc(u)}" rel="noopener">${esc(l)}</a>`).join('')}</div>
    </div></li>`;
  for (const box of document.querySelectorAll('[data-pubs]')) {
    const proj = box.dataset.pubs, list = PUBS.filter(p => proj === 'all' || p.project === proj);
    const groups = GROUPS.map(([k, label]) => [k, label, list.filter(p => p.type === k)]).filter(g => g[2].length);
    const chips = proj === 'all' ? `<div class="chips scroll" role="tablist" aria-label="Filter publications">
      ${groups.map(([k, l, a], i) => `<button role="tab" aria-selected="${i === 0}" data-f="${k}">${l} <span>${a.length}</span></button>`).join('')}
      <button role="tab" aria-selected="false" data-f="all">All <span>${list.length}</span></button></div>` : '';
    box.innerHTML = chips + groups.map(([k, label, a], i) => `<section class="pg" data-g="${k}"${chips && i > 0 ? ' hidden' : ''}><h3>${label}</h3><ol class="publist">${a.map(item).join('')}</ol></section>`).join('');
    box.querySelectorAll('.chips button').forEach(b => b.addEventListener('click', () => {
      box.querySelectorAll('.chips button').forEach(o => o.setAttribute('aria-selected', o === b));
      box.querySelectorAll('.pg').forEach(g => g.hidden = !(b.dataset.f === 'all' || g.dataset.g === b.dataset.f));
    }));
  }
}
