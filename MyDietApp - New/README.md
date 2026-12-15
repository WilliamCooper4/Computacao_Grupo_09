Open src/index.html in a browser. Use any demo name and dummy password. Never enter real credentials. Registration saves the name and email locally. Passwords are discarded. No server, tracking or remote assets.

Run python build.py with Node 24 to regenerate src/app.js from src/app.ts and the standalone Alimentos.html. Keep asset filenames and the image helper in sync with the bundler.

Routes #0 progress, #1 profile, #2 home, #3 food log, #4 settings, #5 login, #6 registration, #7 comparison, #8 food list, #9 welcome.
Local storage key foodDemo contains profile, preference notes, food entries and comparison choices. Storage availability for file URLs varies by browser. Settings are notes only. Calendar, streaks and nutrient goals are static examples. Current-day energy sums your entries with a sample 2000 kcal scale. Comparison data is illustrative.
