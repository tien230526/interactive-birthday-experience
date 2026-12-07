document.addEventListener("DOMContentLoaded", () => {
  const cake = document.querySelector(".cake");
  const candleCountDisplay = document.getElementById("candleCount");
  const backgroundAudio = document.getElementById("backgroundAudio");
  const enableMicrophoneButton = document.getElementById("enableMicrophone");
  const micStatus = document.getElementById("micStatus");

  if (!cake || !candleCountDisplay) return;

  const candles = [];
  let analyser = null;
  let celebrationStarted = false;
  let microphoneStream = null;
  let microphoneTimer = null;

  function setMicStatus(message) {
    if (micStatus) micStatus.textContent = message;
  }

  function updateCandleCount() {
    const activeCandles = candles.filter(
      (candle) => !candle.classList.contains("out")
    ).length;
    candleCountDisplay.textContent = String(activeCandles);
  }

  function addCandle(left, top) {
    if (celebrationStarted) return;

    const candle = document.createElement("div");
    candle.className = "candle";
    candle.style.left = `${left}px`;
    candle.style.top = `${top}px`;

    const flame = document.createElement("div");
    flame.className = "flame";
    candle.appendChild(flame);
    cake.appendChild(candle);
    candles.push(candle);
    updateCandleCount();
  }

  cake.addEventListener("click", (event) => {
    const rect = cake.getBoundingClientRect();
    addCandle(event.clientX - rect.left, event.clientY - rect.top);
  });

  function isBlowing() {
    if (!analyser) return false;

    const data = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(data);
    const average = data.reduce((sum, value) => sum + value, 0) / data.length;
    return average > 50;
  }

  function startCelebration() {
    if (celebrationStarted) return;
    celebrationStarted = true;
    setMicStatus("Bạn đã thổi tắt nến. Chúc mừng sinh nhật!");

    if (typeof window.confetti === "function") {
      window.confetti({ particleCount: 120, spread: 75, origin: { y: 0.6 } });
      let bursts = 0;
      const timer = window.setInterval(() => {
        window.confetti({ particleCount: 90, spread: 90, origin: { y: 0.15 } });
        bursts += 1;
        if (bursts >= 4) window.clearInterval(timer);
      }, 700);
    }

    if (backgroundAudio) {
      backgroundAudio.play().catch(() => {
        setMicStatus("Nến đã tắt. Bạn có thể nhấn Phát nhạc nếu muốn nghe nhạc nền.");
      });
    }
  }

  function blowOutCandles() {
    if (!analyser || candles.length === 0 || celebrationStarted || !isBlowing()) return;

    candles.forEach((candle) => candle.classList.add("out"));
    updateCandleCount();

    if (candles.every((candle) => candle.classList.contains("out"))) {
      startCelebration();
      if (microphoneTimer !== null) window.clearInterval(microphoneTimer);
    }
  }

  async function enableMicrophone() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicStatus("Trình duyệt hoặc kết nối hiện tại không hỗ trợ microphone. Hãy mở bằng localhost hoặc HTTPS.");
      return;
    }

    if (enableMicrophoneButton) enableMicrophoneButton.disabled = true;
    setMicStatus("Đang yêu cầu quyền truy cập microphone...");

    try {
      microphoneStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        setMicStatus("Trình duyệt không hỗ trợ Web Audio API.");
        microphoneStream.getTracks().forEach((track) => track.stop());
        if (enableMicrophoneButton) enableMicrophoneButton.disabled = false;
        return;
      }

      const audioContext = new AudioContextClass();
      await audioContext.resume();
      analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamSource(microphoneStream);
      microphone.connect(analyser);
      analyser.fftSize = 256;
      microphoneTimer = window.setInterval(blowOutCandles, 200);
      setMicStatus("Microphone đã bật. Thêm nến bằng cách nhấn vào bánh rồi thổi nhẹ vào microphone.");
    } catch (error) {
      console.warn("Không thể truy cập microphone:", error);
      setMicStatus("Không bật được microphone. Hãy kiểm tra quyền của trình duyệt rồi thử lại.");
      if (enableMicrophoneButton) enableMicrophoneButton.disabled = false;
    }
  }

  if (enableMicrophoneButton) {
    enableMicrophoneButton.addEventListener("click", enableMicrophone);
  }

  window.addEventListener("beforeunload", () => {
    if (microphoneTimer !== null) window.clearInterval(microphoneTimer);
    if (microphoneStream) microphoneStream.getTracks().forEach((track) => track.stop());
  });
});
