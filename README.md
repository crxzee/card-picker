# Card Picker (Android)

One profile per phone. Everything (wallet, limits, milestones, saved card details) stays on the phone.
Password login, with fingerprint or Face ID as a shortcut (the password is kept in the phone's Keystore).

## Get the APK, the easy way (no Android Studio)
1. Create a free GitHub account and a new private repository.
2. Upload everything in this folder to it (keep the `.github` folder).
3. Open the repository, go to **Actions**, pick **Build Android APK**, press **Run workflow**.
4. After a few minutes open the finished run and download **card-picker-debug-apk**. Unzip it to get `app-debug.apk`.
5. Copy the APK to the phone, open it, and allow "install from this source" when asked.

## Build on your own computer instead
Needs Node 22, Java 21 and Android Studio (for the Android SDK).
```
npm install --legacy-peer-deps
npm run android:add
npm run android:debug
```
The APK ends up in `android/app/build/outputs/apk/debug/app-debug.apk`.

## Updating
- **Card rewards, exclusions and limits:** replace `www/catalog.json` (I generate it). To push the new list to phones without a new APK, host the file at a public https address, put that address in `CATALOG_URL` near the top of the card-list section in `www/index.html`, and rebuild once. After that, phones fetch the file on launch whenever its `version` is higher.
- **App changes:** build a new APK and install it over the old one. Data stays.

## Before the Play Store
The debug APK is for your own phones. Play needs a signed release bundle (AAB), a developer account ($25 once), a privacy policy, the Data safety form, and an app icon (this project uses the default one).

## Not tested yet
The web part was tested in a desktop browser with the phone parts simulated. The Android build, the biometric plugin on a real phone, the camera permission and the GitHub build were not run.
