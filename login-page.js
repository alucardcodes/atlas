const params = new URLSearchParams(window.location.search);
const provider = params.get("provider") || "account";
const providerName = document.querySelector(".provider-name");
const usernameInput = document.querySelector(".username-input");
const accountLabel = document.querySelector(".account-label");
const accountInput = document.querySelector(".account-input");
const verificationOtp = document.querySelector(".verification-otp");
const verificationForm = document.querySelector(".verification-form");
const loginStatus = document.querySelector(".login-status");

providerName.textContent = provider;

if (provider === "Phone") {
  accountLabel.firstChild.textContent = "Mobile number ";
  accountInput.type = "tel";
  accountInput.inputMode = "tel";
  accountInput.placeholder = "+91 1234567890";
} else if (provider === "Email") {
  accountLabel.firstChild.textContent = "Email ";
  accountInput.type = "email";
  accountInput.placeholder = "mayankrasalpur@example.com";
}

verificationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!usernameInput.value.trim()) {
    loginStatus.textContent = "Enter your username to continue.";
    usernameInput.focus();
    return;
  }

  if (!accountInput.value.trim()) {
    loginStatus.textContent = "Enter your account details to continue.";
    accountInput.focus();
    return;
  }

  if (!/^\d{6}$/.test(verificationOtp.value.trim())) {
    loginStatus.textContent = "Enter the 6-digit OTP sent to your account.";
    verificationOtp.focus();
    return;
  }

  if (verificationOtp.value.trim() !== "123456") {
    loginStatus.textContent = "The OTP is incorrect. Please try again.";
    verificationOtp.focus();
    return;
  }

  loginStatus.textContent = "Login successful. Welcome back to Atlas.";
});
