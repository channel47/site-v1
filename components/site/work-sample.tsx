"use client";

import { useState } from "react";
import styles from "./work-sample.module.css";

const orders = [
  {
    title: "Search-term cleanup",
    source: "A coffee roaster’s search report includes “espresso machine repair.” The shop only sells beans.",
    draft: "Flag the repair query as a possible negative keyword. Send it to the buyer for approval.",
  },
  {
    title: "Weekly spend check",
    source: "One store runs ads on Google and Bing. Every Monday, someone opens both accounts and copies the totals.",
    draft: "Pull last week’s spend from both accounts. Compare it with the plan and flag the gaps for the buyer.",
  },
  {
    title: "Product photo brief",
    source: "A stoneware mug is ready to list. The product sheet says the glaze is matte and the handle fits two fingers.",
    draft: "Draft a shot list for the photographer. Include a side-lit glaze detail and a hand holding the mug for scale.",
  },
] as const;

export default function WorkSample() {
  const [print, setPrint] = useState(0);
  const index = print % orders.length;
  const order = orders[index];
  const number = String(index + 1).padStart(2, "0");

  return (
    <section className={styles.printer} aria-label="Sample workflow printer">
      <div className={styles.housing}>
        <div className={styles.housingDeck}>
          <div className={styles.brandBlock}>
            <div className={styles.brandRow}>
              <span className={styles.statusLed} aria-hidden="true" />
              <span className={styles.brandLabel}>Work orders</span>
            </div>
            <p className={styles.counterLine}>Sample {number} / 03</p>
          </div>
          <button className={styles.feedButton} type="button" aria-controls="work-order" onClick={() => setPrint(n => n + 1)}>
            <svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M2 2h12M8 4v8m-4-4 4 4 4-4" />
            </svg>
            Print next
          </button>
        </div>
        <div className={styles.housingSeam} />
        <div className={styles.slotApron}><div className={styles.paperSlot} /></div>
      </div>
      <div id="work-order" className={styles.paperChute} aria-live="polite" aria-atomic="true">
        <article key={print} className={styles.receipt} data-feed={print > 0}>
          <div className={styles.receiptBody}>
            <div className={styles.foldLines} aria-hidden="true" />
            <header className={styles.receiptHeader}>
              <span className={styles.exampleBadge}>Work order / {number}</span>
              <span className={styles.draftStamp}>Draft</span>
            </header>
            <div className={styles.receiptMain}>
              <h2 className={styles.orderTitle}>{order.title}</h2>
              <div className={styles.section}>
                <span className={styles.sectionLabel}>On the desk</span>
                <p className={styles.sectionText}>{order.source}</p>
              </div>
              <div className={styles.section}>
                <span className={styles.draftLabel}>Hand it off</span>
                <p className={styles.sectionText}>{order.draft}</p>
              </div>
            </div>
            <div className={styles.receiptFooter} aria-hidden="true"><div className={styles.barcode} /></div>
          </div>
          <div className={styles.tearEdge} aria-hidden="true" />
        </article>
      </div>
    </section>
  );
}
