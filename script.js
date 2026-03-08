let currentStep = 1;
const TOTAL_STEPS = 4;
let selectedChallenges = [];

// Form Navigation
const stepTitles = {
  1: { t: "Let's build your prayer plan.", d: "First, tell us where you currently stand." },
  2: { t: "The 9-to-5 Reality.", d: "How does your daily work life actually operate?" },
  3: { t: "The Inner Architecture.", d: "Let's diagnose the psychological friction." },
  4: { t: "Tactical Obstacles.", d: "What specific things are stopping you right now?" }
};

function updateFormUI() {
  document.querySelectorAll('.form-step').forEach(el => el.classList.remove('active'));
  document.getElementById(`step-${currentStep}`).classList.add('active');
  document.getElementById('stepIndicator').innerText = `Step ${currentStep} of ${TOTAL_STEPS}`;
  document.getElementById('stepTitle').innerText = stepTitles[currentStep].t;
  document.getElementById('stepDesc').innerText = stepTitles[currentStep].d;
  document.getElementById('progressBar').style.width = `${(currentStep / TOTAL_STEPS) * 100}%`;
}

function nextStep(stepNumber) {
  if (validateStep(stepNumber)) { currentStep++; updateFormUI(); }
  else { document.getElementById('errorPopup').style.display = 'flex'; }
}

function prevStep(stepNumber) { currentStep--; updateFormUI(); }

function validateStep(stepIndex) {
  let isValid = true;
  if (stepIndex === 1) {
    if (document.getElementById('name').value.trim() === '') {
      document.getElementById('grp-name').classList.add('error-state'); isValid = false;
    }
    if (document.getElementById('currentSolat').value === '') {
      document.getElementById('grp-currentSolat').classList.add('error-state'); isValid = false;
    }
    if (document.querySelectorAll('input[name="missedSolat"]:checked').length === 0) {
      document.getElementById('grp-missedSolat').classList.add('error-state'); isValid = false;
    }
  }
  else if (stepIndex === 2) {
    ['workHours', 'jobNature', 'commute', 'musalla', 'culture'].forEach(id => {
      if (document.getElementById(id).value === '') {
        document.getElementById('grp-' + id).classList.add('error-state'); isValid = false;
      }
    });
  }
  else if (stepIndex === 3) {
    ['internalStruggle', 'skipTrigger', 'readiness'].forEach(id => {
      if (document.getElementById(id).value === '') {
        document.getElementById('grp-' + id).classList.add('error-state'); isValid = false;
      }
    });
  }
  return isValid;
}

function showView(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function removeError(element) {
  const group = element.closest('.input-group');
  if (group) group.classList.remove('error-state');
}

function handleMissedSolat(checkbox) {
  const label = checkbox.closest('.checkbox-label');
  const group = checkbox.closest('.input-group');
  if (checkbox.checked) { label.classList.add('active'); }
  else { label.classList.remove('active'); }
  if (document.querySelectorAll('input[name="missedSolat"]:checked').length > 0 && group) {
    group.classList.remove('error-state');
  }
}

function handleCheckbox(checkbox) {
  const label = checkbox.closest('.checkbox-label');
  const group = checkbox.closest('.input-group');
  const val = checkbox.value;
  if (checkbox.checked) {
    label.classList.add('active');
    if (!selectedChallenges.includes(val)) selectedChallenges.push(val);
  } else {
    label.classList.remove('active');
    selectedChallenges = selectedChallenges.filter(v => v !== val);
  }
  if (selectedChallenges.length > 0 && group) group.classList.remove('error-state');
}

// ══ CORE GENERATION ══
function generateStrategy() {
  if (selectedChallenges.length === 0) {
    document.getElementById('grp-challenges').classList.add('error-state');
    document.getElementById('errorPopup').style.display = 'flex';
    return;
  }

  const name = document.getElementById('name').value.trim();
  const level = document.getElementById('currentSolat').value;
  const hours = document.getElementById('workHours').value;
  const jobNature = document.getElementById('jobNature').value;
  const commute = document.getElementById('commute').value;
  const musalla = document.getElementById('musalla').value;
  const culture = document.getElementById('culture').value;
  const struggle = document.getElementById('internalStruggle').value;
  const trigger = document.getElementById('skipTrigger').value;

  // 1. Header Texts
  document.getElementById('resGreeting').textContent = `Prepared exclusively for ${name}`;
  const headings = { '0': "The Reset Protocol.", '1': "The Ascent Protocol.", '3': "The Consistency Protocol.", '5': "The Mastery Protocol." };
  document.getElementById('resTitle').textContent = headings[level] || "The Protocol.";
  document.getElementById('resMotivation').textContent = "Based on your answers, here is a practical prayer plan built around your actual work schedule and real daily struggles.";

  // 2. Primary Directive
  const missedSolatNodes = document.querySelectorAll('input[name="missedSolat"]:checked');
  const missedSolats = Array.from(missedSolatNodes).map(n => n.value);

  const primaryDirectivesData = {
    fajr: {
      waktu: "Fajr", msg1: "Fajr is hard, especially when you are tired from work and life.", msg2: "But Fajr is your first win of the day. If you win Fajr, you set the tone for everything else.",
      tips: ["<strong>Sleep with intention:</strong> Before you sleep, say: \"Tomorrow I want to wake up for Fajr, Ya Allah please help me.\" Put your phone away from your bed so you must stand up.", "<strong>Use 2 alarms, not 1:</strong> Set one alarm to wake up, one 5 minutes later to remind you: \"Talk to Allah before the world talks to you.\"", "<strong>Keep it very simple:</strong> You do not need long worship. Just: wake up, make wudhu, pray 2 rakaat Fajr, short du'a, back to rest if needed.", "<strong>Make Fajr your \"secret meeting\":</strong> Remind yourself: This is the quiet time when nobody needs you. Your boss, your clients, your family – all are sleeping. But your Rabb is waiting.", "<strong>Reward yourself after Fajr:</strong> After you pray, do something you enjoy: a nice coffee, short walk, or 5 minutes reading. Train your brain to connect Fajr with peace."],
      reminder: "You are not weak because you struggle with Fajr. You are strong because you keep trying. Every Fajr you catch is a big victory, even if yesterday you missed it."
    },
    dhuhr: {
      waktu: "Dhuhr", msg1: "Work can make you forget Dhuhr. Many meetings, many emails, many tasks.", msg2: "But Dhuhr is your \"reset button\" in the middle of your workday.",
      tips: ["<strong>Block it in your calendar:</strong> Put \"Dhuhr break\" as a calendar event, just like an important meeting. Even if it is 10–15 minutes, protect that time.", "<strong>Pray at the earliest chance:</strong> Right after the time enters and you get a small gap, just go. Do not wait for the \"perfect break\" – it usually never comes.", "<strong>Keep a mini wudhu kit:</strong> Tissue, small bottle of water (if needed), deodorant. This makes it easier and more comfortable to pray at office or surau.", "<strong>Use Dhuhr to calm stress:</strong> When work feels heavy, tell yourself: \"Let me unload my stress in sujud, then continue.\" You will often come back more clear and calm.", "<strong>If colleagues ask, be confident:</strong> \"I just need 10 minutes to pray.\" Most people will respect you when you respect your own prayer."],
      reminder: "Your rizq is not from your boss. Your rizq is from Allah. Pausing for Dhuhr does not reduce your productivity. It brings barakah into your time and work."
    },
    asr: {
      waktu: "Asr", msg1: "Asr is when energy is low and your mind is already tired from the day.", msg2: "But Asr is the bridge between your busy day and your peaceful evening.",
      tips: ["<strong>Link Asr to one daily event:</strong> For example: \"When I finish this meeting / task / tea break, I will pray Asr immediately.\" Attach it to something you already do every day.", "<strong>Set an alarm with a short message:</strong> \"Asr = last chance to protect today's deeds.\" When it rings, stand up and move, do not think too long.", "<strong>Use Asr as \"closing\" your workday:</strong> Before you pack up or log off, pray Asr. Treat it as your official sign that work is ending and personal time is starting.", "<strong>Move your body a bit before Asr:</strong> Stand, stretch, walk to the surau. Physical movement helps wake you up and reduce laziness.", "<strong>Keep salah short but conscious:</strong> Even if you are tired, just focus on doing the basics well: wudhu, standing, reciting slowly, making sincere du'a."],
      reminder: "Many people lose Asr because of work and tiredness. If you protect Asr, you are already different. You are choosing Allah over your comfort."
    },
    maghrib: {
      waktu: "Maghrib", msg1: "Maghrib time can be chaos: traffic, family, errands, dinner, notifications.", msg2: "But Maghrib is your invitation to come home to Allah before the night really begins.",
      tips: ["<strong>Plan around Maghrib, not the other way:</strong> Decide: \"At Maghrib, I stop whatever I am doing and pray. After that, I continue.\" Make your schedule fit the prayer.", "<strong>If you are on the road, prepare earlier:</strong> Check the time before you drive. If you might be stuck, look for a nearby surau/masjid on your route.", "<strong>Create a \"Maghrib routine\" at home:</strong> When Adzan starts: TV off, phone down, lights a bit softer, everyone knows \"this is prayer time\".", "<strong>Make it a family or friend moment:</strong> If possible, pray with someone else. It becomes easier and more beautiful when done together.", "<strong>Keep distractions away for 15–20 minutes:</strong> No scrolling, no calls (unless urgent). Just: wudhu, Maghrib, short du'a or a few verses of Qur'an."],
      reminder: "Maghrib is very short. Missing it becomes a habit if you are not careful. Protecting Maghrib is like putting a strong lock on your day's deeds."
    },
    isha: {
      waktu: "Isha", msg1: "By Isha, you are exhausted. You want to relax, watch something, scroll, or sleep.", msg2: "But Isha is like your \"final report\" of the day to Allah.",
      tips: ["<strong>Do not delay Isha without reason:</strong> As soon as you are settled at home or done with your last activity, pray Isha. Don't wait until you are half asleep.", "<strong>Use Isha as your \"day closer\":</strong> Tell yourself: \"My day is not complete until I pray Isha.\" After Isha, you can fully relax with a clean heart.", "<strong>Connect it with your night routine:</strong> Remove makeup, brush teeth, change clothes, then pray Isha. Make it part of your \"getting ready to sleep\" habits.", "<strong>If you are very tired, keep it short:</strong> Pray 4 rakaat Isha with basic surahs you know. Focus on one sincere du'a in sujud. Quality is not about length. It is about the heart.", "<strong>Reduce screen time before Isha:</strong> Phone and shows make you forget time. Set a reminder: \"Stop at this time, pray Isha, then continue if needed.\""],
      reminder: "Sleeping after Isha with your salah done is a huge blessing. You end the day in obedience, not in regret. That is a beautiful way to meet the night."
    }
  };

  let pdHTML = '';
  missedSolats.forEach(solat => {
    const pd = primaryDirectivesData[solat];
    pdHTML += `
      <div class="core-action-wrap fade-in" style="animation-delay: 0.1s; margin-bottom: 40px;">
        <span class="label">Target: Secure ${pd.waktu}</span>
        <h3 style="font-size: 1.85rem; margin-bottom: 12px; color: var(--primary); font-family: 'Playfair Display', serif; font-weight: 700; line-height: 1.3;">${pd.msg1}</h3>
        <p style="font-size: 1.1rem; color: #444; font-weight: 500; max-width: 550px; margin: 0 auto 25px; line-height: 1.6;">${pd.msg2}</p>
        <div style="background: #fff; border: 1px solid var(--border); border-radius: 8px; padding: 25px; text-align: left; max-width: 600px; margin: 0 auto 25px;">
          <h4 style="font-size: 0.95rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: var(--primary); margin-bottom: 15px; border-bottom: 1px solid var(--border-soft); padding-bottom: 8px;">Simple Tips</h4>
          <ul style="list-style: none; padding-left: 0; margin: 0; font-size: 1.05rem; color: #111; line-height: 1.6;">
            ${pd.tips.map(t => `<li style="position: relative; padding-left: 20px; margin-bottom: 15px;"><span style="position: absolute; left: 0; top: 0; color: var(--accent-dark); font-weight: bold;">—</span>${t}</li>`).join('')}
          </ul>
        </div>
        <p style="font-size: 1.15rem; font-style: italic; color: var(--accent-dark); font-weight: 600; max-width: 550px; margin: 0 auto; line-height: 1.5;">"${pd.reminder}"</p>
      </div>
    `;
  });
  document.getElementById('primaryDirectiveContainer').innerHTML = pdHTML;

  // 3. Chapter: The Inner Work
  const struggleStrategy = {
    guilt: { t: "The Guilt Trap", d: "You feel that because you missed so many prayers, you are too 'dirty' to stand before Allah. This is a deception.", s: "The act of starting again is the repentance. Do not try to make up for all missed prayers at once. Commit to just ONE prayer today. The moment you say Allahu Akbar, your slate for that moment is wiped clean." },
    consistency: { t: "The Motivation Myth", d: "You rely on sudden bursts of 'Iman' (faith) to pray. When the feeling fades, the habit dies.", s: "Stop treating prayer as an emotional experience, treat it as a physical system. Implement 'Habit Stacking'. Tie your prayer to an existing unbreakable habit." },
    focus: { t: "Robotic Prayer", d: "Your body is on the mat, but your brain is still writing emails and solving work problems.", s: "You lack a transition phase. Implement the '60-Second Buffer'. Before raising your hands, sit on the mat and take 3 deep breaths to leave the Dunya outside." },
    fatigue: { t: "Mental Burnout", d: "By the time prayer time arrives, you are physically and mentally exhausted. Prayer feels like a heavy chore.", s: "Lower the barrier to entry. Strip your prayer down to the absolute minimalist Fardhu (mandatory parts). Skip the long Surahs and Sunnah for now. Get in, connect, and get out." },
    knowledge: { t: "Performance Anxiety", d: "You feel embarrassed because you have forgotten the recitations or feel your Arabic is terrible.", s: "Allah judges the effort, not the pronunciation. If you forget a Surah, recite Al-Fatihah and repeat it. The physical act of submitting is more important right now." }
  };
  const triggerStrategy = {
    stress: { t: "Trigger: Work Crisis", d: "When deadlines loom or a crisis hits, prayer is the first thing you sacrifice to 'save time'.", s: "Recognize that skipping prayer during a crisis removes the Barakah. Next time you panic, force yourself to step away for 5 minutes to return sharper." },
    social: { t: "Trigger: Social Settings", d: "You skip prayer because you are too shy to excuse yourself when with non-praying friends.", s: "Pre-frame your exit. When you sit down, immediately say: 'Hey guys, I'll need to step away for 10 minutes soon.' Setting the expectation early removes awkwardness." },
    travel: { t: "Trigger: Broken Routine", d: "Being out of your normal environment (traveling, site visits) completely destroys your discipline.", s: "Build a 'Nomad Kit'. Keep a travel mat and a small spray bottle for Wudhu in your bag at all times. A clean quiet corner is valid." },
    weekend: { t: "Trigger: Weekend Collapse", d: "Without the structure of your 9-to-5 job, you sleep in and miss your prayer windows entirely.", s: "You need artificial structure. Set specific hard alarms on your phone just for weekends. Treat it with the same urgency as a Monday meeting." },
    home: { t: "Trigger: The Evening Crash", d: "You survive the work day, but the moment you get home and sit on the couch, you are too lazy to get up.", s: "The 'No-Sit Rule'. When you arrive home, do not change clothes, do not open the fridge, and absolutely do not sit on the couch until you have prayed." }
  };
  const st = struggleStrategy[struggle]; const tr = triggerStrategy[trigger];
  document.getElementById('diagnosisCard').innerHTML = `
    <p><strong>${st.t}:</strong> ${st.d} <br><em>Solution:</em> ${st.s}</p>
    <p><strong>${tr.t}:</strong> ${tr.d} <br><em>Counter-Attack:</em> ${tr.s}</p>
  `;

  // 4. Chapter: Timeline
  const schedules = {
    standard: [{ n: "Fajr", t: "Dawn", d: "Pray the moment you wake up. Do not check emails or messages yet." }, { n: "Dhuhr", t: "Midday", d: "Take your break. Eat first, then pray right after before returning to tasks." }, { n: "Asr", t: "Afternoon", d: "Take a 10-minute break around 4:30 PM. Treat it exactly like a coffee run." }, { n: "Maghrib", t: "Dusk", d: "Pray immediately upon arriving home. Do not sit down first." }, { n: "Isha", t: "Night", d: "Complete this before you eat dinner or begin your evening wind-down." }],
    early: [{ n: "Fajr", t: "Pre-Commute", d: "Pray right at Adhan before you rush out the door for work." }, { n: "Dhuhr", t: "Early Lunch", d: "Step away slightly early to avoid the peak lunch-hour crowd." }, { n: "Asr", t: "Clock Out", d: "Pray right before leaving the office so you aren't caught in traffic." }, { n: "Maghrib", t: "Arrival", d: "You are safely home. Settle the mind and pray on time." }, { n: "Isha", t: "Rest Prep", d: "Pray early. You require adequate rest for tomorrow's early start." }],
    late: [{ n: "Fajr", t: "Morning", d: "Set an alarm. Your late start provides ample opportunity to wake for this." }, { n: "Dhuhr", t: "Arrival", d: "Pray at home before leaving, or the absolute moment you arrive at the office." }, { n: "Asr", t: "Mid-Shift", d: "Step away during peak afternoon hours. Strictly block this time." }, { n: "Maghrib", t: "Crunch Time", d: "The window is narrow. Know exactly where you will pray today." }, { n: "Isha", t: "Post-Work", d: "Pray immediately upon returning from your late evening shift." }]
  };
  document.getElementById('solatTimes').innerHTML = schedules[hours || 'standard'].map(s => `<li class="time-item"><div class="time-name">${s.n}</div><div class="time-detail"><span class="time-tag">${s.t}</span><span class="time-desc">${s.d}</span></div></li>`).join('');

  // 5. Chapter: Office Culture
  const cultureData = {
    supportive: {
      title: "Highly Supportive",
      msg: "You are in the best environment possible! Your company supports you, and your colleagues share your values. But sometimes, when it is too easy, we take it for granted and still delay our prayers.",
      tips: ["<strong>Follow the crowd:</strong> When you see your colleagues standing up to go to the surau, just follow them. Do not say, 'I will go later.' Let positive peer pressure work for you.", "<strong>Find a prayer buddy:</strong> Agree with a close work friend: <em>'If you see me still at my desk at 1:30 PM, please pull me to the surau.'</em>", "<strong>Lead by example:</strong> If you notice a junior staff member who seems shy to leave their desk, invite them to walk with you. Helping them will keep you consistent too."],
      outro: "Having a supportive office is a huge blessing from Allah. Show your gratitude for this blessing by actually using the surau. Don't be the only one missing out on the barakah!"
    },
    neutral: {
      title: "Neutral Environment",
      msg: "Nobody is stopping you, but nobody is encouraging you either. In this environment, you have total freedom, which means you need 100% self-discipline. You have to be your own boss when it comes to your faith.",
      tips: ["<strong>Just go, no need to over-explain:</strong> You do not need to make a big announcement. Just stand up, take your wudhu, and go. Treat it as normally as going to the restroom or making coffee.", "<strong>Set your own fixed schedule:</strong> Since nobody will remind you, your phone alarm is your best friend. When it rings, respect it like a calendar invite.", "<strong>Build the 'known routine':</strong> If you go at the exact same time every day, your colleagues will naturally learn your routine and stop looking for you during those 15 minutes."],
      outro: "When nobody is watching or pushing you, your prayer becomes incredibly sincere. You are standing up purely because you want to meet Allah. That builds true spiritual strength."
    },
    strict: {
      title: "Strict Environment",
      msg: "This is highly stressful. It feels like you are forced to choose between keeping your job safe and keeping your faith strong. But remember, there is always a smart way to manage both.",
      tips: ["<strong>Talk to your manager professionally:</strong> Don't ask for a 'long break.' Ask for a specific, micro-break. Say: <em>'Boss, I just need exactly 10 minutes at 1:30 PM for my daily prayer. I will make sure my tasks are covered.'</em>", "<strong>Combine with legal breaks:</strong> If you really cannot leave, do your best to fit Zohor into your lunch hour, and perform Asr right before you clock out or during a quick toilet break.", "<strong>Be extremely efficient:</strong> Take wudhu quickly. Pray only the Fardhu (obligatory 4 rakaat). You can finish a valid prayer in just 5 minutes. Save the long du'as for later.", "<strong>Team up for coverage:</strong> Make a deal with a trusted colleague: <em>'Can you watch my screen for 10 minutes? I will cover for you next.'</em>"],
      outro: "Allah knows exactly how hard it is for you. Protecting your prayer in a strict, difficult environment brings immense blessings to your income. Your effort here is a massive proof of your faith."
    },
    solo: {
      title: "The Only Muslim",
      msg: "It can feel lonely and awkward. You might worry that your boss or colleagues will think you are wasting time or being weird. But in reality, you are the ambassador of Islam in your workplace.",
      tips: ["<strong>Educate them softly:</strong> Non-Muslims are often very respectful once they understand. Keep it simple: <em>'Hey team, as a Muslim, I take a short 10-minute prayer break in the afternoon. I'll be right back!'</em>", "<strong>Be confident, not apologetic:</strong> Do not act like you are doing something wrong or sneaking away. Walk to your prayer spot with confidence. Professionalism and faith go hand in hand.", "<strong>Find your safe zone:</strong> If there is no surau, find a clean, quiet corner, a fitting room, or an empty meeting room.", "<strong>Let your work shine:</strong> The best way to make them respect your prayer time is to be a great employee. When they see you work hard and deliver results, they will never question your breaks."],
      outro: "You might be the only one bowing your head to Allah in that entire building. Imagine how loved you are by the Creator for keeping His name alive in that space. You are never truly alone."
    }
  };
  const cult = cultureData[culture];
  document.getElementById('cultureCard').innerHTML = `
    <div class="playbook-card">
      <h4>Culture: ${cult.title}</h4>
      <p class="intro">${cult.msg}</p>
      <ul>${cult.tips.map(t => `<li>${t}</li>`).join('')}</ul>
      <p class="outro">"${cult.outro}"</p>
    </div>
  `;

  // 6. Chapter: Role & Logistics
  const roleData = {
    desk: {
      title: "Desk Bound (Always at your PC)", msg: "When you are staring at a screen for hours, time flies. You tell yourself, 'Just let me finish this one email,' and suddenly, the prayer time is almost over. But your brain and body need a break, and Allah is calling you for it.",
      tips: ["<strong>The 5-Minute Rule:</strong> When the Adzan goes off, tell yourself you will only step away for 5 minutes. Do not think about the heavy tasks. Just get up.", "<strong>Tie it to a habit:</strong> Every time you get up to go to the toilet or get coffee, take your wudhu. If you already have wudhu, praying at your desk or the office surau feels 80% easier.", "<strong>Screen alarms, not phone alarms:</strong> Use a popup reminder on your laptop. When the screen blocks your work for 10 seconds to remind you to pray, it breaks your 'deep work' trance.", "<strong>Keep a prayer kit at your desk:</strong> Put your prayer mat, telekung, or clean slippers right under your desk where you can see them. Let them be a physical reminder."],
      outro: "Stepping away from your keyboard to pray will not ruin your focus; it will refresh it. Solat is the ultimate mental reset. You will come back to your desk with a clearer mind and barakah in your work."
    },
    meetings: {
      title: "Meeting Heavy (Back-to-back calls)", msg: "You don't always control your own time. Your calendar is filled by bosses, clients, and team members. But remember: You schedule time to speak to VIPs every day, and Allah is the ultimate VIP.",
      tips: ["<strong>Defend your calendar:</strong> Block out 15 minutes as 'Busy' or 'Private Time' on your Google/Outlook calendar during Zohor and Asar windows. Treat it like a strict meeting with the CEO.", "<strong>Stay in Wudhu:</strong> If you have a 2-hour meeting, take wudhu <em>before</em> you go in. The moment the meeting ends, you can rush straight to the surau before the next meeting starts.", "<strong>Ask for a 10-minute buffer:</strong> It is okay to say, <em>'Hi team, I have back-to-back calls today. Can we start this meeting 10 minutes later so I can catch my prayer?'</em> People respect professionals who have strong personal boundaries.", "<strong>Lower your perfectionism:</strong> If you only have 5 minutes between Zoom calls, keep it basic. Do the obligatory (fardhu) acts of wudhu and pray the 4 rakaat smoothly."],
      outro: "You are working hard to impress clients and managers, but real success comes from the One who controls their hearts. Don't lose the Provider while chasing the provision."
    },
    mobile: {
      title: "On the Move (Site Visits / Travel)", msg: "Traffic jams, hot weather, sweaty clothes, and unpredictable schedules. Praying when you are on the move is physically the hardest. But the reward is also the highest because of your extra effort.",
      tips: ["<strong>The 'Car Surau' strategy:</strong> Always keep a clean shirt/t-shirt, a travel prayer mat, and a small bottle of water (for emergency wudhu) in your car or bag. Be ready for any situation.", "<strong>Plan your pit stops:</strong> Before you drive to a site or client, check Waze or Google Maps for a nearby mosque, petrol station, or mall surau on your route. Plan your drive around the prayer time.", "<strong>Pray early:</strong> The golden rule for travelers and field workers. If you are at a clean place with a surau and the time just entered, pray immediately. Do not say 'I will pray when I get home,' because traffic is unpredictable.", "<strong>Do not worry about the sweat:</strong> Many people delay prayer because they feel dirty or sweaty. As long as there is no najis (impurities), your sweat is fine. Allah looks at your sincere effort, not your fashion."],
      outro: "Every single place you unroll your prayer mat—whether it is an R&R, a client's office, or an empty room at a construction site—will testify for you on the Day of Judgement. Your struggle on the road is written as beautiful worship."
    }
  };
  const musallaData = {
    yes: {
      title: "Surau Available (Easy Access)", msg: "You are blessed with something many corporate workers wish they had: a proper place to pray at work. The space is there, now you just need to win the battle against your own excuses.",
      tips: ["<strong>Keep your gear ready:</strong> Leave a clean pair of slippers, a prayer mat, or a telekung (for ladies) at the surau so you do not have to carry things back and forth.", "<strong>Find a Surau Buddy:</strong> Ask a colleague, <em>'Hey, let's go pray together at 1:30 PM.'</em> When you have a friend waiting for you, you cannot say no.", "<strong>Go early before it gets crowded:</strong> If your office surau is small, go right when the time enters. You avoid the queue for wudhu and get back to work faster."],
      outro: "That surau was built for a reason, and it is waiting for you. Every time you leave your comfortable desk to step into that room, you are showing Allah that He is your top priority."
    },
    far: {
      title: "Surau is Far (Different floor/block)", msg: "When you are stressed and tired, taking the elevator or walking to another floor feels like a heavy journey. But that short walk is actually the best break your brain needs.",
      tips: ["<strong>Take wudhu at your own floor:</strong> Do not wait to take wudhu downstairs. Do it at the nearest restroom on your floor, then walk to the surau. You will save time and feel instantly refreshed.", "<strong>Change your mindset:</strong> Do not view the walk as a waste of time. View it as your daily physical stretch. It gets you away from the screen and gets your blood flowing.", "<strong>Combine your trips:</strong> Going to get lunch? Going to your car? Plan it so you stop by the surau on the way there or on the way back."],
      outro: "In Islam, every single step you take towards the place of prayer is rewarded. Your walk to the other floor is not a burden; it is extra points for your akhirah that people with a nearby surau do not get!"
    },
    shared: {
      title: "Empty Meeting Room", msg: "A meeting room is meant for discussing business, but when you lay your prayer mat down, it becomes a beautiful, private space between you and your Creator.",
      tips: ["<strong>Book it in the system:</strong> If your office uses a calendar system to book rooms, actually book it for 15 minutes every day. Call it 'Personal Focus Time.'", "<strong>Use the 'Sticky Note' trick:</strong> If you cannot lock the door, put a friendly sticky note outside: <em>'In a quick 10-minute prayer break. Back soon!'</em> People will respect your privacy.", "<strong>Keep a travel mat in your drawer:</strong> Buy one of those thin, pocket-sized prayer mats (sejadah travel). It takes zero space and you can quickly unfold it anywhere.", "<strong>Face the wall:</strong> If the room has glass walls or windows, pray facing a solid wall or corner so you do not get distracted by people walking outside."],
      outro: "The whole earth was made a place of prayer for us. By bringing your solat into a corporate meeting room, you are bringing light and barakah (blessings) directly into your workplace."
    },
    no: {
      title: "No Space At All (Tight office)", msg: "This is a very real and tough struggle. When you have zero privacy, it feels awkward or embarrassing to pray in front of colleagues. But Allah sees your difficult situation and loves your effort to try anyway.",
      tips: ["<strong>Find the hidden corners:</strong> Look for quiet spots people rarely use: a clean storeroom, the end of a corridor, the fire escape stairs, or behind a tall cabinet.", "<strong>Talk to HR or your boss politely:</strong> You do not need a big room. Just ask: <em>'Hi, is there a small quiet corner I could use for 10 minutes a day to pray?'</em> Many modern companies are very supportive if you just ask.", "<strong>Be brave and normalise it:</strong> If you have to pray next to your cubicle, just do it. At first, colleagues might look, but after a few days, it just becomes 'oh, that's just their daily routine.'", "<strong>Keep it very basic:</strong> If you are in a tight or public spot, you do not need to do long prayers. Just perform the fardhu (obligatory) parts smoothly and return to your desk."],
      outro: "Praying in a difficult, tight spot proves your unbreakable dedication. You are protecting your soul in the middle of the corporate hustle. Your prayer in that small corner is a massive victory."
    }
  };
  const rd = roleData[jobNature];
  const md = musallaData[musalla];
  document.getElementById('logisticsCard').innerHTML = `
    <div class="playbook-card">
      <h4>Work Style: ${rd.title}</h4>
      <p class="intro">${rd.msg}</p>
      <ul>${rd.tips.map(t => `<li>${t}</li>`).join('')}</ul>
      <p class="outro">"${rd.outro}"</p>
    </div>
    <div class="playbook-card">
      <h4>Facility: ${md.title}</h4>
      <p class="intro">${md.msg}</p>
      <ul>${md.tips.map(t => `<li>${t}</li>`).join('')}</ul>
      <p class="outro">"${md.outro}"</p>
    </div>
  `;

  // 7. Chapter: Social Scripts
  document.getElementById('socialCard').innerHTML = `
    <p><strong>Professional Boundaries:</strong> You never need to apologize for exercising your fundamental right to pray. Deliver exceptional work, and your output will be your shield. Use these scripts when confronted:</p>
    <ul>
      <li>If a colleague asks where you went: <br><em>"I stepped away for a quick 10-minute prayer, it really helps me refocus for the afternoon."</em></li>
      <li>If a meeting overlaps with your hard window: <br><em>"I have a hard stop at 1:15 PM for 15 minutes, but I can join right after."</em></li>
      <li>If you need someone to cover your desk: <br><em>"Can you watch my screen for 10 minutes? I need to catch my prayer, I'll cover your break next."</em></li>
    </ul>
  `;

  // 8. Chapter: Tactical Frictions
  const frictionsData = {
    rush: { title: "1. No time / Rushing", msg: "You definitely have 5 minutes for the One who gave you those 24 hours. Remember that solat literally means 'prayer' or 'du'a.' You do not need a long, perfect session to connect with Allah when work is crazy.", tips: ["<strong>Take wudhu early:</strong> Separate your wudhu time from your prayer time. Take your wudhu 30 to 45 minutes before the time enters (during a normal toilet break). When the Adzan hits, you are ready to just walk and pray.", "<strong>Do only the mandatory (wajib):</strong> If you are really rushing, skip the extra Surah. Reciting Al-Fatihah is mandatory, but the Surah after it is sunnah. Just read Al-Fatihah, bow, and prostrate smoothly.", "<strong>Dhikr on the move:</strong> Once you give your final salam, you do not need to sit on the mat for a long dhikr or du'a. Stand up immediately and walk back to your desk. You can do your dhikr (Subhanallah, Alhamdulillah, Allahu Akbar) while walking back!"] },
    time: { title: "2. Too many meetings", msg: "You schedule calendar invites for bosses and clients, but Allah is the highest VIP. You must protect His time just like you protect a client meeting.", tips: ["<strong>Block your calendar:</strong> Block 15 minutes on your work calendar (Google/Outlook) every day as 'Focus Time' or 'Private Break.' If a meeting drags on, politely say: <em>'Excuse me, I just need a quick 5-minute break, please continue without me.'</em>"] },
    shy: { title: "3. Shy to tell boss", msg: "Good managers respect employees who have strong discipline and clear personal boundaries. You do not need to feel embarrassed about your faith.", tips: ["<strong>Keep it professional:</strong> Don't make it sound like a huge request. Just say: <em>'Hi Boss, just a heads-up, I take a quick 10-minute break around 1:30 PM every day. I'll make sure my desk is covered.'</em> Say it with confidence."] },
    location: { title: "4. No private space", msg: "The whole earth was made a place of prayer for us. You do not need a beautiful carpet or a quiet room; you just need a clean spot.", tips: ["<strong>Travel Mat Strategy:</strong> Keep a pocket-sized travel mat (sejadah travel) in your drawer. Find an empty meeting room, a quiet corridor, or a clean fire-escape staircase. If someone sees you, it is just a few minutes of awkwardness for an eternity of reward."] },
    wudhu: { title: "5. Wudhu is hard (messy, ruins makeup)", msg: "Wudhu is meant to purify you, not to stress you out. You don't need to do acrobatic moves at the office sink in front of your non-Muslim colleagues.", tips: ["<strong>The Spray Bottle method:</strong> Bring a small, clean spray bottle filled with water. You can actually take wudhu right at your workstation or in a quiet corner. Just lightly spray the mandatory parts (face, arms up to elbows, wipe a bit of hair, and spray/wipe your feet) and rub the water. It saves time, avoids making a mess, and keeps your clothes dry."] },
    fajr: { title: "6. Can't wake up early", msg: "The battle to wake up for Subuh does not start in the morning; it starts the night before.", tips: ["<strong>Distance the alarm:</strong> Put your phone or alarm clock on the other side of the room. You must physically stand up to turn it off. Also, before you close your eyes at night, sincerely say: <em>'Ya Allah, please wake me up for Subuh.'</em> Your intention matters."] },
    relapse: { title: "7. I easily give up (Inconsistent)", msg: "Shaytan wants you to think, 'I missed Zohor, so what is the point of praying Asr? I am already a bad Muslim.' That is a trap. Perfection is the enemy of progress.", tips: ["<strong>Never Miss Twice rule:</strong> If you slipped up and missed one prayer, fight twice as hard to catch the next one. A broken streak is not a failure; giving up completely is. Just start again right now."] },
    motivation: { title: "8. Lazy & unmotivated", msg: "Motivation is a feeling, but prayer is a commitment. You don't always feel motivated to do your 9-5 job, but you do it anyway because of your salary. Allah's reward is much higher.", tips: ["<strong>The 5-Second Rule:</strong> When the Adzan rings or your alarm goes off, count '5, 4, 3, 2, 1' and immediately stand up. Do not debate with your brain. Just move your feet to the sink. Action creates motivation."] }
  };
  let hacksHTML = '';
  selectedChallenges.forEach(ch => {
    if (frictionsData[ch]) {
      let fd = frictionsData[ch];
      hacksHTML += `
        <div class="playbook-card">
          <h4>${fd.title}</h4>
          <p class="intro"><strong>The Mindset:</strong> ${fd.msg}</p>
          <ul>${fd.tips.map(t => `<li>${t}</li>`).join('')}</ul>
        </div>
      `;
    }
  });
  document.getElementById('tipsCardsContainer').innerHTML = hacksHTML;

  // 9. Final Directive
  document.getElementById('resClosingHeadline').innerText = "You are not alone in this struggle.";
  document.getElementById('resClosingSub').innerHTML = `
    <p style="margin-bottom: 15px;">Many practicing Muslims, even very good people, have the same battle. The important thing is: you care, you feel it, and you are trying to improve. That feeling is already a sign that Allah wants good for you.</p>
    <p style="margin-bottom: 15px;">Do not wait to become "perfect" to start. Just take one small step: one alarm, one blocked time, one simple du'a, one honest effort to stand and pray. Every time you choose salah over comfort, you are building a new version of yourself – stronger, calmer, more connected to your Rabb.</p>
    <p style="font-weight: 700; color: var(--primary);">Keep going. Even if you fall, stand up again. Allah sees every attempt.</p>
  `;

  // 10. Dynamic Solutions
  let dynamicSolutionsHTML = '';
  const isRushing = selectedChallenges.includes("rush") || selectedChallenges.includes("time");
  const isWudhuHard = selectedChallenges.includes("wudhu");
  const noSpace = selectedChallenges.includes("location");

  if (isRushing) {
    dynamicSolutionsHTML += `
      <div class="doc-section chapter-start fade-in">
        <span class="sec-number"></span>
        <h2 class="sec-title">What You Can (and Cannot) Simplify</h2>
        <div class="playbook-content">
          <p>Before you learn how to work around your schedule, you need to understand what is absolutely required and what is flexible. Islam has built this flexibility in from the beginning — it is called <em>rukhsah</em> (concession).</p>
          <div class="playbook-card">
            <h4>The Three Categories of Prayer</h4>
            <p class="intro"><strong>Rukun (Pillars)</strong> — Absolute essentials. Leave any rukun intentionally and your prayer is invalid.</p>
            <ul>
              <li><strong>Takbiratul-ihram</strong> — Opening Allahu Akbar</li>
              <li><strong>Standing</strong> — If you are physically able</li>
              <li><strong>Reciting Al-Fatihah</strong> — Must be in every rakaat</li>
              <li><strong>Ruku (bowing)</strong> — Required in full</li>
              <li><strong>Sujud (prostration)</strong> — Twice per rakaat</li>
              <li><strong>Final sitting (tahiyyat akhir)</strong></li>
              <li><strong>Salam</strong> — To end the prayer</li>
            </ul>
            <p class="outro">When you are rushing at work, you protect the rukun. Everything else is flexible. This is not laziness — this is Islamic rukhsah designed for real-life situations.</p>
          </div>
          <div class="playbook-card">
            <h4>What Is Sunnah (You Can Skip When Rushing)</h4>
            <ul>
              <li><strong>Surah after Al-Fatihah</strong> — Sunnah muakkadah, not fardh. All four major schools agree.</li>
              <li><strong>Long dhikr in ruku and sujud</strong> — One tasbih is enough for a valid prayer</li>
              <li><strong>Long dua after salam</strong> — You can do dhikr while walking back</li>
              <li><strong>Extra sunnah prayers (rawatib)</strong> — Save these for when you have more time</li>
            </ul>
            <p class="outro">The Prophet said: "Then recite what is easy for you from the Quran." (Sahih Bukhari). Scholars understand this includes just Al-Fatihah when necessary.</p>
          </div>
        </div>
      </div>
    `;
  }

  if (isWudhuHard) {
    dynamicSolutionsHTML += `
      <div class="doc-section chapter-start fade-in">
        <span class="sec-number"></span>
        <h2 class="sec-title">The Office-Friendly Wudhu</h2>
        <div class="playbook-content">
          <p>Wudhu is the biggest logistical friction for corporate workers. Here is exactly what is required and how to do it without splashing water all over your office shirt.</p>
          <div class="playbook-card">
            <h4>The Spray Bottle Method</h4>
            <p class="intro">Fill a small spray bottle with clean water. Spray each mandatory part and rub with your hand. No mess, no wet clothes, no awkward sink gymnastics.</p>
            <ul>
              <li><strong>Mufti Wilayah confirmed:</strong> As long as water reaches and flows over the required areas, even minimally, the wudhu is valid</li>
              <li>Spray face — rub from hairline to chin</li>
              <li>Spray both arms up to and including elbows</li>
              <li>Wipe a small section of head</li>
              <li>Spray both feet — rub up to ankles</li>
            </ul>
            <p class="outro">A small spray bottle in your drawer costs less than RM5 and permanently solves the office wudhu problem.</p>
          </div>
          <div class="playbook-card">
            <h4>Pro Tip: Take Wudhu Early</h4>
            <p class="intro">Separate your wudhu time from your prayer time completely.</p>
            <ul>
              <li>Take wudhu <strong>30 to 45 minutes</strong> before prayer time enters</li>
              <li>Do it during your <strong>normal toilet break or water refill trip</strong></li>
              <li>Avoid using the toilet after wudhu if possible to preserve it</li>
              <li>When Adzan comes, <strong>you just stand up and pray — no extra step needed</strong></li>
            </ul>
            <p class="outro">This is the single biggest time-saver for corporate prayer. When time enters, you are already ready. No excuse to delay.</p>
          </div>
        </div>
      </div>
    `;
  }

  if (isRushing) {
    dynamicSolutionsHTML += `
      <div class="doc-section chapter-start fade-in">
        <span class="sec-number"></span>
        <h2 class="sec-title">The 5-Minute Valid Solat</h2>
        <div class="playbook-content">
          <p>You absolutely can pray a 100% valid Zohor in 5 minutes. Here is the exact step-by-step and the Islamic proof behind it.</p>
          <div class="playbook-card">
            <h4>Minimum Valid Zohor — Step by Step</h4>
            <ul>
              <li><strong>Step 1:</strong> Stand and say Allahu Akbar</li>
              <li><strong>Step 2:</strong> Recite Al-Fatihah only (no extra Surah required)</li>
              <li><strong>Step 3:</strong> Ruku — say Subhana Rabbiyal Adhim once</li>
              <li><strong>Step 4:</strong> Stand up from ruku</li>
              <li><strong>Step 5:</strong> Sujud twice — Subhana Rabbiyal A'la once each</li>
              <li><strong>Step 6:</strong> Sit briefly between the two sujud</li>
              <li><strong>Step 7:</strong> Repeat for all 4 rakaat</li>
              <li><strong>Step 8:</strong> Final tahiyyat — recite attahiyyatu</li>
              <li><strong>Step 9:</strong> Salam to both sides — done</li>
            </ul>
            <p class="outro">Total time: 5 minutes. Your prayer is 100% valid. All rukun fulfilled.</p>
          </div>
          <div class="playbook-card">
            <h4>Dhikr While Walking Back</h4>
            <ul>
              <li><strong>At the mat (10 sec):</strong> Astaghfirullah x3, stand up</li>
              <li><strong>Walking back (30 sec):</strong> Subhanallah x10, Alhamdulillah x10, Allahu Akbar x10</li>
              <li><strong>At your desk (1 min):</strong> Ayatul Kursi in your mind + "Ya Allah, accept my prayer and grant me barakah in my work"</li>
            </ul>
            <p class="outro">Do not abandon dhikr completely — just adapt. You can do your dhikr while walking back without losing any reward.</p>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById('dynamicSolutionsContainer').innerHTML = dynamicSolutionsHTML;

  // 11. Chapter: 30-Day Challenge
  const challenge30DayData = {
    '0': { week1Intro: "You are starting from zero and that is completely okay. Pick just ONE prayer. Ideally Fajr or Zohor. Just that one.", week1Target: "Catch that ONE prayer every single day for 7 days. Nothing else matters this week.", week4Title: "Week 4: Your First Complete Day", week4Intro: "Try to achieve at least ONE full day of all 5 prayers this week. Not every day — just once.", week4Tips: ["<strong>Target:</strong> Achieve at least one full day of 5 prayers this week", "<strong>No pressure on perfection:</strong> You went from 0 to regularly catching 2–3 prayers — that is already a miracle", "<strong>Protect what you have secured first:</strong> Do not abandon the prayers you have already secured", "<strong>Find an accountability partner:</strong> One friend who checks in daily via WhatsApp"], week4Outro: "Progress, not perfection. You started from zero — every single prayer now is a gift to yourself." },
    '1': { week1Intro: "Secure the 1–2 prayers you already do. Make them completely consistent before adding anything new.", week1Target: "Never miss those prayers. From Day 4, try adding ONE more.", week4Title: "Week 4: Pushing Towards 4 Prayers Daily", week4Intro: "Aim for 4 prayers daily. Full 5 is the goal, but 4 done consistently beats 5 done sporadically.", week4Tips: ["<strong>Target:</strong> 4 prayers daily, 5 prayers on your strongest days", "<strong>Quality check:</strong> Are you rushing or present? Work on being more conscious", "<strong>Identify the one prayer still slipping:</strong> assign it a specific strategy from this plan", "<strong>Find an accountability partner:</strong> One friend or colleague who checks in daily"], week4Outro: "4 consistent prayers is already a transformation. You are not the same person you were 30 days ago. Keep building." },
    '3': { week1Intro: "Lock in the 3–4 prayers you already perform. Build a rock-solid foundation before expanding.", week1Target: "Zero misses on your current prayers. Identify which one to add next.", week4Title: "Week 4: Completing the Full 5", week4Intro: "You are close. One more prayer stands between you and a complete daily routine.", week4Tips: ["<strong>Target:</strong> 28 out of 35 prayers per week (80% consistency)", "<strong>Identify the last missing prayer:</strong> dedicate all your strategies to that one", "<strong>Quality check:</strong> Are you rushing or genuinely present in each prayer?", "<strong>Start adding sunnah rawatib:</strong> when you feel ready, begin with 2 rakaat before Fajr"], week4Outro: "You are ONE prayer away from the full set. This final step will change how you feel about yourself." },
    '5': { week1Intro: "All 5 prayers are already yours. This week, shift focus from completion to quality — being truly present.", week1Target: "Pray all 5 daily, but add a 60-second mindful pause before each prayer to transition from dunya.", week4Title: "Week 4: Go for All Five Sunnah", week4Intro: "Aim for full presence in all 5 prayers daily. Begin adding sunnah rawatib prayers back.", week4Tips: ["<strong>Target:</strong> 35 out of 35 fardhu prayers — full consistency", "<strong>Quality focus:</strong> Work on khusyuk — are you truly present or just going through motions?", "<strong>Add sunnah rawatib:</strong> 2 rakaat before Fajr, 2 before and 2 after Zohor first", "<strong>Find an accountability partner:</strong> to maintain long-term consistency and growth"], week4Outro: "Full consistency over 30 days will deepen your connection to Allah beyond what you currently expect." }
  };
  const ch30 = challenge30DayData[level] || challenge30DayData['3'];
  const chapter10HTML = `
    <div class="playbook-content">
      <p>A plan is only useful if you act on it. Here is a simple 30-day approach to rebuild your prayer habit starting from wherever you are today.</p>
      <div class="playbook-card">
        <h4>Week 1: Pick One Prayer and Protect It</h4>
        <p class="intro">${ch30.week1Intro}</p>
        <ul>
          <li><strong>Goal:</strong> ${ch30.week1Target}</li>
          <li><strong>Use the tips in this plan:</strong> early wudhu, spray bottle, calendar block</li>
          <li><strong>Track it daily:</strong> ✅ Fajr &nbsp;✅ Zohor &nbsp;✅ Asr &nbsp;✅ Maghrib &nbsp;✅ Isha</li>
          <li><strong>Rule:</strong> If you miss one day, do not restart. Just continue from where you are</li>
        </ul>
        <p class="outro">One prayer protected consistently is worth more than five prayers done in emotional bursts once a week.</p>
      </div>
      <div class="playbook-card">
        <h4>Week 2: Add One More</h4>
        <p class="intro">You protected one prayer for a week. Now add a second one to your daily list.</p>
        <ul>
          <li>Keep tracking the first prayer you secured in Week 1</li>
          <li>Add one more prayer — choose the second hardest one for you</li>
          <li><strong>Celebrate small wins:</strong> acknowledge when you hit 3 days, 5 days in a row</li>
        </ul>
        <p class="outro">Momentum builds momentum. Small wins build the foundation for big consistency.</p>
      </div>
          <div class="playbook-card">
        <h4>Week 3: Review and Adjust</h4>
        <p class="intro">Add a third prayer and start looking at what is actually helping you stay consistent.</p>
        <ul>
          <li>Which prayer is still slipping? Apply a specific strategy from this plan to that one</li>
          <li>Review your environment: is your wudhu kit ready? Is your calendar blocked?</li>
          <li><strong>Talk to someone:</strong> Share your progress with one trusted friend or family member</li>
        </ul>
        <p class="outro">Week 3 is where most people plateau. Push through it — the habit is forming underneath, even when it feels hard.</p>
      </div>
      <div class="playbook-card">
        <h4>${ch30.week4Title}</h4>
        <p class="intro">${ch30.week4Intro}</p>
        <ul>
          ${ch30.week4Tips.map(t => `<li>${t}</li>`).join('')}
        </ul>
        <p class="outro">${ch30.week4Outro}</p>
      </div>
    </div>
  `;
  document.getElementById('challenge30DayContainer').innerHTML = chapter10HTML;

  // ══ RENDER VIEW-RESULTS KE DOM (HIDDEN) PASTU TERUS PDF ══
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('view-results').classList.add('active');
  window.scrollTo(0, 0);

  setTimeout(() => {
    downloadPDF();
  }, 400);
}

// ══ DOWNLOAD PDF ══
function downloadPDF() {
  const btn = document.querySelector('.btn-download');
  if (btn) {
    btn.innerHTML = 'Generating...';
    btn.disabled = true;
  }

  const element = document.getElementById('pdfContent');
  element.classList.add('pdf-mode');

  const name = document.getElementById('name').value.trim() || 'My';
  const filename = `Solat-9to5-Plan-${name}.pdf`;

  const opt = {
    margin: [10, 10, 10, 10],
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      logging: false,
      scrollY: 0
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait'
    },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  };

  html2pdf().set(opt).from(element).save()
    .then(() => {
      if (btn) {
        btn.innerHTML = 'Save PDF ↓';
        btn.disabled = false;
      }
      element.classList.remove('pdf-mode');
      // Balik ke form selepas PDF saved
      showView('view-setup');
    })
    .catch(err => {
      console.error('PDF error:', err);
      if (btn) {
        btn.innerHTML = 'Save PDF ↓';
        btn.disabled = false;
      }
      element.classList.remove('pdf-mode');
    });
}

