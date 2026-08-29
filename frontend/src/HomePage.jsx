function HomePage({ onStart }) {
  return (
    <div className="bg-white min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-light bg-white border-bottom px-4 py-3">
        <span className="navbar-brand fw-bold text-dark">VisionCaption AI</span>
        <div className="ms-auto d-none d-md-flex gap-4 text-secondary small">
          <span>Home</span>
          <span>How it works</span>
        </div>
      </nav>

      {/* Hero */}
      <div className="container py-5 text-center" style={{ maxWidth: "720px" }}>
        <span
          className="badge rounded-pill px-3 py-2 mb-4"
          style={{ backgroundColor: "#f3e8ff", color: "#7c3aed", fontWeight: 500 }}
        >
          CNN + Transformer Image Captioning
        </span>

        <h1 className="fw-bold display-5 text-dark mb-3">
          Describe any image, automatically
        </h1>

        <p className="text-secondary fs-6 mb-5">
          This project combines a ResNet50 CNN backbone with a Transformer encoder-decoder
          to generate natural language captions for any image you upload. Upload a photo
          and see the model describe exactly what it sees.
        </p>

        <button
          className="btn btn-lg text-white fw-semibold px-5 py-3"
          style={{ background: "#7c3aed", borderRadius: "10px" }}
          onClick={onStart}
        >
          Try it now →
        </button>

        {/* How it works steps */}
        <div className="row mt-5 pt-5 g-4 text-start">
          <div className="col-md-4">
            <div className="p-4 rounded-3 h-100" style={{ backgroundColor: "#fafafa", border: "1px solid #eee" }}>
              <div
                className="d-flex align-items-center justify-content-center rounded-circle mb-3"
                style={{ width: "36px", height: "36px", backgroundColor: "#7c3aed", color: "white", fontWeight: 700 }}
              >
                1
              </div>
              <h6 className="fw-bold">Upload an image</h6>
              <p className="text-secondary small mb-0">Choose any photo from your device.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-4 rounded-3 h-100" style={{ backgroundColor: "#fafafa", border: "1px solid #eee" }}>
              <div
                className="d-flex align-items-center justify-content-center rounded-circle mb-3"
                style={{ width: "36px", height: "36px", backgroundColor: "#7c3aed", color: "white", fontWeight: 700 }}
              >
                2
              </div>
              <h6 className="fw-bold">Model processes it</h6>
              <p className="text-secondary small mb-0">CNN extracts features, transformer encodes and decodes.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-4 rounded-3 h-100" style={{ backgroundColor: "#fafafa", border: "1px solid #eee" }}>
              <div
                className="d-flex align-items-center justify-content-center rounded-circle mb-3"
                style={{ width: "36px", height: "36px", backgroundColor: "#7c3aed", color: "white", fontWeight: 700 }}
              >
                3
              </div>
              <h6 className="fw-bold">Get your caption</h6>
              <p className="text-secondary small mb-0">A natural language description appears instantly.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;