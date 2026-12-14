# Assignment 11 — EIP-191 Signed Data (ethers.js)

## Ye assignment kya hai?

**Analogy:** Jaise tum kagaz par haath se signature karte ho — signature dekh kar
pata chal jata hai ke ye tum ne hi kiya hai, aur koi kagaz ka ek lafz bhi badal
de to signature match nahi karta. EIP-191 bilkul waisa hi hai, bas wallet ki
private key se message sign hota hai, aur koi bhi signature se signer ka address
wapas nikaal kar verify kar sakta hai. Koi contract nahi, koi gas nahi — sirf
ethers.js.

## Files

- `eip191.js` — poora task isi ek file mein hai
- `package.json` — ethers.js dependency
- `.env.example` — optional settings ki misaal

## Chalane ke commands

Folder ke andar ja kar, ek ek line:

```bash
npm install
```

```bash
cp .env.example .env
```

```bash
node --env-file=.env eip191.js
```

`.env` mein `PRIVATE_KEY` khaali chhoro ge to script ek random wallet bana lega,
demo ke liye yehi theek hai. Apna wallet use karna hai to key daal sakte ho —
lekin **private key kabhi chat mein mat bhejo aur GitHub par mat daalo** (`.env`
`.gitignore` mein hai, push nahi hogi).

`MESSAGE=` wali line badal kar apna koi bhi message sign kar sakte ho.

## Expected output

```
========== WALLET (random, demo) ==========
Address: 0x...

========== EIP-191 SIGN ==========
Message: Hello Mudassir
Signature: 0x...

========== VERIFY ==========
Recovered Address: 0x...   (wallet wala hi address)
Signer Address:    0x...
Valid: true

========== TAMPER CHECK ==========
Tampered Message: Hello Mudassir (changed)
Recovered Address: 0x...   (bilkul alag address)
Valid: false
```

## EIP-191 prefix kya hota hai?

Jab `signMessage` chalta hai to ethers andar khud message se pehle
`"\x19Ethereum Signed Message:\n"` + message ki length laga deta hai. Is prefix
ki wajah se ye signature kisi asli transaction ke tor par use nahi ho sakta —
yani koi tum se ek masoom sa message sign karwa kar usay paisay nikaalne wali
transaction nahi bana sakta. `verifyMessage` bhi wahi prefix laga kar signer ka
address recover karta hai.

## Assignment checklist

- [x] Wallet se message sign kiya (EIP-191)
- [x] Signature se address recover karke verify kiya — `Valid: true`
- [x] Message badal kar dikhaya ke signature match nahi karta — `Valid: false`
