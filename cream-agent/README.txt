Farabi HR - Cream Agent (Service-as-Software version)

This is a separate copy of the Cream dashboard. The manual design in /cream/ is not touched.

HOW TO RUN
1. Unzip so you have:  localapp/cream-agent/   (next to localapp/cream/)
2. cd ~/Downloads/localapp
   python3 -m http.server 8000
3. Open http://localhost:8000/cream-agent/index.html
   Manual version stays at http://localhost:8000/cream/

PAGES WITH THE AAFI AGENT LAYER (done)
  index.html     Home: Aafi's briefing, approve safe requests, chips in the urgent queue
  requests.html  Requests: verdict chips, Aafi's review card, chat drawer, activity log
  users.html     Users: attention banner, flag chips under names, send reminders, chat
  profile.html   Profile: Aafi's review of the employee, start renewal, chat

Every page has a Manual | Agent switch. Add ?aafi=1 to a URL to open the chat drawer.
English and Arabic both work (language button in the top bar).

NOT YET AGENT-ENABLED (plain copies of the manual pages)
  emails.html, settings.html, login.html, design-system.html

NOTE: Aafi's answers are simulated from demo data. No backend or AI model is connected yet.
Fonts load from Google Fonts, so the first load needs internet.

MASCOT: this copy uses Aafi v.3 (aafi/farabi-mascot-v3.js). The first-visit intro plays once again for it.
