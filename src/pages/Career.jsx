import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getUser } from "../utils/storage";
import { apiCall } from "../config/api";

function Career() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [careerText, setCareerText] = useState("");

  useEffect(() => {
    const email = getUser();
    if (!email) {
      navigate("/login");
      return;
    }
    fetchCareer(email);
  }, [navigate]);

  // ✅ Clean & format AI markdown properly - STRICT formatting enforcement
  const cleanAIText = (text) => {
    if (!text || typeof text !== "string") return "";

    let cleaned = text
      .replace(/```markdown/g, "")
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // Remove numbered lists (convert to bullets)
    cleaned = cleaned.replace(/^\d+\.\s+/gm, "- ");

    // Fix merged headings/text patterns
    // Pattern: "SkillsCore Skills:" or "Skills to LearnCore Skills:"
    cleaned = cleaned.replace(/([a-zA-Z])(#{1,6}\s)/g, "$1\n\n$2");
    cleaned = cleaned.replace(/(#{1,6}[^\n]+)([a-zA-Z])/g, "$1\n\n$2");
    cleaned = cleaned.replace(/([a-zA-Z])\s+([A-Z][a-z]+\s*:)/g, "$1\n\n### $2");

    // Ensure headings are properly formatted (fix "##Skills" -> "## Skills")
    cleaned = cleaned.replace(/(#{1,6})([^\s#])/g, "$1 $2");

    // Ensure proper spacing around headings
    cleaned = cleaned.replace(/([^\n])\n(#{1,6}\s)/g, "$1\n\n$2");
    cleaned = cleaned.replace(/(#{1,6}[^\n]+)\n([^\n#\s-])/g, "$1\n\n$2");

    // Ensure blank lines before bullet lists
    cleaned = cleaned.replace(/([^\n])\n(-\s)/g, "$1\n\n$2");

    // Ensure every bullet is on its own line (fix inline bullets)
    cleaned = cleaned.replace(/([^\n])\s+(-\s)/g, "$1\n$2");

    // Remove excessive blank lines (more than 2 consecutive)
    cleaned = cleaned.replace(/\n{3,}/g, "\n\n");

    // Trim and ensure clean start
    cleaned = cleaned.trim();

    return cleaned;
  };

  const fetchCareer = async (email) => {
    try {
      setLoading(true);
      setError("");

      console.log("🔍 Fetching profile for email:", email);

      // Step 1: Fetch profile
      const profileRes = await apiCall(`/api/profile/${email}`);
      const profile = profileRes?.profile;

      if (!profile) {
        throw new Error("Profile not found. Please complete your profile.");
      }

      console.log("✅ Profile fetched:", {
        branch: profile.branch,
        year: profile.year,
        interest: profile.interest,
        daily_time: profile.daily_time,
      });

      // Step 2: Validate profile fields before sending to backend
      if (!profile.branch || !profile.year || !profile.interest || !profile.daily_time) {
        throw new Error("Profile is incomplete. Please update your profile with all required fields.");
      }

      // Step 3: Call AI endpoint
      console.log("🤖 Calling AI career endpoint...");
      const aiRes = await apiCall("/api/ai/career", {
        method: "POST",
        body: JSON.stringify({
          email: email,
          branch: profile.branch,
          year: profile.year,
          interest: profile.interest,
          daily_time: profile.daily_time,
        }),
      });

      console.log("✅ AI API response received:", {
        hasRoadmap: !!aiRes?.roadmap,
        hasCareerPath: !!aiRes?.career_path,
        hasMessage: !!aiRes?.message,
      });

      // Step 4: Extract roadmap text
      const rawText =
        aiRes?.roadmap ||
        aiRes?.result ||
        aiRes?.data ||
        aiRes?.text ||
        "";

      if (!rawText) {
        throw new Error("AI returned empty roadmap. Please try again.");
      }

      // Step 5: Clean and format the text
      const cleanedText = cleanAIText(rawText);

      if (!cleanedText) {
        throw new Error("AI returned empty roadmap after formatting.");
      }

      console.log("✅ Roadmap cleaned and ready to display");
      setCareerText(cleanedText);
    } catch (err) {
      console.error("❌ Career fetch error:", err);
      setError(err.message || "Failed to load career plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ---------- UI STATES ----------

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg">
        Loading your career roadmap...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-center px-4">
        {error}
      </div>
    );
  }

  if (!careerText) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-semibold">No roadmap received.</h2>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-indigo-600 text-white px-6 py-2 rounded"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  // ---------- MAIN RENDER ----------

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Your Career Roadmap
        </h1>

        <div className="prose max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {careerText}
          </ReactMarkdown>
        </div>

        <button
          onClick={() => navigate("/dashboard")}
          className="mt-8 w-full bg-indigo-600 text-white py-3 rounded hover:bg-indigo-700 transition"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}

export default Career;
