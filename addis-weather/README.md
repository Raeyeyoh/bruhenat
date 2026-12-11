
React + Vite frontend for the GBV reporting website. To anyone looking at the phone, it's a working weather page for Addis Ababa.

## Pages

| Path     | What it is                                                                                    | Public?                          |
| -------- | --------------------------------------------------------------------------------------------- | -------------------------------- |
| `/`      | Her site: the weather page, with help hidden behind the weather icon                          | Yes, the only page you share |
| `/demo`  | The 4-tab hackathon demo: Her phone · Trusted person's phone · Service dashboard · Statistics | For judges only                  |
| `/staff` | Service dashboard on its own                                                                  | Staff only (login)               |
| `/stats` | Statistics on its own                                                                         | Optional                         |

In `/demo`, Exit returns to the weather so you can keep demoing. On `/`, Exit leaves for Google with no way Back.

## Languages

`src/i18n.js` has Amharic (default) and English. Afaan Oromoo and Tigrinya are in the language menu, marked "translation coming soon", and show English until their objects are filled in. Missing keys always fall back to English.


