function Gallery() {
 
  return (
    <section className="gallery-section">
     <div className="gallery-heading">
  <span>THE MATCHBASE COMMUNITY</span>
  <h1>Football in Action</h1>
  <p>Real players. Real moments. One passion.</p>
</div>

      <div className="gallery-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(number => (
          <img
            key={number}
            src={`/images/Picture${number}.jpeg`}
            alt={`Football photo ${number}`}
            loading="lazy"
          />
        ))}
      </div>
    </section>
  )
}

export default Gallery