import Year from "./Year";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-cols">
        <div>
          <a className="brand" href="#top">
            <img src="/assets/vertexhand-dark.png" alt="" width="30" height="30" />
            <span>VertexHand</span>
          </a>
          <p>Custom apps, websites, business systems and IoT, with hosting and domains handled.</p>
        </div>
        <div>
          <h4>Services</h4>
          <a href="#services">Mobile apps</a>
          <a href="#services">Websites &amp; e-commerce</a>
          <a href="#services">ERP · CRM · POS · HRM</a>
          <a href="#services">IoT &amp; embedded</a>
        </div>
        <div>
          <h4>Company</h4>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#process">Process</a>
          <a href="#faq">FAQ</a>
        </div>
        <div>
          <h4>Contact</h4>
          <a href="#contact">Start a project</a>
          <a href="mailto:hello@vertexhand.com">hello@vertexhand.com</a>
        </div>
      </div>
      <p className="fine">© <Year /> VertexHand. All rights reserved.</p>
    </footer>
  );
}
