document.addEventListener("DOMContentLoaded", () => {
  const badges = document.querySelectorAll(".profile-badge");
  const previewBox = document.getElementById("profile-preview");
  const descriptionEl = document.getElementById("profile-description");
  const enterBtn = document.getElementById("enter-btn");

  let selectedProfile = null;

  badges.forEach((badge) => {
    badge.addEventListener("click", () => {
      const profileKey = badge.getAttribute("data-profile");
      const profileData = WELLNESST_PROFILES[profileKey];

      if (!profileData) return;

      // Update active button styling
      badges.forEach((b) => b.classList.remove("active"));
      badge.classList.add("active");

      // Show description preview
      selectedProfile = profileKey;
      descriptionEl.textContent = profileData.description;
      previewBox.classList.remove("hidden");

      // Enable the Enter button
      enterBtn.disabled = false;
      enterBtn.innerHTML = `Enter ${profileData.title} &rsaquo;`;
    });
  });

  enterBtn.addEventListener("click", () => {
    if (!selectedProfile) return;
    // Save choice in browser memory for the next page
    localStorage.setItem("wellnesst_profile", selectedProfile);
    // For now, confirm it works (later we'll link to dashboard.html or swap views)
    alert(`Welcome to ${WELLNESST_PROFILES[selectedProfile].title}! Next up: building your dashboard.`);
  });
});
