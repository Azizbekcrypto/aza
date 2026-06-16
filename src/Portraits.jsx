/* Kinematik split-fon: chap = left rasm, o'ng = right rasm.
   Ken Burns (sekin zoom) + qorong'i qatlam + vignette CSS'da. */
export default function Portraits({ left, right }) {
  return (
    <div
      className="portraits"
      aria-hidden="true"
      style={{ '--img-left': `url(${left})`, '--img-right': `url(${right})` }}
    >
      <div className="portrait left" />
      <div className="portrait right" />
      <div className="portrait-vignette" />
    </div>
  )
}
