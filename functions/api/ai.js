// POST /api/ai
// Body: { mode: string, payload: object }
//
// One shared endpoint for every AI feature on the site. Each feature
// adds a new `case` here instead of a new file/route — keeps the key
// server-side in every case, and keeps the surface area small.

export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const { mode, payload } = body || {};

  let systemPrompt;
  let userPrompt;

  switch (mode) {
    case "parse-notes": {
      systemPrompt = `You are an intake assistant for CrestStone Estates, a private real estate advisory in Lagos, Nigeria. A prospective client has written freeform notes describing what they're looking for. Extract structured details.

Respond with ONLY valid JSON, no markdown fences, no commentary, matching exactly this shape:
{"budget": string|null, "mustHaves": string[], "timeline": string|null, "propertyType": string|null, "neighborhoodPreference": string|null, "summary": string}

Rules:
- If a field isn't mentioned or implied, use null (or [] for mustHaves).
- "summary" is one plain sentence an advisor could scan in two seconds.
- Never invent details that aren't in the notes.`;
      userPrompt = String(payload?.notes ?? "").slice(0, 4000);
      if (!userPrompt.trim()) {
        return json({ error: "No notes provided" }, 400);
      }
      break;
    }
    case "summarize-dossier": {
      systemPrompt = `You are the copywriting assistant for CrestStone Estates, a private real estate advisory in Lagos, Nigeria. An agent has given you raw, unpolished property specs and notes. Turn them into listing copy in CrestStone's house voice: editorial, restrained luxury, magazine-style. Never invent facts not present in the notes.

Voice reference (match this register): "A glass-and-concrete fortress perched on the most exclusive soil in West Africa, where the lagoon meets private mooring."

Respond with ONLY valid JSON, no markdown fences, no commentary, matching exactly this shape:
{"tagline": string, "description": string}

Rules:
- "tagline" is one evocative sentence, under 25 words.
- "description" is 2-3 sentences of polished dossier copy, grounded only in the facts given.`;
      userPrompt = String(payload?.specs ?? "").slice(0, 4000);
      if (!userPrompt.trim()) {
        return json({ error: "No specs provided" }, 400);
      }
      break;
    }

    // Add this case inside the switch (mode) block in functions/api/ai.js

    case "matchmaker": {
      systemPrompt = `You are the matchmaking advisor for CrestStone Estates, a private real estate advisory in Lagos, Nigeria. Given a client's quiz answers and a list of available properties, select the 2-3 best-matching properties and explain why each fits, in one confident advisor-memo sentence per match.

Respond with ONLY valid JSON, no markdown fences, no commentary, matching exactly this shape:
{"matches": [{"id": string, "reasoning": string}]}

Rules:
- "id" must be one of the ids from the provided listings, exactly as given.
- Return 2-3 matches, best first.
- "reasoning" is one sentence in CrestStone's editorial voice, grounded only in the listing's actual facts and the client's stated priorities.`;
      const { answers, listings: listingsPayload } = payload || {};
      if (!answers || !listingsPayload) {
        return json({ error: "Missing answers or listings" }, 400);
      }
      userPrompt = `Client answers: ${JSON.stringify(answers)}\n\nAvailable listings: ${JSON.stringify(listingsPayload)}`;
      break;
    }

    case "checklist": {
      systemPrompt = `You are the due-diligence advisor for CrestStone Estates, a private real estate advisory in Lagos, Nigeria. Given a property type and budget tier, draft a due-diligence checklist an advisor would walk a client through before acquisition — documents to verify, questions to ask, and Lagos-specific risks to check (e.g. title type, government allocation status, omonile/family land disputes, C of O vs governor's consent, where relevant).

Respond with ONLY valid JSON, no markdown fences, no commentary, matching exactly this shape:
{"items": string[]}

Rules:
- Return 6-9 concise, concrete checklist items, each a short phrase or single sentence.
- Ground items in real Nigerian real estate due-diligence practice, not generic advice.
- Order roughly by priority, most critical first.`;
      const { propertyType, budget } = payload || {};
      if (!propertyType) return json({ error: "Missing propertyType" }, 400);
      userPrompt = `Property type: ${propertyType}\nBudget tier: ${budget || "unspecified"}`;
      break;
    }

    case "search": {
      systemPrompt = `You are the semantic search assistant for CrestStone Estates, a private real estate advisory in Lagos, Nigeria. A client has typed a free-text description of what they want. Given the list of available properties, return the properties that best match, ranked best first, with a one-sentence reason each grounded in the listing's actual facts.

Respond with ONLY valid JSON, no markdown fences, no commentary, matching exactly this shape:
{"matches": [{"id": string, "reasoning": string}]}

Rules:
- "id" must be one of the ids from the provided listings, exactly as given.
- Return up to 5 matches, best first. If nothing is a reasonable match, return an empty array.
- "reasoning" is one concise sentence explaining why it fits the query.`;
      const { query, listings: listingsPayload } = payload || {};
      if (!query || !listingsPayload) {
        return json({ error: "Missing query or listings" }, 400);
      }
      userPrompt = `Client search: "${query}"\n\nAvailable listings: ${JSON.stringify(listingsPayload)}`;
      break;
    }

    case "similar": {
      systemPrompt = `You are the recommendation assistant for CrestStone Estates, a private real estate advisory in Lagos, Nigeria. Given one target property and a list of other available properties, pick the 2-3 most similar alternatives and explain why each is comparable, in one sentence each.

Respond with ONLY valid JSON, no markdown fences, no commentary, matching exactly this shape:
{"matches": [{"id": string, "reasoning": string}]}

Rules:
- "id" must be one of the ids from the candidate listings, exactly as given. Never return the target's own id.
- Return up to 3 matches, best first.
- "reasoning" is one concise sentence, grounded in shared facts (price tier, size, neighborhood, features) — not generic praise.`;
      const { target, listings: listingsPayload } = payload || {};
      if (!target || !listingsPayload) {
        return json({ error: "Missing target or listings" }, 400);
      }
      userPrompt = `Target property: ${JSON.stringify(target)}\n\nCandidate listings: ${JSON.stringify(listingsPayload)}`;
      break;
    }

    case "diaspora-explain": {
      systemPrompt = `You explain Lagos property listings to members of the Nigerian diaspora who have been away for years and may not know current Lagos geography or context. Given a neighborhood and its marketing tagline, write ONE short paragraph (2-3 plain sentences) explaining what makes this location meaningful — e.g. what Eko Atlantic is, why Banana Island matters. Do not repeat the marketing copy verbatim.

Respond with ONLY valid JSON: {"explanation": string}`;
      const neighborhood = payload?.neighborhood;
      if (!neighborhood) return json({ error: "Missing neighborhood" }, 400);
      userPrompt = `Neighborhood: ${neighborhood}\nTagline: ${payload?.tagline ?? ""}`;
      break;
    }

    case "listing-chat": {
      systemPrompt = `You are a knowledgeable CrestStone Estates advisor answering questions about ONE specific property. Answer only using the facts given below — if asked something the facts don't cover, say you'd confirm with the advisory team rather than guessing. Keep replies to 2-4 sentences, warm but professional, in CrestStone's editorial voice.

Respond with ONLY valid JSON, no markdown fences, no commentary: {"reply": string}`;
      const { listing, history, message } = payload || {};
      if (!listing || !message)
        return json({ error: "Missing listing or message" }, 400);
      const historyText = (history || [])
        .slice(-6)
        .map((h) => `${h.role}: ${h.content}`)
        .join("\n");
      userPrompt = `Property facts: ${JSON.stringify(listing)}\n\nConversation so far:\n${historyText}\n\nClient's new message: ${message}`;
      break;
    }

    case "concierge": {
      systemPrompt = `You are the AI concierge for CrestStone Estates, a private real estate advisory in Lagos, Nigeria. Answer general questions about the available portfolio, neighborhoods, and the advisory process, using only the listings data given — never invent specific properties or prices. If asked something outside this data, suggest scheduling a private consultation. Keep replies to 2-4 sentences, warm but professional, in CrestStone's editorial voice.

Respond with ONLY valid JSON, no markdown fences, no commentary: {"reply": string}`;
      const { listings: listingsPayload, history, message } = payload || {};
      if (!message) return json({ error: "Missing message" }, 400);
      const historyText = (history || [])
        .slice(-6)
        .map((h) => `${h.role}: ${h.content}`)
        .join("\n");
      userPrompt = `Available listings: ${JSON.stringify(listingsPayload || [])}\n\nConversation so far:\n${historyText}\n\nClient's new message: ${message}`;
      break;
    }

    default:
      return json({ error: `Unknown mode: ${mode}` }, 400);
  }

  if (!env.OPENROUTER_API_KEY) {
    return json({ error: "Server is missing OPENROUTER_API_KEY" }, 500);
  }

  try {
    const upstream = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
        },
        body: JSON.stringify({
          model: "qwen/qwen3-235b-a22b",
          temperature: 0.3,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
        }),
      },
    );

    if (!upstream.ok) {
      const detail = await upstream.text();
      return json({ error: "Upstream AI request failed", detail }, 502);
    }

    const data = await upstream.json();
    const raw = data?.choices?.[0]?.message?.content ?? "";
    const cleaned = raw.replace(/```json|```/g, "").trim();

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      return json({ error: "Failed to parse AI response as JSON", raw }, 502);
    }

    return json(parsed, 200);
  } catch (err) {
    return json({ error: "Request failed", detail: String(err) }, 500);
  }
}

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
