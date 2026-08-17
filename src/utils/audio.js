// Music Playlist Engine for Vietnamese History Landing Page
export const PLAYLIST = [
  {
    id: 1,
    title: "Kiếp Sau Vẫn Là Người Việt Nam",
    src: encodeURI("/Kiếp Sau Vẫn Là Người Việt Nam.mp3"),
  },
  {
    id: 2,
    title: "Còn Gì Đẹp Hơn (Mưa Đỏ OST)",
    src: encodeURI("/Còn Gì Đẹp Hơn (Mưa Đỏ Original Soundtrack).mp3"),
  },
];

class HistoryAudioEngine {
  constructor() {
    this.audio = null;
    this.currentIndex = 0;
    this.isPlaying = false;
    this.listeners = [];
  }

  init() {
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.preload = "auto";
      this.audio.volume = 0.65;

      // Khi hết bài tự động chuyển sang bài tiếp theo trong danh sách
      this.audio.addEventListener("ended", () => {
        this.nextTrack();
      });

      this.audio.addEventListener("error", (e) => {
        console.warn("Audio load error:", e);
      });
    }
  }

  notifyListeners() {
    this.listeners.forEach((listener) => {
      listener({
        isPlaying: this.isPlaying,
        currentIndex: this.currentIndex,
        currentTrack: this.getCurrentTrack(),
      });
    });
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  getCurrentTrack() {
    return PLAYLIST[this.currentIndex] || PLAYLIST[0];
  }

  loadCurrentTrack() {
    this.init();
    const track = this.getCurrentTrack();
    if (this.audio.src !== window.location.origin + track.src && this.audio.src !== track.src) {
      this.audio.src = track.src;
    }
  }

  play() {
    this.loadCurrentTrack();
    this.audio
      .play()
      .then(() => {
        this.isPlaying = true;
        this.notifyListeners();
      })
      .catch((err) => {
        console.log("Audio autoplay prevented or error:", err);
        this.isPlaying = false;
        this.notifyListeners();
      });
  }

  pause() {
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
    this.notifyListeners();
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
      return false;
    } else {
      this.play();
      return true;
    }
  }

  nextTrack() {
    this.currentIndex = (this.currentIndex + 1) % PLAYLIST.length;
    if (this.audio) {
      this.loadCurrentTrack();
      if (this.isPlaying) {
        this.audio.play().catch(() => {});
      }
    }
    this.notifyListeners();
  }

  prevTrack() {
    this.currentIndex = (this.currentIndex - 1 + PLAYLIST.length) % PLAYLIST.length;
    if (this.audio) {
      this.loadCurrentTrack();
      if (this.isPlaying) {
        this.audio.play().catch(() => {});
      }
    }
    this.notifyListeners();
  }

  selectTrack(index) {
    if (index >= 0 && index < PLAYLIST.length) {
      this.currentIndex = index;
      this.loadCurrentTrack();
      this.play();
    }
  }
}

export const audioEngine = new HistoryAudioEngine();
