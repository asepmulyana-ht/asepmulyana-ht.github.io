// Native HTMLAudio playback: no Web Audio DSP, EQ, filters or compressor.
const FeiraPlayer = (() => {
  const audio = document.getElementById('audio');
  const state = { tracks:[], index:-1, loop:false, volume:1 };
  const listeners = {};
  const emit = (name,data) => (listeners[name]||[]).forEach(fn=>fn(data));
  const on = (name,fn) => (listeners[name] ||= []).push(fn);
  const current = () => state.tracks[state.index] || null;
  function load(index, autoplay = false) {
    if (!state.tracks.length) return;

    // Tidak menggunakan modulo agar tidak kembali ke lagu pertama.
    if (index < 0 || index >= state.tracks.length) return;

    state.index = index;

    audio.pause();
    audio.src = current().url;
    audio.load();

    emit('trackchange', current());

    if (autoplay) play();
  }
  async function play() { if (!current()) return; try { await audio.play(); } catch(e) { emit('playerror',e); } }
  const pause = () => audio.pause();
  const toggle = () => audio.paused ? play() : pause();
  function next() {
    if (!state.tracks.length) return;

    // Jika sudah lagu terakhir, berhenti.
    if (state.index >= state.tracks.length - 1) {
        pause();
        return;
    }

    load(state.index + 1, true);
  }
  function previous() {
    if (!state.tracks.length) return;

    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    // Jangan kembali ke lagu terakhir ketika berada di lagu pertama.
    if (state.index > 0) {
        load(state.index - 1, true);
    } else {
        audio.currentTime = 0;
    }
  }
  const select = index => load(index,true);
  function setLoop(value) {
    state.loop = Boolean(value);
    audio.loop = state.loop;
    emit('loopchange', state.loop);
  }
  function setVolume(value) { state.volume=Math.max(0,Math.min(1,Number(value))); audio.volume=state.volume; audio.muted=state.volume===0; emit('volumechange',state.volume); }
  function seek(value) { if(Number.isFinite(audio.duration)&&audio.duration>0) audio.currentTime=(Number(value)/1000)*audio.duration; }
  audio.addEventListener('play',()=>emit('playstate',true));
  audio.addEventListener('pause',()=>emit('playstate',false));
  audio.addEventListener('timeupdate',()=>emit('time',{current:audio.currentTime,duration:Number.isFinite(audio.duration)?audio.duration:0}));
  audio.addEventListener('loadedmetadata',()=>emit('duration',audio.duration||0));
  audio.addEventListener('ended', () => {
    if (state.loop) return;

    if (state.index < state.tracks.length - 1) {
        load(state.index + 1, true);
    } else {
        emit('playstate', false);
        emit('finished');
    }
  });
  audio.addEventListener('error',()=>emit('audioerror',audio.error?audio.error.code:0));
  function setTracks(tracks) { state.tracks=Array.isArray(tracks)?tracks:[];state.index=state.tracks.length?0:-1;if(current())load(0,false);emit('playlistchange',state.tracks); }
  const getState = () => ({tracks:state.tracks,index:state.index,loop:state.loop});
  const formatTime = n => { if(!Number.isFinite(n)||n<0)return '00:00';return `${String(Math.floor(n/60)).padStart(2,'0')}:${String(Math.floor(n%60)).padStart(2,'0')}`; };
  setLoop(false);setVolume(1);
  return {on,setTracks,current,getState,play,pause,toggle,next,previous,select,setLoop,setVolume,seek,formatTime};
})();
