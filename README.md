# VidyaKosh (विद्याकोश) — The Secret Knowledge Observatory

A mature, bilingual (**English & हिन्दी**) knowledge app covering **14 interconnected domains** from **Student** to **Master** to **PhD Scholar** depth, built with a locked `100dvh` AMOLED 3D-spatial shell, interactive simulations, an infinite pinch/pan Mind-Palace graph, and **Capacitor Android APK** + **Offline PWA** support.

## Realms Included
1. **Human Mind: Every Layer** (*Jāgrat, Svapna, DMN, Suṣupti, Ālaya-Vijñāna, Turīya*)
2. **Psychology & Depth Cognition**
3. **Philosophy & Metaphysics**
4. **Ancient Knowledge Systems** (*Sāṃkhya, Vaiśeṣika, Pāṇini, Archaeoastronomy*)
5. **Science & Complexity Epistemology**
6. **Quantum Mechanics & QFT**
7. **Theoretical Physics**
8. **Higher Mathematics** (*Topology, Gödel, Kerala Infinite Series*)
9. **Chemistry & Molecular Matter**
10. **Biology & Living Complexity**
11. **Universe & Deep Cosmology**
12. **Khagolshastra** (*Nakṣatra Sphere, Ayanāṃśa, Āryabhaṭa, Jantar Mantar*)
13. **Siddhanta Canons** (*Sūryasiddhānta, Brahmagupta, Bhāskara II Tatkālika Gati*)
14. **Geology & Deep Planetary Time**

## Android APK Release Pipeline (GitHub Actions)
Pushing any version tag matching `v*` (for example `v1.0.0`) automatically builds a signed `app-release.apk` via [release-apk.yml](.github/workflows/release-apk.yml) and attaches it to **GitHub Releases**:

```bash
git tag v1.0.0
git push origin v1.0.0
```

### Optional Production Signing Secrets
To sign releases with your own Play Store / persistent release keystore, set these GitHub repository secrets (otherwise the workflow signs with an ephemeral release keystore so the APK installs cleanly out of the box):
- `KEYSTORE_BASE64`
- `KEYSTORE_PASSWORD`
- `KEY_ALIAS`
- `KEY_PASSWORD`

### Local Android Build
```bash
npm install
npm run cap:sync
cd android && ./gradlew assembleRelease
```

## Install Web PWA on Mobile
Open `https://umang-prog.github.io/vidyakosh/` in Chrome/Safari and choose **Install app** / **Add to Home Screen**.
