import React, { useState } from "react";

import PriceTag from "./PriceTag";
import { callAI } from "../lib/api";
import { listings } from "../data/content";

const STEPS = [
  {
    id: "primaryGoal",
    question: "What is the primary objective for your next acquisition?",
    options: [
      {
        value: "primary",
        label: "Primary Residence (Generational estate for family living)",
      },
      {
        value: "repatriation",
        label: "Diaspora Repatriation (A secure, high-end base when in Lagos)",
      },
      {
        value: "yield",
        label: "Capital Preservation & Yield (High-liquidity rental asset)",
      },
    ],
  },
  {
    id: "geography",
    question: "Which geographical layout complements your lifestyle ecosystem?",
    options: [
      {
        value: "island-privacy",
        label: "Secured Island Exclusivity (Banana Island / Ikoyi Close)",
      },
      {
        value: "urban-frontier",
        label: "High-Rise Architectural Modernism (Eko Atlantic)",
      },
      {
        value: "coastal-retreat",
        label: "Waterfront / Peninsula Living (Lekki Phase 1 / Right Side)",
      },
    ],
  },
  {
    id: "lifestyle",
    question: "Select your non-negotiable architectural or lifestyle demand:",
    options: [
      { value: "boating", label: "Private Jet-Ski / Boat Jetty Access" },
      {
        value: "automation",
        label: "Full Automation, Zero-Grid Reliance, & High Security",
      },
      {
        value: "views",
        label: "Panoramic Mid-Air Penthouses with Unobstructed Vistas",
      },
    ],
  },
];

export default function MatchmakerQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [expandedMatch, setExpandedMatch] = useState(null);

  const handleOptionSelect = (value) => {
    const updatedAnswers = { ...answers, [STEPS[currentStep].id]: value };
    setAnswers(updatedAnswers);

    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit(updatedAnswers);
    }
  };

  const handleSubmit = async (finalAnswers) => {
    setLoading(true);
    try {
      const lean = listings.map(
        ({ id, name, neighborhood, priceUsd, beds, baths, sqm }) => ({
          id,
          name,
          neighborhood,
          priceUsd,
          beds,
          baths,
          sqm,
        }),
      );

      const data = await callAI("matchmaker", {
        answers: finalAnswers,
        listings: lean,
      });

      const finalMatches = data.matches
        .map((match) => {
          const fullItem = listings.find((item) => item.id === match.id);
          return fullItem ? { ...fullItem, reasoning: match.reasoning } : null;
        })
        .filter(Boolean);

      setRecommendations(finalMatches);
      setCurrentStep(STEPS.length);
    } catch (error) {
      console.error("Matchmaker Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentStep(0);
    setRecommendations([]);
    setExpandedMatch(null);
  };

  // 1. Loading State
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-12 h-12 border-2 border-charcoal/20 border-t-gold-deep rounded-full animate-spin mb-6"></div>
        <p className="font-serif italic text-charcoal/70 tracking-wide text-lg">
          Consulting the portfolio matrix...
        </p>
        <p className="text-xs text-charcoal/40 mt-1 uppercase tracking-wider">
          Curating bespoke matches for your signature profile
        </p>
      </div>
    );
  }

  // 2. Results Screen State
  if (currentStep === STEPS.length) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <div className="text-center mb-12">
          <span className="text-xs tracking-[0.25em] text-gold-deep uppercase font-semibold block mb-2">
            Curated Results
          </span>
          <h2 className="font-serif text-3xl text-charcoal">
            Your Portfolio Matches
          </h2>
          <p className="text-sm text-charcoal/60 mt-2">
            Based on your private criteria, our advisory isolates the following
            holdings:
          </p>
        </div>

        <div className="space-y-8">
          {recommendations.map((item) => (
            <div
              key={item.id}
              className="border border-charcoal/10 bg-ivory/50 p-6 md:p-8 transition-all hover:border-gold-deep hover:bg-ivory/40"
            >
              <div className="md:flex justify-between items-start gap-6">
                <div className="flex-1">
                  <span className="text-xs tracking-wider uppercase text-charcoal/40 font-medium block mb-1">
                    {item.neighborhood}
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal mb-2">
                    {item.name}
                  </h3>
                  <div className="mb-4">
                    <PriceTag priceUsd={item.priceUsd} size="md" />
                  </div>
                  <p className="text-xs text-charcoal/50 uppercase tracking-widest mb-4">
                    {item.beds} Beds &nbsp;•&nbsp; {item.baths} Baths
                    &nbsp;•&nbsp; {item.sqm} SQM
                  </p>
                </div>

                <button
                  onClick={() =>
                    setExpandedMatch(expandedMatch === item.id ? null : item.id)
                  }
                  className="mt-4 md:mt-0 text-xs tracking-widest text-gold-deep font-medium uppercase border border-gold-deep/30 px-4 py-2 hover:bg-gold-deep hover:text-ivory transition-colors whitespace-nowrap"
                >
                  {expandedMatch === item.id
                    ? "Hide Advisor Memo"
                    : "View Advisor Memo"}
                </button>
              </div>

              {/* Expandable Reasoning Display (#7 feature) */}
              {expandedMatch === item.id && (
                <div className="mt-6 pt-6 border-t border-charcoal/10 bg-gold-deep/5 p-4 italic text-sm text-charcoal/80 leading-relaxed font-serif">
                  <strong className="block text-xs uppercase font-sans tracking-widest text-gold-deep font-semibold not-italic mb-2">
                    Strategic Rationale:
                  </strong>
                  "{item.reasoning}"
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={resetQuiz}
            className="text-xs uppercase tracking-[0.18em] border border-charcoal text-charcoal px-8 py-3.5 hover:bg-charcoal hover:text-ivory transition-colors"
          >
            Re-evaluate Profile
          </button>
        </div>
      </div>
    );
  }

  // 3. Active Step State
  const currentQuestion = STEPS[currentStep];
  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="mb-8 flex justify-between items-center text-xs text-charcoal/40 tracking-widest uppercase">
        <span>CrestStone Advisory Quiz</span>
        <span>
          Step {currentStep + 1} of {STEPS.length}
        </span>
      </div>

      <div className="w-full bg-charcoal/5 h-[2px] mb-10">
        <div
          className="bg-gold-deep h-[2px] transition-all duration-300"
          style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
        />
      </div>

      <h2 className="font-serif text-2xl md:text-3xl text-charcoal mb-8 leading-snug">
        {currentQuestion.question}
      </h2>

      <div className="space-y-4">
        {currentQuestion.options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleOptionSelect(option.value)}
            className="w-full text-left border border-charcoal/20 bg-ivory p-5 font-sans text-sm text-charcoal transition-all hover:border-gold-deep hover:bg-gold-deep hover:text-ivory flex justify-between items-center group"
          >
            <span>{option.label}</span>
            <span className="text-lg text-charcoal/20 group-hover:text-ivory transition-colors font-light">
              →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
