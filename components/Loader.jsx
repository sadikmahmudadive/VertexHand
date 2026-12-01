/* Architectural loader lifted once the first Hero 3D frame and fonts are ready. */
export default function Loader({ logo = "/assets/vertexhand-white.png" }) {
  return (
    <div id="loader" aria-hidden="true">
      <img className="logo" src={logo} alt="" width="42" height="42" />
      <span className="loader-code">[ INITIALIZING TELEMETRY ]</span>
      <div className="bar"><i id="loadbar" /></div>
    </div>
  );
}
