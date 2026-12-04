# Zapo WhatsApp Bot (Pterodactyl & VPS Ready)

Starter project bot WhatsApp menggunakan `zapo-js` dengan:
- Custom logger rapi (`pino` + `pino-pretty`)
- Penyimpanan sesi persisten SQLite (`@zapo-js/store-sqlite`)
- Auto-reconnect dengan *exponential backoff*
- Error guard & *graceful shutdown* (`SIGINT` / `SIGTERM`)

## Cara Menjalankan

1. Install dependencies:
   ```bash
   npm install
   ```

2. Jalankan bot:
   ```bash
   npm start
   ```

3. Scan QR code yang muncul di console Pterodactyl / terminal VPS.

## Environment Variables (Opsional)
- `SESSION_NAME`: Nama sesi di log (default: `main-bot`)
- `DB_PATH`: Lokasi file SQLite sesi (default: `./session.db`)
- `LOG_LEVEL`: Level log bot (`info`, `debug`, `warn`, `error`)
- `WA_LOG_LEVEL`: Level log internal protokol WhatsApp (default: `warn`)
