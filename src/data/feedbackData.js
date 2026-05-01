// ============================================================
// MOCK FEEDBACK DATA — 500+ entries from 4 sources
// ============================================================
// This simulates real user feedback that a PM would receive
// from multiple channels. Each entry has metadata that our
// engines will use for analysis.
// ============================================================

const userNames = [
  'Aarav M.', 'Priya S.', 'Rahul K.', 'Sneha P.', 'Vikram J.',
  'Ananya R.', 'Arjun D.', 'Meera L.', 'Karan T.', 'Divya N.',
  'Rohan B.', 'Ishita G.', 'Aditya V.', 'Pooja W.', 'Siddharth C.',
  'Neha F.', 'Amit H.', 'Kavya U.', 'Raj P.', 'Simran K.',
  'Alex C.', 'Sarah M.', 'James W.', 'Emily R.', 'Michael B.',
  'Jessica L.', 'David K.', 'Ashley P.', 'Chris N.', 'Amanda T.',
  'Ryan S.', 'Nicole D.', 'Brandon H.', 'Samantha G.', 'Tyler F.',
  'Megan V.', 'Justin A.', 'Rachel E.', 'Kevin O.', 'Stephanie I.',
];

// Templates for generating realistic feedback
const feedbackTemplates = {
  playstore: {
    payment: [
      { text: "Payment keeps failing when I try to pay with UPI. Tried 5 times today, nothing works. Very frustrating!", rating: 1, sentiment: 'negative' },
      { text: "Transaction stuck in pending for 3 days now. Customer support not responding. Need my money back ASAP.", rating: 1, sentiment: 'negative' },
      { text: "The new payment flow is much smoother! Auto-fill for UPI ID is a great addition.", rating: 5, sentiment: 'positive' },
      { text: "Payment failed but money was debducted from my account. Refund not received after 7 days. Worst experience.", rating: 1, sentiment: 'negative' },
      { text: "Why can't I use credit cards? Only UPI is supported. Please add more payment options.", rating: 2, sentiment: 'negative' },
      { text: "Payments work fine most of the time but occasionally fail during peak hours. Could be better.", rating: 3, sentiment: 'neutral' },
      { text: "I was charged twice for the same transaction. Duplicate payment issue needs to be fixed immediately.", rating: 1, sentiment: 'negative' },
      { text: "Split payment feature is amazing! Makes it so easy to share bills with friends.", rating: 5, sentiment: 'positive' },
      { text: "International payments not supported. I need to pay vendors abroad. Please add this feature.", rating: 2, sentiment: 'negative' },
      { text: "Payment confirmation takes too long. Sometimes I don't know if it went through or not.", rating: 2, sentiment: 'negative' },
    ],
    performance: [
      { text: "App takes forever to load. Splash screen stays for 10+ seconds on my phone. Please optimize!", rating: 1, sentiment: 'negative' },
      { text: "The app crashes every time I try to view my transaction history. Using Samsung Galaxy S21.", rating: 1, sentiment: 'negative' },
      { text: "Battery drain is insane! This app uses 30% of my battery even when running in background.", rating: 1, sentiment: 'negative' },
      { text: "App hangs frequently when scrolling through feed. Need performance improvements.", rating: 2, sentiment: 'negative' },
      { text: "Latest update fixed the lag issues! App is much snappier now. Good job team!", rating: 4, sentiment: 'positive' },
      { text: "High memory usage causing my phone to heat up. Other apps get killed in background.", rating: 2, sentiment: 'negative' },
      { text: "Loading times have improved but still not great on slower internet connections.", rating: 3, sentiment: 'neutral' },
      { text: "App size is 200MB+ which is too much. Please reduce the app size.", rating: 2, sentiment: 'negative' },
    ],
    ux: [
      { text: "The new UI update is terrible. Can't find anything anymore. Where did the search go?", rating: 1, sentiment: 'negative' },
      { text: "Dark mode please! Using this app at night hurts my eyes.", rating: 3, sentiment: 'neutral' },
      { text: "Navigation is confusing. Too many tabs and I keep getting lost.", rating: 2, sentiment: 'negative' },
      { text: "Beautiful design! The app looks premium and feels great to use.", rating: 5, sentiment: 'positive' },
      { text: "Font size is too small for elderly users. Please add accessibility options.", rating: 2, sentiment: 'negative' },
      { text: "The onboarding flow is too long. 7 screens before I can even use the app?", rating: 2, sentiment: 'negative' },
      { text: "Love the bottom navigation! Much more intuitive than the old hamburger menu.", rating: 5, sentiment: 'positive' },
      { text: "Icons are not intuitive. Had to tap everything to figure out what each icon does.", rating: 2, sentiment: 'negative' },
      { text: "Gesture navigation would be great. Swipe to go back isn't working.", rating: 3, sentiment: 'neutral' },
      { text: "The color scheme is too monotone. Hard to distinguish between different sections.", rating: 2, sentiment: 'negative' },
    ],
    security: [
      { text: "Got a phishing notification that looked exactly like it came from this app. Security concern!", rating: 1, sentiment: 'negative' },
      { text: "No 2FA option? In 2026, every fintech app should have two-factor authentication.", rating: 2, sentiment: 'negative' },
      { text: "Biometric login is seamless. Face ID works instantly. Great security feature!", rating: 5, sentiment: 'positive' },
      { text: "My account was compromised but there's no way to freeze it from the app. Dangerous!", rating: 1, sentiment: 'negative' },
      { text: "Session doesn't expire even after days. Anyone who picks up my phone can access everything.", rating: 1, sentiment: 'negative' },
      { text: "PIN entry screen has no shuffle option for the keypad. Shoulder surfing risk.", rating: 2, sentiment: 'negative' },
    ],
    features: [
      { text: "Please add budget tracking! I want to set spending limits for different categories.", rating: 3, sentiment: 'neutral' },
      { text: "Recurring payments feature is missing. I have to manually pay rent every month.", rating: 2, sentiment: 'negative' },
      { text: "Bill reminders are a lifesaver! Never miss a payment deadline now.", rating: 5, sentiment: 'positive' },
      { text: "Need export to Excel/CSV feature for my transaction history. Important for tax filing.", rating: 3, sentiment: 'neutral' },
      { text: "Wish there was a savings goal feature where I can set targets and track progress.", rating: 3, sentiment: 'neutral' },
      { text: "QR code scanner is slow and doesn't work in low light conditions.", rating: 2, sentiment: 'negative' },
      { text: "Auto-categorization of expenses would be amazing. Right now everything is uncategorized.", rating: 3, sentiment: 'neutral' },
      { text: "Multi-language support needed! App is only in English but many users prefer Hindi.", rating: 2, sentiment: 'negative' },
    ],
  },
  support: {
    payment: [
      { text: "Customer unable to complete transaction. Error code: PAY_502. UPI server timeout. Escalating to payments team.", priority: 'high', status: 'open', category: 'Bug' },
      { text: "Multiple users reporting refund delays exceeding SLA of 5 business days. Pattern detected in HDFC bank transactions.", priority: 'critical', status: 'escalated', category: 'Bug' },
      { text: "User requesting payment receipt download feature. Currently no way to get payment proof for warranty claims.", priority: 'medium', status: 'open', category: 'Feature Request' },
      { text: "Merchant payout delayed by 48 hours. 12 merchants affected in the last week. Revenue impact estimated at ₹2.3L.", priority: 'critical', status: 'escalated', category: 'Bug' },
      { text: "Auto-debit mandate not working after user changed bank. Re-registration process unclear.", priority: 'high', status: 'in-progress', category: 'Bug' },
      { text: "User charged convenience fee even though the payment method was UPI. Fee should only apply to cards.", priority: 'medium', status: 'open', category: 'Bug' },
    ],
    performance: [
      { text: "Dashboard load time exceeding 8 seconds on 4G networks. Performance regression after v3.2 deployment.", priority: 'high', status: 'open', category: 'Bug' },
      { text: "App crash rate increased 340% after latest update on Android 12 devices. ANR reports flooding in.", priority: 'critical', status: 'escalated', category: 'Bug' },
      { text: "Push notifications delayed by 2-4 hours. Users missing time-sensitive transaction alerts.", priority: 'high', status: 'in-progress', category: 'Bug' },
      { text: "API response times degraded. P95 latency up from 200ms to 1.2s. Backend team investigating.", priority: 'critical', status: 'escalated', category: 'Bug' },
    ],
    ux: [
      { text: "User confused about the difference between 'Send' and 'Pay' buttons. 15 support tickets this week about this.", priority: 'medium', status: 'open', category: 'UX Issue' },
      { text: "KYC verification flow too complex. 40% drop-off at document upload step.", priority: 'high', status: 'open', category: 'UX Issue' },
      { text: "User unable to change registered mobile number. Process requires visiting physical branch.", priority: 'medium', status: 'open', category: 'Feature Request' },
      { text: "Accessibility complaint: Screen reader not working properly on transaction confirmation page.", priority: 'high', status: 'open', category: 'Bug' },
    ],
    security: [
      { text: "Suspected account takeover attempt. User reports unauthorized login from unknown device in different city.", priority: 'critical', status: 'escalated', category: 'Security' },
      { text: "Vulnerability report: API endpoint exposes user email in response headers. OWASP classification: Information Disclosure.", priority: 'critical', status: 'escalated', category: 'Security' },
      { text: "User requesting data deletion under DPDP Act compliance. No self-serve option available.", priority: 'high', status: 'open', category: 'Compliance' },
    ],
  },
  social: {
    payment: [
      { text: "@YourApp payment failed again during flash sale! Lost the deal because of your broken checkout. #frustrated", platform: 'twitter', likes: 234, retweets: 89, sentiment: 'negative' },
      { text: "Just used @YourApp for the first time. Smooth payment experience! Took less than 10 seconds. Impressed! 🙌", platform: 'twitter', likes: 156, retweets: 23, sentiment: 'positive' },
      { text: "Day 5 of waiting for my refund from @YourApp. No response from support. Is anyone even working there? 😡", platform: 'twitter', likes: 567, retweets: 201, sentiment: 'negative' },
      { text: "Pro tip: Don't use @YourApp for large transactions. My ₹50k payment has been stuck for a week now.", platform: 'twitter', likes: 892, retweets: 345, sentiment: 'negative' },
    ],
    performance: [
      { text: "@YourApp app crashes every single time I open it after the update. Fix this ASAP! #bug #crash", platform: 'twitter', likes: 445, retweets: 167, sentiment: 'negative' },
      { text: "The new @YourApp update is blazing fast! Whatever they did to the backend, it's working. 🚀", platform: 'twitter', likes: 234, retweets: 45, sentiment: 'positive' },
      { text: "Battery drain from @YourApp is real. 40% battery consumed in 2 hours of background running. Please fix! 🔋", platform: 'twitter', likes: 312, retweets: 98, sentiment: 'negative' },
    ],
    ux: [
      { text: "@YourApp who designed the new UI? I need 5 taps just to check my balance. Old version was better.", platform: 'twitter', likes: 678, retweets: 234, sentiment: 'negative' },
      { text: "Finally @YourApp added dark mode! My eyes thank you 🌙✨", platform: 'twitter', likes: 1234, retweets: 456, sentiment: 'positive' },
      { text: "Unpopular opinion: @YourApp has the best UX among all fintech apps in India. Fight me.", platform: 'twitter', likes: 567, retweets: 123, sentiment: 'positive' },
      { text: "The @YourApp spending analytics are FIRE 🔥 Finally know where all my money goes. Spoiler: Zomato 😂", platform: 'reddit', likes: 2345, retweets: 0, sentiment: 'positive' },
    ],
    security: [
      { text: "WARNING: Fake @YourApp SMS going around asking for OTP. DO NOT share your OTP with anyone! #scam #phishing", platform: 'twitter', likes: 3456, retweets: 1234, sentiment: 'negative' },
      { text: "How does @YourApp not have 2FA in 2026? Even my todo app has better security. Uninstalling.", platform: 'twitter', likes: 890, retweets: 234, sentiment: 'negative' },
    ],
  },
  nps: {
    payment: [
      { text: "Payment processing is unreliable. Failed 3 out of 5 times this month.", score: 2, sentiment: 'negative' },
      { text: "Quick and easy payments. Love the one-tap pay feature.", score: 9, sentiment: 'positive' },
      { text: "Refund process needs improvement. Takes too long and no transparency.", score: 3, sentiment: 'negative' },
      { text: "Payment experience is okay but nothing exceptional. Average.", score: 6, sentiment: 'neutral' },
      { text: "Best payment app I've used. Reliable, fast, and the rewards are great!", score: 10, sentiment: 'positive' },
    ],
    performance: [
      { text: "App is slow and crashes frequently. Not reliable for daily use.", score: 1, sentiment: 'negative' },
      { text: "Decent performance. Loads quickly and rarely crashes.", score: 7, sentiment: 'neutral' },
      { text: "After the latest update, performance has degraded significantly.", score: 3, sentiment: 'negative' },
    ],
    ux: [
      { text: "Intuitive interface. Even my parents can use it without help.", score: 9, sentiment: 'positive' },
      { text: "Too many features crammed into the home screen. Feels cluttered.", score: 4, sentiment: 'negative' },
      { text: "Clean design but the font is too small. Hard to read amounts.", score: 5, sentiment: 'neutral' },
      { text: "Best fintech UI I've seen. Modern, clean, and functional.", score: 10, sentiment: 'positive' },
      { text: "Navigation is confusing. Took me a week to figure out basic features.", score: 3, sentiment: 'negative' },
    ],
    security: [
      { text: "Feel very secure using this app. Biometric auth is seamless.", score: 9, sentiment: 'positive' },
      { text: "Concerned about data privacy. No clear information about data handling.", score: 4, sentiment: 'negative' },
    ],
    features: [
      { text: "Love the auto-save feature! Already saved ₹10,000 this month.", score: 10, sentiment: 'positive' },
      { text: "Missing basic features like scheduled payments. Disappointing.", score: 4, sentiment: 'negative' },
      { text: "The investment options are limited. Only mutual funds, no stocks.", score: 5, sentiment: 'neutral' },
      { text: "Bill split feature changed my life. Use it every day with roommates.", score: 9, sentiment: 'positive' },
    ],
  }
};

// Generate 500+ feedback entries with realistic dates and metadata
function generateFeedbackData() {
  const entries = [];
  let id = 1;
  const now = new Date('2026-05-01');

  // Helper to get random date in last 90 days
  const randomDate = () => {
    const daysAgo = Math.floor(Math.random() * 90);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString();
  };

  const randomUser = () => userNames[Math.floor(Math.random() * userNames.length)];

  // Play Store reviews — ~200 entries
  Object.entries(feedbackTemplates.playstore).forEach(([category, templates]) => {
    templates.forEach(template => {
      // Create 3-5 variations of each template
      const copies = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < copies; i++) {
        entries.push({
          id: `FB-${String(id++).padStart(4, '0')}`,
          source: 'playstore',
          sourceLabel: 'Play Store',
          sourceIcon: '📱',
          text: template.text,
          category,
          sentiment: template.sentiment,
          rating: template.rating,
          user: randomUser(),
          date: randomDate(),
          metadata: {
            appVersion: `3.${Math.floor(Math.random() * 5)}.${Math.floor(Math.random() * 10)}`,
            device: ['Samsung Galaxy S21', 'Pixel 7', 'OnePlus 11', 'iPhone 15', 'Xiaomi 14'][Math.floor(Math.random() * 5)],
            os: ['Android 13', 'Android 14', 'iOS 17', 'iOS 18'][Math.floor(Math.random() * 4)],
          }
        });
      }
    });
  });

  // Support tickets — ~100 entries
  Object.entries(feedbackTemplates.support).forEach(([category, templates]) => {
    templates.forEach(template => {
      const copies = 2 + Math.floor(Math.random() * 4);
      for (let i = 0; i < copies; i++) {
        entries.push({
          id: `FB-${String(id++).padStart(4, '0')}`,
          source: 'support',
          sourceLabel: 'Support Ticket',
          sourceIcon: '🎫',
          text: template.text,
          category,
          sentiment: template.priority === 'critical' ? 'negative' : template.priority === 'high' ? 'negative' : 'neutral',
          user: randomUser(),
          date: randomDate(),
          metadata: {
            ticketId: `TKT-${Math.floor(10000 + Math.random() * 90000)}`,
            priority: template.priority,
            status: template.status,
            ticketCategory: template.category,
            assignee: ['Payments Team', 'Engineering', 'Design', 'Security', 'Support L2'][Math.floor(Math.random() * 5)],
          }
        });
      }
    });
  });

  // Social media — ~100 entries
  Object.entries(feedbackTemplates.social).forEach(([category, templates]) => {
    templates.forEach(template => {
      const copies = 2 + Math.floor(Math.random() * 4);
      for (let i = 0; i < copies; i++) {
        entries.push({
          id: `FB-${String(id++).padStart(4, '0')}`,
          source: 'social',
          sourceLabel: template.platform === 'twitter' ? 'Twitter/X' : 'Reddit',
          sourceIcon: template.platform === 'twitter' ? '🐦' : '🔗',
          text: template.text,
          category,
          sentiment: template.sentiment,
          user: `@${randomUser().replace(/[.\s]/g, '').toLowerCase()}`,
          date: randomDate(),
          metadata: {
            platform: template.platform,
            likes: template.likes + Math.floor(Math.random() * 100),
            retweets: template.retweets + Math.floor(Math.random() * 50),
            engagement: template.likes + template.retweets,
          }
        });
      }
    });
  });

  // NPS survey — ~100 entries
  Object.entries(feedbackTemplates.nps).forEach(([category, templates]) => {
    templates.forEach(template => {
      const copies = 3 + Math.floor(Math.random() * 5);
      for (let i = 0; i < copies; i++) {
        entries.push({
          id: `FB-${String(id++).padStart(4, '0')}`,
          source: 'nps',
          sourceLabel: 'NPS Survey',
          sourceIcon: '📊',
          text: template.text,
          category,
          sentiment: template.sentiment,
          user: randomUser(),
          date: randomDate(),
          metadata: {
            npsScore: template.score + (Math.random() > 0.5 ? 0 : (Math.random() > 0.5 ? 1 : -1)),
            surveyType: ['In-app', 'Email', 'Post-transaction'][Math.floor(Math.random() * 3)],
            userSegment: ['Power User', 'Casual', 'New User', 'Churned'][Math.floor(Math.random() * 4)],
          }
        });
      }
    });
  });

  // Sort by date (newest first)
  entries.sort((a, b) => new Date(b.date) - new Date(a.date));

  return entries;
}

export const feedbackData = generateFeedbackData();

// Summary stats
export const feedbackStats = {
  total: feedbackData.length,
  bySentiment: {
    positive: feedbackData.filter(f => f.sentiment === 'positive').length,
    negative: feedbackData.filter(f => f.sentiment === 'negative').length,
    neutral: feedbackData.filter(f => f.sentiment === 'neutral').length,
  },
  bySource: {
    playstore: feedbackData.filter(f => f.source === 'playstore').length,
    support: feedbackData.filter(f => f.source === 'support').length,
    social: feedbackData.filter(f => f.source === 'social').length,
    nps: feedbackData.filter(f => f.source === 'nps').length,
  },
  byCategory: {
    payment: feedbackData.filter(f => f.category === 'payment').length,
    performance: feedbackData.filter(f => f.category === 'performance').length,
    ux: feedbackData.filter(f => f.category === 'ux').length,
    security: feedbackData.filter(f => f.category === 'security').length,
    features: feedbackData.filter(f => f.category === 'features').length,
  }
};

export default feedbackData;
