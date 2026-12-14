const { ethers } = require("ethers");

// =============================================
// Assignment 11: EIP-191 — Sign and Verify
// Simple ethers.js task. Koi Solidity contract nahi hai.
// =============================================

async function main() {
    // STEP 1: WALLET
    // Agar .env mein PRIVATE_KEY hai to wo wallet use hoga,
    // warna ek naya random wallet ban jayega (sirf demo ke liye).
    let wallet;
    if (process.env.PRIVATE_KEY) {
        wallet = new ethers.Wallet(process.env.PRIVATE_KEY);
        console.log("\n========== WALLET (.env se) ==========");
    } else {
        wallet = ethers.Wallet.createRandom();
        console.log("\n========== WALLET (random, demo) ==========");
    }
    console.log("Address:", wallet.address);

    // STEP 2: MESSAGE SIGN KARO (EIP-191)
    // signMessage andar khud "\x19Ethereum Signed Message:\n" wala
    // EIP-191 prefix lagata hai, taake ye signature kisi transaction
    // ke tor par galti se use na ho sake.
    const message = process.env.MESSAGE || "Hello Mudassir";

    console.log("\n========== EIP-191 SIGN ==========");
    console.log("Message:", message);

    const signature = await wallet.signMessage(message);
    console.log("Signature:", signature);

    // STEP 3: VERIFY — signature se signer ka address wapas nikalo
    console.log("\n========== VERIFY ==========");
    const recovered = ethers.verifyMessage(message, signature);
    console.log("Recovered Address:", recovered);
    console.log("Signer Address:   ", wallet.address);
    console.log("Valid:", recovered === wallet.address);

    // STEP 4: TAMPER CHECK — message badal do to signature match nahi karega
    console.log("\n========== TAMPER CHECK ==========");
    const tamperedMessage = message + " (changed)";
    const recoveredFromTampered = ethers.verifyMessage(tamperedMessage, signature);
    console.log("Tampered Message:", tamperedMessage);
    console.log("Recovered Address:", recoveredFromTampered);
    console.log("Valid:", recoveredFromTampered === wallet.address);
    console.log("\nMatlab: message zara sa bhi badlo, signature bekaar ho jata hai.");
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
