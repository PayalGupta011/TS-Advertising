import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, MessageSquarePlus, X, Send, CheckCircle2, Loader2 } from "lucide-react";
import api from "../../services/api";
import { TestimonialCard } from "./Cards";
import { CardGridSkeleton } from "./StateViews";

export default function HappyClientsSection({ className = "bg-white" }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [clientName, setClientName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [designation, setDesignation] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [content, setContent] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    let active = true;
    api
      .get("/testimonials?limit=6")
      .then((res) => {
        if (active) setReviews(res.data.data || []);
      })
      .catch(() => {
        if (active) setReviews([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (clientName.trim().length < 2) {
      setErrorMsg("Please enter your name (at least 2 characters).");
      return;
    }
    if (content.trim().length < 10) {
      setErrorMsg("Please share at least 10 characters in your review.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post("/testimonials/submit", {
        clientName: clientName.trim(),
        companyName: companyName.trim(),
        designation: designation.trim(),
        rating,
        content: content.trim(),
      });
      const created = res.data?.data;
      if (created) {
        setReviews((prev) => [created, ...prev].slice(0, 6));
      }
      setSuccessMsg("Thank you! Your review is now live under Happy Clients.");
      setClientName("");
      setCompanyName("");
      setDesignation("");
      setRating(5);
      setContent("");
      setShowForm(false);
    } catch (err) {
      setErrorMsg(err.message || "Could not submit review right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className={`py-14 sm:py-20 ${className}`}>
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1.5px] w-8 bg-[#6D28D9]/70" />
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#6D28D9]">
                Happy Clients
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#14102B] leading-tight">
              Client Stories &amp;{" "}
              <span className="relative inline-block pb-2">
                <span className="italic font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                  Reviews
                </span>
                <svg
                  viewBox="0 0 180 12"
                  className="absolute left-0 bottom-0 w-full h-2.5 pointer-events-none"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 9C52 3 122 2 176 7"
                    stroke="#6D28D9"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4A4668] max-w-xl">
              Honest feedback from brands we work with—share your own experience anytime.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowForm((prev) => !prev);
              setErrorMsg("");
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white text-sm font-bold shadow-[0_10px_24px_-6px_rgba(98,84,232,0.45)] hover:opacity-95 transition cursor-pointer"
          >
            {showForm ? (
              <>
                <X className="w-4 h-4" /> Close Review Form
              </>
            ) : (
              <>
                <MessageSquarePlus className="w-4 h-4" /> Write a Review
              </>
            )}
          </button>
        </div>

        {successMsg && (
          <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-3.5 text-sm font-semibold text-emerald-800 flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleSubmit}
              className="mb-10 rounded-[28px] bg-white border-[1.5px] border-[#C8BDFB] p-6 sm:p-8 shadow-[0_18px_48px_-18px_rgba(98,84,232,0.22)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="text-xl font-extrabold text-[#1E1B3A]">Share Your Experience</h3>
                  <p className="text-xs sm:text-sm text-[#4A4668] mt-0.5">
                    Worked with TS Advertising? Post your review directly below.
                  </p>
                </div>

                <div className="flex items-center gap-1.5 bg-[#F5F3FF] border border-[#DCD2FF] px-3.5 py-2 rounded-full">
                  <span className="text-xs font-bold text-[#4033B9] mr-1">Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = (hoverRating || rating) >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        aria-label={`Rate ${star} stars`}
                        className="p-0.5 cursor-pointer transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            active ? "fill-[#6254E8] text-[#6254E8]" : "text-[#C8BDFB]"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-[#4033B9] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Ankit Sharma"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8FF] border border-[#D8CEFC] focus:border-[#6254E8] text-sm text-[#1E1B3A] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4033B9] mb-1.5">
                    Company / Brand
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Olive Resorts"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8FF] border border-[#D8CEFC] focus:border-[#6254E8] text-sm text-[#1E1B3A] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4033B9] mb-1.5">
                    Role / City
                  </label>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Director"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8FF] border border-[#D8CEFC] focus:border-[#6254E8] text-sm text-[#1E1B3A] outline-none"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-xs font-bold text-[#4033B9] mb-1.5">
                  Your Review *
                </label>
                <textarea
                  rows={3}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Share how TS Advertising helped your website, branding, or marketing..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8FF] border border-[#D8CEFC] focus:border-[#6254E8] text-sm text-[#1E1B3A] outline-none resize-y"
                />
              </div>

              {errorMsg && (
                <p className="mb-4 text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-4 py-2.5 rounded-xl">
                  {errorMsg}
                </p>
              )}

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 rounded-full border border-[#D8CEFC] text-sm font-semibold text-[#4A4668] hover:border-[#6254E8] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full ts-gradient-primary text-white text-sm font-bold ts-glow hover:opacity-95 transition cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Submit Review
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {loading ? (
          <CardGridSkeleton count={3} />
        ) : reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((t) => (
              <TestimonialCard key={t._id} testimonial={t} />
            ))}

            {reviews.length < 3 && !showForm && (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="group rounded-[26px] border-[1.5px] border-dashed border-[#B7A9F7] hover:border-solid hover:border-[#6D28D9] bg-[#FAF8FF] hover:bg-white p-7 flex flex-col items-center justify-center text-center gap-3 min-h-[220px] transition-all cursor-pointer"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white flex items-center justify-center shadow-[0_8px_18px_-6px_rgba(109,40,217,0.45)] group-hover:scale-105 transition-transform">
                  <MessageSquarePlus className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-base font-extrabold text-[#14102B]">Share Your Experience</p>
                  <p className="text-xs text-[#4A4668] mt-1 max-w-[230px]">
                    Worked with TS Advertising? Click here to add your review.
                  </p>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-[#F2ECFF] text-[#5B21B6] text-xs font-bold group-hover:bg-[#6D28D9] group-hover:text-white transition">
                  + Add Review
                </span>
              </button>
            )}
          </div>
        ) : (
          <div className="rounded-[26px] border-[1.5px] border-dashed border-[#C8BDFB] bg-[#FAF8FF] p-8 sm:p-10 text-center max-w-2xl mx-auto">
            <div className="flex justify-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-[#6254E8] text-[#6254E8]" />
              ))}
            </div>
            <h3 className="text-xl font-extrabold text-[#1E1B3A]">
              Be the First Happy Client to Leave a Review
            </h3>
            <p className="mt-2 text-sm text-[#4A4668]">
              Clients can share their feedback directly here—submitted reviews appear right away.
            </p>
            {!showForm && (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full ts-gradient-primary text-white text-sm font-bold ts-glow hover:opacity-95 transition cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4" /> Write a Review
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
