/* A single centered, responsive 16:9 YouTube video for the audience landing
   pages. Uses the privacy-friendly youtube-nocookie host. */
export default function LandingVideo({ id, title, heading }) {
  return (
    <section className="lp-video" data-reveal>
      <div className="lp-container">
        {heading && <h2 className="lp-video-head">{heading}</h2>}
        <div className="lp-video-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}`}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}
