import Image from "next/image";
import styles from "./work-sample.module.css";

export default function WorkSample() {
  return (
    <figure className={styles.figure}>
      <Image
        src="/brand/fold-study.webp"
        alt="An ultramarine folded strip rising from accordion pleats into one arch"
        width={1254}
        height={1254}
        preload
        sizes="(max-width: 600px) 90vw, (max-width: 860px) 540px, (max-width: 1000px) 360px, (max-width: 1378px) 36vw, 496px"
        className={styles.image}
      />

      <figcaption className={styles.caption}>
        <details>
          <summary className={styles.summary}>
            <span>Inside my Monday report</span>
            <span className={styles.mark} aria-hidden="true" />
          </summary>

          <div className={styles.body}>
            <p>
              On Mondays, I ask an agent to pull figures from more than a dozen Google Ads
              accounts. It uses my connector in read-only mode, combines the numbers with
              our CRM data, and groups them by offer and campaign type.
            </p>
            <p>
              I check the report against what I know about the accounts. I still make the
              calls. I just get to start Monday with the numbers in front of me.
            </p>
          </div>
        </details>
      </figcaption>
    </figure>
  );
}
