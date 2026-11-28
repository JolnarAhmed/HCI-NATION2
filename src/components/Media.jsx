/** A gallery item: gradient placeholder, uploaded photo, or uploaded video. */
export default function Media({ item, controls = false }) {
  if (!item.src) return <div className="ph" style={{ background: item.g }} />;
  if (item.v) return <video src={item.src} controls={controls} style={controls ? { width: '100%' } : undefined} />;
  return <img src={item.src} alt={item.n} />;
}
