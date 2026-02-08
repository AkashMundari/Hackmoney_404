# Privy Integration Setup Guide

## ✅ Completed Steps

1. ✅ Installed Privy packages (`@privy-io/react-auth` and `@privy-io/wagmi`)
2. ✅ Removed Alchemy Account Kit packages
3. ✅ Updated `providers.tsx` with PrivyProvider
4. ✅ Simplified `wagmi.ts` configuration to work with Privy
5. ✅ Removed Alchemy-specific config file
6. ✅ Created `.env.local` for environment variables
7. ✅ Cleared Next.js build cache

## 🔧 Next Steps (Required)

### 1. Get Your Privy App ID

1. Go to [https://dashboard.privy.io](https://dashboard.privy.io)
2. Sign up or log in
3. Create a new app or select an existing one
4. Copy your **App ID** from the dashboard

### 2. Update Environment Variable

Open `.env.local` and replace the placeholder with your actual Privy App ID:

```env
NEXT_PUBLIC_PRIVY_APP_ID=your-actual-app-id-here
```

### 3. Configure Login Methods (Optional)

The current configuration in `providers.tsx` includes:

- Email login
- Wallet connection
- Google OAuth
- Twitter OAuth

To customize, update the `loginMethods` array in `providers.tsx`:

```typescript
loginMethods: ["email", "wallet", "google", "twitter", "discord", "github"];
```

Available options: `email`, `sms`, `wallet`, `google`, `twitter`, `discord`, `github`, `linkedin`, `spotify`, `instagram`, `tiktok`, `apple`, `farcaster`

### 4. Customize Appearance (Optional)

Update the appearance config in `providers.tsx`:

```typescript
appearance: {
  theme: "light", // or "dark"
  accentColor: "#676FFF", // your brand color
  logo: "https://your-logo-url.com/logo.png", // your logo URL
},
```

### 5. Configure Embedded Wallets (Optional)

Current setting creates wallets for users who don't have one:

```typescript
embeddedWallets: {
  createOnLogin: "users-without-wallets",
}
```

Options:

- `"all-users"` - Create wallet for everyone
- `"users-without-wallets"` - Only create if user doesn't have a wallet
- `"off"` - Don't auto-create wallets

### 6. Test the Integration

Run the development server:

```bash
npm run dev
```

Visit `http://localhost:3000` and test the authentication flow.

## 📚 Using Privy in Your Components

### Check Authentication Status

```typescript
import { usePrivy } from "@privy-io/react-auth";

function MyComponent() {
  const { authenticated, ready, login, logout } = usePrivy();

  if (!ready) return <div>Loading...</div>;

  return (
    <div>
      {authenticated ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </div>
  );
}
```

### Access User Data

```typescript
import { usePrivy } from "@privy-io/react-auth";

function UserProfile() {
  const { user } = usePrivy();

  return (
    <div>
      <p>User ID: {user?.id}</p>
      <p>Email: {user?.email?.address}</p>
    </div>
  );
}
```

### Access Wallets

```typescript
import { useWallets } from "@privy-io/react-auth";

function WalletInfo() {
  const { wallets } = useWallets();

  return (
    <div>
      {wallets.map((wallet) => (
        <p key={wallet.address}>Wallet: {wallet.address}</p>
      ))}
    </div>
  );
}
```

### Using with Wagmi

Privy's WagmiProvider is already configured, so you can use wagmi hooks:

```typescript
import { useAccount, useBalance } from "wagmi";

function WalletBalance() {
  const { address } = useAccount();
  const { data: balance } = useBalance({ address });

  return <div>Balance: {balance?.formatted}</div>;
}
```

## 🔗 Resources

- [Privy Documentation](https://docs.privy.io)
- [Privy Dashboard](https://dashboard.privy.io)
- [Privy + Wagmi Integration](https://docs.privy.io/wallets/connectors/ethereum/integrations/wagmi)
- [React Quickstart](https://docs.privy.io/basics/react/quickstart)

## ⚠️ Important Notes

- Make sure to add `.env.local` to your `.gitignore` to protect your App ID
- The embedded wallets feature requires proper configuration in the Privy dashboard
- For production, configure your allowed domains in the Privy dashboard
- Consider enabling 2FA for high-value transactions

## 🐛 Troubleshooting

If you encounter issues:

1. Make sure your Privy App ID is correct in `.env.local`
2. Check that you've configured allowed domains in Privy dashboard
3. Clear your browser cache and restart the dev server
4. Check the browser console for detailed error messages
5. Verify that all packages are installed: `npm install`
