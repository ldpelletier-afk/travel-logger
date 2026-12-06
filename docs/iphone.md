# Using Travel Logger on your iPhone

The app keeps running on your Mac, with your database and photos still on the
Mac's disk. [Tailscale](https://tailscale.com) makes a private, encrypted link
between your iPhone and your Mac, so you can open the app from anywhere: home
Wi-Fi, cellular, a hotel. Only devices signed in to your Tailscale account can
reach it. Nothing is exposed to the public internet.

The only requirement is that the Mac is on, awake, and running Travel Logger.

## One-time setup (about 10 minutes)

### 1. Install Tailscale on both devices

- **Mac:** download it from <https://tailscale.com/download/mac> or the Mac
  App Store. Open it and sign in.
- **iPhone:** install **Tailscale** from the App Store. Sign in with the
  **same account** you used on the Mac, and allow the VPN configuration when
  iOS asks.

### 2. Turn on the `tailscale` command on the Mac

In the Tailscale menu-bar icon, open **Settings** and choose
**Install CLI** (wording varies a little by version). Check it worked:

```sh
tailscale status
```

You should see both your Mac and your iPhone listed.

### 3. Share the app over your private network

Start Travel Logger the usual way (`./run.sh`, `scripts/start.sh`, or the
Desktop app), then run this once:

```sh
tailscale serve --bg 5173
```

It prints an address like `https://your-mac-name.tailXXXX.ts.net`. That is
your iPhone address. The `--bg` flag makes Tailscale remember this setting,
so it survives restarts and you don't need to run it again.

If it says HTTPS isn't enabled for your tailnet, follow the link it prints
to switch on **HTTPS certificates** in the Tailscale admin console, then run
the command again.

Useful related commands:

```sh
tailscale serve status       # show what is being shared
tailscale serve --bg 5173 off  # stop sharing
```

### 4. Add it to your Home Screen

1. On the iPhone, make sure Tailscale is connected (toggle on in the app).
2. Open the `https://…ts.net` address in **Safari**.
3. Tap the **Share** button, then **Add to Home Screen**.

It now opens full-screen with its own icon, like an app.

### 5. Keep the Mac reachable

If the Mac sleeps, the phone can't reach it. On a Mac that stays plugged in:
**System Settings → Battery → Options → "Prevent automatic sleeping on power
adapter when the display is off"** (on a desktop Mac, the equivalent is under
**Energy**).

## Logging a place from your phone

- **Use my current location** on the New entry form fills in latitude and
  longitude from the phone's GPS. Safari asks for permission the first time.
  This needs the `https://…ts.net` address. It won't work over a plain
  `http://` address.
- Photos can be taken with the camera or picked from your library. iPhone
  HEIC photos are supported. iOS may strip GPS data from photos picked in
  Safari, so the "use photo location" suggestion may not appear on the phone.
  Use the location button instead.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Page won't load on the phone | Check Tailscale is connected on the iPhone, the Mac is awake, and Travel Logger is running (`http://localhost:5173` works on the Mac). |
| "Blocked request. This host is not allowed." | You're on an old copy of the code. Pull the latest version; `frontend/vite.config.ts` allows `*.ts.net` hosts. |
| Location button says it needs https | Open the app with the `https://…ts.net` address, not an IP address. |
