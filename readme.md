### Step 1: Project Setup

First, create a new Expo project using a blank template.

```bash
npx create-expo-app expo-router-tutorial --template blank
cd expo-router-tutorial
```

### Step 2: Dependencies Installation

Next, install Expo Router and its dependencies:

```bash
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
```

Then, configure the project for Expo Router.

1.  **`package.json`**: Set the `main` entry to `expo-router/entry`.
2.  **`app.json`**: Add a `scheme` for deep linking.

### Step 3: File/Folder Structure

Create the following file and folder structure inside your project:

```
expo-router-tutorial/
├── app/
│   ├── _layout.js
│   ├── index.js
│   ├── about.js
│   ├── profile/
│   │   └── [id].js
│   └── settings/
│       ├── index.js
│       └── account.js
├── assets/
├── node_modules/
├── app.json
├── babel.config.js
└── package.json
```

### Step 4: Full Example Code

Here is the full code for each file:

**`package.json`**
```json
{
  "name": "expo-router-tutorial",
  "version": "1.0.0",
  "main": "expo-router/entry",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web"
  },
  "dependencies": {
    "expo": "~53.0.20",
    "expo-status-bar": "~2.2.3",
    "react": "19.0.0",
    "react-native": "0.79.5",
    "expo-router": "~5.1.4",
    "react-native-safe-area-context": "5.4.0",
    "react-native-screens": "~4.11.1",
    "expo-linking": "~7.1.7",
    "expo-constants": "~17.1.7"
  },
  "devDependencies": {
    "@babel/core": "^7.20.0"
  },
  "private": true
}
```

**`app.json`**
```json
{
  "expo": {
    "name": "expo-router-tutorial",
    "slug": "expo-router-tutorial",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      }
    },
    "web": {
      "favicon": "./assets/favicon.png"
    },
    "scheme": "expo-router-tutorial",
    "plugins": [
      "expo-router"
    ]
  }
}
```

**`app/_layout.js`**
```javascript
// app/_layout.js
import { Stack } from 'expo-router';
import React from 'react';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="about" options={{ title: 'About' }} />
      <Stack.Screen name="profile/[id]" options={{ title: 'Profile' }} />
      <Stack.Screen name="settings" options={{ title: 'Settings' }} />
    </Stack>
  );
}
```

**`app/index.js`**
```javascript
// app/index.js
import { Link } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <Link href="/about" style={styles.link}>Go to About</Link>
      <Link href="/profile/123" style={styles.link}>Go to Profile 123</Link>
      <Link href="/settings" style={styles.link}>Go to Settings</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
  link: {
    marginTop: 15,
    color: 'blue',
  }
});
```

**`app/about.js`**
```javascript
// app/about.js
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function AboutScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Screen</Text>
      <Button title="Go Back" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
});
```

**`app/profile/[id].js`**
```javascript
// app/profile/[id].js
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ProfileScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Screen</Text>
      <Text>Profile ID: {id}</Text>
      <Button title="Go Back" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
});
```

**`app/settings/index.js`**
```javascript
// app/settings/index.js
import { Link, useRouter } from 'expo-router';
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function SettingsScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings Screen</Text>
      <Link href="/settings/account" style={styles.link}>Go to Account Settings</Link>
      <Button title="Go Back" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
  link: {
    marginTop: 15,
    color: 'blue',
  }
});
```

**`app/settings/account.js`**
```javascript
// app/settings/account.js
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function AccountSettingsScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account Settings</Text>
      <Button title="Go Back" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
});
```

### Step 5: Explanation of Key Parts

*   **File-based Routing**: Expo Router uses the file system to define routes. Each file in the `app` directory becomes a route.
    *   `app/index.js` maps to the `/` route.
    *   `app/about.js` maps to the `/about` route.
    *   `app/profile/[id].js` is a dynamic route that matches `/profile/anything`.
    *   `app/settings/index.js` maps to `/settings`.
    *   `app/settings/account.js` maps to `/settings/account`.
*   **`_layout.js`**: This file is used to configure the layout for a directory of routes. In this case, we're using a `Stack` navigator to provide a standard header and back button for all screens.
*   **`<Link>` component**: This component is used for navigating between screens. It's similar to the `<a>` tag in web development.
*   **`useRouter` hook**: This hook provides access to the router object, which allows for programmatic navigation (e.g., `router.back()`).
*   **`useLocalSearchParams` hook**: This hook is used to access the parameters of a dynamic route.

### Step 6: Teaching Notes + Practice Task

**Expo Router vs. React Navigation**

*   **React Navigation** is a library that provides a component-based approach to navigation. You define your navigators (stack, tab, drawer) in your code.
*   **Expo Router** is a file-based router that is built on top of React Navigation. It simplifies routing by using the file system, which can be more intuitive for developers coming from a web background.

**Walkthrough**

1.  When the app starts, Expo Router looks for `app/index.js` and renders it as the home screen.
2.  The `app/_layout.js` file wraps all the screens in a `Stack` navigator, giving them a consistent look and feel.
3.  When you click on a `<Link>`, Expo Router navigates to the corresponding screen based on the file name.
4.  For dynamic routes like `app/profile/[id].js`, the value of `id` is passed as a parameter and can be accessed using `useLocalSearchParams`.
5.  Nested routes are created by creating subdirectories within the `app` directory.

**Practice Task**

Add a new screen called `contact.js` to the `app` directory. This screen should have a title "Contact Us" and a button to go back to the home screen. Then, add a link to this new screen from the Home screen (`app/index.js`).