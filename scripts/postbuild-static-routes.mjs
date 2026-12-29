import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const docsDir = path.resolve(__dirname, '..', 'docs');
const indexPath = path.join(docsDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  throw new Error(`Built index.html not found at ${indexPath}`);
}

const baseHtml = fs.readFileSync(indexPath, 'utf8');

// 1. Copy docs/index.html -> docs/404.html for GitHub Pages SPA fallback
fs.writeFileSync(path.join(docsDir, '404.html'), baseHtml, 'utf8');

function escapeHtmlAttr(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHtml({ title, description, bodyHtml }) {
  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtmlAttr(description)}">`
  );
  html = html.replace(
    /<app-root>[\s\S]*?<\/app-root>/i,
    `<app-root>${bodyHtml}</app-root>`
  );
  return html;
}

const privacyBodyHtml = `
  <main style="font-family: system-ui, -apple-system, sans-serif; max-width: 820px; margin: 40px auto; padding: 0 20px; line-height: 1.7; color: #f8fafc; background: #070a0f;">
    <h1>Get Fit AI — Privacy Policy</h1>
    <p><strong>Effective Date:</strong> December 2026</p>
    <p>Get Fit AI ("we", "our", "us") respects your privacy. This Privacy Policy explains how we collect, use, store, share, and delete your personal information when you use the Get Fit AI mobile application, website, and related backend services.</p>

    <h2>1. Information We Collect</h2>
    <ul>
      <li><strong>Account Profile:</strong> Your name, email address, authentication identifiers, and optional profile photo provided during registration or via Google Sign-In / Facebook Login.</li>
      <li><strong>Steps, Water &amp; Health Metrics:</strong> Daily step counts (via Android Health Connect or your device pedometer), daily water intake logs, weight, height, age, gender, body measurements, activity level, fitness goals, and non-diagnostic health safety screening responses used to ensure AI workout and nutrition plans stay within safe general-wellness guidelines.</li>
      <li><strong>AI Workout &amp; Nutrition Plans:</strong> Your preferences, training location (gym or home), favorite/excluded foods, and AI-generated workout and diet plans.</li>
      <li><strong>Food Logs &amp; Product Scans:</strong> Daily food log entries, scanned product barcodes, nutrition label scans, and meal analysis history.</li>
      <li><strong>Optional Meal &amp; Progress Photos:</strong> Body progress photos (Before, Progress, After) and meal/label photos that you explicitly capture with the camera or select through the system Photo Picker.</li>
      <li><strong>App Activity &amp; Diagnostics:</strong> Screen views, non-sensitive feature usage events, and server/client error diagnostics used solely to maintain stability and improve performance.</li>
    </ul>
    <p>AI-generated fitness, workout, and nutrition recommendations are provided for informational purposes only and do not constitute medical advice.</p>

    <h2>2. Android Health Connect &amp; Limited Use Policy</h2>
    <p>If you choose to connect Android Health Connect, Get Fit AI requests read-only access to <strong>Steps</strong> (<code>android.permission.health.READ_STEPS</code>) solely to display your daily step progress and synchronize your step totals across your sessions. The use of information received from Android Health Connect strictly adheres to the <strong>Health Connect Permissions Policy</strong>, including the <strong>Limited Use</strong> requirements. Health Connect data is never sold, never transferred to data brokers, and never used for advertising.</p>

    <h2>3. Third-Party Processors &amp; Data Sharing</h2>
    <ul>
      <li><strong>MongoDB Atlas &amp; Vercel:</strong> Managed cloud database storage and serverless backend API hosting for account records, plans, food logs, steps, water, and progress metadata.</li>
      <li><strong>Cloudinary:</strong> Private, authenticated cloud image storage for optional body progress photos uploaded by you, delivered via short-lived signed URLs.</li>
      <li><strong>Google Gemini API, Groq &amp; OpenRouter:</strong> AI processing of your fitness goals, meal descriptions, and optional meal/label photos to generate personalized plans and nutrition estimates.</li>
      <li><strong>Open Food Facts:</strong> Public packaged food barcode lookups used to retrieve nutritional values for scanned products.</li>
      <li><strong>Kashier Payment Gateway:</strong> Secure payment processing in Egyptian Pounds (EGP) for prepaid Silver and Gold subscriptions. Card details are handled directly by Kashier and never stored on Get Fit servers.</li>
      <li><strong>PostHog Analytics:</strong> Product analytics (user ID, screen views, and non-sensitive feature usage events) to improve usability and reliability.</li>
      <li><strong>Google Sign-In (and optional Facebook Login):</strong> Optional third-party authentication. Automatic Facebook app event logging and Advertising ID collection are disabled.</li>
    </ul>
    <p>We do not sell your personal or health data to third parties and do not display third-party behavioral ads.</p>

    <h2>4. Before &amp; After Progress Photos – Marketing Usage</h2>
    <p>Users' body progress and Before &amp; After transformation photos are strictly private by default and are never used for marketing unless explicit, separate written consent is ever provided by the user. Before &amp; After photos of female users will never be used for marketing, advertising, or promotional purposes under any circumstances. Uploading progress photos never automatically grants marketing permission, and consent may be withdrawn at any time.</p>

    <h2>5. Data Security, Retention &amp; Account Deletion</h2>
    <p>All network traffic is encrypted via HTTPS/TLS, passwords are hashed with bcrypt, and mobile authentication tokens are stored using Android Keystore encryption. You can permanently delete your account and all associated data immediately inside the app via <em>Profile &rarr; Privacy &amp; Account &rarr; Delete Account Permanently</em>, or via our <a href="/delete-account">Account &amp; Data Deletion page</a> or by emailing <a href="mailto:getfit0026@gmail.com">getfit0026@gmail.com</a>.</p>

    <h2>6. Contact Us</h2>
    <p>For questions about this Privacy Policy or your data rights, contact us at <a href="mailto:getfit0026@gmail.com">getfit0026@gmail.com</a>.</p>
  </main>
`;

const deleteAccountBodyHtml = `
  <main style="font-family: system-ui, -apple-system, sans-serif; max-width: 860px; margin: 40px auto; padding: 0 20px; line-height: 1.7; color: #f8fafc; background: #070a0f;">
    <h1>Get Fit AI — Account &amp; Data Deletion</h1>
    <p>You have full control over your Get Fit AI account and can permanently delete your account and all associated personal data at any time. Deleting your account is permanent and irreversible.</p>

    <h2>1. Option 1: Delete Immediately Inside the App (Recommended)</h2>
    <ol>
      <li>Open the <strong>Get Fit AI</strong> mobile app and sign in to your account.</li>
      <li>Go to the <strong>Profile</strong> tab.</li>
      <li>Scroll to <strong>Privacy &amp; Account</strong> and tap <strong>Delete Account Permanently</strong>.</li>
      <li>Confirm deletion. Your account and data are permanently removed immediately and your session is signed out.</li>
    </ol>

    <h2>2. Option 2: Request Deletion by Official Support Email</h2>
    <ol>
      <li>Send an email from your registered account email address to <a href="mailto:getfit0026@gmail.com">getfit0026@gmail.com</a> with the subject <em>"Delete My Get Fit AI Account"</em>.</li>
      <li>If you connected Facebook Login, you may also remove the app under <strong>Facebook Settings &rarr; Apps and Websites &rarr; Get Fit &rarr; Remove</strong>.</li>
    </ol>

    <h2>3. Data Permanently Deleted</h2>
    <ul>
      <li>Account profile (name, email, login identifiers, authentication tokens, non-diagnostic health safety screening profile, and pre-registration records).</li>
      <li>Saved AI workout plans, nutrition plans, daily food logs, barcode scans, and meal analysis history.</li>
      <li>Daily step history, water intake logs, weight, body measurements, and body progress entries.</li>
      <li>All uploaded Before, Progress, and After transformation photos stored in private Cloudinary storage.</li>
      <li>Subscription records, payment history, referral records, and personal promo codes linked to your account.</li>
    </ul>

    <h2>4. Retention &amp; Promo-Log PII Scrubbing Policy</h2>
    <p>Once deleted in-app, your account, MongoDB records, and uploaded Cloudinary photos are permanently removed immediately. In shared promo code redemption logs kept for aggregate redemption counts, personal identifiers are immediately scrubbed (<code>userName: "[deleted]"</code> and email/user references cleared). Email deletion requests are verified for account ownership and permanently completed within 7 business days. No personal fitness records or photos are retained after deletion.</p>
    <p>Read our <a href="/privacy-policy">Privacy Policy</a> or contact <a href="mailto:getfit0026@gmail.com">getfit0026@gmail.com</a>.</p>
  </main>
`;

const staticRoutes = [
  {
    dir: 'privacy-policy',
    title: 'Get Fit AI — Privacy Policy',
    description:
      'Privacy Policy for Get Fit AI: data collection, Android Health Connect Limited Use, Open Food Facts, non-diagnostic health safety screening, third-party processors, and account deletion.',
    bodyHtml: privacyBodyHtml,
  },
  {
    dir: 'delete-account',
    title: 'Get Fit AI — Account & Data Deletion',
    description:
      'How to permanently delete your Get Fit AI account and all associated fitness data, health safety screening profile, pre-registration records, and Cloudinary progress photos.',
    bodyHtml: deleteAccountBodyHtml,
  },
];

for (const route of staticRoutes) {
  const outDir = path.join(docsDir, route.dir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, 'index.html'),
    buildRouteHtml(route),
    'utf8'
  );
}

console.log(
  `[postbuild-static-routes] Generated docs/404.html and ${staticRoutes.length} static route HTML files.`
);
