import { Aurora } from "./aurora";

export function ContactSection() {
  return (
    <section className="section dark contact" id="contact">
      <Aurora />
      <div className="wrap">
        <div className="eyebrow rv">Contact</div>
        <h2 className="h1 rv d1" style={{ marginTop: "22px" }}>
          Have a project worth <em>shaping?</em>
        </h2>
        <p className="lede rv d2" style={{ marginTop: "24px" }}>
          Open to multidisciplinary design, brand &amp; visual design, creative
          direction and product design opportunities. Available for full-time
          roles and select collaborations.
        </p>
        <div className="lines rv d3">
          <a href="mailto:vedansh.wandalkar@gmail.com?subject=Project%20Enquiry%20%E2%80%94%20Vedansh%20Wandalkar">
            vedansh.wandalkar@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/vedansh-wandalkar/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href="/assets/Vedansh-Wandalkar-CV.pdf"
            download="Vedansh-Wandalkar-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV ↗
          </a>
        </div>
      </div>
    </section>
  );
}
