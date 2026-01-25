import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import SoftBackdrop from "../components/SoftBackdrop";
import { dummyThumbnails, type IThumbnail } from "../assets";
import { DownloadIcon, TrashIcon, ArrowUpRightIcon } from "lucide-react";

const aspectRatioClassMap: Record<string, string> = {
  "16:9": "aspect-video",
  "1:1": "aspect-square",
  "9:16": "aspect-[9/16]",
};

const MyGeneration = () => {
  const navigate = useNavigate();

  const [thumbnails, setThumbnails] = useState<IThumbnail[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchThumbnails = async () => {
    setLoading(true);
    setThumbnails(dummyThumbnails as unknown as IThumbnail[]);
    setLoading(false);
  };

  const handleDownload = (imageUrl?: string) => {
    if (!imageUrl) return;
    window.open(imageUrl, "_blank");
  };

  const handleDelete = (id: string) => {
    setThumbnails((prev) => prev.filter((t) => t._id !== id));
  };

  useEffect(() => {
    fetchThumbnails();
  }, []);

  return (
    <>
      <SoftBackdrop />

      <div className="mt-32 min-h-screen px-6 md:px-16 lg:px-24 xl:px-32">
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-zinc-200">
            My Generations
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            View and manage all your AI-generated thumbnails
          </p>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-[260px] animate-pulse rounded-2xl border border-white/10 bg-white/6"
              />
            ))}
          </div>
        )}

        {/* EMPTY */}
        {!loading && thumbnails.length === 0 && (
          <div className="py-24 text-center">
            <h3 className="text-lg font-semibold text-zinc-200">
              No thumbnails yet
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Create your first thumbnail to see it here
            </p>
          </div>
        )}

        {/* GRID */}
        {!loading && thumbnails.length > 0 && (
          <div className="columns-1 sm:columns-2 lg:columns-3 2xl:columns-4 gap-8">
            {thumbnails.map((thumb) => {
              const aspectClass =
                aspectRatioClassMap[thumb.aspect_ratio || "16:9"];

              return (
                <div
                  key={thumb._id}
                  onClick={() => navigate(`/generate/${thumb._id}`)}
                  className="group relative mb-8 cursor-pointer break-inside-avoid rounded-2xl bg-white/6 border border-white/10 shadow-xl transition hover:bg-white/10"
                >
                  {/* IMAGE */}
                  <div
                    className={`relative overflow-hidden rounded-t-2xl bg-black ${aspectClass}`}
                  >
                    {thumb.image_url ? (
                      <img
                        src={thumb.image_url}
                        alt={thumb.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-zinc-400">
                        {thumb.isGenerating ? "Generating..." : "No Image"}
                      </div>
                    )}
                  </div>

                  {thumb.isGenerating && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-sm font-medium text-white">
                      Generating...
                    </div>
                  )}

                  {/* INFO */}
                  <div className="p-4 space-y-2">
                    <h3 className="text-sm font-semibold text-zinc-100 line-clamp-2">
                      {thumb.title}
                    </h3>

                    <div className="flex flex-wrap gap-2 text-xs text-zinc-400">
                      <span className="rounded bg-white/8 px-2 py-0.5">
                        {thumb.style}
                      </span>

                      <span className="rounded bg-white/8 px-2 py-0.5">
                        {thumb.color_scheme}
                      </span>

                      <span className="rounded bg-white/8 px-2 py-0.5">
                        {thumb.aspect_ratio}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-500">
                      {thumb.createdAt
                        ? new Date(thumb.createdAt).toDateString()
                        : "Unknown date"}
                    </p>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div
                    className="absolute bottom-2 right-2 hidden gap-1.5 group-hover:flex"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <TrashIcon
                      onClick={() => handleDelete(thumb._id)}
                      className="size-6 rounded bg-black/50 p-1 text-white hover:bg-pink-600 transition"
                    />

                    <DownloadIcon
                      onClick={() => handleDownload(thumb.image_url)}
                      className="size-6 rounded bg-black/50 p-1 text-white hover:bg-pink-600 transition"
                    />

                    <Link
                    target="_blank"
                    to={`/preview?thumbnail_url=${encodeURIComponent(
                      thumb.image_url || ""
                    )}&title=${encodeURIComponent(thumb.title)}`}
                  >
                    <ArrowUpRightIcon className="size-6 rounded bg-black/50 p-1 text-white hover:bg-pink-600 transition" />
                  </Link>

                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default MyGeneration;
