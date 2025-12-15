import { useEffect, useState } from "react";
import axios from "axios";
import PageCard from "../components/PageCard";

function Gallery({ theme }) {
  const isDark = theme === "dark";

  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const IMAGES_PER_PAGE = 6;

  useEffect(() => {
    setLoading(true);
    setError("");

    axios
      .get("https://picsum.photos/v2/list", {
        params: {
          page,
          limit: IMAGES_PER_PAGE
        }
      })
      .then((res) => {
        setPhotos(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load images. Please try again.");
        setLoading(false);
      });
  }, [page]);

  return (
    <PageCard
      theme={theme}
      title="Photo Gallery (Picsum API)"
      subtitle="Pagination · Lazy Loading · Bootstrap Grid"
      centered
    >
      {/* LOADING STATE */}
      {loading && (
        <p className="text-center mt-4">Loading images...</p>
      )}

      {/* ERROR STATE */}
      {error && (
        <p className="text-danger text-center mt-4">{error}</p>
      )}

      {/* IMAGE GRID */}
      {!loading && !error && (
        <div className="row g-4 mt-3">
          {photos.map((photo) => (
            <div className="col-md-4" key={photo.id}>
              <div
                className="card h-100"
                style={{
                  background: isDark ? "#1e293b" : "#ffffff",
                  color: isDark ? "#e5e7eb" : "#111827",
                  border: isDark
                    ? "1px solid rgba(255,255,255,0.1)"
                    : "1px solid #e5e7eb"
                }}
              >
                <img
                  src={`https://picsum.photos/id/${photo.id}/400/250`}
                  className="card-img-top"
                  alt={photo.author}
                  loading="lazy"
                />

                <div className="card-body">
                  <p className="card-text fw-semibold">
                    {photo.author}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PAGINATION */}
      <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
        <button
          className="btn btn-outline-primary"
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
        >
          Previous
        </button>

        <span className="fw-semibold">Page {page}</span>

        <button
          className="btn btn-outline-primary"
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </PageCard>
  );
}

export default Gallery;
