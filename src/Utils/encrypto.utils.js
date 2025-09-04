import cryptoJS from "crypto-js"


export const encrypt = (planText) => {
return cryptoJS.AES.encrypt(planText , process.env.Encrypto_KEY).toString();
}

export const decrypt = (cipherText) => {
return cryptoJS.AES.decrypt(cipherText , process.env.Encrypto_KEY).toString(cryptoJS.enc.Utf8);
};