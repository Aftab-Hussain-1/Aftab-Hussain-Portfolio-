import { PROFILE } from '../data/portfolioData';

export function downloadPortfolioCv(): void {
  const anchor = document.createElement('a');
  anchor.href = PROFILE.cvPdfPath;
  anchor.download = 'Aftab_Hussain_CV.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
