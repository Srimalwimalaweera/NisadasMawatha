// React library එක import කරගන්නවා.
// .tsx file එකක HTML වගේ syntax (JSX) ලියන්න මේක අවශ්‍යයි.
import React from 'react';

// HomePage කියන component එක function එකක් විදියට හදනවා.
// React.FC කියන්නේ මේක 'Functional Component' එකක් කියලා TypeScript වලට කියන විදියක්.
const HomePage: React.FC = () => {
  // හැම component එකකින්ම browser එකට පෙන්වන්න ඕන දේ 'return' කරන්න ඕන.
  return (
    // <div> කියන්නේ HTML වල වගේම කොටසක් (division).
    // අපේ පිටුවේ අන්තර්ගතය මේක ඇතුලේ දානවා.
    <div>
      {/* h1 කියන්නේ ප්‍රධානම මාතෘකාව (Heading 1) */}
      <h1 className="text-4xl font-bold mb-6">නිසඳැස් මාවතට ඔබ සාදරයෙන් පිළිගනිමු!</h1>

      {/* p කියන්නේ ඡේදයක් (paragraph) */}
      <p className="text-lg leading-relaxed">
        මෙය සිංහල නිසඳැස් නිර්මාණකරුවන් සහ රසිකයන් සඳහා වෙන්වූ වේදිකාවකි.
        ඔබේ නිර්මාණ ලෝකයත් සමග බෙදාගන්න, අලුත් නිර්මාණ රසවිඳින්න.
      </p>
    </div>
  );
};

// අපි හදපු HomePage component එක, App.tsx වගේ වෙනත් files වල
// පාවිච්චි කරන්න පුළුවන් වෙන්න 'export' කරනවා.
export default HomePage;
