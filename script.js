const revealElements = document.querySelectorAll(
  ".service-card, .portfolio-card, .review-card, .why-card, .section-title"
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => observer.observe(element));
.bot-real-ui {
  height: 215px;
  border-radius: 18px;
  background: linear-gradient(135deg, #0b0e1c, #151827);
  border: 1px solid rgba(255,255,255,.12);
  padding: 12px;
  display: flex;
  flex-direction: column;
}

.telegram-bot-demo {
  height: 215px;
  border-radius: 18px;
  overflow: hidden;
  background: #0b1020;
  border: 1px solid rgba(255,255,255,.14);
  margin-bottom: 16px;
}

.telegram-top {
  height: 46px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: linear-gradient(135deg, #1e3a8a, #6d28d9);
}

.bot-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(255,255,255,.18);
  display: grid;
  place-items: center;
}

.telegram-top strong {
  display: block;
  font-size: 13px;
}

.telegram-top span {
  font-size: 11px;
  color: #c9f7ff;
}

.telegram-body {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.bot-message,
.user-message {
  max-width: 78%;
  padding: 7px 10px;
  border-radius: 12px;
  font-size: 11px;
  line-height: 1.3;
}

.bot-message {
  background: rgba(255,255,255,.1);
  color: white;
}

.user-message {
  margin-left: auto;
  background: #8c52ff;
  color: white;
}

.telegram-buttons {
  display: flex;
  gap: 7px;
}

.telegram-buttons button {
  flex: 1;
  border: 0;
  padding: 7px;
  border-radius: 10px;
  background: rgba(255,255,255,.12);
  color: white;
  font-size: 11px;
}



