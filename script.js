const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const drawerTriggers = document.querySelectorAll(".drawer-trigger");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      drawerTriggers.forEach((trigger) => {
        trigger.closest(".has-drawer")?.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
      });
    });
  });
}

drawerTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const drawer = trigger.closest(".has-drawer");
    const isOpen = drawer?.classList.toggle("is-open") ?? false;
    trigger.setAttribute("aria-expanded", String(isOpen));
  });
});

document.querySelectorAll("[data-frax-tool]").forEach((tool) => {
  const inputs = tool.querySelectorAll('input[type="checkbox"]');
  const score = tool.querySelector("[data-frax-score]");
  const message = tool.querySelector("[data-frax-message]");

  const updateFraxResult = () => {
    const checkedCount = Array.from(inputs).filter((input) => input.checked).length;

    if (!score || !message) return;

    if (checkedCount === 0) {
      score.textContent = "尚未勾選";
      message.textContent = "請勾選符合的風險因子，作為門診評估前的整理。";
      return;
    }

    score.textContent = `已勾選 ${checkedCount} 項風險因子`;
    message.textContent =
      checkedCount >= 3
        ? "建議安排骨密度檢查與門診評估，確認是否需要藥物治療。"
        : "可先從營養、運動與日照調整做起，並由醫師判斷是否需要檢查。";
  };

  inputs.forEach((input) => {
    input.addEventListener("change", updateFraxResult);
  });
});
