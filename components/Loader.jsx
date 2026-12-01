/* Lifted by lib/scene.js once the first 3D frame and the fonts are ready. */
export default function Loader({ logo = "/assets/vertexhand-dark.png" }) {
  return (
    <div id="loader" aria-hidden="true">
      <img className="logo" src={logo} alt="" width="64" height="64" />
      <div className="bar"><i id="loadbar" /></div>
    </div>
  );
}
