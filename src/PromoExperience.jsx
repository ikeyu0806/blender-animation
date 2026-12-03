import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { films } from './films.js';

const PromoStage = lazy(() => import('./PromoStage.jsx'));
const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export default function PromoExperience({ work }) {
  const film = films[work.id];
  const [mode, setMode] = useState('movie');
  const video = useRef(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    document.title = `${work.title} | Blender映像作品集`;
    const pause = () => { if (document.hidden) video.current?.pause(); };
    document.addEventListener('visibilitychange', pause);
    return () => document.removeEventListener('visibilitychange', pause);
  }, [work.title]);
  function changeMode(next) {
    video.current?.pause();
    setMode(next);
  }
  return <div className="promo-page">
    <header className="promo-header"><a href={asset('/')}>← 映像作品一覧</a><span>BLENDER FILM CATALOG</span><span>{work.number} / {film.label}</span></header>
    <main className="promo-main">
      <div className="promo-heading"><div><p>{film.eyebrow}</p><h1>{film.heading}</h1></div><span>{work.duration} / 1920 × 1080 / 24fps</span></div>
      <div className="promo-switch" role="group" aria-label="表示形式">
        <button type="button" aria-pressed={mode === 'movie'} onClick={() => changeMode('movie')}>ムービー</button>
        <button type="button" aria-pressed={mode === 'scene'} onClick={() => changeMode('scene')}>3Dアニメーション</button>
      </div>
      {mode === 'movie' ? <>
        <video className="promo-video" ref={video} controls playsInline preload="metadata" width="1920" height="1080" poster={asset(work.preview)} src={asset(work.video)} onError={() => setFailed(true)} aria-label={`${film.heading}（${work.duration}）`} aria-describedby="promo-description">
          <track kind="captions" src={asset(work.captions)} srcLang="ja" label="日本語" />
          <a href={asset(work.video)}>MP4を開く</a>
        </video>
        {failed && <p role="alert">動画を読み込めませんでした。<a href={asset(work.video)}>MP4を直接開く</a></p>}
        <div className="promo-player-note"><span>音声なし</span><a href={asset(work.video)} download>MP4をダウンロード ↓</a></div>
      </> : <Suspense fallback={<p role="status">3Dアニメーションを準備しています…</p>}><PromoStage model={asset(work.model)} preview={asset(work.preview)} background={film.sceneBackground} alt={film.sceneAlt} /></Suspense>}
      <section className="promo-info" id="promo-description">
        <div><p className="promo-kicker">{film.kicker}</p><h2>{film.headline.filter(Boolean).map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</h2></div>
        <div>{film.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{film.link && <a className="promo-brand-link" href={film.link.href} target="_blank" rel="noreferrer">{film.link.label} ↗</a>}</div>
      </section>
      <details className="promo-transcript"><summary>映像の内容と制作クレジット</summary><ol>{film.transcript.map((line) => <li key={line}>{line}</li>)}</ol><p>{film.scene}</p><p>{film.credits}</p><p>{film.sceneNote}</p><a href={asset(`/media/${work.id}-credits.txt`)}>素材と制作記録</a></details>
    </main>
    <footer className="promo-footer"><a href={asset('/')}>Blender映像作品集</a><span>Blender + Three.js · 2026</span></footer>
  </div>;
}
