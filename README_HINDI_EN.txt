TOP FOLLOW — FULL SYSTEM SOURCE ZIP

Included:
- Username/password login
- Mandatory phone registration + SMS OTP verification
- Forgot password via registered-phone OTP
- SQLite database and password hashing
- User dashboard and profile/security view
- Wallet and transaction history
- Daily reward (once per day)
- Sample learning tasks (once per day per task)
- Referral code and verified-signup referral bonus
- In-app notifications
- Admin panel: user search, wallet adjustments, broadcast/user notification, stats
- Backend APIs and responsive web interface

THIS IS A FULL-STACK STARTER SOURCE, NOT A LIVE HOSTED SERVICE OR APK.
Real SMS OTP only works after you add a Twilio Verify service and credentials.
Hosting, HTTPS, backups, policy pages, operational testing and Android packaging remain required.

RUN LOCALLY (PC / laptop):
1. Install Node.js 20+.
2. Extract ZIP and open terminal in the extracted project folder.
3. Run: npm install
4. Copy .env.example to .env
5. Set JWT_SECRET to a random string of 32+ characters.
6. Configure Twilio Verify values in .env:
   TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_VERIFY_SERVICE_SID
7. Set ADMIN_USERNAME and ADMIN_PASSWORD (12+ chars).
8. Run: npm run create-admin
9. Run: npm start
10. Open http://localhost:3000

PHONE FORMAT:
Use international E.164 format, for India: +91 followed by the 10-digit mobile number.

ADMIN:
Create the first admin using `npm run create-admin`.
The script uses a placeholder phone number for the bootstrap admin account; replace it with your own verified number in the database before relying on OTP password recovery for that admin. Do not expose the admin credentials.

ANDROID APK:
After deploying this web app to an HTTPS host, wrap the site with Android Studio WebView or Capacitor, then build and sign the APK. A ZIP cannot be renamed into an APK.

PRODUCTION BEFORE PUBLIC LAUNCH:
- HTTPS and secure hosting
- Real SMS provider account and usage/billing setup
- Replace bootstrap admin phone with a valid phone
- Privacy policy, terms, support and account deletion
- Rate-limit tuning, abuse monitoring, database backups
- Admin access review and security testing
- Define fair/redeemable rewards only after legal and operational review

Platform integrity:
The app does not collect Instagram passwords, promise fake followers/likes, or automate follow/unfollow. Tasks are sample community-learning activities; coin values are demo points and not cash or redeemable credits by default.


HOPWEB PATCH: See HOPWEB_SETUP_HINDI_EN.txt. Front-end API base URL is configurable in-app.
