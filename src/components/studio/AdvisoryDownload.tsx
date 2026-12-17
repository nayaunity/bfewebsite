import styles from "./offer-pages.module.css";

export const advisoryPdf = "/downloads/executive-advisory/v2/Naya_Bere_Executive_Content_Advisory.pdf";

export function AdvisoryDownload() {
  return <a className={styles.textLink} href={advisoryPdf} download>
    Download the 1:1 one-pager (PDF) <span aria-hidden="true">↓</span>
  </a>;
}
