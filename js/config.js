/**
 * CẤU HÌNH TẬP TRUNG CHO WEBSITE PORTFOLIO & KIỂM DUYỆT ADMOB
 * 
 * Người dùng chỉ cần chỉnh sửa nội dung trong file này.
 * Trang web sẽ tự động cập nhật toàn bộ giao diện và chức năng tương ứng.
 * 
 * =========================================================================
 * GHI CHÚ KÍCH THƯỚC HÌNH ẢNH KHUYÊN DÙNG (RECOMMENDED IMAGE SIZES):
 * =========================================================================
 * 1. LOGO CÁ NHÂN / AVATAR (developer.logoUrl):
 *    - Định dạng: PNG, JPG, hoặc WEBP (Nền trong suốt hoặc có màu).
 *    - Tỉ lệ: Hình vuông 1:1.
 *    - Kích thước khuyên dùng: 512 x 512 px hoặc 1024 x 1024 px.
 * 
 * 2. ICON ỨNG DỤNG / GAME (apps[].logoUrl):
 *    - Định dạng: PNG (Nên dùng nền trong suốt).
 *    - Tỉ lệ: Hình vuông 1:1.
 *    - Kích thước khuyên dùng: 512 x 512 px (chuẩn Google Play) hoặc 1024 x 1024 px (chuẩn App Store).
 * 
 * 3. ẢNH CHỤP MÀN HÌNH / SCREENSHOTS (apps[].screenshots):
 *    - Định dạng: PNG hoặc JPG.
 *    - Tỉ lệ màn hình đứng (Portrait): 9:16 (ví dụ: 1080 x 1920 px hoặc 1242 x 2688 px).
 *    - Tỉ lệ màn hình ngang (Landscape): 16:9 (ví dụ: 1920 x 1080 px).
 * 
 * 4. ẢNH ĐẠI DIỆN CHIA SẺ LIÊN KẾT / SEO (og:image):
 *    - Lưu tại: assets/og-image.png (Được khai báo trong index.html)
 *    - Tỉ lệ khuyên dùng: 1.91:1.
 *    - Kích thước khuyên dùng: 1200 x 630 px.
 * =========================================================================
 */

const APP_CONFIG = {
  // 1. THÔNG TIN CÁ NHÂN / NHÀ PHÁT TRIỂN
  developer: {
    name: "Nguyễn Tuấn Anh",
    title: "Mobile App & Game Developer",
    email: "ntanh777@gmail.com", // Email dùng cho hỗ trợ và AdMob
    address: "Ho Chi Minh City, Vietnam",

    // Logo cá nhân: Ưu tiên dùng ảnh (Khuyên dùng hình vuông tỉ lệ 1:1, kích thước 512x512 px hoặc 1024x1024 px). Nếu chưa có ảnh, hệ thống sẽ dùng SVG mặc định bên dưới.
    // Để dùng ảnh của bạn: Hãy lưu ảnh logo vào thư mục dự án và thay đổi đường dẫn ở đây (ví dụ: "logo.png" hoặc "assets/dev-logo.png")
    logoUrl: "assets/logo 1024.png",

    // SVG Logo mặc định (Sử dụng nếu logoUrl trống - Thiết kế chữ TA cách điệu tinh tế)
    logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="w-full h-full">
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0d9488" />
          <stop offset="100%" stop-color="#0f766e" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="none" stroke="url(#logoGrad)" stroke-width="4"/>
      <path d="M25 35 H75 M50 35 V75" stroke="url(#logoGrad)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M60 75 L70 50 L80 75 M65 65 H75" stroke="#f43f5e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    aboutHtml: `
      <p class="mb-4">I am an independent developer specializing in building mobile applications and games for both Android and iOS platforms. With a focus on performance optimization and streamlined UI/UX design, I aim to create products that deliver real value and the best possible entertainment experience for users.</p>
      <p>My products always comply strictly with the policies of Google Play, App Store and Google AdMob advertising partners, ensuring a safe environment and absolute data security for users.</p>
    `,

    socialLinks: {
      github: "https://ntanh777.github.io",
      linkedin: "#",
      twitter: "#",
      facebook: "https://www.facebook.com/profile.php?id=61592075430199"
    }
  },

  // 2. DANH SÁCH 7 ỨNG DỤNG & TRÒ CHƠI
  // Để thêm ứng dụng mới, chỉ cần sao chép một đối tượng ứng dụng bên dưới và dán vào cuối danh sách.
  // 
  // * Yêu cầu kích thước hình ảnh cho từng ứng dụng:
  //   - logoUrl: Ảnh icon hình vuông tỉ lệ 1:1 (khuyên dùng kích thước 512x512 px hoặc 1024x1024 px).
  //   - screenshots: Danh sách ảnh chụp màn hình tỉ lệ đứng 9:16 (ví dụ: 1080x1920 px) hoặc tỉ lệ ngang 16:9 (ví dụ: 1920x1080 px).
  apps: [
    {
      id: "voto",
      name: "iVoto - Surveys & Polls - Ask the world, get the truth",
      type: "app", // 'app' hoặc 'game'

      // Icon ứng dụng: Ưu tiên dùng ảnh logo (Khuyên dùng hình vuông tỉ lệ 1:1, kích thước 512x512 px hoặc 1024x1024 px). Nếu chưa có ảnh, dùng SVG mặc định bên dưới.
      logoUrl: "assets/icon 1024 - voto.png",
      logoSvg: `<svg viewBox="0 0 100 100" class="w-full h-full">
        <rect width="100" height="100" rx="22" fill="url(#votoGrad)"/>
        <defs>
          <linearGradient id="votoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#3b82f6" />
            <stop offset="100%" stop-color="#1d4ed8" />
          </linearGradient>
        </defs>
        <!-- Biểu tượng tích dấu và hộp biểu quyết -->
        <path d="M30 50 L45 65 L75 35" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,

      shortDescription: "An application for real-time online surveys, voting, and polling.",
      description: "iVoto is an intuitive solution that helps groups, classes, businesses, friends, or communities easily create surveys, collect votes quickly and transparently. The app supports real-time update of voting results with clear and vivid charts.",

      features: [
        "Create a poll in just 30 seconds.",
        "Real-time results updated in clear and vivid charts.",
        "Supports anonymous voting to protect personal opinions.",
        "Easily share polls via QR code or link.",
        "Minimalist interface, intuitive and easy to use for all ages."
      ],

      playStoreUrl: "https://play.google.com/store/apps/details?id=com.atbtech.voto&pcampaignid=web_share", 
      appStoreUrl: "https://apps.apple.com/vn/app/ivoto/id6784168135?l=vi", // Để '#' nếu chưa lên App Store

      // Ảnh chụp màn hình (nếu chưa có ảnh thật, hệ thống sẽ tự sinh các khung placeholder đẹp mắt).
      // Khuyên dùng tỉ lệ màn hình đứng 9:16 (ví dụ: 1080x1920 px hoặc 1242x2688 px) để hiển thị tốt nhất trên thiết bị di động.
      screenshots: ["assets/voto/voto1.png", "assets/voto/voto2.png", "assets/voto/voto3.png"],

      // Chính sách bảo mật chi tiết cho App này (Dành cho AdMob & Google Play kiểm duyệt)
      privacyPolicy: `
        <h3>Privacy Policy for Voto</h3>
        <p>Effective Date: 09/06/2026</p>
        <p>The iVoto application is built by Nguyen Tuan Anh as a free application (or contains advertisements). This service is provided by Nguyen Tuan Anh and is designed for native use.</p>
        
        <h4>1. Collection and Use of Information</h4>
        <p>To provide a better experience when using our Service, I may ask you to provide us with certain personally identifiable information.</p>
        <p>The app uses third-party services that may collect information used to identify you. Third-party services include:</p>
        <ul>
          <li>Google Play Services</li>
          <li>Google Ads</li>
          <li>Firebase Analytics</li>
        </ul>

        <h4>2. Log Data</h4>
        <p>I want to inform you that whenever you use my Service, in the event of an app error, I will collect data and information (through third-party products) on your phone called Log Data. This log data may include information such as your device's Internet Protocol ("IP") address, device name, operating system version, application configuration when using My Services, the time and date you used the Services, and other statistics.</p>

        <h4>3. AdMob Ads</h4>
        <p>We may display ads from Google's AdMob ad network. AdMob uses anonymous identifiers on your device to display personalized ads based on your interests and behavior. You can customize or disable this in your mobile device's Ads Settings.</p>

        <h4>4. Privacy</h4>
        <p>I value your trust in providing us with your Personal Information, so we are striving to use commercially acceptable means to protect that information. But remember that no method of transmission over the internet, or any method of electronic storage, is 100% secure and reliable, and I cannot guarantee its absolute security.</p>

        <h4>5. Contact Me</h4>
        <p>If you have any questions or suggestions about my Privacy Policy, please feel free to contact me at: <strong>ntanh777@gmail.com</strong></p>
      `,

      termsOfService: `
        <h3>Terms of Service for Voto</h3>
        <p>By downloading or using the application, these terms will automatically apply to you - so you should ensure that you have read them carefully before using the application.</p>
        <p>You are not permitted to copy or modify the application, any part of the application, or our trademarks in any way. You are not permitted to attempt to extract the source code of the application, and you should not attempt to translate the application into other languages ​​or create derivative versions.</p>
        <p>Nguyen Tuan Anh is committed to ensuring that the application is as useful and effective as possible. For that reason, we reserve the right to make changes to the app or charge for app services at any time and for any reason.</p>
      `
    },
    {
      id: "slido",
      name: "Slido - Slide Block Puzzle - Slide to fit, play to chill",
      type: "game", // 'app' hoặc 'game'
      logoUrl: "assets/icon 1024 - slido.png",
      logoSvg: `<svg viewBox="0 0 100 100" class="w-full h-full">
        <rect width="100" height="100" rx="22" fill="url(#zenGrad)"/>
        <defs>
          <linearGradient id="zenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#10b981" />
            <stop offset="100%" stop-color="#047857" />
          </linearGradient>
        </defs>
        <!-- Biểu tượng chiếc ví hoặc đồng tiền vàng -->
        <circle cx="50" cy="50" r="24" fill="none" stroke="#ffffff" stroke-width="8"/>
        <path d="M50 38 V62 M42 46 H58 M44 54 H56" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
      </svg>`,
      shortDescription: "Slido - Slide blocks, fill horizontal rows, and chill in this endless puzzle !",
      description: "Welcome to **Slido - Slide to fit, play to chill**! Enter a vibrant world of sliding block puzzles, designed to sharpen your mind while helping you unwind and escape daily stress. With no timers and no pressure, you can play at your own comfortable pace. **Slido** delivers a pure, satisfying puzzle experience that is hard to put down. Can you keep the grid clean and achieve the ultimate high score? Download now and test your sliding skills!",
      features: [
        "Addictive Sliding Gameplay: Easy to learn, satisfying to execute, and challenging to master. Enjoy rich cascade combinations and massive combo scores.",
        "Two Challenging Game Modes: 9x18 Grid Mode (Easy) - 9x12 Grid Mode (Hard)",
        "Powerful Game Boosters (Power-ups): Clear Largest - Split to Ones",
        "Global Leaderboards: Sign in quickly via Google, Apple ID, or as an anonymous guest to lock in your high score and climb the ranks in our worldwide Top 1000 board.",
        "Offline-First Smart Sync: Play anywhere, even without internet access (e.g., in subways or remote areas). Your high score is cached locally and safely synced to Firestore once you get back online."
      ],
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.atbtech.slido&pcampaignid=web_share",
      appStoreUrl: "https://apps.apple.com/vn/app/slido/id6785599716?l=vi",
      screenshots: ["assets/slido/slido1.png", "assets/slido/slido2.png", "assets/slido/slido3.png"],
      privacyPolicy: `
        <h3>Privacy Policy for Slido</h3>
        <p>Effective Date: 13/06/2026</p>
        <h4>1. Overview</h4>
        <p>Slido is operated by Slido Team. This Privacy Policy explains what data we collect, how we use it, and your choices.</p>
        <h4>2. Data We Collect</h4>
        <p>Account and identity data: email, display name, username, country, and sign-in provider account info (Google/Apple/Email).</p>
        <p>Gameplay data: score, rank, progression, and activity events.</p>
        <p>Device and diagnostics data: crash logs, performance metrics, device metadata, and app usage events.</p>
        <p>Ad-related data: ad interactions, basic device signals, and consent status provided by ad services.</p>
        <p>Optional profile data: profile image and account preferences.</p>
        <h4>3. How We Use Data</h4>
        <p>Provide login, profile, leaderboard, and core gameplay features.</p>
        <p>Sync game progress and secure score processing.</p>
        <p>Prevent abuse, cheating, fraud, and service disruption.</p>
        <p>Improve game quality, balance, and user experience.</p>
        <p>Deliver ads and measure ad performance.</p>
        <p>Meet legal and policy requirements.</p>
        <h4>4. Services and Processors</h4>
        <p>We may use trusted providers including Firebase (Authentication, Firestore, Cloud Functions, Crashlytics, Analytics, Storage) and Google Mobile Ads to operate and improve the game.</p>
        <h4>5. Legal Basis and Consent</h4>
        <p>Where required by law, we request consent for personalized ads and related processing (UMP/GDPR). You can decline consent where supported by your region and platform settings.</p>
        <h4>6. Data Sharing</h4>
        <p>We do not sell your personal data. We may share limited data with service providers strictly to run the game, secure the platform, and comply with legal obligations.</p>
        <h4>7. Data Retention</h4>
        <p>We keep data only as long as needed for account operation, security, analytics, and legal obligations. Data that is no longer necessary is deleted or anonymized when possible.</p>
        <h4>8. Security</h4>
        <p>We apply reasonable technical and organizational safeguards. No internet service can be guaranteed 100% secure, but we continuously improve security controls.</p>
        <h4>9. Your Rights</h4>
        <p>Depending on your region, you may have rights to access, correct, delete, or restrict your data. </br>- You can request account deletion from inside the app Settings. </br>- You may contact us at ntanh777@gmail.com for privacy requests.</p>
        <h4>10. Children's Privacy</h4>
        <p>The game is not intended for children under the minimum age required by local law for independent consent.</p>
        <h4>11. Changes to This Policy</h4>
        <p>We may update this policy from time to time. Material changes will be reflected by updating the effective date and in-app notice when required.</p>
      `,
      termsOfService: `
        <h3>Terms of Service for Slido</h3>
        <p>Effective Date: 13/06/2026</p>
        <h4>1. Acceptance of Terms</h4>
        <p>By creating an account, signing in, or using Slido, you agree to these Terms of Service.</p>
        <h4>2. Eligibility and Account</h4>
        <p>- You are responsible for account credentials and account activity.</p>
        <p>- You agree to provide accurate account information.</p>
        <p>- You must not create accounts for abuse, automation, or fraud.</p>
        <p>- You have the right to request deletion of your account at any time via the in-app profile settings. Re-authentication is required to verify identity before deletion.</p>
        <h4>3. Fair Play and Conduct</h4>
        <p>You agree not to: Cheat, exploit bugs, reverse engineer, or manipulate score systems.</br> Use bots, scripts, or unauthorized tools.</br> Harass, impersonate, or abuse other users.</br> Attempt unauthorized access to game systems or data.</p>
        <h4>4. Gameplay, Rankings, and Rewards</h4>
        <p>Rankings and scores may be reviewed for integrity and anti-cheat checks.</br> Invalid or suspicious records may be removed or adjusted.</br> Reward features and events may change, pause, or end at any time.</p>
        <h4>5. Ads and Monetization</h4>
        <p>The game may display ads, including rewarded formats. Ad availability and reward outcomes are not guaranteed and can depend on network, region, and provider status (Google AdMob).</p>
        <h4>6. Intellectual Property</h4>
        <p>All game assets, content, design, and trademarks are owned by Slido Team or licensed to Slido Team. You may not copy, distribute, or commercialize them without permission.</p>
        <h4>7. Service Availability</h4>
        <p>We aim for stable service but do not guarantee uninterrupted operation. Maintenance, outages, or third-party failures may occur.</p>
        <h4>8. Limitation of Liability</h4>
        <p>To the maximum extent permitted by law, Slido Team is not liable for indirect, incidental, or consequential losses from use of the game.</p>
        <h4>9. Governing Law</h4>
        <p>These terms are governed by applicable laws of the jurisdictions where the game is distributed and operated.</p>
      `
    },
    {
      id: "cooko",
      name: "iCooko  - Recipes & Cooking - Simply cook, simply iCooko",
      type: "app",
      logoUrl: "assets/icon 1024 - cooko.png",
      logoSvg: `<svg viewBox="0 0 100 100" class="w-full h-full">
        <rect width="100" height="100" rx="22" fill="url(#ninjaGrad)"/>
        <defs>
          <linearGradient id="ninjaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1f2937" />
            <stop offset="100%" stop-color="#111827" />
          </linearGradient>
        </defs>
        <!-- Biểu tượng phi tiêu Shuriken màu đỏ rực -->
        <path d="M50 15 L56 44 L85 50 L56 56 L50 85 L44 56 L15 50 L44 44 Z" fill="#ef4444"/>
        <circle cx="50" cy="50" r="8" fill="#111827"/>
      </svg>`,
      shortDescription: "Cooking is easy with Cooko! Discover and share recipes and tutorial videos anytime.",
      description: "iCooko - Simply cook, simply iCooko. Do you love cooking but are always racking your brains trying to decide what to cook? Do you want to share your unique cooking secrets with friends and the community? Let Cooko accompany you on your culinary journey!",
      features: [
        "Diverse and Secure Login System: Supports quick account registration and authentication via Email/Personal Password, Google Sign-In or Apple Sign-In (on iOS) ensuring maximum convenience and security.",
        "Sharing Detailed Recipes: The new recipe creation interface allows for detailed configuration: dish name, description, category (Breakfast, Lunch, Dinner, Dessert, Snack, Drink, Vegetarian, Vegan, Seafood, Meat), difficulty level (Easy, Medium, Hard), preparation/cooking time, serving size, ingredient list, and steps.",
        "Advanced Filtering & Sorting: Explore the culinary world through smart filters by food category, difficulty level, and sort by popularity (Most Popular), newest (Most Recent), or highest rating (Highest Rated).",
        "Professional Profile Management: Each user has a unique profile displaying their name, profile picture, bio, list of self-posted recipes (My Recipes), and interaction metrics (Followers, Following, Recipes Count).",
        "Smart Sync: The application only downloads and synchronizes new or changed recipe data from the cloud system to the device, minimizing bandwidth usage and increasing application launch speed.",
        "Privacy & Community Safety: Supports reporting inappropriate, spam, plagiarized, or harmful content. Permanent account deletion and data security features strictly comply with Apple App Store and Google Play Store regulations."
      ],
      playStoreUrl: "https://play.google.com/store/apps/details?id=con.atbtech.cooko&pcampaignid=web_share",
      appStoreUrl: "https://apps.apple.com/vn/app/icooko-recipes-cooking/id6788101983?l=vi",
      screenshots: ["assets/cooko/Hinh 1.png", "assets/cooko/Hinh 2.png", "assets/cooko/Hinh 3.png", "assets/cooko/Hinh 4.png", "assets/cooko/Hinh 5.png"],
      privacyPolicy: `
        <h3>Privacy Policy for iCooko</h3>
        <p>Effective Date: 13/06/2026</p>
        <p>Welcome to iCooko ("we", "our app"). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and protect your information when you use the iCooko app.</p>
        <h4>Information We Collect</h4>
        <p>When you use iCooko, we may collect the following information:</p>
        <p>- Account information: Display name, email address, and profile picture when you register via Email, Google, or Apple.</p>
        <p>- User-generated content: Recipes, images, cooking tutorial videos, comments, likes, saves, and reviews that you publicly post to the app.</p>
        <p>- Device and usage information: IP address, device type, operating system, app performance metrics (crash errors via Firebase Crashlytics), and usage behavior (via Firebase Analytics).</p>
        <p>- Advertising Data: Mobile device advertising ID for delivering and measuring ads through the Google AdMob service.</p>
        <h4>How We Use Your Information</h4>
        <p>We use your information for the following purposes:</p>
        <p>- Providing, operating, and maintaining the services and features of the iCooko app.</p>
        <p>- Managing your personal account, verifying access, and personalizing your cooking experience.</p>
        <p>- Temporarily storing images and videos to optimize offline viewing experience and save you data.</p>
        <p>- Displaying non-personalized or personalized ads (compliance with GDPR Consent via UMP SDK for users in the European Economic Area - EEA).</p>
        <p>- Processing and verifying Premium package purchases (In-App Purchases) through the Google Play Store and Apple App Store.</p>
        <p>- Detecting, preventing, and addressing fraud, terms violations, or technical errors.</p>
        <h4>Data Storage and Security</h4>
        <p>- Your data is securely stored on Google Firebase's cloud servers.</p>
        <p>- We employ industry-standard technical security measures (such as SSL/HTTPS data transmission encryption and strict Firebase Security Rules) to prevent unauthorized access, modification, or disclosure of information.</p>
        <p>- However, no method of internet transmission or electronic storage is 100% secure, so we cannot guarantee absolute security.</p>
        <h4>Your Rights Regarding Personal Data</h4>
        <p>- You have the right to view and edit your profile information (Display Name, Profile Picture, Bio) at any time through the personal settings page in the application.</p>
        <p>- Right to delete account: You have the right to permanently delete your account and all related personal data at any time using the "Delete Account" feature in the application's Settings. To ensure security, the system requires you to enter a confirmation password before proceeding with the deletion. After confirmation, all your account information and recipes in the database will be completely deleted and cannot be recovered.</p>
        <h4>Children's Privacy</h4>
        <p>The application does not actively collect personal information from children under 13 years old. If you are a parent or guardian and discover that your child has provided personal information to us, please contact us so we can delete that information from the system.</p>
        <h4>Changes to the Privacy Policy</h4>
        <p>We may update this Privacy Policy from time to time. Any changes will take effect immediately upon being posted in the application. Continuing to use the application after changes means you accept the new Privacy Policy.</p>
        <h4>Contact Support</h4>
        <p>If you have any questions about this Privacy Policy, please contact us via email: ntanh777@gmail.com.</p>
      `,
      termsOfService: `
        <h3>Terms of Service for iCooko</h3>
        <p>Effective Date: 13/06/2026</p>
        <p>Please read these Terms of Service ("Terms") carefully before using the iCooko mobile application operated by the iCooko Team ("we"). Accessing and using the application signifies your agreement to abide by these Terms.</p>
        <h4>Acceptance of Terms</h4>
        <p>By downloading, installing, or using the iCooko application, you agree to be bound by these Terms. If you do not agree with any part of the Terms, you are not permitted to use the application.</p>
        <h4>User Account</h4>
        <p>- To use certain features of the app (such as creating recipes, writing reviews, following other users), you must create an account through supported authentication methods.</p>
        <p>- You are responsible for maintaining the security of your account information and password. You are solely responsible for all activities that occur under your account.</p>
        <p>- You must provide accurate information and update it when changes occur.</p>
        <h4>Ownership and Responsibility for Content</h4>
        <p>+ Your Content: You retain full ownership of the recipes, images, and videos you upload to iCooko. However, by uploading such content, you grant iCooko a non-exclusive, royalty-free, globally valid license to display, store, distribute, and promote that content on the iCooko platform.</p>
        <p>+ Content Responsibility: You agree that the content you post does not infringe on the copyright, trademark, or any third-party intellectual property rights. You are fully legally responsible for the content you share.</p>
        <p>+ Prohibited Content: You are not allowed to post the following content:</p>
        <p>  - Content that is offensive, defamatory, incites violence, is offensive, or obscene.</p>
        <p>  - Content that is misleading, fraudulent, or contains malicious code.</p>
        <p>  - Spam or impersonation of others.</p>
        <p>  - Recipes containing dangerous ingredients or processes that could directly harm the health of others.</p>
        <h4>Premium Subscription Packages & Payment</h4>
        <p>- iCooko offers Premium subscription packages (Monthly, Annually) or a Lifetime purchase to experience ad-free service and unlock advanced features.</p>
        <p>- Payment transactions are processed directly through the In-App Purchase mechanism of the Google Play Store (Android) or Apple App Store (iOS). Any refund requests or payment disputes will be governed by the policies of these app stores.</p>
        <p>- Monthly or annual Premium subscriptions will automatically renew unless you cancel your subscription at least 24 hours before the end of the current billing cycle. You can manage and cancel renewals in the Google Play or Apple Store app account settings.</p>
        <h4>Watch Ads to Get Free Premium</h4>
        <p>- iCooko offers a mechanism that allows users to watch 10 video ads to redeem for 1 day of free Premium access.</p>
        <p>- This feature depends on the availability of video ads from our Google AdMob partner. We do not guarantee that ads will always be available at all times or locations.</p>
        <p>- Any fraudulent activity or use of automated tools (Auto-clicker/Bot) to bypass ad viewing will result in immediate account suspension without prior notice.</p>
        <h4>Termination of Service</h4>
        <p>We reserve the right to terminate or suspend your access to the application immediately, without prior notice or legal liability, if you violate any of the terms in this document. Upon termination, your access to the application will be revoked immediately.</p>
        <h4>Limitation of Liability</h4>
        <p>- iCooko is a platform for sharing and referencing recipes. We are not responsible for your cooking results, food allergies, injuries, or equipment damage that occur while you follow the recipes on the application.</p>
        <p>- The application is provided on an "as is" and "as available" basis. We do not guarantee that the application will operate without interruption, without errors, or be completely free from viruses.</p>
        <h4>Applicable Law</h4>
        <p>These Terms are governed by and interpreted in accordance with the laws of the Socialist Republic of Vietnam, without regard to conflict of laws principles.</p>
        <h4>Contact</h4>
        <p>For any questions or feedback regarding these Terms of Service, please send an email to: ntanh777@gmail.com</p>
      `
    },
    {
      id: "rebox",
      name: "Rebox - Trade Used Items - Give old a new life",
      type: "app",
      logoUrl: "assets/icon 1024 - rebox.png",
      logoSvg: `<svg viewBox="0 0 100 100" class="w-full h-full">
        <rect width="100" height="100" rx="22" fill="url(#fitGrad)"/>
        <defs>
          <linearGradient id="fitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f43f5e" />
            <stop offset="100%" stop-color="#be123c" />
          </linearGradient>
        </defs>
        <!-- Biểu tượng quả tạ tay sấm sét -->
        <path d="M25 50 H75" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/>
        <rect x="20" y="30" width="10" height="40" rx="3" fill="#ffffff"/>
        <rect x="70" y="30" width="10" height="40" rx="3" fill="#ffffff"/>
      </svg>`,
      shortDescription: "Rebox - A smart and environmentally friendly app for buying and selling used items near you.",
      description: "Do you have items you no longer use but are still in good condition and valuable? Are you looking to declutter your home and optimize your living space but don't know how to dispose of old items to avoid waste? Or are you searching for quality items at affordable prices to save money?.</br>Welcome to **ReBox** – the leading mobile app connecting communities for buying, selling, exchanging, and reusing used goods. With the slogan 'Give old a new life', ReBox offers a green, smart, and environmentally friendly consumption solution. We not only help you turn old items into cash or exchange them for other useful items, but also work with you to reduce plastic waste, electronic waste, and move towards a sustainable lifestyle.",
      features: [
        "🔐 Versatile Authentication & Security: Flexible login, Guest mode.",
        "📝 Convenient & Fast Posting: Instant post creation, Flexible ad types, Visual Status Rating, Diverse categories.",
        "📍 Automatic GPS Location & Nearby Search: Automatic location identification, Secure address information, Nearby search.",
        "💬 Live Chat & Negotiated Delivery: Live messaging, Inbox management.",
        "🤝 Transaction Management & Reputation Rating: Transaction tracking, Listing completion, Reputation rating.",
        "🏆 Top User Rankings (Leadership): Recognizing active users, diverse reach.",
        "💎 Premium Membership Package (Rebox Premium): Perfect experience, completely ad-free, daily featured posts, unlimited posting. Premium badges, free user support."
      ],
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.atbtech.rebox",
      appStoreUrl: "https://apps.apple.com/vn/app/rebox-trade-used-items/id6791478146?l=vi",
      screenshots: ["assets/rebox/rebox1.png", "assets/rebox/rebox2.png", "assets/rebox/rebox3.png"],
      privacyPolicy: `
        <h3>Privacy Policy</h3>
        <p>Last updated: June 2026</p>
        <p>Welcome to **ReBox** (hereinafter referred to as "We" or "The App"). We are committed to protecting your privacy and personal information. This Privacy Policy explains how we collect, use, store, and protect your information when you use the ReBox app.</p>
        <h4>A. Information We Collect</h4>
        <p>To provide a safe and optimal trading experience, we collect the following information:</p>
        <p>1. **Account Information:** When registering, we collect your display name, email address, phone number, and encrypted password. If you log in using Google or Apple, we will receive information you authorize from those accounts (display name, email, profile picture).</p>
        <p>2. **Transaction Information:** A list of listings for sale, trades, chat history, product images, and successful transaction history.</p>
        <p>3. **Geolocation Information:** If you allow it, we will use your device's GPS coordinates to calculate the distance between you and display listings near you.</p>
        <p>4. **Images and Media:** Access to your device's camera and storage is required for you to take photos of products for sale or send photos via chat.</p>
        <p>5. **Device Data and Logs:** IP address, device type, operating system version, and system event data for application error analysis (via Firebase Crashlytics) and activity statistics (via Firebase Analytics).</p>
        <h4>B. How We Use Your Information</h4>
        <p>We use the information we collect for the following purposes:</p>
        <p>* Providing, operating, and maintaining application features (posting messages, chat, distance calculation, user ratings).</p>
        <p>* Improving user experience through anonymous behavioral data analysis.</p>
        <p>* Verifying accounts, preventing fraud, scams, and identity falsification.</p>
        <p>* Displaying ads relevant to your geographic area (for free users via AdMob).</p>
        <p>* Sending push notifications about important activities such as new messages, purchase inquiries, or important system updates.</p>
        <h4>C. Sharing & Disclosing Information</h4>
        <p>* We absolutely do not sell, exchange, or rent your personal information to any third party. Your personal information will only be shared in the following cases:</p>
        <p>* Public display within the app: Your display name, profile picture, public post list, average rating, and your Province/City/District/County location will be publicly displayed for other users to search and transact with.</p>
        <p>* Service provider: We use reliable Google Firebase cloud infrastructure services to store databases and operate the application. This data is strictly protected according to Google's global security standards.</p>
        <p>* Legal requirements: We may disclose your information if required by law or when it is necessary to protect the legal rights of ReBox, our users, or the community.</p>
        <h4>D. Data Security</h4>
        <p>* We employ the most advanced technical and organizational security measures (SSL/TLS data transmission encryption, strict Firestore Security Rules from the server side) to protect your personal data from unauthorized access, loss, destruction, or alteration.</p>
        <h4>E. User Rights & Data Deletion Requests</h4>
        <p>You have full control over your personal information within the application:</p>
        <p>* Editing information: You can change your display name, password, and profile picture in the "Edit Profile" section.</p>
        <p>* Requesting permanent account deletion: In account settings, ReBox provides the **"Delete Account"** feature. When you confirm this action and enter the correct verification password, all personal information, post lists, message history, and reviews related to your account will be permanently deleted from our servers and cannot be recovered.</p>
        <h4>F. Contact Support</h4>
        <p>If you have any questions about this Privacy Policy or would like to submit a request regarding personal data, please contact us via:</p>
        <p>**Email:** ntanh777@gmail.com</p>
      `,
      termsOfService: `
        <h3>Terms of Service</h3>
        <p>**Last updated: June 2026**</p>
        <p>Welcome to **ReBox**. By registering an account, downloading, or using the ReBox app, you agree to abide by and be bound by the Terms of Service below. If you do not agree with any part of these terms, please do not continue using the app.</p>
        <h4>1. Account Registration & Participation Requirements</h4>
        <p>* Age: You must be 18 years of age or older, or have the supervision and consent of a parent or legal guardian when using the app.</p>
        <p>* Honesty: You commit to providing accurate, complete, and regularly updated registration information. You are solely responsible for the security of your login information and all activities under your account.</p>
        <p>* Number of accounts: Each user may only register and use one unique account. Any act of creating multiple fake accounts to fraudulently manipulate reviews or boost listings will be severely punished.</p>
        <h4>2. Service Scope & Shipping Regulations</h4>
        <p>* Service Scope: ReBox is a purely online platform connecting people who want to sell/exchange used items and people who want to buy/receive those items.</p>
        <p>* NO shipping service provided: **ReBox** is not a shipping company, does not provide delivery services, does not integrate a team of shippers, and does not accept consignment of goods in any form.</p>
        <p>* Self-responsibility for delivery: Buyers and sellers communicate via chat to agree on the shipping method (including: meeting in person for delivery, or one party using/paying for third-party delivery services). ReBox does not interfere with and is not responsible for any risks arising from the shipping process (such as loss, damage, or breakage of goods).</p>
        <h4>3. Regulations Regarding Posts & Goods for Trading</h4>
        <p>When posting buy, sell, exchange, or gift listings on ReBox, you must strictly adhere to the following regulations:</p>
        <p>* Accurate Information: The title, images, and product description must accurately reflect the actual condition of the product. Do not use fake images or images downloaded from the internet without authorization.</p>
        <p>* Prohibited Items List: Absolutely prohibited are the posting or exchange of items that violate Vietnamese and international law, including but not limited to:</p>
        <p>+ Weapons, explosives, and dangerous support tools.</p>
        <p>+ Drugs, stimulants, prescription drugs, and toxic chemicals.</p>
        <p>+ Counterfeit goods, imitation products, and goods infringing intellectual property rights.</p>
        <p>+ Fresh food of unknown origin, and wild animals.</p>
        <p>+ Products that are pornographic, violent, obscene, or incite hatred.</p>
        <p>* Removal Right: ReBox has the full right to moderate and remove any posts without prior notice if it detects a violation of its policies or receives violation reports from the community.</p>
        <h4>4. Transaction Disclaimer</h4>
        <p>* ReBox's Role: ReBox operates purely as an online platform connecting buyers and sellers (an intermediary sorting platform). We are not an agent, broker, or a party involved in any actual transactions or shipping processes between the parties.</p>
        <p>* Self-Responsibility: Buyers and sellers agree on prices, payment methods, delivery locations, and product quality checks when meeting in person.</p>
        <p>* Disputes: ReBox is completely exempt from legal liability for any losses, damages, lost goods, or disputes arising from transactions and shipping between users. We recommend choosing public, safe locations for in-person meetings.</p>
        <h4>5. Rebox Premium Subscription Packages & Payment</h4>
        <p>* Service Fee: Premium packages are offered as one-time purchases or recurring renewals at the listed prices within the app.</p>
        <p>* Refund Policy: Premium package purchase fees will be processed through the Google Play and Apple App Store payment gateways. These fees are non-refundable under any circumstances after a successful purchase, except as specifically stipulated by the app store's policies.</p>
        <p>* Feature Changes: ReBox reserves the right to change the subscription fee or Premium benefit structure at any time after prior notification on the app.</p>
        <h4>6. Reporting Violations & Termination of Usage Rights</h4>
        <p>* Reporting inappropriate content: Users are encouraged to use the **"Report Post"** feature to provide feedback to the administration team regarding fraudulent, miscategorized, or inappropriate content posts.</p>
        <p>* Account Freezing: We reserve the right to temporarily suspend or permanently delete your account immediately, without prior notice, if you violate any of the terms of this agreement, negatively impact the community's reputation, or engage in fraudulent activities.</p>
        <p>7. Changes to Terms of Use</p>
        <p>* Chúng tôi có thể cập nhật các Điều Khoản Dịch Vụ này định kỳ để phù hợp với sự thay đổi của pháp luật hoặc cải tiến của ứng dụng. Việc bạn tiếp tục sử dụng ReBox sau khi các thay đổi được đăng tải đồng nghĩa với việc bạn chấp nhận và đồng ý tuân thủ các điều khoản mới.</p>
        <p>* If you have any questions about the Terms of Service, please contact us via email: **ntanh777@gmail.com**.</p>
      `
    },
    {
      id: "ballo",
      name: "Ballo - Ball Block Breaker",
      type: "game",
      logoUrl: "assets/icon 1024 - ballo.png",
      logoSvg: `<svg viewBox="0 0 100 100" class="w-full h-full">
        <rect width="100" height="100" rx="22" fill="url(#wordGrad)"/>
        <defs>
          <linearGradient id="wordGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#eab308" />
            <stop offset="100%" stop-color="#ca8a04" />
          </linearGradient>
        </defs>
        <!-- Biểu tượng ô chữ ký tự W -->
        <rect x="25" y="25" width="50" height="50" rx="10" fill="#ffffff"/>
        <text x="50" y="62" font-family="system-ui, sans-serif" font-weight="900" font-size="42" fill="#ca8a04" text-anchor="middle">W</text>
      </svg>`,
      shortDescription: "Ballo: Arcade Physics Puzzle - Aim, bounce, and clear blocks in Ballo — 100 levels plus endless Classic.",
      description: "Ballo is a neon arcade physics puzzle: pull back to aim, launch your balls, and shatter glowing blocks with bombs, magnets, factories, teleports, and more.",
      features: [
        "Level Mode — 100 stages",
        "Classic Mode — endless survival",
        "Feel every hit",
        "Play your way",
        "Free to play"
      ],
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.atbtech.ballo&pli=1",
      appStoreUrl: "https://apps.apple.com/vn/app/ballo-block-breaker/id6803989093?l=vi",
      screenshots: ["assets/ballo/ballo1.jpg", "assets/ballo/ballo2.jpg", "assets/ballo/ballo3.jpg", "assets/ballo/ballo4.jpg", "assets/ballo/ballo5.jpg"],
      privacyPolicy: `
        <h3>Privacy Policy</h3>
        <p>**Last updated:** August 21, 2026</p>
        <h4>## 1. Who we are</h4>
        <p>This Privacy Policy explains how ATB Tech (“we”, “us”) collects, uses, and shares information when you play Ballo, a free arcade physics puzzle game with Level Mode, Classic Mode, leaderboards, and optional rewarded ads.</p>
        <p>Contact: ntanh777@gmail.com</p>
        <h4>## 2. Information we collect</h4>
        <p>- **Profile:** display name and optional country code you choose for leaderboards.</p>
        <p>- **Game identifiers:** a random device-local player ID used to submit scores and claim a unique display name (not a login account).</p>
        <p>- **Gameplay data:** scores that qualify for public Top 5 leaderboards; Classic and level personal bests are stored on your device.</p>
        <p>- **Diagnostics:** crash reports and performance data via Firebase Crashlytics.</p>
        <p>- **Analytics:** anonymous or pseudonymous events (for example level start/complete, Classic runs, ad reward funnel) via Firebase Analytics.</p>
        <p>- **Ads & consent:** AdMob and Google User Messaging Platform (UMP) may process device and advertising identifiers according to your consent choices, including App Tracking Transparency on iOS where applicable.</p>
        <h4>## 3. How we use information</h4>
        <p>We use this information to run and improve Ballo: show rankings, enforce unique display names, balance gameplay, measure stability, deliver and measure ads, and provide optional rewarded video offers (for example extra balls in Level Mode).</p>
        <h4>## 4. What stays on your device</h4>
        <p>Audio preferences, level unlock progress, personal bests that are not on a public Top 5, and session-only reward counters remain on your device. Clearing app data or reinstalling may reset local progress. We do not offer cross-device account sync in the current version.</p>
        <h4>## 5. Sharing & public leaderboards</h4>
        <p>Display name, country, and qualifying scores appear on public Top 5 leaderboards visible to other players. We use service providers that process data on our behalf, including Google Firebase (Analytics, Crashlytics, Firestore, Cloud Functions, Remote Config) and Google AdMob. We do not sell your personal information.</p>
        <h4>## 6. Ads & tracking choices</h4>
        <p>Ballo shows banner, interstitial, native, and rewarded ads. Consent and privacy messaging are handled through UMP and, on iOS, may involve tracking permission. You can change device advertising or tracking settings at any time; limited ads may still appear in non-personalized form.</p>
        <h4>## 7. Children</h4>
        <p>Ballo is intended for a general audience. We do not knowingly collect personal information from children under 13 (or the equivalent minimum age in your region) for the purpose of creating profiles. If you believe a child has provided such information, contact us and we will take appropriate steps.</p>
        <h4>## 8. Retention & security</h4>
        <p>Leaderboard and profile records are kept while needed to operate the service. Local data remains until you clear it. We apply reasonable technical measures, but no method of transmission or storage is completely secure.</p>
        <h4>## 9. Your choices & updates</h4>
        <p>You may change your display name and country in the Player profile. You may stop using the app or uninstall it to end local collection. We may update this Policy; the “Last updated” date will change, and continued use after an update means you accept the revised Policy where permitted by law.</p>
        <p>Questions and contact: ntanh777@gmail.com</p>
      `,
      termsOfService: `
        <h3>Terms of Service</h3>
        <h4>## 1. Agreement</h4>
        <p>By downloading or playing Ballo, you agree to these Terms of Use and our Privacy Policy. If you do not agree, do not use the app.</p>
        <h4>## 2. The game</h4>
        <p>Ballo is a free-to-play arcade physics game. Features may include scripted levels, Classic endless mode, public Top 5 leaderboards, optional rewarded ads for in-run benefits, and remote-tuned gameplay parameters. Features may change, be limited by region, or be unavailable offline.</p>
        <h4>## 3. License</h4>
        <p>We grant you a personal, non-exclusive, non-transferable, revocable license to use Ballo for entertainment on devices you own or control. You may not copy, modify, reverse engineer, cheat, automate, scrape leaderboards, or exploit the service except as allowed by law.</p>
        <h4>## 4. Player profile & fair play</h4>
        <p>Display names must follow in-app rules (length and allowed characters) and must not be offensive, impersonating, or infringing. Names are unique across players. We may reject, rename, or remove names and scores that violate these Terms, disrupt rankings, or appear fraudulent. Leaderboard placement is not guaranteed and may be corrected after review.</p>
        <h4>## 5. Ads, rewards & virtual benefits</h4>
        <p>The app is supported by advertising. Rewarded videos may grant limited in-run benefits (such as extra balls). Those benefits have no real-world cash value, are not transferable, and may be capped per level or session. Ad availability is not guaranteed.</p>
        <h4>## 6. Progress & data</h4>
        <p>Unlock progress and many personal bests are stored on your device. Loss of a device, reinstall, or cleared data may erase local progress. Public Top 5 scores and profile fields stored on our servers may persist independently of your local save.</p>
        <h4>## 7. Disclaimers</h4>
        <p>Ballo is provided “as is” and “as available.” To the fullest extent permitted by law, we disclaim warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant uninterrupted or error-free play, or that leaderboards will always be accurate.</p>
        <h4>## 8. Limitation of liability</h4>
        <p>To the fullest extent permitted by law, ATB Tech is not liable for indirect, incidental, special, consequential, or punitive damages, or any loss of data, scores, or progress arising from your use of Ballo.</p>
        <h4>## 9. Changes & termination</h4>
        <p>We may update these Terms, change features, or suspend the service. Continued use after changes constitutes acceptance where allowed. We may suspend access for conduct that harms other players or the service.</p>
        <p>For questions about these Terms: ntanh777@gmail.com</p>
      `
    },
    {
      id: "ticko",
      name: "Ticko: Events & Follow-ups",
      type: "app",
      logoUrl: "assets/icon 1024 - ticko.png",
      logoSvg: `<svg viewBox="0 0 100 100" class="w-full h-full">
        <rect width="100" height="100" rx="22" fill="url(#galaxyGrad)"/>
        <defs>
          <linearGradient id="galaxyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#06b6d4" />
            <stop offset="100%" stop-color="#0891b2" />
          </linearGradient>
        </defs>
        <!-- Biểu tượng phi thuyền không gian đang bay vút lên -->
        <path d="M50 20 L65 55 L55 50 L50 75 L45 50 L35 55 Z" fill="#ffffff"/>
        <circle cx="50" cy="78" r="4" fill="#ef4444"/>
      </svg>`,
      shortDescription: "Tikco - Manage events, reminders and follow-ups with people and groups.",
      description: "Tikco is more than just a regular countdown app; it's a tool that visualizes your life's progress. Every important event, from birthdays and anniversaries to work deadlines, travel plans, and health goals, is vividly displayed through stunning gradient progress bars that move smoothly right on your device screen.",
      features: [
        "👨‍👩‍👧 Create Groups",
        "📅 Events that are more than a date",
        "🔔 Never forget the next step",
        "⚡ Quick and simple",
        "🧩 Customize your Event Cards",
        "🛠 Tools: Scan, OCR, Read QR code",
      ],
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.atbtech.ticko",
      appStoreUrl: "https://apps.apple.com/vn/app/ticko-events-follow-ups/id6808568046?l=vi",
      screenshots: ["assets/ticko/ticko1.png", "assets/ticko/ticko2.png", "assets/ticko/ticko3.png", "assets/ticko/ticko4.png", "assets/ticko/ticko5.png", "assets/ticko/ticko6.png"],
      privacyPolicy: `
        <h3>Privacy Policy</h3>
        <p>Last updated: September 9, 2026</p>
        <p>Developer: ATB Tech team</p>
        <p>Contact: ntanh777@gmail.com</p>
        <h4>1. Introduction</h4>
        <p>Welcome to **Ticko** ("we", "our", or "us"). Ticko is a personal event countdown application that helps you track important dates, share progress with friends and groups, and stay motivated through widgets and notifications. This Privacy Policy explains how we collect, use, store, and protect your information when you use the Ticko mobile application on iOS and Android. By creating an account or using Ticko, you agree to the practices described in this policy.</p>
        <h4>2. Information We Collect</h4>
        <h4>2.1 Information You Provide</h4>
        <p>- **Account data:** email address, display name, user ID, profile photo, and authentication credentials.</p>
        <p>- **Event data:** event names, descriptions, dates, categories, colors, progress settings, and pinned/lock-screen preferences.</p>
        <p>- **Social data:** friends, friend requests, group memberships, shared events, and contacts you choose to link.</p>
        <p>- **Feedback:** messages you send through in-app support or feedback forms.</p>
        <p>- **Premium purchases:** subscription status and transaction identifiers (actual payment processing is handled by Apple App Store or Google Play).</p>
        <h4>2.2 Information Collected Automatically</h4>
        <p>- **Device information:** device model, operating system version, app version, and language settings.</p>
        <p>- **Usage data:** feature interactions, crash reports, and performance metrics via Firebase Analytics and Firebase Crashlytics.</p>
        <p>- **Advertising data:** ad identifiers and consent status when you interact with ads (Google AdMob, subject to your consent preferences via UMP/GDPR).</p>
        <p>- **Sync metadata:** timestamps used to synchronize your data efficiently between your device and our cloud servers.</p>
        <h4>2.3 Information from Third-Party Sign-In</h4>
        <p>If you sign in with **Google** or **Apple**, we receive basic profile information (such as name and email) as permitted by those providers. Apple may only share your name and email on the first sign-in.</p>
        <h4>2.4 Tools & Device Permissions</h4>
        <p>When you use optional features, we may request access to:/p>
        <p>- **Camera / Photo Library** — QR scanning, profile photos, document scanning.</p>
        <p>- **Contacts** — to help you find and connect with friends (only with your permission).</p>
        <p>- **Notifications** — event reminders and app updates.</p>
        <p>- **Biometrics / Secure Storage** — app lock and PIN protection (stored locally on your device).</p>
        <p>We do not access these features without your explicit permission.</p>
        <h4>3. How We Use Your Information</h4>
        <p>We use your information to:</p>
        <p>- Provide, maintain, and improve Ticko’s core features.</p>
        <p>- Synchronize your events, friends, and groups across devices.</p>
        <p>- Send event reminders and important service notifications.</p>
        <p>- Display home screen widgets and lock screen / Live Activity updates.</p>
        <p>- Process premium subscriptions and verify purchases through secure server-side validation.</p>
        <p>- Show advertisements to free users (where applicable and with your consent).</p>
        <p>- Detect, prevent, and address technical issues, abuse, or security incidents.</p>
        <p>- Comply with legal obligations.</p>
        <h4>4. Data Storage & Security</h4>
        <p>- Your data is stored on **Google Firebase** (Firestore, Authentication, Storage, Cloud Functions) with industry-standard encryption in transit (TLS/HTTPS).</p>
        <p>- Sensitive credentials such as PINs are stored using **Flutter Secure Storage** on your device.</p>
        <p>- Local event cache is stored in **SQLite** on your device for offline access.</p>
        <p>- We implement Firebase Security Rules so users can only access their own data or data explicitly shared with them.</p>
        <p>- No method of transmission or storage is 100% secure; we strive to protect your data using reasonable safeguards.</p>
        <h4>5. Data Sharing</h4>
        <p>We **do not sell** your personal information. We may share data only in these cases:</p>
        <p>- **Service providers:** Firebase/Google Cloud, Apple, Google Sign-In, AdMob — solely to operate the app.</p>
        <p>- **Other users:** information you explicitly share (events, groups, friend connections).</p>
        <p>- **Legal requirements:** when required by law or to protect our rights and users’ safety.</p>
        <h4>6. Advertising & Analytics</h4>
        <p>Free users may see banner, native, interstitial, or rewarded ads served by **Google AdMob**. We use the **Google UMP SDK** to collect and respect your advertising consent preferences (especially in the EU/EEA).</p>
        <p>We use **Firebase Analytics** and **Crashlytics** to understand app usage and improve stability. You can limit ad tracking through your device settings.</p>
        <h4>7. Your Rights & Choices</h4>
        <p>Depending on your location, you may have the right to:</p>
        <p>- Access, update, or delete your personal data.</p>
        <p>- Export your event data (via in-app features where available).</p>
        <p>- Withdraw consent for optional features (contacts, notifications, ads).</p>
        <p>- **Delete your account** at any time from Settings — this permanently removes your events, friends, groups, and profile from our servers.</p>
        <p>To exercise your rights, contact us at **ntanh777@gmail.com**.</p>
        <h4>8. Data Retention</h4>
        <p>We retain your data while your account is active. When you delete your account, we delete associated cloud data within a reasonable period, except where retention is required by law or for legitimate security purposes. Local cache on your device can be cleared from **Settings → Clear Cache**.</p>
        <h4>9. Children’s Privacy</h4>
        <p>Ticko is not directed at children under 13 (or the applicable age in your country). We do not knowingly collect personal information from children. If you believe a child has provided us data, please contact us and we will delete it promptly.</p>
        <h4>10. International Transfers</h4>
        <p>Your data may be processed on servers located outside your country. By using Ticko, you consent to such transfers subject to applicable data protection laws.</p>
        <h4>11. Changes to This Policy</h4>
        <p>We may update this Privacy Policy from time to time. We will notify you of material changes through the app or by updating the "Last updated" date. Continued use after changes constitutes acceptance.</p>
        <h4>12. Contact Us</h4>
        <p>If you have questions about this Privacy Policy, contact:</p>
        <p>**ATB Tech**  Email: ntanh777@gmail.com</p>
      `,
      termsOfService: `
        <h3>Terms of Service</h3>
        <p>**Last updated:** September 6, 2025</p>
        <p>**Developer:** ATB Tech team</p>
        <p>**Contact:** ntanh777@gmail.com</p>
        <h4>1. Acceptance of Terms</h4>
        <p>By downloading, installing, or using **Ticko** ("the App", "Service"), you agree to be bound by these Terms of Service ("Terms") and our Privacy Policy. If you do not agree, do not use the App.</p>
        <p>You must be at least 13 years old (or the minimum age required in your jurisdiction) to use Ticko.</p>
        <h4>2. Description of Service</h4>
        <p>Ticko is a personal event countdown application offered by **ATB Tech** that allows you to:</p>
        <p>- Create and manage countdown events with progress tracking.</p>
        <p>- Pin events to your home screen widget, lock screen, or Live Activity (iOS).</p>
        <p>- Share events with friends and groups.</p>
        <p>- Receive event reminders and notifications.</p>
        <p>- Access optional tools such as QR scanning, document scanning, and OCR.</p>
        <p>- Upgrade to Premium for extended features and ad-free experience (where available).</p>
        <p>We may modify, suspend, or discontinue any feature at any time with reasonable notice when possible.</p>
        <h4>3. Account Registration</h4>
        <p>- You may register using email, Google Sign-In, Apple Sign-In, or continue as a guest (anonymous account).</p>
        <p>- You are responsible for maintaining the confidentiality of your account credentials.</p>
        <p>- You must provide accurate information and keep your profile up to date.</p>
        <p>- You may not impersonate others or use offensive or misleading user IDs.</p>
        <p>- Guest accounts have limited features and data may not be recoverable if the device is lost without linking to a permanent account.</p>
        <h4>4. User Content</h4>
        <p>You retain ownership of content you create (events, group names, messages). By using Ticko, you grant us a limited license to store, display, and sync your content solely to provide the Service.</p>
        <p>You agree **not** to upload or share content that:</p>
        <p>- Is illegal, harmful, threatening, abusive, or discriminatory.</p>
        <p>- Infringes intellectual property or privacy rights of others.</p>
        <p>- Contains malware or attempts to disrupt the Service.</p>
        <p>We may remove content or suspend accounts that violate these Terms.</p>
        <h4>5. Friends, Groups & Sharing</h4>
        <p>- You are responsible for invitations you send and groups you create.</p>
        <p>- Shared events are visible to all members of the group or accepted friends.</p>
        <p>- Group administrators may have additional permissions as described in the App.</p>
        <h4>6. Premium & In-App Purchases</h4>
        <p>- Premium subscriptions and purchases are processed through **Apple App Store** or **Google Play**.</p>
        <p>- Prices, billing cycles, and features are displayed at the time of purchase.</p>
        <p>- Subscriptions renew automatically unless cancelled at least 24 hours before the renewal date through your store account settings.</p>
        <p>- Refunds are handled according to Apple or Google policies; contact the respective store for refund requests.</p>
        <p>- Purchase verification is performed server-side; we do not grant Premium based on client-side claims alone.</p>
        <p>- Free users may earn temporary Premium access by watching rewarded ads, subject to availability and limits defined in the App.</p>
        <h4>7. Advertising</h4>
        <p>Free users may see advertisements served by third parties (e.g., Google AdMob). Ad frequency and placement may change. Premium users may receive an ad-reduced or ad-free experience as described in the App.</p>
        <p>You agree not to use ad-blocking methods that interfere with the Service’s operation.</p>
        <h4>8. Acceptable Use</h4>
        <p>You agree not to:</p>
        <p>- Reverse engineer, decompile, or attempt to extract source code from the App.</p>
        <p>- Use automated scripts, bots, or scrapers to access the Service.</p>
        <p>- Circumvent security, authentication, or usage limits (including event or group limits).</p>
        <p>- Abuse friend requests, group invitations, or reporting features.</p>
        <p>- Use the Service for any unlawful purpose.</p>
        <p>Violation may result in immediate account suspension or termination.</p>
        <h4>9. Intellectual Property</h4>
        <p>Ticko, its logo, design, and underlying software are owned by **ATB Tech** and protected by copyright and other intellectual property laws. These Terms do not grant you any rights to our trademarks or brand assets.</p>
        <h4>10. Third-Party Services</h4>
        <p>The App integrates with third-party services including Firebase, Google, Apple, and AdMob. Your use of those services is also subject to their respective terms and policies. We are not responsible for third-party services outside our control.</p>
        <p>11. Disclaimers</p>
        <p>THE APP IS PROVIDED **"AS IS"** AND **"AS AVAILABLE"** WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.</p>
        <p>We do not guarantee uninterrupted, error-free, or perfectly synchronized service. Countdown calculations depend on your device clock and network connectivity.</p>
        <h4>12. Limitation of Liability</h4>
        <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, ATB TECH SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF DATA, PROFITS, OR GOODWILL ARISING FROM YOUR USE OF THE APP.</p>
        <p>Our total liability shall not exceed the amount you paid us in the twelve (12) months preceding the claim, or USD $10 if you have not made any purchase.</p>
        <h4>13. Account Termination & Deletion</h4>
        <p>- You may delete your account at any time from **Settings**. Deletion is permanent and removes your cloud data.</p>
        <p>- We may suspend or terminate your account if you violate these Terms or engage in harmful behavior.</p>
        <p>- Upon termination, your right to use the App ceases immediately.</p>
        <h4>14. Governing Law</h4>
        <p>These Terms are governed by applicable laws in the jurisdiction where ATB Tech operates, without regard to conflict-of-law principles. Mandatory consumer protection laws in your country may still apply.</p>
        <h4>15. Changes to Terms</h4>
        <p>We may update these Terms from time to time. Material changes will be communicated through the App. Your continued use after the effective date constitutes acceptance of the updated Terms.</p>
        <h4>16. Contact Us</h4>
        <p>For questions about these Terms, contact:</p>
        <p>**ATB Tech** Email: ntanh777@gmail.com</p>
      `
    },
    {
      id: "tiltro",
      name: "Tiltro - Ball Physics Puzzle.",
      type: "game",
      logoUrl: "assets/icon 1024 - tiltro.png",
      logoSvg: `<svg viewBox="0 0 100 100" class="w-full h-full">
        <rect width="100" height="100" rx="22" fill="url(#wordGrad)"/>
        <defs>
          <linearGradient id="wordGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#eab308" />
            <stop offset="100%" stop-color="#ca8a04" />
          </linearGradient>
        </defs>
        <!-- Biểu tượng ô chữ ký tự W -->
        <rect x="25" y="25" width="50" height="50" rx="10" fill="#ffffff"/>
        <text x="50" y="62" font-family="system-ui, sans-serif" font-weight="900" font-size="42" fill="#ca8a04" text-anchor="middle">W</text>
      </svg>`,
      shortDescription: "Tilt, roll & master gravity! 100 cyber maze puzzles with dynamic ball physics.",
      description: "WELCOME TO TILTRO — THE ULTIMATE MOTION-CONTROL MAZE CHALLENGE! Step into a futuristic cyber-arcade universe where precision, reflexes, and pure physics collide. Tiltro transforms your smartphone into a high-tech labyrinth controller. Tilt your phone, master inertia, avoid deadly gravity vortexes, and race against the clock to conquer 100 mind-bending puzzle stages!",
      features: [
        "⚡ PURE GYROSCOPE & ACCELEROMETER PHYSICS",
        "🌌 100 CRAFTED SECTORS ACROSS 4 DIFFICULTY TIERS",
        "🏆 RACE TO THE TOP — GLOBAL LEADERBOARDS",
        "🎨 CUSTOMIZE YOUR SPHERE IN THE CYBER GARAGE",
        "🛡️ FAIR PLAY & PRIVACY FIRST",
      ],
      playStoreUrl: "#",
      appStoreUrl: "#",
      screenshots: ["assets/tiltro/tiltro.png", "assets/tiltro/tiltro1.png", "assets/tiltro/tiltro2.png", "assets/tiltro/tiltro3.png", "assets/tiltro/tiltro4.png", "assets/tiltro/tiltro5.png", "assets/tiltro/tiltro6.png", "assets/tiltro/tiltro7.png"],
      privacyPolicy: `
        <h3>PRIVACY POLICY</h3>
        <p>Last updated: October 15, 2026</p>
        <p>Developer: ATB Tech team</p>
        <p>Contact: ntanh777@gmail.com</p>
        <p>Welcome to **Tiltro - Ball Physics Puzzle** ("Tiltro", "we", "us", or "our"), developed by **ATB Tech**. We respect your privacy and are committed to protecting the personal data of our players.</p>
        <p>This Privacy Policy explains how we collect, use, process, and safeguard information when you use our mobile application across Android and iOS platforms.</p>
        <h4>1. Information We Collect</h4>
        <p>We only collect data necessary to provide seamless motion-based puzzle gameplay, cloud cross-device synchronization, global leaderboards, and non-intrusive ads.</p>
        <h4>##### A. Information Processed Locally on Your Device (Not Transmitted)</h4>
        <p>Device Motion & Inertial Sensor Data (Accelerometer & Gyroscope): Tiltro utilizes your device's built-in accelerometer and gyroscope sensors via standard platform APIs to control ball physics, gravity vector simulation, and velocity within the 2D maze.</p>
        <p>CRITICAL PRIVACY PROMISE: Motion sensor data is sampled and processed **purely in real-time within volatile device memory (RAM)**. We **never** record, store, log, analyze, or transmit your raw sensor data, body movements, or spatial environment to any remote server or third party. Sensor data is entirely ephemeral and ceases immediately when the game pauses or closes.</p>
        <h4>##### B. Information You Provide to Us</h4>
        <p>Account Credentials (Optional): You can play Tiltro as an anonymous Guest without creating an account. If you choose to sync progress or compete on the global leaderboard, you may sign in using:</p>
        <p>Email and Password: We collect your email address.</p>
        <p>Google Sign-In: We receive your Google account ID, public display name, email address, and profile picture URL.</p>
        <p>Sign in with Apple: We receive your unique Apple user identifier, and optionally your name and email (if shared via Apple relay).</p>
        <p>Pilot Codename (Display Name): A custom alias (2 to 24 characters) chosen by you to represent your scores on public leaderboards.</p>
        <h4>##### C. Automatically Collected Technical & Gameplay Data</h4>
        <p>Game Progress & Telemetry: Level completion times, sector unlocks, medals earned (Gold, Silver, Bronze), star counts, collision counts, and cosmetic skin selections.</p>
        <p>Diagnostics & Device Metrics (Firebase Analytics & Crashlytics): Anonymous device model, operating system version, app version, session duration, and gameplay milestone events (level_complete, level_fail, level_abandon).</p>
        <p>Cloud Infrastructure (Google Cloud / Firebase): Data is processed using Firebase Authentication, Cloud Firestore, Cloud Functions, and Firebase Remote Config.</p>
        <p>Advertising Identifiers (Google AdMob): Anonymous identifiers (such as Google Advertising ID / IDFA), IP address, and ad interaction telemetry used by Google AdMob to serve contextual or personalized advertisements in compliance with privacy regulations.</p>
        <h4>2. How We Use Your Information</h4>
        <p>We use your information strictly for the following purposes:</p>
        <p>1. Core Gameplay & Physics Simulation: Enabling responsive ball tilt controls locally.</p>
        <p>2. Leaderboards & Anti-Cheat Validation: Validating completion times through serverless Cloud Functions and maintaining the "Race to the Top" global leaderboards.</p>
        <p>3. Cross-Device Progress Sync: Ensuring your unlocked levels and cosmetics persist across device reinstalls.</p>
        <p>4. App Quality & Balancing: Monitoring drop-off rates and difficulty curves to fine-tune game levels via Remote Config.</p>
        <p>5. Advertising & Monetization: Serving banner, native, interstitial, and optional rewarded video advertisements via Google Mobile Ads.</p>
        <h4>3. Third-Party Services & SDK Disclosures</h4>
        <p>Tiltro integrates industry-standard third-party SDKs that adhere to strict data privacy standards:</p>
        <p>Google Firebase (Google LLC):</p>
        <p>+ Firebase Authentication (Account management)</p>
        <p>+ Cloud Firestore & Cloud Functions (Encrypted cloud database & anti-cheat calculation)</p>
        <p>+ Firebase Remote Config & Firebase Analytics (Performance metrics and dynamic level tuning)</p>
        <p>+ [Google Privacy Policy](https://policies.google.com/privacy)</p>
        <p>Google Mobile Ads / AdMob (Google LLC):</p>
        <p>+ Serves advertisements. In the European Economic Area (EEA), UK, and California, we utilize the Google User Messaging Platform (UMP SDK) to obtain consent before displaying targeted advertisements.</p>
        <p>+ [AdMob Privacy Policies](https://support.google.com/admob/answer/6128543)</p>
        <p>Apple Sign-In (Apple Inc.):</p>
        <p>+ Secure, privacy-preserving authentication on iOS devices.</p>
        <p>+ [Apple Privacy Policy](https://www.apple.com/legal/privacy/)</p>
        <h4>4. Data Retention & Automatic Cleanup Policy</h4>
        <p>Account & Progress Data: Maintained as long as your account remains active.</p>
        <p>Level Run Telemetry: Temporary diagnostic play attempts stored in cloud databases are assigned an expiration timestamp (TTL) and automatically scrubbed after 30 days.</p>
        <p>Local Cache Eviction: Local leaderboard records cached in Hive use a Least Recently Used (LRU) policy, caching up to 80 records and expiring data older than 7 days.</p>
        <h4>5. User Rights & Account / Data Deletion (Apple Guideline 5.1.1(v) & GDPR Art. 17)</h4>
        <p>In-App Immediate Deletion:</p>
        <p>You can completely and permanently delete your account directly inside the game:</p>
        <p>1. Open Tiltro and navigate to **PROFILE / ACCOUNT** (from the Home screen top bar).</p>
        <p>2. Scroll to the bottom and tap **DELETE ACCOUNT ARCHIVE**.</p>
        <p>3. Re-authenticate via your original provider (re-enter password or tap Verify with Google/Apple) and type the confirmation word "DELETE".</p>
        <p>4. Tap >>Confirm Delete<<.</p>
        <p>Web-Based Deletion Request:</p>
        <p>If you have uninstalled the app and wish to purge your records, email our Data Protection Officer at: **ntanh777@gmail.com** with the subject "Data Deletion Request" and include your registered email. Your request will be fulfilled within 7 business days.</p>
        <h4>6. Children's Privacy (COPPA & GDPR-K Compliance)</h4>
        <p>Tiltro is a general-audience casual physics game and is **not directed to children under the age of 13** (or under 16 in the European Union). We do not knowingly collect personal identifiable information from children. If we discover that a child under the required age has registered without verifiable parental consent, we will immediately delete that information from our servers.</p>
        <h4>7. Data Security</h4>
        <p>All communications between Tiltro and cloud endpoints are encrypted in transit using **Transport Layer Security (TLS 1.3 / HTTPS)**. Write operations to leaderboards and profiles are guarded by server-side Cloud Security Rules and Cloud Functions transactions, preventing unauthorized tampering.</p>
        <h4>8. Contact Information</h4>
        <p>If you have any questions, feedback, or concerns regarding this Privacy Policy or your data, please contact:</p>
        <p>Company: ATB Tech Studio</p>
        <p>App Name: Tiltro - Ball Physics Puzzle</p>
        <p>Email: ntanh777@gmail.com</p>
        <p>Address: Vietnam</p>
      `,
      termsOfService: `
        <h3>TERMS OF SERVICE</h3>
        <p>Effective Date: October 15, 2026</p>
        <h4>1. Acceptance of Terms</h4>
        <p>By downloading, installing, or playing **Tiltro - Ball Physics Puzzle** ("the Game"), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please uninstall and discontinue using the Game immediately.</p>
        <h4>2. License Grant & Restrictions</h4>
        <p>License: ATB Tech grants you a personal, revocable, non-exclusive, non-transferable, limited license to play the Game for personal, non-commercial entertainment purposes.</p>
        <p>Restrictions: You agree NOT to:</p>
        <p>- Decompile, reverse engineer, disassemble, or extract source code from the Game.</p>
        <p>- Intercept, tamper with, or forge network requests sent to our Cloud Functions or Firestore database.</p>
        <p>- Utilize memory editors, automated bot scripts, emulators with artificial gravity spoofing, or unauthorized third-party mods to fabricate level run times or leaderboard records.</p>
        <p>- Attempt to gain unauthorized access to other players' accounts or cloud telemetry.</p>
        <h4>3. Fair Play & Anti-Cheat Policy</h4>
        <p>Integrity of our global leaderboards is paramount.</p>
        <p>- ll record completions submitted to the "Race to the Top" leaderboard are cryptographically verified by our serverless validation logic.</p>
        <p>- We reserve the right, without prior notice, to disqualify records, strip medals, or ban accounts that are detected to have submitted mathematically impossible level completion times or tampered network payloads.</p>
        <h4>4. Virtual Items & In-Game Cosmetics</h4>
        <p>- Ball skins, stars, and medals earned through gameplay are virtual items.</p>
        <p>- Virtual items possess no monetary value in the real world, cannot be redeemed for cash, and cannot be transferred or sold to third parties.</p>
        <p>- We reserve the right to manage, adjust, or rebalance virtual cosmetic requirements and level parameters via Remote Config at any time.</p>
        <h4>5. Advertisements & Third-Party Content</h4>
        <p>Tiltro offers gameplay free of charge supported by advertising. Interacting with third-party ads (such as visiting external landing pages or installing advertised apps) is governed by the respective advertiser's terms and privacy policies. We do not endorse or assume liability for third-party products.</p>
        <h4>6. Disclaimer of Warranties</h4>
        <p>The Game is provided on an **"AS IS"** and **"AS AVAILABLE"** basis without warranties of any kind, whether express or implied, including but not limited to uninterrupted operation, sensor precision on defective hardware, or error-free physics simulation.</p>
        <h4>7. Limitation of Liability</h4>
        <p>To the maximum extent permitted by law, ATB Tech shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your access to, use of, or inability to play the Game.</p>
        <h4>8. Governing Law</h4>
        <p>These Terms shall be governed by and construed in accordance with the laws of Vietnam, without regard to conflict of law principles.</p>
        <h4>9. Changes to Terms</h4>
        <p>We reserve the right to revise these Terms at any time. Your continued use of Tiltro following updates constitutes your acceptance of the new Terms.</p>
      `
    },
    {
      id: "droppo",
      name: "Droppo - Connect 4 Puzzle - Drop the win, connect the fun",
      type: "game",
      logoUrl: "assets/icon 1024 - droppo.png",
      logoSvg: `<svg viewBox="0 0 100 100" class="w-full h-full">
        <rect width="100" height="100" rx="22" fill="url(#photoGrad)"/>
        <defs>
          <linearGradient id="photoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#a855f7" />
            <stop offset="100%" stop-color="#7c3aed" />
          </linearGradient>
        </defs>
        <!-- Biểu tượng ống kính máy ảnh nghệ thuật -->
        <circle cx="50" cy="50" r="25" fill="none" stroke="#ffffff" stroke-width="7"/>
        <circle cx="50" cy="50" r="12" fill="#ffffff"/>
        <circle cx="70" cy="30" r="4" fill="#ffffff"/>
      </svg>`,
      shortDescription: "Dropo - A thrilling and high-level online PvP board game from Connect 4 !",
      description: "Welcome to Dropo, the modern and dramatic upgraded version of the legendary Connect 4 (Four Glasses Chess) game! With its impressive Cyberpunk/Neon design style, combining elegant Cobalt blue and vibrant Neon red, Dropo offers you a top-notch, smooth, and challenging online intellectual battleground.",
      features: [
        "🔥 Real-Time Online PvP Matchmaking",
        "👥 Play with Friends via 6-Digit Room Code",
        "🏆 Global Top 100 Leaderboard & ELO Rating",
        "🛡️ 100% Fair Play & Server Anti-Cheat",
        "📊 Custom Profile & In-Depth Match Statistics",
        "🎨 Stunning Visuals & Tactile Audio",
      ],
      playStoreUrl: "#",
      appStoreUrl: "#",
      screenshots: ["assets/droppo/droppo1.png", "assets/droppo/droppo2.png", "assets/droppo/droppo3.png", "assets/droppo/droppo4.png", "assets/droppo/droppo5.png", "assets/droppo/droppo6.png", "assets/droppo/droppo7.png"],
      privacyPolicy: `
        <h3>PRIVACY POLICY</h3>
        <p>Last Updated: November 25, 2026</p>
        <p>Effective Date: November 25, 2026</p>
        <p>Welcome to **Dropo** ("we," "our," or "us"), operated by **ATB Tech** ("Company"). We are committed to protecting your privacy and ensuring you have a positive experience on our mobile application (the "Game" or "App").</p>
        <p>This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you access and play **Dropo: Connect 4 Online PvP** on iOS and Android devices. Please read this Privacy Policy carefully. If you do not agree with the terms of this Privacy Policy, please do not access or play the Game.</p>
        <h4>1. Information We Collect</h4>
        <p>We collect information to deliver seamless real-time multiplayer gameplay, manage global leaderboards, protect against cheating, and display relevant advertisements.</p>
        <h5>A. Information You Provide to Us</h5>
        <p>Account Credentials: When you register through Email/Password, Google Sign-In, or Sign in with Apple, we collect your authentication credentials (such as your unique user ID, email address, and display name).</p
        <p>Player Profile: You may choose to set a public display name, select your country/region, and upload a custom profile picture (avatar).</p>
        <p>Support Inquiries: If you contact our support team, we may collect your email address, device details, and the content of your message to resolve your issue.</p>
        <h5>B. Information Collected Automatically</h5>
        <p>Gameplay & Match Data: We collect game move timestamps, column selections, game outcomes (wins, losses, draws), match duration, current rating/rank points, rematch history, and generated 6-digit room codes.</p>
        <p>Anti-Cheat & Verification Logs: To ensure fair play, our backend services (Google Cloud Functions) validate the board state of every move and completed match. We log move coordinates and player presence to verify legitimate victories.</p>
        <p>Device & Technical Information: We automatically collect certain device data, including device model, operating system version, system language, unique device identifiers (e.g., IDFA on iOS if authorized, Google Advertising ID / GAID on Android), IP address, and network connection status.</p>
        <p>Crash & Performance Data: Through Firebase Crashlytics, we collect anonymous crash logs, stack traces, and app performance metrics to identify bugs and improve stability.</p>
        <h5>C. Permissions Requested</h5>
        <p>Photo Library / Storage ("READ_EXTERNAL_STORAGE" / Photos Permission): Requested solely when you opt to pick or upload a custom avatar for your profile. Images are compressed locally and uploaded to our secure Firebase Cloud Storage. We do not access photos beyond the specific picture you select.</p>
        <h4>2. How We Use Your Information</h4>
        <p>We use the information we collect for the following specific purposes:</p>
        <p>1. Provide and Maintain the Game: Facilitate instant real-time matchmaking, friend room creation via 6-digit room codes, and synchronized turn-based board updates.</p>
        <p>2. Leaderboard & Player Progression: Maintain the global Top 100 Leaderboard, calculate player rating (+3 win, -1 loss, 0 draw), track win rates, and display public player profiles.</p>
        <p>3. Anti-Cheat & Fair Play: Validate winning conditions server-side, detect game manipulation or automated bots, and maintain community integrity.</p>
        <p>4. App Optimization & Analytics: Monitor game health, diagnose crashes via Firebase Crashlytics, and remotely configure balance parameters via Firebase Remote Config.</p>
        <p>5. Advertising: Serve banner and interstitial advertisements via Google AdMob to keep Dropo free-to-play.</p>
        <p>6. Account Administration: Manage user authentication, password resets, and account deletion requests.</p>
        <h4>3. Third-Party Services & Technologies</h4>
        <p>Dropo integrates trusted third-party SDKs that may collect data in accordance with their respective privacy policies:</p>
        <h5>Google Firebase (Google LLC):</h5>
        <p>Firebase Authentication: User account creation and management.</p>
        <p>Cloud Firestore & Firebase Realtime Database: Live multiplayer state sync, player statistics, and leaderboard data.</p>
        <p>Firebase Cloud Functions: Server-side anti-cheat verification and automated matchmaking.</p>
        <p>Firebase Cloud Storage: Encrypted storage of user profile avatars.</p>
        <p>Firebase Crashlytics: Crash reporting and diagnostics.</p>
        <p>Firebase Remote Config: Dynamic game tuning without requiring client store updates.</p>
        <p>Privacy Policy: [https://firebase.google.com/support/privacy](https://firebase.google.com/support/privacy)</p>
        <h5>Google Mobile Ads / AdMob (Google LLC):</h5>
        <p>Used to display advertisements (banner and interstitial ads between games).</p>
        <p>Uses Google User Messaging Platform (UMP) SDK to collect GDPR consent choices in the EEA and UK.</p>
        <p>Privacy Policy: [https://policies.google.com/technologies/ads](https://policies.google.com/technologies/ads)</p>
        <h5>Google Sign-In & Apple Sign-In:</h5>
        <p>Facilitates secure, one-tap authentication.</p>
        <p>Google Privacy: [https://policies.google.com/privacy](https://policies.google.com/privacy)</p>
        <p>Apple Privacy: [https://www.apple.com/legal/privacy/](https://www.apple.com/legal/privacy/)</p>
        <h4>4. Legal Basis for Processing (GDPR / EEA & UK Users)</h4>
        <p>If you reside in the European Economic Area (EEA) or the United Kingdom, our legal basis for processing your personal data includes:</p>
        <p>Contractual Necessity: To provide you with real-time online gameplay, matchmaking, and account services.</p>
        <p>Legitimate Interests: To prevent fraud and cheating, maintain game security, optimize app performance, and analyze crash diagnostics.</p>
        <p>Consent: For displaying personalized advertisements and utilizing non-essential tracking identifiers, which you can grant or withdraw at any time via the in-app consent manager or device settings.</p>
        <p>Legal Obligation: To comply with applicable laws and regulatory requirements.</p>
        <h4>5. California Privacy Rights (CCPA / CPRA)</h4>
        <p>Under the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA), California residents have specific rights:</p>
        <p>Right to Know / Access: You may request details about the categories and specific pieces of personal information we have collected.</p>
        <p>Right to Delete: You may request the deletion of personal information we have collected from you.</p>
        <p>Right to Correct: You may request correction of inaccurate personal information.</p>
        <p>Right to Non-Discrimination: We will not discriminate against you for exercising your privacy rights.</p>
        <p>Do Not Sell or Share My Personal Information: Dropo does not sell your personal data for monetary consideration. Where data is shared with advertising partners (AdMob) for cross-context behavioral advertising, you may opt out via your mobile device's tracking settings (iOS: Limit Ad Tracking / ATT; Android: Opt out of Ads Personalization).</p>
        <h4>6. Children's Privacy (COPPA & Global Standards)</h4>
        <p>Dropo is intended for general audiences and is not directed at children under the age of 13 (or under 16 in certain jurisdictions, including the EEA). We do not knowingly collect personal identifiable information from children under these ages.</p>
        <p>If we become aware that personal information from a child under the required age has been collected without verified parental consent, we will take immediate steps to delete such data from our servers. Parents or guardians who believe their child has submitted personal data may contact us at ntanh777@gmail.com.</p>
        <h4>7. Data Retention and Account Deletion</h4>
        <h5>A. Data Retention</h5>
        <p>We retain your personal data for as long as your account remains active or as needed to provide you with Game services, resolve disputes, prevent cheating, and comply with our legal obligations. Inactive guest sessions and temporary matchmaking rooms are automatically purged from our Realtime Database.</p>
        <h5>B. Account Deletion Request</h5>
        <p>You have the permanent right to delete your account and all associated data at any time:</p>
        <p>Email Request You may also request deletion by emailing ntanh777@gmail.com with the subject line *"Delete My Dropo Account"* from your registered email address.</p>
        <p>Upon deletion, your personal identifiers and custom avatar are erased from our databases and cloud storage within 30 days. Anonymous match statistics already aggregated into seasonal leaderboard totals may remain anonymized.</p>
        <h4>8. Data Security</h4>
        <p>We implement industry-standard technical, administrative, and physical safeguards to protect your personal information:</p>
        <p>All network communications between Dropo clients and Firebase servers are encrypted in transit using Transport Layer Security (TLS 1.3 / SSL).</p>
        <p>Stored data in Firestore and Realtime Database is secured with granular **Firebase Security Rules**, ensuring players can only modify their own profile data.</p>
        <p>Profile avatars are stored in encrypted **Firebase Cloud Storage** buckets with restricted access policies.</p>
        <p>While we strive to use commercially acceptable means to protect your personal data, no method of transmission over the internet or electronic storage is 100% secure.</p>
        <h4>9. International Data Transfers</h4>
        <p>Your information may be transferred to and maintained on servers located outside of your state, province, or country (including the United States), where data protection laws may differ. By playing Dropo, you consent to the transfer of information to Google Cloud infrastructure subject to appropriate standard contractual clauses and safeguards.</p>
        <h4>10. Changes to This Privacy Policy</h4>
        <p>We may update this Privacy Policy periodically to reflect changes in our practices or relevant laws. We will notify you of any material changes by updating the "Last Updated" date at the top of this policy and, where appropriate, displaying an in-app announcement. We encourage you to review this policy regularly.</p>
        <h4>11. Contact Us</h4>
        <p>If you have questions, feedback, or data privacy requests regarding this Privacy Policy, please contact our Data Protection Team at:</p>
        <p>Team: ATB Tech</p>
        <p>Email: ntanh777@gmail.com</p>
      `,
      termsOfService: `
        <h3>TERMS OF SERVICE</h3>
        <p>Last Updated: November 25, 2026</p>
        <p>Effective Date: November 25, 2026</p>
        <p>Welcome to **Dropo**! These Terms of Service ("Terms") govern your access to and use of the **Dropo: Connect 4 Online PvP** mobile application, website, and related multiplayer services (collectively, the "Game" or "Service"), developed and provided by **ATB Tech** ("we," "us," or "our").</p>
        <p>By downloading, installing, accessing, or playing Dropo, you agree to be bound by these Terms. If you do not agree to these Terms, do not install, access, or play the Game.</p>
        <h4>1. Eligibility & Acceptance</h4>
        <p>1. Age Requirement: You must be at least 13 years of age (or the minimum legal age required in your country of residence, e.g., 16 in certain European jurisdictions) to access and play Dropo. If you are under the age of majority in your jurisdiction, you represent that your parent or legal guardian has reviewed and agreed to these Terms on your behalf.</p>
        <p>2. Acceptance: By creating an account, logging in via third-party providers (Google or Apple), or playing as a Guest, you signify full acceptance of these Terms and our [Privacy Policy](PRIVACY_POLICY.md).</p>
        <h4>2. Accounts & Access</h4>
        <h5>A. Account Types</h5>
        <p>Registered Accounts (Email, Google, Apple): Registering an account allows you to preserve your match history, climb the official global leaderboard, save win/loss records, and customize your player profile across devices.</p>
        <p>Guest Mode: You may play Dropo without creating an account. However, guest gameplay statistics, leaderboard ratings, and custom settings are stored locally on your device and will be permanently lost if you clear app storage, uninstall the Game, or switch devices.</p>
        <h5>B. Account Security</h5>
        <p>You are solely responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized access or security breach at **ntanh777@gmail.com**. We are not liable for any losses arising from unauthorized access to your account.</p>
        <h4>3. License & Intellectual Property</h4>
        <p>1. Limited License: Subject to your compliance with these Terms, ATB Tech grants you a personal, non-exclusive, non-transferable, revocable, and limited license to download, install, and play Dropo solely for personal, non-commercial entertainment on compatible mobile devices.</p>
        <p>2. Proprietary Rights: All rights, title, and interest in and to the Game—including game mechanics, source code, artwork, themes, user interfaces, animations, sound effects, audio tracks, logos, and trademarks—are the exclusive property of ATB Tech and its licensors.</p>
        <p>3. Restrictions: You shall not:</p>
        <p>* Copy, modify, decompile, reverse-engineer, or disassemble any portion of the Game;</p>
        <p>* Rent, lease, lend, sell, redistribute, or sublicense the Game;</p>
        <p>* Extract source code, algorithms, or API payloads from client-server network requests;</p>
        <p>* Remove, obscure, or alter any copyright notices or proprietary trademarks.</p>
        <h4>4. Fair Play, Anti-Cheat & Community Rules</h4>
        <p>Dropo is built on fair, real-time competitive strategy. We uphold a zero-tolerance policy against cheating, exploitation, and toxic behavior.</p>
        <p>Prohibited Conduct:</p>
        <p>Hacking & Manipulation: You may not use cheats, exploits, automation software (bots), hacks, memory editors, or any unauthorized third-party software to alter game states, piece drops, turn timers, or match results.</p>
        <p>Network & API Tampering: You may not intercept, forge, replay, or manipulate network traffic or API calls between the Game client and our Firebase backend.</p>
        <p>Server-Side Verification Notice: Every match result and winning 4-in-a-row alignment is verified server-side through our Cloud Functions. Any attempt to report fraudulent match victories or manipulate ELO rating points will result in automatic rejection, rank reset, and immediate account ban.</p>
        <p>Win Trading & Collusion: You may not intentionally throw matches, collude with opponents in matchmaking, or create alternate accounts to artificially inflate leaderboard standings.</p>
        <p>Disconnection Abuse: Repeatedly abandoning ongoing matches or intentionally forcing disconnects to avoid rating penalties is strictly prohibited.</p>
        <p>Offensive Usernames & Avatars: Your display name and uploaded avatar must not contain obscene, sexually explicit, defamatory, hateful, racially discriminatory, harassing, or illegal content.</p>
        <p>Enforcement: ATB Tech reserves the right, at its sole discretion, to issue warnings, wipe leaderboard ratings, temporarily suspend, or permanently terminate accounts found violating our Fair Play rules without prior notice or compensation.</p>
        <h4>5. User-Generated Content & Avatars</h4>
        <p>1. Avatar Uploads: When you upload an avatar image, you grant ATB Tech a worldwide, royalty-free, non-exclusive license to host, display, and process that image solely for representing your profile within the Game.</p>
        <p>2. Content Representation: You represent and warrant that you own or possess the necessary rights and permissions to use any image you upload as your avatar, and that such content does not infringe the intellectual property or privacy rights of any third party.</p>
        <p>3. Right to Remove: We reserve the right, without obligation, to screen, reject, or remove any user avatar or display name that violates these Terms.</p>
        <h4>6. Leaderboards, Ratings & Virtual Systems</h4>
        <p>1. Rating Calculation: Leaderboard points (+3 for win, -1 for loss, 0 for draw) and ranks are game design mechanics designed solely for fun and player progression.</p>
        <p>2. No Monetary Value: Leaderboard rankings, points, badges, and records carry no monetary, cash, or real-world value and cannot be exchanged, transferred, or redeemed for cash or physical items.</p>
        <p>3. Season Resets & Adjustments: We reserve the right to reset, calibrate, or adjust leaderboard standings periodically (e.g., at the end of competitive seasons or following anti-cheat audit sweeps).</p>
        <h4>7. Advertisements & Third-Party Links</h4>
        <p>1. Free-to-Play Model: Dropo is provided free of charge and is supported by in-game advertisements served by third-party ad networks (such as Google AdMob).</p>
        <p>2. Third-Party Content: Advertisements may contain links to third-party apps, products, or websites. We do not endorse, guarantee, or assume responsibility for the content, privacy practices, or goods and services offered by third-party advertisers.</p>
        <p>8. Service Availability & Updates</p>
        <p>1. Service Changes: We continuously improve Dropo. We may update, patch, modify, or discontinue features, game modes, or assets at any time without prior notice.</p>
        <p>2. Maintenance & Downtime: We do not guarantee that the Game or its multiplayer servers will always be available, uninterrupted, error-free, or compatible with every device. Temporary downtime may occur for maintenance, upgrades, or technical emergencies.</p>
        <p>3. Mandatory Updates: We may require you to download and install updates to continue playing Dropo, particularly when backend protocol or anti-cheat updates are deployed.</p>
        <h4>9. Termination of Service</h4>
        <p>1. Termination by You: You may terminate these Terms at any time by deleting your account via in-app settings and removing the App from your device.</p>
        <p>2. Termination by Us: We may suspend, revoke, or terminate your account and access to the Game at our sole discretion, without liability, if you violate these Terms, engage in fraudulent behavior, or if we decide to discontinue operating the Game.</p>
        <p>3. Survival: All provisions of these Terms which by their nature should survive termination shall survive (including intellectual property rights, warranty disclaimers, indemnity, and limitations of liability).</p>
        <h4>10. Disclaimer of Warranties</h4>
        <p>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE GAME AND ALL SERVICES ARE PROVIDED ON AN **"AS IS"** AND **"AS AVAILABLE"** BASIS, WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE. </p>
        <p>ATB TECH EXPRESSLY DISCLAIMS ALL WARRANTIES, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, TIMELY, SECURE, ACCURATE, OR ERROR-FREE, OR THAT DEFECTS WILL BE CORRECTED.</p>
        <h4>11. Limitation of Liability</h4>
        <p>TO THE FULLEST EXTENT PERMITTED BY LAW, IN NO EVENT SHALL ATB TECH, ITS DIRECTORS, EMPLOYEES, PARTNERS, OR AGENTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES (INCLUDING LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES) RESULTING FROM:</p>
        <p>* YOUR ACCESS TO, USE OF, OR INABILITY TO ACCESS OR USE THE GAME;</p>
        <p>* ANY CONDUCT OR CONTENT OF ANY THIRD PARTY OR OPPONENT IN THE GAME;</p>
        <p>* ANY TECHNICAL GLITCHES, LATENCY, SERVER DISCONNECTIONS, OR UNINTENDED MATCH TERMINATIONS;</p>
        <p>* UNAUTHORIZED ACCESS, USE, OR ALTERATION OF YOUR TRANSMISSIONS OR DATA.</p>
        <p>IN NO EVENT SHALL ATB TECH’S TOTAL AGGREGATE LIABILITY EXCEED THE AMOUNT PAID BY YOU TO ATB TECH IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM, OR FIFTY US DOLLARS (US $50.00), WHICHEVER IS LESS.</p>
        <h4>12. Indemnification</h4>
        <p>You agree to defend, indemnify, and hold harmless ATB Tech and its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses (including reasonable attorneys' fees) arising out of or in any way connected with your breach of these Terms, your misuse of the Game, or your violation of any law or third-party right.</p>
        <h4>13. Dispute Resolution & Governing Law</h4>
        <p>1. Governing Law: These Terms shall be governed by and construed in accordance with the laws of the jurisdiction where ATB Tech is established, without regard to its conflict of law principles.</p>
        <p>2. Informal Resolution: Before filing any claim, you agree to contact us at **ntanh777@gmail.com** to attempt to resolve the dispute informally for at least thirty (30) days.</p>
        <p>3. Dispute Forum: Any formal dispute or claim that cannot be resolved informally shall be submitted to the competent courts of the applicable jurisdiction, or resolved through binding individual arbitration where permitted by law. You agree to resolve any dispute on an individual basis and waive any right to bring a class action or representative proceeding.</p>
        <h4>14. Changes to Terms</h4>
        <p>We reserve the right to amend or update these Terms at any time. When updates are published, we will revise the "Last Updated" date at the top of this document. Your continued use of the Game following the posting of revised Terms constitutes your acceptance of the changes.</p>
        <h4>15. Contact Us</h4>
        <p>If you have any questions, concerns, or legal inquiries regarding these Terms of Service, please contact us:</p>
        <p>Team: ATB Tech</p>
        <p>Email: ntanh777@gmail.com</p>
      `
    }
    /*{
      id: "ticko",
      name: "Ticko - Productivity & Tools - Make every second count",
      type: "app",
      logoUrl: "assets/icon 1024 - ticko.png",
      logoSvg: `<svg viewBox="0 0 100 100" class="w-full h-full">
        <rect width="100" height="100" rx="22" fill="url(#galaxyGrad)"/>
        <defs>
          <linearGradient id="galaxyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#06b6d4" />
            <stop offset="100%" stop-color="#0891b2" />
          </linearGradient>
        </defs>
        <!-- Biểu tượng phi thuyền không gian đang bay vút lên -->
        <path d="M50 20 L65 55 L55 50 L50 75 L45 50 L35 55 Z" fill="#ffffff"/>
        <circle cx="50" cy="78" r="4" fill="#ef4444"/>
      </svg>`,
      shortDescription: "Tikco - Transform important events into dynamic countdown progress bars.",
      description: "Tikco is more than just a regular countdown app; it's a tool that visualizes your life's progress. Every important event, from birthdays and anniversaries to work deadlines, travel plans, and health goals, is vividly displayed through stunning gradient progress bars that move smoothly right on your device screen.",
      features: [
        "Check it out on the App/Game",
      ],
      playStoreUrl: "#",
      appStoreUrl: "#",
      screenshots: ["assets/ticko/ticko1.png", "assets/ticko/ticko2.png", "assets/ticko/ticko3.png"],
      privacyPolicy: `
        <p>Check it out on the App/Game</p>
      `,
      termsOfService: `
        <p>Check it out on the App/Game</p>
      `
    }*/
  ]
};

// Xuất cấu hình ra môi trường toàn cục để file main.js sử dụng trực tiếp
if (typeof window !== 'undefined') {
  window.APP_CONFIG = APP_CONFIG;
}
