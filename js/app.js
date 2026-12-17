const tabTitles = {
  home: "ホーム",
  study: "学習",
  history: "履歴",
  analytics: "分析",
  settings: "設定"
};

function updateDateAndClock() {
  const now = new Date();
  const dateElement = document.getElementById("today-date");
  const clockElement = document.getElementById("clock");

  if (dateElement) {
    dateElement.textContent = new Intl.DateTimeFormat("ja-JP", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "short"
    }).format(now);
  }

  if (clockElement) {
    clockElement.textContent = new Intl.DateTimeFormat("ja-JP", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(now);
  }
}

function setupTabNavigation() {
  const buttons = document.querySelectorAll(".nav-item");
  const title = document.getElementById("page-title");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedTab = button.dataset.tab;

      buttons.forEach((item) => {
        item.classList.remove("active");
        item.removeAttribute("aria-current");
      });

      button.classList.add("active");
      button.setAttribute("aria-current", "page");

      if (title) {
        title.textContent = tabTitles[selectedTab] ?? "STUDY MANAGER";
      }

      // 各タブの画面は、次の開発段階で順番に実装します。
      const message = document.querySelector(".welcome-text");
      if (message && selectedTab !== "home") {
        message.textContent = `${tabTitles[selectedTab]}画面は準備中です。`;
      } else if (message) {
        message.textContent = "日々の学習を、ここから整えていこう。";
      }
    });
  });
}

function setupLockButtonPlaceholder() {
  const lockButton = document.getElementById("lock-button");
  if (!lockButton) return;

  lockButton.addEventListener("click", () => {
    window.alert("画面ロック機能は、設定画面を作る段階で実装します。");
  });
}

updateDateAndClock();
window.setInterval(updateDateAndClock, 1000);
setupTabNavigation();
setupLockButtonPlaceholder();
