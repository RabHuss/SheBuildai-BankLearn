**SHEBUILDAI FELLOWSHIP**

# BANKLEARN

**Project Development Deliverables**

| Item | Details |
| --- | --- |
| **Project** | BankLearn – Offline Financial Literacy and Banking Simulation App |
| **Submission** | SheBuildAI Fellowship Project Development Deliverables |
| **Platform direction** | Android application; offline-first; English and Hausa |
| **Document status** | Project concept, product requirements, workflows, design and repository handover |

*Prepared to address the six deliverables in the fellowship template.*

## How to use this submission

This document follows the six deliverables listed in the SheBuildAI template: Project Concept, PRD, User Workflow, UI/UX Design, Frontend Template and GitHub Repository Setup.

Implementation status is stated carefully. The project has a Vite frontend build and a successful Capacitor Android synchronization/build process. The current successful Gradle build confirms that a debug Android package can be produced. It does not, by itself, verify every planned learning flow, Hausa audio recording, offline test or usability outcome.

| Status label | Meaning |
| --- | --- |
| Implemented / verified in development | The technical setup or build step has been completed based on the project progress shared. |
| Planned / required | Included in the product direction but still needs implementation, content production or testing. |
| To confirm | Needs review in the actual running app or repository before it can be claimed as complete. |

## 1. Project Concept Document (2 Marks)

### 1.1 Project name and overview

Project name: BankLearn.

BankLearn is an offline-first financial literacy and banking simulation application designed to help people learn common digital banking activities in a safe, guided environment. It teaches users how to interact with familiar banking channels without using a real bank account, transferring real money or exposing private financial information.

### 1.2 Problem statement

Many people, particularly first-time digital banking users and people in underserved communities, may find ATMs, mobile banking applications and mobile wallets difficult or intimidating. Limited access to practical guidance, low confidence with digital interfaces, language barriers and fear of making costly mistakes can prevent people from using digital financial services confidently. Watching or hearing instructions alone may not provide enough practice.

### 1.3 Proposed solution

BankLearn provides a guided, interactive simulation of three common digital finance experiences: an ATM, a mobile banking application and a mobile wallet. Users practise typical tasks in a simulated environment, receive step-by-step explanations and learn through on-screen illustrations and audio instructions. English and Hausa are the planned supported languages. Learning activities are designed to work offline after the application and its learning assets have been installed.

### 1.4 Target audience

- First-time ATM users and people who have limited experience with digital banking.
- Market traders, small business owners, farmers and other community members who want practical digital finance skills.
- Women, young adults and low-income earners who may benefit from accessible, low-risk practice.
- Community trainers, digital literacy facilitators and organisations delivering financial inclusion education.

### 1.5 Project objectives

- Build users’ confidence in performing common banking tasks through simulation.
- Explain basic ATM, mobile banking and mobile wallet operations in simple steps.
- Make core learning content available without continuous internet access.
- Support English and Hausa learning experiences.
- Use audio, illustrations and clear interface feedback to support users with different literacy and digital skill levels.
- Promote safe banking habits, including PIN privacy, transaction review and scam awareness.

### 1.6 Key features and functionalities

| Feature | Description | Status |
| --- | --- | --- |
| Three simulation environments | ATM, mobile banking and mobile wallet practice areas. | Planned core experience; verify each flow in the app. |
| Language selection | English and Hausa interface/instruction content. | Planned; confirm translations and audio assets. |
| Guided learning | Step-by-step instructions and contextual feedback during tasks. | Planned core experience. |
| Audio guidance | Recorded spoken instructions for key learning steps. | Planned; recording and integration to be completed/verified. |
| Illustrations | Visual cues and diagrams to explain actions. | Planned content requirement. |
| Offline access | Learning screens and assets stored locally on the device. | Offline-first architecture; requires airplane-mode testing. |
| Safe simulation | No real account connection, real payment or actual transfer. | Essential product rule. |

### 1.7 Expected impact

BankLearn is expected to improve confidence, awareness and practical familiarity with common digital banking processes. By providing a safe space to practise, the application can reduce anxiety around first-time use, help users recognise important security practices and support community-level digital and financial literacy programmes. Impact should be evaluated through task completion, short knowledge checks and user feedback rather than assumed from downloads alone.

## 2. Product Requirements Document (PRD) (2 Marks)

### 2.1 Product overview and objectives

BankLearn is an Android learning application built around offline access and realistic but fictional banking simulations. Its primary objective is to help users understand and practise common digital banking tasks without financial risk.

### 2.2 Product scope

In scope for the MVP: language choice; a simple home/navigation screen; three learning/simulation areas; guided task flows; instructional text and illustrations; basic audio playback where recordings are available; and local progress or completion feedback if supported by the implementation.

Out of scope for the MVP: connection to live bank accounts; real deposits, withdrawals, transfers or bill payments; collection of real PINs, card details or bank credentials; live transaction processing; mandatory user registration; cloud-based user profiles; and claims of integration with any bank or wallet provider.

### 2.3 Functional requirements

| ID | Requirement |
| --- | --- |
| FR-01 | The app shall open to a clear welcome or home screen. |
| FR-02 | The user shall be able to select English or Hausa, where the language content is available. |
| FR-03 | The user shall be able to enter the ATM learning/simulation area. |
| FR-04 | The user shall be able to practise common ATM tasks such as card/PIN concepts, balance enquiry, cash withdrawal and transaction completion using fictional data. |
| FR-05 | The user shall be able to enter the mobile banking learning area and practise selected common app tasks using simulated screens and data. |
| FR-06 | The user shall be able to enter the mobile wallet learning area and practise selected wallet tasks using simulated screens and data. |
| FR-07 | The app shall provide clear instructions, progress cues and feedback during guided tasks. |
| FR-08 | The app shall provide audio instructions for supported lessons when audio assets are available. |
| FR-09 | The app shall provide a way to return to the home screen or previous learning step. |
| FR-10 | The app shall not send real financial transactions or request real banking credentials. |

### 2.4 Non-functional requirements

| Quality area | Requirement |
| --- | --- |
| Offline operation | Core learning screens and locally bundled assets should work without an internet connection after installation. |
| Usability | Use plain language, readable text, large touch targets and consistent navigation. |
| Accessibility | Do not rely on colour alone; provide text labels, clear contrast and audio/visual alternatives where possible. |
| Performance | Home and learning screens should load smoothly on supported entry-level Android devices. |
| Reliability | A simulated task should not lose its current state unexpectedly during normal navigation. |
| Privacy and safety | Do not collect real PINs, card numbers, passwords or banking credentials. |
| Maintainability | Use reusable frontend components and keep lesson content separate from presentation code where practical. |
| Compatibility | Package and test as an Android application using the current Capacitor-based project setup. |

### 2.5 User roles and permissions

| Role | Permissions / interaction |
| --- | --- |
| Learner | Can choose language, select a learning environment, complete simulations, replay supported audio and review feedback. |
| Facilitator (future / optional) | May guide learners during demonstrations. No privileged access is required in the MVP. |
| Content maintainer / developer | Can update lesson text, illustrations and audio assets through project files and a new app build. |
| System | Runs locally and provides simulated responses; it does not access real bank services. |

Authentication: No account registration or login is required for the MVP. Avoid collecting personal data. If progress saving is later added, prefer local device storage and explain clearly what is stored.

### 2.6 Core features and functionalities

| Module | Core user capability | Acceptance check |
| --- | --- | --- |
| Home and onboarding | Understand the app purpose and choose a learning path. | A first-time user can identify the three practice areas. |
| ATM simulator | Practise selected ATM steps with fictional account/card details. | A user can complete at least one end-to-end guided ATM scenario. |
| Mobile banking simulator | Explore a simulated banking app and practise selected actions. | A user can complete a guided task without a live bank connection. |
| Mobile wallet simulator | Explore a wallet-style interface and practise selected actions. | A user can complete a guided wallet scenario without real money. |
| Language and audio | Switch language and listen to available instructions. | Language labels and audio correspond to the selected lesson. |
| Learning feedback | Receive confirmation, correction or a safe retry prompt. | The user knows whether a simulated step is complete. |

### 2.7 Proposed technology stack

| Layer | Technology / approach | Purpose |
| --- | --- | --- |
| Frontend | HTML, CSS and JavaScript with Vite | Build the responsive application interface. |
| Android packaging | Capacitor 7.x and Android project | Package the web frontend as an Android application. |
| Build environment | Node.js, npm, Android Studio, Gradle and JDK 21 | Build, sync and compile the Android application. |
| Local assets | Bundled images, icons and audio files | Support offline lessons and audio guidance. |
| Content | Structured lesson text for English and Hausa | Keep instructional content consistent and maintainable. |
| Version control | Git and GitHub | Track changes and collaborate. |

### 2.8 MVP requirements

- A working Android app shell that opens successfully.
- A home screen linking to the three learning environments.
- At least one complete guided simulation in each environment, using fictional data.
- English content for all MVP flows and Hausa content for the same priority flows before public pilot use.
- Audio playback for the priority lessons if recordings are included in the MVP release.
- No live banking connection and no collection of real credentials.
- Offline verification of all core MVP lessons on a physical Android device.

### 2.9 Success criteria

| Measure | MVP success target / evidence |
| --- | --- |
| Build and launch | Debug APK installs and launches on a supported Android phone. |
| Offline use | Core lessons remain usable with mobile data and Wi-Fi turned off. |
| Task completion | Test users can complete one guided task in each of the three environments. |
| Language | Priority lesson content is available in English and Hausa and can be selected reliably. |
| Comprehension | Users can answer simple post-task questions about the steps they practised. |
| Safety | No real transaction is possible and no real PIN or banking password is requested. |
| Usability | Pilot users can find the three learning areas and understand how to start and exit a lesson. |

## 3. User Workflow (2 Marks)

### 3.1 User journey from entry to task completion

1. User opens BankLearn on an Android phone.
2. Welcome screen explains that the application is for practice and does not perform real transactions.
3. User selects English or Hausa.
4. Home screen presents ATM, Mobile Banking and Mobile Wallet learning options.
5. User chooses a learning environment.
6. User selects a lesson or task and sees a short explanation of what will be practised.
7. The simulation guides the user through each step with prompts, visual cues and available audio.
8. The app gives feedback when a step is correct and offers a safe retry or explanation when needed.
9. User reaches a completion/summary screen and can return home or choose another lesson.

### 3.2 Registration and authentication

No registration or authentication is required for the MVP. This keeps entry simple, reduces barriers for first-time users and avoids collecting unnecessary personal information. All account names, card details, balances, PIN examples and transaction references shown in the simulations must be fictional.

### 3.3 Navigation structure

```text
WELCOME / LANGUAGE
        |
        v
      HOME
   /    |     \
 ATM  MOBILE  MOBILE
      BANKING  WALLET
   \    |     /
    LESSON LIST
        |
        v
  TASK INTRODUCTION
        |
        v
 GUIDED SIMULATION
        |
        v
 FEEDBACK / SUMMARY
        |
        +------> TRY AGAIN
        |
        +------> NEXT LESSON
        |
        +------> HOME
```

### 3.4 User flow diagrams

**Flow A – General learning journey**

```text
[Open app] -> [Welcome / Safety notice] -> [Choose language]
      -> [Home] -> [Choose ATM / Mobile Banking / Mobile Wallet]
      -> [Choose lesson] -> [Read / Listen to instructions]
      -> [Complete simulated steps] -> [Feedback]
      -> [Summary] -> [Home or another lesson]
```

**Flow B – Simulated ATM withdrawal (example scenario; fictional data only)**

```text
[Select ATM] -> [Select Cash Withdrawal lesson]
      -> [Read safety note] -> [Insert simulated card]
      -> [Choose language / instruction] -> [Enter demo PIN]
      -> [Choose Withdrawal] -> [Select / enter demo amount]
      -> [Review simulated transaction] -> [Confirm]
      -> [Show simulated cash / receipt result]
      -> [Explain safe completion] -> [Finish lesson]
```

**Flow C – Language and audio**

```text
[Welcome / Settings] -> [Select English or Hausa]
      -> [Load matching lesson text]
      -> [Open lesson] -> [Tap Listen if audio exists]
      -> [Pause / replay] -> [Continue guided task]
```

### 3.5 Error, retry and exit behaviour

- If the learner chooses an incorrect option, show a short explanation and a retry option rather than a harsh error message.
- If audio is unavailable, the written instruction must remain visible so the lesson can still be completed.
- Provide a visible Back or Home action on lesson screens.
- Show a clear reminder that all balances and transactions are simulated.

## 4. User Interface and User Experience (UI/UX) Design (2 Marks)

### 4.1 Design inspiration and references

The interface should use familiar patterns from everyday ATM screens, mobile banking applications and mobile wallet applications. These are interaction references only. BankLearn must use its own name, visual identity, fictional brands, fictional balances and original screen designs; it must not imply that it is an official app for a real bank or wallet provider.

### 4.2 Design principles

- Simple and welcoming: short sentences, clear headings and one main action at a time.
- Learn by doing: let users practise a task rather than only read about it.
- Bilingual access: make language choice visible and keep terminology consistent.
- Audio plus visual: pair spoken guidance with readable text and illustrations.
- Safe practice: label simulations clearly and use fictional data throughout.
- Inclusive interaction: large buttons, sufficient contrast, clear focus and touch feedback.

### 4.3 Proposed information architecture and screens

| Screen | Key elements |
| --- | --- |
| Welcome / Safety | BankLearn identity; brief purpose; practice-only notice; Start button. |
| Language selection | English and Hausa choices; clear selected state; Continue. |
| Home | Three prominent cards/buttons: ATM, Mobile Banking, Mobile Wallet; short descriptions. |
| Learning environment landing | What this environment teaches; lesson/task list; estimated duration if known. |
| Lesson introduction | Task goal; what the user will practise; safety reminder; Start lesson; Listen option. |
| Simulation screen | Familiar device/app layout; clear instruction; primary action; Back/Help/Listen controls. |
| Feedback / completion | Success or retry guidance; short recap; Next lesson and Home actions. |

The screenshots in Sections 4 and 5 show the current BankLearn build running in a browser at phone size. In this build the welcome message, the safety notice and the English/Hausa switch are all on the Home screen, so there is no separate Welcome or Language screen yet.

![Figure 1: Three BankLearn phone screens: the Home screen with practice balances and module cards, the list of lessons, and the first lesson with audio buttons.](docs/images/figure-01.png)

**Figure 1.** Home, lesson list and lesson page.

![Figure 2: Three ATM practice screens: choosing a service, choosing an amount, and taking the cash.](docs/images/figure-02.png)

**Figure 2.** ATM simulation: withdrawing ₦5,000 of practice money.

![Figure 3: Three mobile banking screens: the transfer form with the account name check, the review page, and the success receipt.](docs/images/figure-03.png)

**Figure 3.** Mobile banking simulation: sending a practice transfer. After step 2 the user enters the practice PIN.

![Figure 4: Three screens: the mobile wallet home, the send money form, and a quiz question answered correctly with an explanation.](docs/images/figure-04.png)

**Figure 4.** Mobile wallet simulation and quiz feedback.

### 4.4 Mobile and desktop layouts

Primary target: Android mobile portrait layout. Use a single-column flow, large touch-friendly controls and cards that fit narrow screens. The interface should adapt to different Android screen sizes without horizontal scrolling.

Desktop layout: use a centred application frame or wider content area for demonstrations and facilitator previews. Keep the same navigation hierarchy, but allow the three learning cards to appear in a row when screen width permits. Desktop is a responsive preview target, not the primary deployment platform.

![Figure 5: BankLearn Home screen on a phone beside the same screen in a desktop browser.](docs/images/figure-05.png)

**Figure 5.** The same Home screen on a phone and on a desktop. On the wider screen the three practice cards sit in one row.

### 4.5 Visual direction

| Element | Guideline |
| --- | --- |
| Colour | Use a calm, accessible palette with strong text contrast. Avoid relying on colour alone to communicate success or errors. |
| Typography | Use a clear sans-serif font; keep instructions short and body text comfortably readable. |
| Buttons | Use consistent labels and large tap areas; distinguish primary and secondary actions. |
| Icons | Use familiar, simple icons accompanied by text labels. |
| Illustrations | Use original diagrams for ATM steps, mobile banking actions and wallet tasks. |
| Audio controls | Provide visible Play/Pause and Replay controls with a text alternative. |

![Figure 6: Six colour samples: dark green, green, blue, light green, light blue and white, with their codes and uses.](docs/images/figure-06.png)

**Figure 6.** BankLearn colour palette, with sample text on each colour.

![Figure 7: A lesson in English, the same lesson in Hausa, and the Settings screen with language, text size, high contrast and reduced motion options.](docs/images/figure-07.png)

**Figure 7.** The same lesson in English and Hausa, and the Settings screen. The Hausa text is a draft for a fluent speaker to review.

### 4.6 Interactive prototype and website templates

The current Vite frontend is the implementation base. The prototype should demonstrate the complete path from welcome and language selection to a chosen learning environment and a guided task. If a clickable design prototype is created separately, link it in the GitHub README and identify it as a design prototype rather than a finished production app.

Recommended screen templates: (1) welcome/language template, (2) home dashboard template, (3) learning module template, (4) simulation template, and (5) feedback/summary template.

## 5. Frontend Template (2 Marks)

### 5.1 Initial frontend implementation

The project uses Vite for the frontend build and Capacitor to package the web application for Android. The reported Vite production build completed successfully, and `npx cap sync android` completed successfully by copying the `dist` output into the Android application assets. A later Gradle build also reported `BUILD SUCCESSFUL`.

These results verify the build pipeline at the time of testing. They do not establish that every screen and feature listed in the PRD is already implemented. The team should open the generated APK on a device and check the actual screens before marking each UI feature complete.

![Figure 8: Five build steps in order: source code, Vite build, Capacitor sync, Gradle build and debug APK.](docs/images/figure-08.png)

**Figure 8.** How the frontend becomes an Android app.

### 5.2 Core pages and navigation to implement/verify

| Page / component | Purpose | Verification |
| --- | --- | --- |
| Welcome / language | Introduce app and select language. | Confirm both language options and navigation. |
| Home dashboard | Show three learning environments. | Each card opens the correct module. |
| ATM module | List and launch ATM lessons. | At least one full task works. |
| Mobile banking module | List and launch mobile banking lessons. | At least one full task works. |
| Mobile wallet module | List and launch wallet lessons. | At least one full task works. |
| Reusable lesson step | Display instruction, illustration, audio and action. | Same component works across modules. |
| Feedback / completion | Show result, explanation and next action. | Retry and exit navigation work. |

One full task in each practice module was completed in the browser version for these screenshots: an ATM withdrawal, a bank transfer and a wallet payment. The same checks still need to be repeated on an Android phone.

![Figure 9: Navigation map: arrows lead from the Home screen to ATM practice, Mobile banking, Mobile wallet, Lessons, Quiz and History.](docs/images/figure-09.png)

**Figure 9.** Navigation from Home to the six main areas.

### 5.3 Reusable interface components

- `AppHeader` – app title, language indicator and navigation action.
- `LanguageSelector` – English/Hausa selection.
- `LearningCard` – reusable entry card for each learning environment.
- `LessonProgress` – indicates current step and total steps.
- `InstructionPanel` – displays the current instruction and optional illustration.
- `AudioPlayer` – plays a locally bundled lesson recording when available.
- `SimulationButton` – consistent action button for simulated tasks.
- `FeedbackMessage` – accessible success, explanation or retry message.
- `SafetyNotice` – reminds the learner that the environment is simulated.

![Figure 10: Home, lesson and ATM screens with nine numbered outlines marking the header, language selector, safety notice, learning cards, lesson progress, audio player, instruction panel, simulation buttons and feedback message.](docs/images/figure-10.png)

**Figure 10.** Where each reusable component appears on screen. The numbers match the key below the screens.

### 5.4 Responsive and offline requirements

- Use responsive CSS so the interface fits small and large Android screens.
- Bundle core lesson text, icons, illustrations and available audio within the application.
- Do not make the core learning journey depend on an external website or remote API.
- Test the installed app with Wi-Fi and mobile data disabled.
- Test navigation after leaving and reopening a lesson.

![Figure 11: BankLearn Home screen on a small phone, a large phone and a tablet.](docs/images/figure-11.png)

**Figure 11.** The Home screen on three screen widths. The cards rearrange to fit, with no sideways scrolling.

### 5.5 Suggested project structure

```text
BankLearn/
  public/
    audio/
      en/
      ha/
    images/
    icons/
  src/
    css/
    js/
    data/
  index.html
  capacitor.config.json (or the one valid config file used by the project)
  package.json
  vite.config.js (if present)
  android/
  dist/                 (generated by the production build)
  README.md
```

Keep only one active Capacitor configuration file at the project root. The exact configuration filename should match the file that the installed Capacitor CLI successfully reads. Do not create duplicate `.ts` and `.json` configurations without a deliberate migration.

### 5.6 Frontend acceptance checklist

- The app opens without a blank screen or JavaScript error.
- All three module entry points are visible and navigable.
- Buttons have meaningful actions and do not appear clickable when inactive.
- Back and Home navigation work consistently.
- Text is readable on a small Android screen.
- English and Hausa content is correctly associated with the selected language.
- Audio controls handle missing audio gracefully.
- Core content remains available in airplane mode.

![Figure 12: A lesson showing the message that no recording is available yet, and a transfer form showing error messages under the fields.](docs/images/figure-12.png)

**Figure 12.** How the app handles missing audio and wrong entries.

## 6. GitHub Repository Setup (5 Marks)

### 6.1 Repository name

Repository name: `shebuildai-banklearn`.

### 6.2 Repository description

Offline-first English and Hausa financial literacy app with interactive ATM, mobile banking and mobile wallet simulations for safe digital banking practice.

### 6.3 README.md content

This file is the `README.md` for the repository.

### 6.4 Required collaborator setup

1. Created one shared repository named `shebuildai-banklearn` under the team's GitHub account or agreed organisation.
2. Added a short repository description using the text above.
3. Uploaded the project source code, documentation, design assets and README.md.
4. Added all team members as collaborators with the access required for their contribution.
5. Send an invite to Alamin Musa Magaga using `alaminmusamagaga@gmail.com` as explicitly required by the fellowship template.
6. Confirm each invitation has been accepted and collaborators can access the repository.
7. Keep one shared repository throughout the fellowship; do not split the project across multiple competing repositories.

### 6.5 Recommended repository layout

```text
shebuildai-banklearn/
  README.md
  docs/
    BankLearn_Project_Development_Deliverables.docx
    workflows/
      general-user-journey.mmd
      atm-withdrawal-flow.mmd
      language-audio-flow.mmd
  public/
    audio/
      en/
      ha/
    images/
    icons/
  src/
    css/
    js/
    data/
  index.html
  package.json
  capacitor.config.json (or the single valid project config)
  android/
  .gitignore
```

### 6.6 Suggested GitHub commit sequence

- `Initial commit: add BankLearn frontend and Capacitor Android project`
- `Docs: add project concept and product requirements`
- `Docs: add user workflows and UI/UX specifications`
- `Frontend: add reusable learning interface components`
- `Assets: add English and Hausa lesson content and media`

### 6.7 Submission evidence checklist

| Template requirement | Evidence to include | Done by team |
| --- | --- | --- |
| Project Concept Document | This document, Section 1. | ☐ |
| PRD | This document, Section 2. | ☐ |
| User workflow diagrams | This document, Section 3; separate Mermaid files in package. | ☐ |
| UI/UX design or equivalent | This document, Section 4, plus screenshots/prototype link if available. | ☐ |
| Frontend template | Frontend source files and screenshots in repository. | ☐ |
| GitHub repository | Repository link, README, source files and collaborator list. | ☐ |
| Required fellowship collaborator | Invitation to alaminmusamagaga@gmail.com and accepted status evidence. | ☐ |
