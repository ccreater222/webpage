const copyButton = document.querySelector("[data-copy-prompt]");
const promptText = document.querySelector("#prompt-text");
const copyStatus = document.querySelector("#copy-status");

if (copyButton && promptText && copyStatus) {
  copyButton.addEventListener("click", async () => {
    const prompt = Array.from(promptText.querySelectorAll("p"))
      .map((paragraph) => paragraph.textContent.trim())
      .join("\n");

    try {
      await navigator.clipboard.writeText(prompt);
      copyStatus.textContent = "Prompt 已复制到剪贴板。";
      copyButton.textContent = "已复制";
    } catch {
      copyStatus.textContent = "复制失败，请手动选择 Prompt 文本。";
    }
  });
}
