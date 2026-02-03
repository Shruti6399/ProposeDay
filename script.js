  const emoji = document.getElementById("emoji");
  const promise = document.getElementById("promise");
  const loveContainer = document.getElementById("loveContainer");

  let emojiClicked = false;
  const SAFE_DISTANCE = 80; // px

  function moveEmojiRandomly() {
    const size = 70;
    const x = Math.random() * (window.innerWidth - size);
    const y = Math.random() * (window.innerHeight - size);
    emoji.style.left = x + "px";
    emoji.style.top = y + "px";
  }

  // Move emoji ONLY when user comes close
  document.addEventListener("mousemove", (e) => {
    if (emojiClicked) return;

    const rect = emoji.getBoundingClientRect();
    const emojiX = rect.left + rect.width / 2;
    const emojiY = rect.top + rect.height / 2;

    const distance = Math.hypot(
      e.clientX - emojiX,
      e.clientY - emojiY
    );

    if (distance < SAFE_DISTANCE) {
      moveEmojiRandomly();
    }
  });

  // Mobile support
  document.addEventListener("touchmove", (e) => {
    if (emojiClicked) return;

    const touch = e.touches[0];
    const rect = emoji.getBoundingClientRect();
    const emojiX = rect.left + rect.width / 2;
    const emojiY = rect.top + rect.height / 2;

    const distance = Math.hypot(
      touch.clientX - emojiX,
      touch.clientY - emojiY
    );

    if (distance < SAFE_DISTANCE) {
      moveEmojiRandomly();
    }
  });

  // CLICK = STOP EVERYTHING
  emoji.addEventListener("click", () => {
    emojiClicked = true;        // 🔒 stop movement forever
    promise.style.display = "block";
    emoji.style.display = "none";
  });

  // Initial position
  moveEmojiRandomly();

  // Show "I Love You" after 1 minute
  setTimeout(() => {
    loveContainer.style.display = "flex";
  }, 40000);
