# Deploy ZJUAA-ATL on Google Cloud

This guide is for the association owner. The starter site is meant to run locally first. Deploy only when the board is ready. Do not put secrets in git.

Recommended path: **Cloud Run** for the Next.js app, **Firebase Authentication** with the Google provider, and **Cloud Firestore** for profiles and membership inquiries. A custom domain can be attached later.

## 1. Create a Google Cloud / Firebase project

1. Open [Google Cloud Console](https://console.cloud.google.com/) and create a project, for example `zjuaa-atl`.
2. Enable billing if Cloud Run will be used.
3. Open [Firebase Console](https://console.firebase.google.com/), add Firebase to the same project.
4. Register a **Web** app and copy the Firebase config values. These are public client identifiers, but still keep production values in Cloud Run environment variables rather than in the repository.

## 2. Enable Authentication with Google

1. In Firebase Console, open **Authentication → Sign-in method**.
2. Enable **Google**.
3. Set the project support email.
4. After the site has a Cloud Run URL or custom domain, add that domain under **Authentication → Settings → Authorized domains**.

Local emulator testing does not need this step.

## 3. Create Firestore and publish rules

1. Create a Firestore database in production mode, preferably in a U.S. region such as `us-east1` or `nam5`.
2. Install the Firebase CLI if needed: `npm install -g firebase-tools` or use the local `firebase-tools` dependency.
3. Log in and select the real project:

```bash
npx firebase login
npx firebase use YOUR_PROJECT_ID
```

4. Deploy rules from this repository:

```bash
npx firebase deploy --only firestore:rules
```

The rules in `firestore.rules` enforce:

- Members can create or edit **only their own** `profiles/{uid}` document.
- A profile is readable by other signed-in users only when `visible == true`. Owners can always read their own profile.
- Unsigned visitors cannot read the directory.
- Anyone may submit a `membershipInquiries` document, but clients cannot read, update, or delete inquiries. Review them in the Firebase Console.

## 4. Environment variables

Copy `.env.example` and set production values only in the host environment:

```bash
NEXT_PUBLIC_DATA_MODE=firebase
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT_ID.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT_ID.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

Never commit `.env.local` or service-account JSON files.

## 5. Build and deploy to Cloud Run

Enable APIs:

```bash
gcloud services enable run.googleapis.com artifactregistry.googleapis.com cloudbuild.googleapis.com
```

Build with the Firebase web config as Docker build arguments, because Next.js inlines `NEXT_PUBLIC_*` values at build time:

```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/zjuaa-atl-website \
  --build-arg NEXT_PUBLIC_DATA_MODE=firebase \
  --build-arg NEXT_PUBLIC_FIREBASE_API_KEY=... \
  --build-arg NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT_ID.firebaseapp.com \
  --build-arg NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID \
  --build-arg NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT_ID.appspot.com \
  --build-arg NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=... \
  --build-arg NEXT_PUBLIC_FIREBASE_APP_ID=...
```

If `gcloud builds submit` does not pass Docker build args, build locally or with Cloud Build config, then push the image.

Deploy:

```bash
gcloud run deploy zjuaa-atl-website \
  --image gcr.io/YOUR_PROJECT_ID/zjuaa-atl-website \
  --region us-east1 \
  --allow-unauthenticated \
  --port 8080
```

The container listens on port 8080. After deploy, add the Cloud Run hostname to Firebase authorized domains.

## 6. Optional: Firebase Hosting in front of Cloud Run

`firebase.json` includes a Hosting rewrite to the Cloud Run service `zjuaa-atl-website` in `us-east1`. After the Cloud Run service exists:

```bash
npx firebase deploy --only hosting
```

Update the service name or region in `firebase.json` if you chose different values.

## 7. Custom domain later

The domain has not been purchased yet. When it is:

1. Buy the domain from the registrar of the board’s choice.
2. In Cloud Run, open **Manage custom domains** and map the domain, or map it in Firebase Hosting if Hosting is in front.
3. Add the DNS records shown by Google.
4. Add the final domain to Firebase Authentication authorized domains.
5. Update any public links that still use the temporary Cloud Run URL.

## 8. Local modes recap

| Mode | Command | Credentials |
| --- | --- | --- |
| Sample (default) | `npm run dev` | None |
| Emulator | `npm run emulators` and `npm run dev:emulator` | Demo project `demo-zjuaa-atl` |
| Production | Cloud Run with `NEXT_PUBLIC_DATA_MODE=firebase` | Real Firebase web config |

## 9. Owner checklist

- [ ] Confirm the public association email and WeChat account
- [ ] Confirm mission wording and current board names before removing draft labels
- [ ] Approve event photos before adding them under `public/images/events/`
- [ ] Create the Google Cloud / Firebase project
- [ ] Enable Google sign-in and publish Firestore rules
- [ ] Deploy Cloud Run
- [ ] Buy and attach a domain
- [ ] Decide whether Google sign-in alone is enough for directory access, or whether the board should approve members first
