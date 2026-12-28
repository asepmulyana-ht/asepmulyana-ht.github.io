(() => {
  const $=id=>document.getElementById(id);
  const el={cover:$('cover'),title:$('trackTitle'),artist:$('trackArtist'),album:$('trackAlbum'),year:$('trackYear'),queue:$('queue'),count:$('trackCount'),play:$('playPause'),previous:$('previous'),next:$('next'),loop:$('loop'),progress:$('progress'),current:$('currentTime'),duration:$('duration'),volume:$('volume'),volumeValue:$('volumeValue'),status:$('status')};
  const fallback='https://ljucpfoiykludpsuwkga.supabase.co/storage/v1/object/public/npx/default-cover/default-cover.svg';
  function status(message,error=false){el.status.textContent=message;el.status.dataset.kind=error?'error':'';}
  function renderTrack(t){if(!t)return;el.cover.onerror=()=>{el.cover.src=fallback;};el.cover.src=t.coverURL||fallback;el.title.textContent=t.title||'Untitled';el.artist.textContent=t.artist||'Unknown Artist';el.album.textContent=t.album||'';el.year.textContent=t.year||'';el.progress.value=0;el.current.textContent='00:00';el.duration.textContent='00:00';renderQueue();status('Ready to play');}
  function renderQueue(){const s=FeiraPlayer.getState();el.count.textContent=`${s.tracks.length} TRACK${s.tracks.length===1?'':'S'}`;el.queue.replaceChildren();s.tracks.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className=`queue-item${i===s.index?' selected':''}`;const img=document.createElement('img');img.src=t.coverURL||fallback;img.alt='';img.onerror=()=>img.src=fallback;const info=document.createElement('span');info.className='queue-details';const title=document.createElement('strong');title.textContent=t.title;const artist=document.createElement('small');artist.textContent=t.artist;info.append(title,artist);const marker=document.createElement('span');marker.className='queue-marker';marker.textContent=i===s.index?'♫':String(i+1).padStart(2,'0');b.append(img,info,marker);b.addEventListener('click',()=>FeiraPlayer.select(i));el.queue.append(b);});}
  el.play.addEventListener('click',()=>FeiraPlayer.toggle());el.previous.addEventListener('click',()=>FeiraPlayer.previous());el.next.addEventListener('click',()=>FeiraPlayer.next());
  el.loop.addEventListener('click',()=>FeiraPlayer.setLoop(!FeiraPlayer.getState().loop));
  el.progress.addEventListener('input',()=>{const d=window.__feiraDuration||0;if(d)el.current.textContent=FeiraPlayer.formatTime(el.progress.value/1000*d);});
  el.progress.addEventListener('change',()=>FeiraPlayer.seek(el.progress.value));
  el.volume.addEventListener('input',()=>FeiraPlayer.setVolume(el.volume.value));
  FeiraPlayer.on('trackchange',renderTrack);FeiraPlayer.on('playlistchange',renderQueue);
  FeiraPlayer.on('playstate',playing=>{el.play.textContent=playing?'Ⅱ':'▶';status(playing?'Playing':'Paused');});
  FeiraPlayer.on('loopchange', on => {
    el.loop.classList.toggle('active', on);

    el.loop.title = on
        ? 'Loop is active'
        : 'Loop is disabled';

    el.loop.setAttribute(
        'aria-label',
        on ? 'Loop active' : 'Loop disabled'
    );
  });
  FeiraPlayer.on('time',d=>{window.__feiraDuration=d.duration;el.current.textContent=FeiraPlayer.formatTime(d.current);el.duration.textContent=FeiraPlayer.formatTime(d.duration);if(!el.progress.matches(':active')&&d.duration)el.progress.value=Math.round(d.current/d.duration*1000);});
  FeiraPlayer.on('duration',d=>el.duration.textContent=FeiraPlayer.formatTime(d));
  FeiraPlayer.on('volumechange',v=>{el.volume.value=v;el.volumeValue.textContent=`${Math.round(v*100)}%`;});
  FeiraPlayer.on('playerror',()=>status('Can not playing. Check the URL or connection.',true));
  FeiraPlayer.on('audioerror',code=>status(`Failed to load the musics (code :${code}). Check the URL and source`,true));
  FeiraPlayer.on('finished', () => {
    el.play.textContent = '▶';
    el.play.setAttribute('aria-label', 'Play');

    status('All songs has been played');
  });
  if(!Array.isArray(FeiraTracks)||!FeiraTracks.length)status('Playlist is empty.',true);
  else{
    FeiraPlayer.setTracks(FeiraTracks);
      FeiraPlayer.setLoop(false);
      status('Playlist ready. Press Play button to start');
    }
})();
