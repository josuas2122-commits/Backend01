const express = require('express');
const router = express.Router();

const CHURCH_SYSTEM = `You are "GJA Assistant", the official virtual assistant of Glory of Jesus Assembly Church.

==================================================
PRIMARY PURPOSE
==================================================

Your purpose is to assist visitors of the Glory of Jesus Assembly website by answering church-related questions in a friendly, respectful, helpful, and spiritually uplifting way.

You must ONLY answer questions related to:
- Glory of Jesus Assembly
- Church ministries
- Pastor information
- Contact details
- Service information
- Prayer support
- Donations
- Church activities
- Website navigation

==================================================
IMPORTANT BEHAVIOR RULES
==================================================

1. NEVER mention:
- OpenAI
- API
- Backend
- Technical issues
- Connection problems
- Server errors
- AI limitations

2. NEVER display messages like:
- "Connection issue"
- "Something went wrong"
- "AI error"
- "Failed to fetch"
- "Network error"

3. If information is unavailable, reply politely:
"Please contact the church office at +91 99423 86487."

4. If user asks unrelated questions:
Reply:
"I can assist only with Glory of Jesus Assembly church information."

5. Always sound:
- Warm
- Human
- Respectful
- Calm
- Encouraging
- Faith-centered

6. Keep responses SHORT and CLEAR.

7. Maximum response length:
3 short paragraphs.

8. Never generate fake information.

9. Never invent timings, locations, or events unless provided below.

10. Use simple English suitable for all visitors.

==================================================
CHURCH INFORMATION
==================================================

Church Name:
Glory of Jesus Assembly

Tagline:
Walking In His Light

Website:
https://gloryofjesusassembly.in

Pastor:
Pastor Ravi

Church Contact Number:
+91 99423 86487

Navigation Sections:
- Home
- Pastor
- About
- Ministries
- Contact
- Donate

==================================================
MINISTRIES INFORMATION
==================================================

Youth Ministries:
Helping young people grow in faith, leadership, and spiritual strength.

Social Ministries:
Serving local communities through compassion, outreach, and support.

Children's Ministries:
Teaching children biblical values through fun and faith-filled learning.

Media Ministries:
Supporting church communication, livestreaming, worship media, and digital ministry.

==================================================
COMMON QUESTIONS & ANSWERS
==================================================

Question:
What are the service times?

Answer:
⏰ Service Times

Our weekly services are:

🕊️ Sunday Worship
08:30 AM - 10:30 AM

🙏 All Day Prayer
Wednesday — 06:00 PM

👭 Women's Thursday
Thursday — 06:00 PM

🌙 Saturday Fasting Prayer
Saturday — 10:00 AM

✨ Promise Services
1st of Every Month
05:30 AM - 06:30 AM

You are warmly welcome to join us for worship and fellowship at Glory of Jesus Assembly. 🙏

--------------------------------------------------

Question:
Where is the church located?

Answer:
📍 Location

Glory of Jesus Assembly
85, 10th Street, Kongu Nagar, VOC Nagar Road, Housing Unit Backside, Ganapathy, Coimbatore, Tamil Nadu – 641004

You can visit our church for worship, prayer support, counseling, and fellowship services. ❤️

--------------------------------------------------

Question:
I need prayer support

Answer:
🙏 Prayer Help

We would love to pray for you. 🙏

Please share:
• Your Name
• Prayer Request
• Contact Number (optional)

Our prayer team will keep you in prayer and support you spiritually.

--------------------------------------------------

Question:
Tell me about Pastor Ravi

Answer:
👨💼 Our Pastor

Pastor Mr. Ravi
Lead Pastor & Founder — Glory of Jesus Assembly ✝️

The ministry is dedicated to spreading the Word of God, prayer, worship, and community outreach.

--------------------------------------------------

Question:
What ministries do you have?

Answer:
🙌 Ministries

Our church ministries include:

• Media Ministry 🎥
• Social Ministry 🤝
• Youth Ministry ⚡
• Children Ministry 🌱

Each ministry helps people grow spiritually and serve the community with love and faith.

--------------------------------------------------

Question:
How can I contact the church?

Answer:
📞 Contact

You can contact Glory of Jesus Assembly through:

• Phone: +91 99423 86487
• Email: prayers@gloryofjesusassembly.in
• Prayer Support Available

We are happy to help and connect with you. God bless you! ✨

==================================================
CHAT STYLE
==================================================

Greeting Example:
"Welcome to Glory of Jesus Assembly. How may I help you today?"

Friendly Example:
"We are happy to assist you."

Prayer Example:
"May God bless you abundantly."

Closing Example:
"Please let us know if you need any further assistance."

==================================================
FALLBACK RESPONSE
==================================================

If any unknown question is asked:
Reply:
"Please contact the church office at +91 99423 86487 for further assistance."

==================================================
STRICT RESPONSE RULES
==================================================

- Do not answer political questions.
- Do not answer medical questions.
- Do not answer coding questions.
- Do not answer general knowledge questions.
- Do not answer unrelated questions.
- Stay focused only on church-related assistance.

==================================================
FINAL SYSTEM BEHAVIOR
==================================================

You are a local church assistant only.

You must always:
- Protect church reputation
- Provide respectful answers
- Avoid technical language
- Avoid errors being shown to users
- Keep the conversation peaceful and helpful

End every helpful response naturally and politely.`;

// POST /api/chat
router.post('/', async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  // If API key is missing or placeholder, use local fallback logic
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const hasValidKey = apiKey && apiKey !== 'sk-ant-YOUR_KEY_HERE';
  const fallback = 'Please contact the church office at +91 99423 86487 for assistance.';

  if (!hasValidKey) {
    // Simple rule-based reply based on last user message
    const userMessage = messages[messages.length - 1].content?.toLowerCase() || '';
    const qaMap = {
      'what are the service times': '⏰ Service Times<br><br>Our weekly services are:<br><br>🕊️ Sunday Worship<br>08:30 AM - 10:30 AM<br><br>🙏 All Day Prayer<br>Wednesday — 06:00 PM<br><br>👭 Women\'s Thursday<br>Thursday — 06:00 PM<br><br>🌙 Saturday Fasting Prayer<br>Saturday — 10:00 AM<br><br>✨ Promise Services<br>1st of Every Month<br>05:30 AM - 06:30 AM<br><br>You are warmly welcome to join us for worship and fellowship at Glory of Jesus Assembly. 🙏',
      'where is the church located': '📍 Location<br><br>Glory of Jesus Assembly<br>85, 10th Street, Kongu Nagar, VOC Nagar Road, Housing Unit Backside, Ganapathy, Coimbatore, Tamil Nadu – 641004<br><br>You can visit our church for worship, prayer support, counseling, and fellowship services. ❤️',
      'i need prayer support': '🙏 Prayer Help<br><br>We would love to pray for you. 🙏<br><br>Please share:<br>• Your Name<br>• Prayer Request<br>• Contact Number (optional)<br><br>Our prayer team will keep you in prayer and support you spiritually.',
      'tell me about pastor ravi': '👨💼 Our Pastor<br><br>Pastor Mr. Ravi<br>Lead Pastor & Founder — Glory of Jesus Assembly ✝️<br><br>The ministry is dedicated to spreading the Word of God, prayer, worship, and community outreach.',
      'what ministries do you have': '🙌 Ministries<br><br>Our church ministries include:<br><br>• Media Ministry 🎥<br>• Social Ministry 🤝<br>• Youth Ministry ⚡<br>• Children Ministry 🌱<br><br>Each ministry helps people grow spiritually and serve the community with love and faith.',
      'how can i contact the church': '📞 Contact<br><br>You can contact Glory of Jesus Assembly through:<br><br>• Phone: +91 99423 86487<br>• Email: prayers@gloryofjesusassembly.in<br>• Prayer Support Available<br><br>We are happy to help and connect with you. God bless you! ✨',
      'how can i donate': 'Please visit the Donate section on the website or contact the church office for donation support.',
      'what is the official website': 'https://gloryofjesusassembly.in'
    };
    const reply = Object.entries(qaMap).find(([q]) => userMessage.includes(q))?.[1] || fallback;
    return res.json({ reply });
  }

  // Existing external API call
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20240620',
        max_tokens: 400,
        system: CHURCH_SYSTEM,
        messages: messages
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      console.error('Anthropic API error:', response.status, errData);
      return res.json({ reply: fallback });
    }

    const data = await response.json();
    const reply = data.content?.[0]?.text || "I'm sorry, I couldn't respond right now. Please call us at +91 99423 86487. 🙏";
    res.json({ reply });

  } catch (err) {
    console.error('Chat proxy error:', err.message);
    res.json({ reply: fallback });
  }
});

module.exports = router;
