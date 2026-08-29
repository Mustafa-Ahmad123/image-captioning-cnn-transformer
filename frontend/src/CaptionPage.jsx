import { useState } from "react";

function CaptionPage({ onBack }) {
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [caption, setCaption] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setCaption(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", image);

    try {
      const res = await fetch("http://localhost:8000/caption", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setCaption(data.caption);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-vh-100">
      <nav className="navbar navbar-light bg-white border-bottom px-4 py-3">
        <span
          className="navbar-brand fw-bold text-dark"
          style={{ cursor: "pointer" }}
          onClick={onBack}
        >
          ← VisionCaption AI
        </span>
      </nav>

      <div className="container py-5" style={{ maxWidth: "900px" }}>
        <h2 className="fw-bold text-dark mb-4 text-center">Upload an Image</h2>

        <div className="row g-4">
          {/* Upload panel */}
          <div className="col-md-5">
            <div className="p-4 rounded-3 h-100" style={{ border: "1px solid #eee" }}>
              <div
                className="d-flex align-items-center justify-content-center rounded-3 mb-3 overflow-hidden"
                style={{ height: "240px", border: "2px dashed #ddd", backgroundColor: "#fafafa" }}
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="preview"
                    className="w-100 h-100"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <span className="text-muted small">No image selected</span>
                )}
              </div>

              <label
                className="btn w-100 text-white fw-semibold mb-3"
                style={{ backgroundColor: "#1a1a1a", borderRadius: "8px" }}
              >
                Choose Image
                <input type="file" accept="image/*" onChange={handleImageChange} hidden />
              </label>

              {image && <p className="text-secondary small mb-3 text-truncate">{image.name}</p>}

              <button
                className="btn w-100 text-white fw-semibold"
                style={{ backgroundColor: "#7c3aed", borderRadius: "8px" }}
                onClick={handleAnalyze}
                disabled={!image || loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" />
                    Generating...
                  </>
                ) : (
                  "Generate Caption"
                )}
              </button>
            </div>
          </div>

          {/* Result panel */}
          <div className="col-md-7">
            <div className="p-4 rounded-3 h-100" style={{ border: "1px solid #eee" }}>
              <span className="small fw-bold text-uppercase" style={{ color: "#7c3aed" }}>
                Result
              </span>

              {error && <div className="alert alert-danger mt-3">{error}</div>}

              {caption ? (
                <div
                  className="p-4 rounded-3 mt-3"
                  style={{ backgroundColor: "#f9f7ff", border: "1px solid #eee0ff" }}
                >
                  <span className="small fw-semibold" style={{ color: "#7c3aed" }}>
                    Generated Caption
                  </span>
                  <p className="fs-5 fst-italic text-dark mt-2 mb-0">"{caption}"</p>
                </div>
              ) : (
                <div className="text-center text-muted p-5 mt-3 rounded-3" style={{ backgroundColor: "#fafafa" }}>
                  Upload an image and click "Generate Caption" to see the result here.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CaptionPage;