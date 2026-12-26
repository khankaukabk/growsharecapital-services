import "server-only";
import admin from "firebase-admin";
import { getFirestore } from "firebase-admin/firestore";

// Define a global interface to prevent re-init on local HMR reloads
declare global {
  var firebaseAdminAppV2: admin.app.App | undefined;
}

let app: admin.app.App;

if (!global.firebaseAdminAppV2) {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

  // STRATEGY 1: Local Development with JSON file
  if (process.env.NODE_ENV === 'development') {
    try {
      const serviceAccount = require("../../service-account.json");
      app = admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        projectId: serviceAccount.project_id
      }); // No name here = Default App
      console.log(`✅ [Server] Admin SDK initialized with local service-account.json.`);
    } catch (e) {
      console.error("⚠️ [Server] Local service-account.json not found, falling back to ADC.");
      app = admin.initializeApp({ projectId });
    }
  }
  // STRATEGY 2: Live Server (Automatic Credentials)
  else {
    // On the live server, Firebase already knows who it is. 
    // We just call initializeApp() with the Project ID.
    app = admin.initializeApp({
      projectId: projectId,
    });
    console.log("🚀 [Server] Admin SDK initialized with Automatic Cloud Credentials.");
  }

  global.firebaseAdminAppV2 = app;
} else {
  app = global.firebaseAdminAppV2;
}

const dbAdmin = getFirestore(app);

// Prevent crashes if Next.js imports this file multiple times during build
try {
  dbAdmin.settings({ ignoreUndefinedProperties: true });
} catch (error) {
  // Settings already applied, safe to ignore
}

export { dbAdmin };