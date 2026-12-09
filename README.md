
# WhereDrobe

**Dress smart...Rethink fashion!!**

## 1. Project Overview

WhereDrobe is a mobile-friendly sustainable fashion application developed as part of the B9IS126 Web and Mobile Technologies group project at Dublin Business School.

The application encourages users to make better use of their existing clothing, organise their wardrobes, create outfits, make thoughtful shopping decisions and record clothing donations.

WhereDrobe provides a simple and personalised experience without requiring account registration or a backend database.

## 2. Project Information

- Module: B9IS126 - Web and Mobile Technologies
- Institution: Dublin Business School
- Year: 2026
- Project Type: Group Project
- Primary Framework: Ionic React
- Programming Language: JavaScript
- Repository: https://github.com/Ronocks/Wheredrobe

## 3. Group Members

| Student Name | Student ID | Primary Responsibility |
|---|---|---|
| Shreyanka Thotappa Shetty | 20105735 | Home, Account and Application Integration |
| Conor McPhillips | 10634766 | Wardrobe |
| Shahariar Yousuf Rana | 20100552 | Shop & Donate |

## 4. Application Features

### 4.1 Home

- Personalised welcome message based on the saved user profile.
- Fashion inspiration carousel with automatic rotation.
- Manual quote navigation using swipe gestures and navigation dots.
- Dynamic statistics displaying clothing items, saved outfits and submitted donations.
- Quick navigation to Wardrobe and Shop & Donate.

### 4.2 Wardrobe

- Add clothing items with photographs and descriptive information.
- Categorise clothing by type, size, colour and style.
- Automatically retrieve colour names using an external API.
- Search clothing items by name.
- Filter clothing items by type.
- Remove clothing items from the wardrobe.
- Create outfits by selecting existing clothing items.
- Save named outfits to My Favourite Fits.
- Prevent duplicate outfits containing the same clothing items.
- Store wardrobe items and outfit selections locally.

### 4.3 Shop & Donate

- Browse shopping categories.
- Open external retailer websites.
- Add and remove shopping categories from a personal wishlist.
- Submit clothing donation details using a dedicated form.
- Record clothing name, category, condition, description and photograph.
- Display locally submitted donation records.
- Provide feedback through toast notifications.

### 4.4 Account

- Create and edit a local user profile.
- Upload, preview and remove a profile photograph.
- Validate profile information and image uploads.
- View and remove saved outfits through My Favourite Fits.
- View and remove saved shopping categories through My Wishlist.
- View submitted clothing donations through My Donations.
- Enable or disable automatic quote rotation through Settings.
- View information about the application and its purpose.

## 5. Technology Stack

| Technology | Declared Version | Purpose |
|---|---|---|
| Ionic React | ^9.0.0 | Primary UI framework |
| React | 19.0.0 | Component-based development and state management |
| JavaScript (JSX) | - | Application logic and components |
| CSS | - | Styling and responsive design |
| React Router | ^6.30.0 | Application navigation |
| Ionicons | ^8.1.0 | Interface icons |
| Capacitor | 9.x | Native platform support provided by the starter |
| Vite | ^8.0.0 | Development server and production builds |
| Vitest | ^5.1.0 | Unit testing |
| Playwright | ^1.64.1 | End-to-end testing |
| React Testing Library | ^16.3.3 | React component testing |
| Web Storage API | - | Local persistent storage |
| The Color API | - | External colour name retrieval |
| Git and GitHub | - | Version control and collaboration |

The application source code uses JavaScript and JSX. TypeScript is retained for development configuration and automated testing.

Ionic React was selected because it provides reusable mobile-friendly components, responsive layouts and tab-based navigation while supporting React's component-based development approach.

### Additional Packages and Development Tools

The project also includes:

- React DOM and Ionic React Router for rendering and navigation.
- Capacitor App, Haptics, Keyboard and Status Bar packages supplied by the Ionic starter.
- Capacitor CLI for platform-related development tooling.
- Vite React and Legacy plugins for application builds.
- Testing Library DOM, Jest DOM and jsdom for testing support.
- ESLint, Ionic ESLint configuration and React ESLint plugins for code quality tooling.
- Prettier and Ionic Prettier configuration for code formatting.
- TypeScript and type declaration packages for development and testing.
- Terser for JavaScript minification.
- Globals for ESLint environment configuration.

The complete dependency configuration is available in package.json and package-lock.json.

The presence of Capacitor packages does not indicate that a native Android or iOS build has been tested.

## 6. Installation and Setup

### Prerequisites

The following tools are required:

- Node.js
- npm
- Git, if cloning the repository
- A modern web browser
- Ionic CLI, if using the Ionic development command

The application was developed and tested using:

- Node.js v24.21.0
- npm v11.19.0
- Ionic CLI v7.2.1
- Windows

### Step 1: Obtain the Source Code

Clone the GitHub repository:

```bash
git clone https://github.com/Ronocks/Wheredrobe.git
cd Wheredrobe
```

Alternatively, extract the submitted source code archive and open a terminal in the project directory containing package.json.

### Step 2: Install Dependencies

```bash
npm ci
```

This installs the dependencies using the committed package-lock.json file.

### Step 3: Run the Application

The application can be started using:

```bash
npm run dev
```

Alternatively, install the Ionic CLI if required:

```bash
npm install -g @ionic/cli
```

Then run:

```bash
ionic serve
```

Open the local URL displayed in the terminal.

No database setup, account registration or API key is required.

An internet connection is required for automatic colour name retrieval and accessing external retailer websites.

### Step 4: Create a Production Build

```bash
npm run build
```

The production build is generated in the dist directory.

To preview the production build:

```bash
npm run preview
```

## 7. Project Structure

```text
Wheredrobe/
├── e2e/
│   └── app.spec.ts
├── public/
├── src/
│   ├── components/
│   │   ├── AddClothModal.jsx
│   │   ├── AddClothModal.css
│   │   ├── ClothCard.jsx
│   │   └── ClothCard.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── Wardrobe.jsx
│   │   ├── Wardrobe.css
│   │   ├── ShopDonate.jsx
│   │   ├── ShopDonate.css
│   │   ├── Account.jsx
│   │   └── Account.css
│   ├── theme/
│   │   ├── variables.css
│   │   └── wardrobeTheme.css
│   ├── utils/
│   │   ├── colourName.js
│   │   ├── donationStorage.js
│   │   ├── favouriteFitsStorage.js
│   │   ├── profileStorage.js
│   │   ├── settingsStorage.js
│   │   ├── wardrobeStorage.js
│   │   ├── wardrobeStorage.test.ts
│   │   └── wishlistStorage.js
│   ├── App.jsx
│   ├── App.test.tsx
│   └── main.jsx
├── package.json
├── package-lock.json
├── capacitor.config.ts
├── ionic.config.json
├── playwright.config.ts
├── vite.config.ts
└── README.md
```

The structure above highlights the main application files rather than every configuration and starter file.

The pages directory contains the four main screens, while reusable components and utility functions are maintained separately to improve code organisation and maintainability.

## 8. Navigation and User Interface

WhereDrobe uses Ionic React's tab-based navigation together with React Router.

| Screen | Route |
|---|---|
| Home | /home |
| Wardrobe | /wardrobe |
| Shop & Donate | /shop-donate |
| Account | /account |

The interface uses a consistent sage green and cream colour palette to reflect the application's sustainable fashion theme.

Reusable Ionic components, clothing cards, modals, buttons, alerts and toast notifications support consistent user interaction.

Responsive layouts allow the application to adapt to desktop browsers and smaller mobile screen sizes.

## 9. External API Integration

WhereDrobe integrates The Color API to retrieve human-readable colour names when users select clothing colours.

API provider:

https://www.thecolorapi.com/

Endpoint:

```text
GET https://www.thecolorapi.com/id?hex=FF0000
```

### API Workflow

1. The user selects a colour in the Add Clothing form.
2. The selected hexadecimal colour value is passed to the colour utility.
3. The application sends an HTTP GET request using the Fetch API.
4. The JSON response is processed to retrieve the colour name.
5. The retrieved colour name is displayed in the clothing form.
6. The colour information is stored with the clothing item when saved.

### Loading and Error Handling

The API integration includes:

- A loading indicator during colour retrieval.
- Request debouncing to reduce unnecessary requests.
- An eight-second request timeout.
- HTTP response validation.
- Network error handling.
- Retry functionality.
- Manual colour name entry when the API is unavailable.
- Clearing previous colour names when a different colour is selected.

The API implementation is maintained in src/utils/colourName.js.

External retailer links in Shop & Donate are standard website links and are not additional API integrations.

## 10. State and Data Management

The application uses React hooks to manage component state and user interactions.

- useState manages form values, wardrobe data, settings, profile information and interface state.
- useEffect manages automatic quote rotation and related side effects.
- useRef maintains values such as touch positions and request timers.
- useIonViewWillEnter refreshes relevant stored information when users return to a screen.

Shared utility functions manage access to local storage, allowing different screens to retrieve and update the same application data.

For example, saving an outfit in Wardrobe updates the information available in My Favourite Fits and the Home statistics.

No external state management library or backend database is required.

## 11. Forms and Validation

WhereDrobe includes three main user-input forms.

### Add Clothing Form

Collects clothing information such as name, photograph, type, size, colour and style.

Required information is validated before saving. Users can manually enter a colour name if automatic API retrieval fails.

### Donation Form

Collects clothing donation information, including name, category, condition, description and photograph.

Required fields are checked before the donation record is submitted locally.

### Edit Profile Form

Allows users to enter a name and upload an optional profile photograph.

Validation includes:

- Rejecting empty or whitespace-only names.
- Limiting the name to 60 characters.
- Accepting JPEG, PNG and WebP profile images.
- Limiting profile images to a maximum of 1 MiB.
- Displaying feedback for invalid input or unsuccessful storage operations.

The profile form also supports photograph preview, removal and cancellation of unsaved changes.

## 12. Local Persistent Storage

WhereDrobe uses the browser's localStorage API to retain application information between sessions.

| Stored Data | Storage Utility |
|---|---|
| User profile and photograph | profileStorage.js |
| Application settings | settingsStorage.js |
| Clothing items | wardrobeStorage.js |
| Current outfit selection | wardrobeStorage.js |
| Saved favourite outfits | favouriteFitsStorage.js |
| Shopping wishlist | wishlistStorage.js |
| Submitted donation records | donationStorage.js |

Data is stored locally using JSON serialisation and retrieved when required.

The application does not require user authentication or cloud storage. Information remains associated with the browser and its local storage environment.

Clearing browser site data will remove the locally stored application information.

## 13. Accessibility and Usability

Basic accessibility and usability considerations include:

- Readable typography and consistent visual styling.
- Descriptive button labels and form labels.
- Accessible labels for icon-based controls.
- Visible keyboard focus indicators.
- Keyboard navigation and button activation.
- Clear form validation messages.
- Loading indicators and toast notifications.
- Responsive layouts for smaller screens.
- Reduced-motion styling in relevant components.
- An option to disable automatic quote rotation.

Basic keyboard interaction was manually tested on Home and Account.

These checks do not represent a complete accessibility compliance audit.

## 14. Testing

The application was evaluated through automated testing and manual functional testing.

### Unit Testing

Run:

```bash
npm run test:unit
```

Vitest and React Testing Library are used to test application rendering and wardrobe storage functionality.

### End-to-End Testing

Install the Playwright browser binaries if required:

```bash
npx playwright install
```

Stop any running development server before executing the end-to-end tests.

Run:

```bash
npm run test:e2e
```

Playwright verifies that the Home screen loads and displays the expected welcome message and application tagline using mobile browser emulation.

### Final Integrated Test Results

Testing was completed on 9 December 2026.

| Test | Result |
|---|---|
| Unit tests | 5 out of 5 passed |
| Playwright end-to-end test | 1 out of 1 passed |
| Production build | Successful |
| Navigation between four main screens | Passed |
| Profile validation and persistence | Passed |
| Quote rotation and settings persistence | Passed |
| Wardrobe search and filtering | Passed |
| Favourite outfit creation and removal | Passed |
| Duplicate outfit prevention | Passed |
| Wishlist creation and removal | Passed |
| Donation history integration | Passed |
| API colour retrieval | Passed |
| API loading and network error handling | Passed |
| Manual colour entry during network failure | Passed |
| Local storage persistence | Passed |
| Mobile browser responsiveness | Passed |
| Basic keyboard interaction | Passed |

The automated tests cover selected functionality. Other application workflows were evaluated manually.

Following integration into the main branch, a final smoke test confirmed that all four main screens remained accessible.

## 15. Version Control and Teamwork

Git and GitHub were used to support collaborative development.

Team members worked on separate development branches and integrated their changes into the main branch through pull requests.

Version control was used to:

- Maintain individual development contributions.
- Track source code changes.
- Integrate features developed by different team members.
- Identify and manage potential merge conflicts.
- Maintain a shared application codebase.

Repository:

https://github.com/Ronocks/Wheredrobe

## 16. Individual Contributions

### Shreyanka Thotappa Shetty - 20105735

- Established the Ionic React and JavaScript project foundation.
- Implemented the four-tab navigation structure.
- Designed and developed the Home screen.
- Implemented the fashion quote carousel and dynamic statistics.
- Designed and developed the Account screen.
- Implemented profile management, validation and local persistence.
- Implemented application settings and quote rotation controls.
- Integrated donation history into Account.
- Extended Wardrobe with saved favourite outfit functionality and duplicate prevention.
- Extended Shop & Donate with shopping category wishlist functionality.
- Integrated favourite outfits and wishlist management into Account.
- Improved colour API error handling and toast notification visibility.
- Performed integration testing, automated testing, responsive design checks and basic keyboard accessibility testing.
- Managed integration of development changes through GitHub pull requests.

### Conor McPhillips - 10634766

- Designed and developed the core Wardrobe screen.
- Implemented clothing item management.
- Developed reusable clothing cards and the Add Clothing form.
- Implemented wardrobe search and category filtering.
- Implemented clothing selection and outfit planning.
- Integrated The Color API for automatic colour name retrieval.
- Implemented wardrobe local storage functionality.
- Developed wardrobe storage unit tests.
- Contributed to application styling and integration.

### Shahariar Yousuf Rana - 20100552

- Designed and developed the core Shop & Donate screen.
- Implemented shopping categories and external retailer links.
- Developed the clothing donation form.
- Implemented donation information collection and submission.
- Implemented local storage of donation records.
- Developed the donation record display.
- Updated shopping categories, links and donation page styling.
- Contributed to application integration.

## 17. Known Limitations

WhereDrobe is an academic prototype with the following limitations:

- Application information is stored locally rather than in a cloud database.
- Data is not synchronised across browsers or devices.
- Browser storage capacity limits the amount of image data that can be retained.
- Automatic colour name retrieval depends on external API availability.
- Shopping categories link to external retailers rather than retrieving live product information.
- The wishlist stores shopping categories rather than individual products.
- Donation records are stored locally and are not submitted to an actual charity organisation.
- Mobile testing was performed using browser emulation rather than physical Android or iOS devices.
- Automated test coverage is limited to selected application functionality.
- The production build reports a JavaScript bundle size warning.
- Dependency security warnings identified during npm audit remain unresolved and require review before production deployment.

## 18. References and External Resources

- Ionic Framework Documentation: https://ionicframework.com/docs
- React Documentation: https://react.dev/
- React Router Documentation: https://reactrouter.com/
- Ionicons: https://ionic.io/ionicons
- Capacitor Documentation: https://capacitorjs.com/docs
- The Color API: https://www.thecolorapi.com/
- MDN Web Storage API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API
- MDN Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
- Vite Documentation: https://vite.dev/
- Vitest Documentation: https://vitest.dev/
- Playwright Documentation: https://playwright.dev/
- React Testing Library: https://testing-library.com/docs/react-testing-library/intro/
- TypeScript Documentation: https://www.typescriptlang.org/docs/
- ESLint Documentation: https://eslint.org/docs/latest/
- Prettier Documentation: https://prettier.io/docs/
- Git Documentation: https://git-scm.com/doc
- GitHub Documentation: https://docs.github.com/

---

WhereDrobe - Fashion with a purpose.

Developed for B9IS126 Web and Mobile Technologies, 2026.