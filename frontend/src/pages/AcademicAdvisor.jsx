import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";

export default function AcademicAdvisor() {
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Formik Setup
  const formik = useFormik({
    initialValues: {
      name: "",
      age: "",
      city: "",
      educationLevel: "",
      marks: "",
      interest: "",
      skills: "",
      favoriteSubjects: "",
      preferredLocation: "",
      studyHours: "",
      extraNotes: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      age: Yup.number().required("Age is required").min(10).max(40),
      city: Yup.string().required("City is required"),
      educationLevel: Yup.string().required("Education Level is required"),
      marks: Yup.number().required("Marks/Percentage is required"),
      interest: Yup.string().required("Interest is required"),
      skills: Yup.string().required("Skills are required"),
      favoriteSubjects: Yup.string().required("Favorite subjects are required"),
      preferredLocation: Yup.string().required("Preferred location is required"),
      studyHours: Yup.number().required("Study hours are required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      setAiResponse("");

      try {
        // 🎯 Send form data to backend (Express + OpenAI)
        const response = await axios.post("http://localhost:5000/api/ai-career", values);
        setAiResponse(response.data.aiResponse);
      } catch (error) {
        console.error("Error:", error);
        setAiResponse("⚠️ Something went wrong! Please check your backend connection.");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h2 className="text-3xl font-bold text-center mb-6 text-blue-700">
        🎓 AI-Powered Academic Advisor
      </h2>

      {/* Form */}
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white p-6 shadow-lg rounded-2xl border border-blue-100 space-y-4"
      >
        {[
          { name: "name", placeholder: "Full Name" },
          { name: "age", placeholder: "Age" },
          { name: "city", placeholder: "City" },
          {
            name: "educationLevel",
            placeholder: "Current Education Level (e.g., Intermediate, Bachelor)",
          },
          { name: "marks", placeholder: "Marks / Percentage" },
          {
            name: "interest",
            placeholder: "Your Main Interest (e.g., coding, biology, business)",
          },
          {
            name: "skills",
            placeholder: "Your Key Skills (e.g., problem-solving, communication)",
          },
          {
            name: "favoriteSubjects",
            placeholder: "Favorite Subjects (comma separated)",
          },
          {
            name: "preferredLocation",
            placeholder: "Preferred Study Location (e.g., Lahore, Karachi)",
          },
          { name: "studyHours", placeholder: "Average Study Hours per Day" },
        ].map((field, index) => (
          <div key={index}>
            <input
              type="text"
              name={field.name}
              placeholder={field.placeholder}
              className="border w-full px-3 py-2 rounded"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values[field.name]}
            />
            {formik.touched[field.name] && formik.errors[field.name] && (
              <p className="text-red-500 text-sm">{formik.errors[field.name]}</p>
            )}
          </div>
        ))}

        {/* Textarea */}
        <textarea
          name="extraNotes"
          placeholder="Write any extra notes or goals (optional)"
          className="border w-full px-3 py-2 rounded h-24"
          onChange={formik.handleChange}
          value={formik.values.extraNotes}
        />

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-700 text-white w-full py-2 rounded-lg hover:bg-blue-800 transition"
        >
          {loading ? "Analyzing with AI..." : "Get AI Recommendation"}
        </button>
      </form>

      {/* AI Response */}
      {aiResponse && (
        <div className="mt-8 p-6 bg-blue-50 rounded-2xl shadow-lg whitespace-pre-line">
          <h3 className="text-2xl font-semibold text-blue-800 mb-2">🎯 AI Recommendation</h3>
          <p className="text-gray-800 leading-relaxed">{aiResponse}</p>
        </div>
      )}
    </div>
  );
}
